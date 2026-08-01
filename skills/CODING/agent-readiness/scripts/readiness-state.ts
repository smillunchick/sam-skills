import { randomUUID } from "node:crypto";
import { constants } from "node:fs";
import { chmod, link, lstat, mkdir, open, readFile, readdir, realpath, rename, rm, unlink } from "node:fs/promises";
import { dirname, join, resolve } from "node:path";
import { MAX_JSON_BYTES, MAX_STATE_REPORTS, STATE_DIRECTORY, STATE_SCHEMA_VERSION, assertRootContained, fail, git, hash, readBoundedJson, requireKnownKeys, requireRecord, requireString, stableJson } from "./readiness-foundation.ts";
import type { JsonRecord } from "./readiness-foundation.ts";
import { validateReadinessReport } from "./readiness-validation.ts";

async function assertSafeStateDirectory(root: string, { create }: { create: boolean }): Promise<string> {
  const statePath = resolve(root, STATE_DIRECTORY);
  assertRootContained(root, statePath);
  let existing: Awaited<ReturnType<typeof lstat>> | null = null;
  try {
    existing = await lstat(statePath);
    if (existing.isSymbolicLink() || !existing.isDirectory()) fail("private state path must be a regular directory, not a symlink or file");
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code !== "ENOENT") throw error;
  }
  const ignored = git(root, ["check-ignore", "--no-index", "-q", "--", `${STATE_DIRECTORY}/.write-probe`]);
  if (ignored === null) fail("private state path must be Git ignored before it can be written");
  const tracked = git(root, ["ls-files", "--", STATE_DIRECTORY]);
  if (tracked && tracked.trim().length > 0) fail("private state path must not be tracked");
  if (existing !== null && (existing.mode & 0o077) !== 0) fail("private state directory must be owner-only");
  if (existing === null) {
    if (!create) fail("private state does not exist");
    await mkdir(statePath, { recursive: false, mode: 0o700 });
  }
  if (create) await chmod(statePath, 0o700);
  return statePath;
}

async function assertSafeStateFile(path: string, name: string): Promise<void> {
  const details = await lstat(path);
  if (details.isSymbolicLink() || !details.isFile() || details.nlink !== 1 || (details.mode & 0o077) !== 0) {
    fail(`${name} must be an owner-only, non-linked regular file`);
  }
}

async function auditStateTree(statePath: string): Promise<void> {
  const legacyFiles = new Set(["scorecard.md", "roadmap.md", "baseline.md", "journal.md"]);
  const entries = await readdir(statePath, { withFileTypes: true });
  for (const entry of entries) {
    const path = join(statePath, entry.name);
    if (legacyFiles.has(entry.name)) {
      await assertSafeStateFile(path, `legacy state ${entry.name}`);
      continue;
    }
    if (/^latest-v\d+\.json$/.test(entry.name)) {
      if (entry.name !== `latest-v${STATE_SCHEMA_VERSION}.json`) fail("private state has an unknown version and cannot be rewritten");
      await assertSafeStateFile(path, "private state pointer");
      continue;
    }
    if (entry.name === "probes") {
      const probes = await lstat(path);
      if (probes.isSymbolicLink() || !probes.isDirectory() || (probes.mode & 0o077) !== 0) fail("private probe directory is unsafe");
      const versions = await readdir(path, { withFileTypes: true });
      for (const version of versions) {
        const versionPath = join(path, version.name);
        if (version.name !== `v${STATE_SCHEMA_VERSION}` || !version.isDirectory() || version.isSymbolicLink()) fail("private probe state has an unknown version");
        const entries = await readdir(versionPath, { withFileTypes: true });
        for (const probe of entries) {
          if (!/^probe-[a-f0-9]{32}\.json$/.test(probe.name)) fail("private probe state contains an unexpected path");
          await assertSafeStateFile(join(versionPath, probe.name), "private consumed probe approval");
        }
      }
      continue;
    }
    if (entry.name === "imports") {
      const imports = await lstat(path);
      if (imports.isSymbolicLink() || !imports.isDirectory() || (imports.mode & 0o077) !== 0) fail("private imports directory is unsafe");
      const versions = await readdir(path, { withFileTypes: true });
      for (const version of versions) {
        const versionPath = join(path, version.name);
        if (version.name !== `v${STATE_SCHEMA_VERSION}` || !version.isDirectory() || version.isSymbolicLink()) fail("private imports contain an unknown version and cannot be rewritten");
        const details = await lstat(versionPath);
        if ((details.mode & 0o077) !== 0) fail("private import version directory is unsafe");
        const importsInVersion = await readdir(versionPath, { withFileTypes: true });
        for (const imported of importsInVersion) {
          if (!/^legacy-[a-f0-9]{32}\.json$/.test(imported.name)) fail("private imports contain an unexpected path");
          await assertSafeStateFile(join(versionPath, imported.name), "private legacy import");
        }
      }
      continue;
    }
    if (entry.name !== "reports") fail(`private state contains unexpected path ${entry.name}`);
    const reports = await lstat(path);
    if (reports.isSymbolicLink() || !reports.isDirectory() || (reports.mode & 0o077) !== 0) fail("private reports directory is unsafe");
    const versions = await readdir(path, { withFileTypes: true });
    for (const version of versions) {
      const versionPath = join(path, version.name);
      if (version.name !== `v${STATE_SCHEMA_VERSION}` || !version.isDirectory() || version.isSymbolicLink()) {
        fail("private reports contain an unknown version and cannot be rewritten");
      }
      const details = await lstat(versionPath);
      if ((details.mode & 0o077) !== 0) fail("private report version directory is unsafe");
      const reportsInVersion = await readdir(versionPath, { withFileTypes: true });
      for (const report of reportsInVersion) {
        if (!/^report-[a-f0-9]{32}\.json$/.test(report.name)) fail("private reports contain an unexpected path");
        await assertSafeStateFile(join(versionPath, report.name), "private immutable report");
      }
    }
  }
}

