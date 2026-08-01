import { createHash } from "node:crypto";
import { lstat, readFile, readdir } from "node:fs/promises";
import { dirname, join, relative, resolve, sep } from "node:path";
import { APPLICATION_TYPES, EXCLUDED_FINGERPRINT_PATHS, MAX_DISCOVERED_FILES, MAX_FINGERPRINT_FILE_BYTES, MAX_FINGERPRINT_TOTAL_BYTES, MAX_JSON_BYTES, STATE_DIRECTORY, assertRootContained, fail, git, isRecord, isSafeRelativePath, parseGitRemote, parseNulSeparated, readBoundedJson } from "./readiness-foundation.ts";
import type { ApplicationKind, JsonRecord } from "./readiness-foundation.ts";

async function listFiles(root: string): Promise<string[]> {
  const results: string[] = [];
  const visit = async (directory: string, depth: number): Promise<void> => {
    if (depth > 6 || results.length >= MAX_DISCOVERED_FILES) return;
    const entries = await readdir(directory, { withFileTypes: true });
    for (const entry of entries.sort((left, right) => left.name.localeCompare(right.name))) {
      const fullPath = join(directory, entry.name);
      const relativePath = relative(root, fullPath).split(sep).join("/");
      if (entry.isSymbolicLink()) continue;
      if (entry.isDirectory()) {
        if ([".git", STATE_DIRECTORY, "node_modules", ".venv", "__pycache__"].includes(entry.name)) continue;
        await visit(fullPath, depth + 1);
      } else if (entry.isFile()) {
        results.push(relativePath);
        if (results.length >= MAX_DISCOVERED_FILES) return;
      }
    }
  };
  await visit(root, 0);
  return results.sort();
}

async function readPackageManifest(root: string, path: string): Promise<JsonRecord | null> {
  try {
    const value = await readBoundedJson(join(root, path), MAX_JSON_BYTES, path);
    return isRecord(value) ? value : null;
  } catch {
    return null;
  }
}

function languagesForDirectory(files: string[], directory: string, manifest: JsonRecord | null, hasPythonManifest: boolean): string[] {
  const prefix = directory === "." ? "" : `${directory}/`;
  const languages = new Set<string>();
  if (manifest) languages.add("javascript");
  if (hasPythonManifest) languages.add("python");
  for (const path of files) {
    if (!path.startsWith(prefix)) continue;
    if (/\.tsx?$/.test(path)) languages.add("typescript");
    if (/\.(?:m?js|cjs)$/.test(path)) languages.add("javascript");
    if (/\.py$/.test(path)) languages.add("python");
  }
  return [...languages].sort();
}

function kindForApplication(directory: string, files: string[], manifest: JsonRecord | null): ApplicationKind {
  const prefix = directory === "." ? "" : `${directory}/`;
  const hasDeployment = files.some((path) => path === `${prefix}Dockerfile` || path.startsWith(`${prefix}deploy/`) || path.startsWith(`${prefix}k8s/`));
  const scripts = manifest && isRecord(manifest.scripts) ? manifest.scripts : {};
  const hasStart = isRecord(scripts) && ["start", "serve", "dev"].some((key) => typeof scripts[key] === "string");
  if (hasDeployment || hasStart) return "service";
  if (manifest && (typeof manifest.bin === "string" || isRecord(manifest.bin))) return "cli";
  return "library";
}

function pathAreas(directory: string, files: string[], predicate: (path: string) => boolean): string[] {
  const prefix = directory === "." ? "" : `${directory}/`;
  return files.filter((path) => path.startsWith(prefix) && predicate(path)).slice(0, 32);
}

