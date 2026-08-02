import { spawn } from "node:child_process";
import { createHash } from "node:crypto";
import { lstat, readFile, realpath, stat } from "node:fs/promises";
import { isAbsolute, relative, resolve, sep } from "node:path";

import {
  consumeProbeApproval,
  loadReadinessCatalog,
  scanReadiness,
  validateReadinessReport,
} from "./readiness-core.ts";

type JsonRecord = Record<string, unknown>;

const MAX_ARGS = 64;
const MAX_ARG_BYTES = 4_096;
const MIN_TIMEOUT_MS = 50;
const MAX_TIMEOUT_MS = 30_000;
const MIN_OUTPUT_BYTES = 128;
const MAX_OUTPUT_BYTES = 65_536;
const SECRET_ARGUMENT = /(?:^|[-_])(token|secret|password|authorization|cookie|credential|private[-_]?key)(?:=|\b)/i;

function fail(message: string): never {
  throw new Error(`agent-readiness probe: ${message}`);
}

function isRecord(value: unknown): value is JsonRecord {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function requireRecord(value: unknown, name: string): JsonRecord {
  if (!isRecord(value)) fail(`${name} must be an object`);
  return value;
}

function requireString(value: unknown, name: string): string {
  if (typeof value !== "string" || value.length === 0) fail(`${name} must be a non-empty string`);
  return value;
}

function requireKnownKeys(value: JsonRecord, keys: readonly string[], name: string): void {
  for (const key of Object.keys(value)) {
    if (!keys.includes(key)) fail(`${name} has unexpected field ${key}`);
  }
}

function hash(value: string): string {
  return createHash("sha256").update(value).digest("hex");
}

function stableJson(value: unknown): string {
  if (Array.isArray(value)) return `[${value.map(stableJson).join(",")}]`;
  if (isRecord(value)) return `{${Object.keys(value).sort().map((key) => `${JSON.stringify(key)}:${stableJson(value[key])}`).join(",")}}`;
  return JSON.stringify(value);
}

function assertNoSecretLikeFields(value: unknown, path = "manifest"): void {
  if (Array.isArray(value)) {
    value.forEach((item, index) => assertNoSecretLikeFields(item, `${path}[${index}]`));
    return;
  }
  if (!isRecord(value)) return;
  for (const [key, child] of Object.entries(value)) {
    if (/(?:token|secret|password|authorization|cookie|credential|private[-_]?key)/i.test(key)) fail(`${path}.${key} is secret-like`);
    assertNoSecretLikeFields(child, `${path}.${key}`);
  }
}

function isSafeRelativePath(value: string): boolean {
  if (value === ".") return true;
  if (value.length === 0 || value.includes("\0") || value.startsWith("/") || value.startsWith("\\")) return false;
  return value.split(/[\\/]+/).every((part) => part.length > 0 && part !== "." && part !== "..");
}

function assertRootContained(root: string, candidate: string): void {
  const value = relative(resolve(root), resolve(candidate));
  if (value === "" || (!value.startsWith(`..${sep}`) && value !== "..")) return;
  fail("probe cwd escapes the repository root");
}

function requireTimestamp(value: unknown, name: string): string {
  const timestamp = requireString(value, name);
  if (Number.isNaN(Date.parse(timestamp))) fail(`${name} must be an ISO date-time`);
  return timestamp;
}

function unsignedManifest(manifest: JsonRecord): JsonRecord {
  return {
    schemaVersion: manifest.schemaVersion,
    reportId: manifest.reportId,
    repository: manifest.repository,
    operation: manifest.operation,
    expiresAt: manifest.expiresAt,
    oneUse: manifest.oneUse,
  };
}

function validateOperation(value: unknown): JsonRecord {
  const operation = requireRecord(value, "probe operation");
  requireKnownKeys(operation, ["criterionId", "executable", "args", "cwd", "declaredEffects", "network", "timeoutMs", "maxOutputBytes"], "probe operation");
  requireString(operation.criterionId, "probe criterion id");
  const executable = requireString(operation.executable, "probe executable");
  if (!isAbsolute(executable) || executable.includes("\0")) fail("probe executable must be an exact absolute path");
  if (!Array.isArray(operation.args) || operation.args.length > MAX_ARGS || operation.args.some((argument) => typeof argument !== "string" || Buffer.byteLength(argument) > MAX_ARG_BYTES || argument.includes("\0") || SECRET_ARGUMENT.test(argument))) {
    fail("probe arguments are unsafe, secret-like, or exceed bounds");
  }
  const cwd = requireString(operation.cwd, "probe cwd");
  if (!isSafeRelativePath(cwd)) fail("probe cwd must be a safe repository-relative path");
  if (!Array.isArray(operation.declaredEffects) || operation.declaredEffects.length !== 0) fail("probe must declare no effects");
  if (operation.network !== "prohibited") fail("probe network access must be prohibited");
  if (!Number.isInteger(operation.timeoutMs) || (operation.timeoutMs as number) < MIN_TIMEOUT_MS || (operation.timeoutMs as number) > MAX_TIMEOUT_MS) fail("probe timeout is outside the safe bound");
  if (!Number.isInteger(operation.maxOutputBytes) || (operation.maxOutputBytes as number) < MIN_OUTPUT_BYTES || (operation.maxOutputBytes as number) > MAX_OUTPUT_BYTES) fail("probe output bound is invalid");
  return operation;
}

function validateManifest(value: unknown, { requireApproval }: { requireApproval: boolean }): JsonRecord {
  const manifest = requireRecord(value, "probe manifest");
  requireKnownKeys(manifest, ["schemaVersion", "id", "reportId", "repository", "operation", "expiresAt", "oneUse", "approval"], "probe manifest");
  assertNoSecretLikeFields(manifest);
  if (manifest.schemaVersion !== 1) fail("probe manifest has an unsupported schema version");
  const repository = requireRecord(manifest.repository, "probe repository");
  requireKnownKeys(repository, ["root", "head", "worktreeFingerprint"], "probe repository");
  if (!isAbsolute(requireString(repository.root, "probe repository root"))) fail("probe repository root must be absolute");
  if (repository.head !== null && typeof repository.head !== "string") fail("probe repository HEAD is invalid");
  if (typeof repository.worktreeFingerprint !== "string" || !/^[a-f0-9]{64}$/.test(repository.worktreeFingerprint)) fail("probe repository fingerprint is invalid");
  validateOperation(manifest.operation);
  const expiresAt = requireTimestamp(manifest.expiresAt, "probe expiry");
  if (manifest.oneUse !== true) fail("probe manifest must be one-use");
  const expectedId = `probe-${hash(stableJson(unsignedManifest(manifest))).slice(0, 32)}`;
  if (manifest.id !== expectedId) fail("probe manifest digest does not match its exact operation");
  if (typeof manifest.reportId !== "string" || !/^report-[a-f0-9]{32}$/.test(manifest.reportId)) fail("probe manifest report binding is invalid");
  if (requireApproval) {
    const approval = requireRecord(manifest.approval, "probe approval");
    requireKnownKeys(approval, ["id", "approvedAt", "manifestDigest"], "probe approval");
    requireString(approval.id, "probe approval id");
    requireTimestamp(approval.approvedAt, "probe approval time");
    if (approval.manifestDigest !== hash(stableJson(unsignedManifest(manifest)))) fail("probe approval does not bind the exact manifest");
  } else if (manifest.approval !== null) {
    fail("unsigned probe manifest must have null approval");
  }
  return manifest;
}

async function validateCatalogProbe(operation: JsonRecord): Promise<void> {
  const catalog = await loadReadinessCatalog();
  const criterion = (catalog.criteria as JsonRecord[]).find((item) => item.id === operation.criterionId);
  if (!criterion || criterion.evidence !== "approved-probe" || !isRecord(criterion.safeProbe)) {
    fail("probe criterion has no reviewed safe-probe declaration");
  }
  const declaration = criterion.safeProbe;
  if (declaration.network !== "prohibited" || !Array.isArray(declaration.declaredEffects) || declaration.declaredEffects.length !== 0) fail("safe-probe declaration is invalid");
  const maximumTimeout = declaration.maxTimeoutMs;
  const maximumOutput = declaration.maxOutputBytes;
  if (typeof maximumTimeout !== "number" || typeof maximumOutput !== "number") fail("safe-probe declaration is invalid");
  if ((operation.timeoutMs as number) > maximumTimeout || (operation.maxOutputBytes as number) > maximumOutput) {
    fail("probe exceeds the reviewed catalog bounds");
  }
}

export async function createProbeManifest(options: JsonRecord): Promise<JsonRecord> {
  requireKnownKeys(options, ["report", "criterionId", "executable", "args", "cwd", "declaredEffects", "network", "timeoutMs", "maxOutputBytes", "now", "expiresAt"], "probe manifest options");
  const report = options.report;
  validateReadinessReport(report);
  const now = requireTimestamp(options.now, "probe manifest time");
  const expiresAt = requireTimestamp(options.expiresAt, "probe manifest expiry");
  if (Date.parse(expiresAt) <= Date.parse(now)) fail("probe manifest expiry must be in the future");
  const identity = requireRecord(requireRecord(report, "readiness report").identity, "readiness report identity");
  const fingerprint = requireRecord(identity.worktreeFingerprint, "readiness report fingerprint");
  const manifest: JsonRecord = {
    schemaVersion: 1,
    id: "",
    reportId: report.id,
    repository: { root: identity.repositoryRoot, head: identity.head, worktreeFingerprint: fingerprint.digest },
    operation: {
      criterionId: options.criterionId,
      executable: options.executable,
      args: options.args,
      cwd: options.cwd,
      declaredEffects: options.declaredEffects,
      network: options.network,
      timeoutMs: options.timeoutMs,
      maxOutputBytes: options.maxOutputBytes,
    },
    expiresAt,
    oneUse: true,
    approval: null,
  };
  validateOperation(manifest.operation);
  await validateCatalogProbe(manifest.operation as JsonRecord);
  manifest.id = `probe-${hash(stableJson(unsignedManifest(manifest))).slice(0, 32)}`;
  return manifest;
}

export function approveProbeManifest(options: JsonRecord): JsonRecord {
  requireKnownKeys(options, ["manifest", "approvalId", "now"], "probe approval options");
  const manifest = structuredClone(validateManifest(options.manifest, { requireApproval: false }));
  const now = requireTimestamp(options.now, "probe approval time");
  if (Date.parse(manifest.expiresAt as string) <= Date.parse(now)) fail("probe approval cannot approve an expired manifest");
  manifest.approval = {
    id: requireString(options.approvalId, "probe approval id"),
    approvedAt: now,
    manifestDigest: hash(stableJson(unsignedManifest(manifest))),
  };
  return manifest;
}

async function validateExecutable(path: string): Promise<void> {
  const details = await lstat(path);
  if (details.isSymbolicLink() || !details.isFile() || (details.mode & 0o111) === 0) fail("probe executable must be an executable regular file, not a symlink");
  if (await realpath(path) !== path) fail("probe executable path drifted");
}

async function resolveCwd(root: string, relativeCwd: string): Promise<string> {
  const candidate = resolve(root, relativeCwd);
  assertRootContained(root, candidate);
  const resolved = await realpath(candidate);
  if (resolved !== candidate) fail("probe cwd must not traverse a symlink");
  if (!(await stat(resolved)).isDirectory()) fail("probe cwd must be a directory");
  return resolved;
}

function probeEnvironment(): NodeJS.ProcessEnv {
  return {
    CI: "1",
    GIT_TERMINAL_PROMPT: "0",
    GH_PROMPT_DISABLED: "1",
    HOME: "/nonexistent",
    LANG: "C",
    LC_ALL: "C",
    NO_COLOR: "1",
    PAGER: "cat",
    PATH: "/usr/bin:/bin",
    PIP_NO_INPUT: "1",
    npm_config_yes: "true",
  };
}

async function terminateProcessGroup(child: ReturnType<typeof spawn>): Promise<void> {
  if (child.pid === undefined) return;
  const signal = (name: NodeJS.Signals): void => {
    try {
      if (process.platform === "win32") child.kill(name);
      else process.kill(-child.pid!, name);
    } catch {
      // The process exited between observation and cleanup.
    }
  };
  signal("SIGTERM");
  await new Promise((resolve) => setTimeout(resolve, 100));
  signal("SIGKILL");
}

async function runProbe(operation: JsonRecord, cwd: string): Promise<JsonRecord> {
  const outputHash = createHash("sha256");
  let outputBytes = 0;
  let overflow = false;
  let timedOut = false;
  let spawnFailed = false;
  let stopPromise: Promise<void> | null = null;
  const requestStop = (child: ReturnType<typeof spawn>): void => {
    if (stopPromise === null) stopPromise = terminateProcessGroup(child);
  };
  const child = spawn(operation.executable as string, operation.args as string[], {
    cwd,
    detached: process.platform !== "win32",
    env: probeEnvironment(),
    shell: false,
    stdio: ["ignore", "pipe", "pipe"],
    windowsHide: true,
  });
  const appendOutput = (chunk: Buffer): void => {
    outputBytes += chunk.length;
    if (outputBytes <= (operation.maxOutputBytes as number)) outputHash.update(chunk);
    else overflow = true;
    if (overflow) requestStop(child);
  };
  child.stdout.on("data", appendOutput);
  child.stderr.on("data", appendOutput);
  let timeout: NodeJS.Timeout | null = null;
  const completed = await new Promise<{ code: number | null; signal: NodeJS.Signals | null }>((resolve) => {
    child.once("error", () => {
      spawnFailed = true;
      resolve({ code: null, signal: null });
    });
    child.once("close", (code, signal) => resolve({ code, signal }));
    timeout = setTimeout(() => {
      timedOut = true;
      requestStop(child);
    }, operation.timeoutMs as number);
    timeout.unref();
  });
  if (timeout !== null) clearTimeout(timeout);
  if (stopPromise !== null) await stopPromise;
  return {
    exitCode: completed.code,
    signal: completed.signal,
    spawnFailed,
    timedOut,
    overflow,
    output: { bytes: outputBytes, digest: outputHash.digest("hex") },
  };
}

function snapshot(report: JsonRecord): JsonRecord {
  const identity = report.identity as JsonRecord;
  return { head: identity.head, worktreeFingerprint: (identity.worktreeFingerprint as JsonRecord).digest };
}

export async function reserveProbeApproval(options: JsonRecord): Promise<JsonRecord> {
  requireKnownKeys(options, ["root", "manifest", "now"], "probe reservation options");
  const manifest = validateManifest(options.manifest, { requireApproval: true });
  return consumeProbeApproval({
    root: requireString(options.root, "probe reservation root"),
    manifestId: manifest.id,
    approvalId: (manifest.approval as JsonRecord).id,
    now: requireTimestamp(options.now, "probe reservation time"),
  });
}

export async function executeApprovedProbe(options: JsonRecord): Promise<JsonRecord> {
  requireKnownKeys(options, ["root", "manifest", "now"], "probe execution options");
  const now = requireTimestamp(options.now, "probe execution time");
  const manifest = validateManifest(options.manifest, { requireApproval: true });
  if (Date.parse(manifest.expiresAt as string) <= Date.parse(now)) fail("probe approval has expired");
  const root = await realpath(requireString(options.root, "probe root"));
  const repository = manifest.repository as JsonRecord;
  if (root !== repository.root) fail("probe repository root drifted from the approved manifest");
  const beforeReport = await scanReadiness({ root, now });
  const before = snapshot(beforeReport);
  if (before.head !== repository.head || before.worktreeFingerprint !== repository.worktreeFingerprint) fail("probe repository state drifted from the approved manifest");
  const operation = manifest.operation as JsonRecord;
  await validateCatalogProbe(operation);
  await validateExecutable(operation.executable as string);
  const cwd = await resolveCwd(root, operation.cwd as string);
  await reserveProbeApproval({ root, manifest, now });
  const execution = await runProbe(operation, cwd);
  const afterReport = await scanReadiness({ root, now });
  const after = snapshot(afterReport);
  const mutated = before.head !== after.head || before.worktreeFingerprint !== after.worktreeFingerprint;
  const reason = mutated
    ? "The probe changed tracked or relevant untracked repository content; changes were preserved."
    : execution.timedOut
      ? "The probe exceeded its timeout and its process group was terminated."
      : execution.overflow
        ? "The probe exceeded its output bound and its process group was terminated."
        : execution.spawnFailed || execution.exitCode !== 0
          ? "The probe did not complete successfully."
          : "The approved probe completed without observed repository mutation.";
  const outcome = mutated ? "worktree-mutated" : execution.timedOut ? "timeout" : execution.overflow ? "output-overflow" : execution.spawnFailed || execution.exitCode !== 0 ? "execution-failed" : "completed";
  return {
    schemaVersion: 1,
    manifestId: manifest.id,
    approvalId: (manifest.approval as JsonRecord).id,
    status: outcome === "completed" ? "passed" : "unknown",
    complete: outcome === "completed",
    outcome,
    reason,
    command: { executable: operation.executable, cwd: operation.cwd, shell: false },
    before,
    after,
    changesPreserved: mutated,
    exitCode: execution.exitCode,
    signal: execution.signal,
    output: execution.output,
  };
}

export async function probeCli(argv: string[]): Promise<void> {
  let root: string | null = null;
  let manifestPath: string | null = null;
  for (let index = 0; index < argv.length; index += 1) {
    const token = argv[index];
    const value = argv[index + 1];
    if ((token !== "--root" && token !== "--manifest") || typeof value !== "string") fail("usage: readiness-probe.mjs --root <repository> --manifest <absolute-manifest.json>");
    if (token === "--root") root = value;
    else manifestPath = value;
    index += 1;
  }
  if (root === null || manifestPath === null || !isAbsolute(manifestPath)) fail("usage: readiness-probe.mjs --root <repository> --manifest <absolute-manifest.json>");
  const resolvedManifest = await realpath(manifestPath);
  const details = await lstat(resolvedManifest);
  if (details.isSymbolicLink() || !details.isFile() || details.nlink !== 1 || details.size > 1_000_000) fail("probe manifest file is unsafe");
  const manifest = JSON.parse(await readFile(resolvedManifest, "utf8")) as unknown;
  const result = await executeApprovedProbe({ root, manifest, now: new Date().toISOString() });
  process.stdout.write(`${JSON.stringify(result)}\n`);
}