async function makeStateDirectory(path: string): Promise<void> {
  try {
    const details = await lstat(path);
    if (details.isSymbolicLink() || !details.isDirectory() || (details.mode & 0o077) !== 0) fail("private state subdirectory is unsafe");
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code !== "ENOENT") throw error;
    await mkdir(path, { recursive: false, mode: 0o700 });
  }
  await chmod(path, 0o700);
}

async function writeAtomicJson(path: string, value: unknown, { immutable }: { immutable: boolean }): Promise<void> {
  const body = `${stableJson(value)}\n`;
  if (Buffer.byteLength(body) > MAX_JSON_BYTES) fail("private state output exceeds its bound");
  const directory = dirname(path);
  const temporary = join(directory, `.tmp-${randomUUID()}`);
  const handle = await open(temporary, constants.O_CREAT | constants.O_EXCL | constants.O_WRONLY | constants.O_NOFOLLOW, 0o600);
  try {
    await handle.writeFile(body, "utf8");
    await handle.sync();
  } finally {
    await handle.close();
  }
  try {
    if (immutable) {
      await link(temporary, path);
      await unlink(temporary);
      return;
    }
    try {
      const current = await lstat(path);
      if (current.isSymbolicLink() || !current.isFile() || current.nlink !== 1 || (current.mode & 0o077) !== 0) fail("private state pointer is unsafe");
    } catch (error) {
      if ((error as NodeJS.ErrnoException).code !== "ENOENT") throw error;
    }
    await rename(temporary, path);
  } finally {
    await rm(temporary, { force: true });
  }
}

export async function writeReadinessState(options: JsonRecord): Promise<JsonRecord> {
  requireKnownKeys(options, ["root", "report"], "state write options");
  const root = await realpath(requireString(options.root, "state root"));
  const report = options.report;
  validateReadinessReport(report);
  const statePath = await assertSafeStateDirectory(root, { create: true });
  await auditStateTree(statePath);
  const reportsDirectory = join(statePath, "reports");
  await makeStateDirectory(reportsDirectory);
  const versionDirectory = join(reportsDirectory, `v${STATE_SCHEMA_VERSION}`);
  await makeStateDirectory(versionDirectory);
  const currentReports = (await readdir(versionDirectory, { withFileTypes: true })).filter((entry) => entry.isFile() && /^report-[a-f0-9]{32}\.json$/.test(entry.name));
  if (currentReports.length >= MAX_STATE_REPORTS) fail("private state retention limit reached; retain or remove reports with explicit owner review");
  const reportPath = join(versionDirectory, `${report.id as string}.json`);
  try {
    await lstat(reportPath);
    fail("immutable readiness report already exists");
  } catch (error) {
    if ((error as Error).message?.includes("immutable readiness report")) throw error;
    if ((error as NodeJS.ErrnoException).code !== "ENOENT") throw error;
  }
  await writeAtomicJson(reportPath, report, { immutable: true });
  const pointer = {
    schemaVersion: STATE_SCHEMA_VERSION,
    latestReportId: report.id,
    latestReportPath: `reports/v${STATE_SCHEMA_VERSION}/${report.id as string}.json`,
    updatedAt: report.generatedAt,
  };
  await writeAtomicJson(join(statePath, `latest-v${STATE_SCHEMA_VERSION}.json`), pointer, { immutable: false });
  return { reportPath, pointerPath: join(statePath, `latest-v${STATE_SCHEMA_VERSION}.json`) };
}