export async function discoverApplications(root: string): Promise<{ applications: JsonRecord[]; files: string[]; support: JsonRecord }> {
  const files = await listFiles(root);
  const packagePaths = files.filter((path) => path === "package.json" || path.endsWith("/package.json"));
  const pythonPaths = files.filter((path) => ["pyproject.toml", "setup.py", "requirements.txt"].some((name) => path === name || path.endsWith(`/${name}`)));
  const directories = new Set<string>([
    ...packagePaths.map((path) => dirname(path).split(sep).join("/") === "." ? "." : dirname(path).split(sep).join("/")),
    ...pythonPaths.map((path) => dirname(path).split(sep).join("/") === "." ? "." : dirname(path).split(sep).join("/")),
  ]);
  const applications: JsonRecord[] = [];
  const packageByDirectory = new Map<string, JsonRecord | null>();
  for (const path of packagePaths) {
    const directory = dirname(path).split(sep).join("/") || ".";
    packageByDirectory.set(directory, await readPackageManifest(root, path));
  }
  for (const directory of [...directories].sort()) {
    const manifest = packageByDirectory.get(directory) ?? null;
    const pythonManifest = pythonPaths.some((path) => dirname(path).split(sep).join("/") === directory);
    const languages = languagesForDirectory(files, directory, manifest, pythonManifest);
    applications.push({
      path: directory,
      kind: kindForApplication(directory, files, manifest),
      languages,
      generatedAreas: pathAreas(directory, files, (path) => /(?:^|\/)(?:dist|build|coverage|generated|__pycache__)(?:\/|$)/.test(path)),
      deploymentUnits: pathAreas(directory, files, (path) => /(?:^|\/)(?:Dockerfile|docker-compose[^/]*|deploy\/|k8s\/)/.test(path)),
      sharedControls: pathAreas(directory, files, (path) => /(?:^|\/)(?:package-lock\.json|pnpm-lock\.yaml|yarn\.lock|tsconfig\.json|pyproject\.toml|\.github\/workflows\/)/.test(path)),
    });
  }

  const allLanguages = new Set(applications.flatMap((application) => application.languages as string[]));
  const rootManifest = packageByDirectory.get(".");
  const rootWorkspaces = rootManifest && (Array.isArray(rootManifest.workspaces) || isRecord(rootManifest.workspaces));
  let support: JsonRecord;
  if (applications.length === 0) {
    support = { status: "unsupported", type: null, reason: "Unsupported repository: no version-one supported application manifest was found." };
  } else if ((allLanguages.has("javascript") || allLanguages.has("typescript")) && allLanguages.has("python")) {
    support = { status: "supported", type: "mixed-js-ts-python-workspace", reason: "Mixed JavaScript/TypeScript and Python workspace." };
  } else if (allLanguages.has("python")) {
    support = { status: "supported", type: "python-repository", reason: "Python repository with a supported manifest." };
  } else if (rootWorkspaces || applications.length > 1) {
    support = { status: "supported", type: "javascript-typescript-monorepo", reason: "JavaScript/TypeScript workspace with discovered applications." };
  } else {
    support = { status: "supported", type: "javascript-typescript-repository", reason: "Single JavaScript/TypeScript application." };
  }
  return { applications, files, support };
}

async function worktreeFingerprint(root: string): Promise<JsonRecord> {
  const tracked = parseNulSeparated(git(root, ["ls-files", "-z"]));
  const untracked = parseNulSeparated(git(root, ["ls-files", "--others", "--exclude-standard", "-z"]));
  const files = [...new Set([...tracked, ...untracked])].filter(isSafeRelativePath).sort();
  const digest = createHash("sha256");
  let bytes = 0;
  let count = 0;
  for (const path of files) {
    if (EXCLUDED_FINGERPRINT_PATHS.some((prefix) => path === prefix.slice(0, -1) || path.startsWith(prefix))) continue;
    const fullPath = resolve(root, path);
    assertRootContained(root, fullPath);
    digest.update(`${path}\0`);
    try {
      const details = await lstat(fullPath);
      if (details.isSymbolicLink()) {
        digest.update("symbolic-link\0");
      } else if (!details.isFile()) {
        digest.update("non-regular\0");
      } else if (details.size > MAX_FINGERPRINT_FILE_BYTES || bytes + details.size > MAX_FINGERPRINT_TOTAL_BYTES) {
        digest.update(`bounded:${details.size}\0`);
      } else {
        const body = await readFile(fullPath);
        digest.update(body);
        bytes += body.length;
      }
    } catch {
      digest.update("missing\0");
    }
    count += 1;
  }
  return {
    algorithm: "sha256",
    digest: digest.digest("hex"),
    fileCount: count,
    excludedPaths: EXCLUDED_FINGERPRINT_PATHS,
  };
}

export async function discoverIdentity(root: string): Promise<{ identity: JsonRecord; remote: JsonRecord }> {
  const repositoryRoot = git(root, ["rev-parse", "--show-toplevel"]);
  if (!repositoryRoot) fail("scan root must be inside a Git worktree");
  const actualRoot = resolve(repositoryRoot.trim());
  const head = git(actualRoot, ["rev-parse", "HEAD"]);
  const status = git(actualRoot, ["status", "--porcelain=v1", "--untracked-files=all"]) ?? "";
  const entries = status.split("\n").filter(Boolean).slice(0, 2_000).map((entry) => entry.slice(0, 500));
  const remote = parseGitRemote(git(actualRoot, ["config", "--get", "remote.origin.url"]));
  return {
    identity: {
      repositoryRoot: actualRoot,
      head: head?.trim() || null,
      git: { dirty: entries.length > 0, entries },
      worktreeFingerprint: await worktreeFingerprint(actualRoot),
    },
    remote: { ...remote, uploaded: false },
  };
}