export async function readReadinessState(options: JsonRecord): Promise<JsonRecord> {
  requireKnownKeys(options, ["root"], "state read options");
  const root = await realpath(requireString(options.root, "state root"));
  const statePath = await assertSafeStateDirectory(root, { create: false });
  await auditStateTree(statePath);
  const pointerPath = join(statePath, `latest-v${STATE_SCHEMA_VERSION}.json`);
  const pointer = await readBoundedJson(pointerPath, MAX_JSON_BYTES, "private state pointer");
  const value = requireRecord(pointer, "private state pointer");
  requireKnownKeys(value, ["schemaVersion", "latestReportId", "latestReportPath", "updatedAt"], "private state pointer");
  if (value.schemaVersion !== STATE_SCHEMA_VERSION) fail("private state schema version is unknown and cannot be rewritten");
  const path = requireString(value.latestReportPath, "private state report path");
  if (!/^reports\/v1\/report-[a-f0-9]{32}\.json$/.test(path)) fail("private state report path is unsafe");
  return value;
}

export async function consumeProbeApproval(options: JsonRecord): Promise<JsonRecord> {
  requireKnownKeys(options, ["root", "manifestId", "approvalId", "now"], "probe consumption options");
  const root = await realpath(requireString(options.root, "probe consumption root"));
  const manifestId = requireString(options.manifestId, "probe manifest id");
  if (!/^probe-[a-f0-9]{32}$/.test(manifestId)) fail("probe manifest id is invalid");
  const approvalId = requireString(options.approvalId, "probe approval id");
  const now = requireString(options.now, "probe consumption time");
  const statePath = await assertSafeStateDirectory(root, { create: true });
  await auditStateTree(statePath);
  const probesDirectory = join(statePath, "probes");
  await makeStateDirectory(probesDirectory);
  const versionDirectory = join(probesDirectory, `v${STATE_SCHEMA_VERSION}`);
  await makeStateDirectory(versionDirectory);
  try {
    await writeAtomicJson(join(versionDirectory, `${manifestId}.json`), { schemaVersion: STATE_SCHEMA_VERSION, manifestId, approvalId, consumedAt: now }, { immutable: true });
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "EEXIST") fail("probe approval is already consumed and cannot be replayed");
    throw error;
  }
  return { manifestId, consumed: true };
}

export async function importRecognizedLegacyState(options: JsonRecord): Promise<JsonRecord> {
  requireKnownKeys(options, ["root"], "legacy import options");
  const root = await realpath(requireString(options.root, "legacy import root"));
  const statePath = await assertSafeStateDirectory(root, { create: false });
  await auditStateTree(statePath);
  const sources: JsonRecord[] = [];
  for (const name of ["scorecard.md", "roadmap.md", "baseline.md", "journal.md"]) {
    const path = join(statePath, name);
    try {
      await assertSafeStateFile(path, `legacy state ${name}`);
      const body = await readFile(path);
      if (body.length > MAX_JSON_BYTES) fail(`legacy state ${name} exceeds its bound`);
      sources.push({ path: name, digest: hash(body), bytes: body.length });
    } catch (error) {
      if ((error as NodeJS.ErrnoException).code !== "ENOENT") throw error;
    }
  }
  if (sources.length === 0) return { imported: false, reason: "No recognized legacy state files were found." };
  const payload = { schemaVersion: STATE_SCHEMA_VERSION, legacyVersion: "unversioned-v1", sources };
  const id = `legacy-${hash(stableJson(payload)).slice(0, 32)}`;
  const importsDirectory = join(statePath, "imports");
  await makeStateDirectory(importsDirectory);
  const versionDirectory = join(importsDirectory, `v${STATE_SCHEMA_VERSION}`);
  await makeStateDirectory(versionDirectory);
  const importPath = join(versionDirectory, `${id}.json`);
  try {
    await writeAtomicJson(importPath, { id, ...payload }, { immutable: true });
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code !== "EEXIST") throw error;
  }
  return { imported: true, id, importPath, sources };
}

