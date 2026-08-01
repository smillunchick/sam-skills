import { fail, requireKnownKeys, requireRecord, requireString, isSafeRelativePath, hash, stableJson } from "./readiness-foundation.ts";
import type { JsonRecord } from "./readiness-foundation.ts";
import { validateReadinessReport } from "./readiness-validation.ts";
import { scanReadiness } from "./readiness-scoring.ts";
import { writeReadinessState } from "./readiness-state.ts";

export function createRepairManifest(options: JsonRecord): JsonRecord {
  requireKnownKeys(options, ["report", "now", "expiresAt", "operations"], "repair manifest options");
  const report = options.report;
  validateReadinessReport(report);
  const now = requireString(options.now, "repair manifest now");
  const expiresAt = requireString(options.expiresAt, "repair manifest expiry");
  if (Date.parse(expiresAt) <= Date.parse(now)) fail("repair manifest expiry must be in the future");
  if (!Array.isArray(options.operations) || options.operations.length === 0 || options.operations.length > 32) fail("repair manifest must contain bounded operations");
  const operations = options.operations.map((item, index) => {
    const operation = requireRecord(item, `repair operation ${index}`);
    requireKnownKeys(operation, ["path", "preimage", "operation"], `repair operation ${index}`);
    const path = requireString(operation.path, `repair operation ${index} path`);
    if (!isSafeRelativePath(path)) fail("repair manifest contains an unsafe path");
    const preimage = requireString(operation.preimage, `repair operation ${index} preimage`);
    if (!/^[a-f0-9]{64}$/.test(preimage)) fail("repair manifest preimage must be a SHA-256 digest");
    const name = requireString(operation.operation, `repair operation ${index} operation`);
    if (!["document", "add-check", "add-test", "add-instruction"].includes(name)) fail("repair manifest operation is not allowed");
    return { path, preimage, operation: name };
  });
  return {
    schemaVersion: 1,
    id: `repair-${hash(stableJson({ report: report.id, operations, expiresAt })).slice(0, 32)}`,
    reportId: report.id,
    head: (report.identity as JsonRecord).head,
    worktreeFingerprint: ((report.identity as JsonRecord).worktreeFingerprint as JsonRecord).digest,
    expiresAt,
    oneUse: true,
    operations,
    prohibitedEffects: ["dependency-install", "ci-change", "public-interface", "migration", "deployment", "network", "remote-setting"],
    effectsApplied: 0,
  };
}

export async function verifyRepairManifest(options: JsonRecord): Promise<JsonRecord> {
  requireKnownKeys(options, ["root", "manifest", "now"], "repair verification options");
  const manifest = requireRecord(options.manifest, "repair manifest");
  const now = requireString(options.now, "repair verification now");
  if (manifest.oneUse !== true || manifest.effectsApplied !== 0) return { valid: false, reason: "Repair approval is already used or malformed." };
  if (typeof manifest.expiresAt !== "string" || Date.parse(manifest.expiresAt) <= Date.parse(now)) return { valid: false, reason: "Repair approval has expired." };
  const current = await scanReadiness({ root: requireString(options.root, "repair verification root"), now });
  const currentFingerprint = ((current.identity as JsonRecord).worktreeFingerprint as JsonRecord).digest;
  if (currentFingerprint !== manifest.worktreeFingerprint) return { valid: false, reason: "Repository fingerprint drift invalidated the repair approval." };
  if ((current.identity as JsonRecord).head !== manifest.head) return { valid: false, reason: "HEAD drift invalidated the repair approval." };
  return { valid: true, reason: "Repair manifest remains bound to the current report identity." };
}

export async function recheckReadiness(options: JsonRecord): Promise<JsonRecord> {
  requireKnownKeys(options, ["root", "previousReport", "now", "catalogPath", "probeResults", "conventionEvidence"], "recheck options");
  const previous = options.previousReport;
  validateReadinessReport(previous);
  const report = await scanReadiness({
    root: options.root,
    now: options.now,
    mode: "recheck",
    catalogPath: options.catalogPath,
    probeResults: options.probeResults,
    conventionEvidence: options.conventionEvidence,
  });
  const previousFingerprint = ((previous.identity as JsonRecord).worktreeFingerprint as JsonRecord).digest;
  const currentFingerprint = ((report.identity as JsonRecord).worktreeFingerprint as JsonRecord).digest;
  const catalogChanged = ((previous.catalog as JsonRecord).digest !== (report.catalog as JsonRecord).digest);
  return {
    previousEvidenceStale: previousFingerprint !== currentFingerprint || catalogChanged,
    scope: catalogChanged ? "full" : previousFingerprint === currentFingerprint ? "unchanged" : "affected",
    report,
  };
}

export async function scanCli(argv: string[]): Promise<void> {
  const options: JsonRecord = { root: process.cwd(), mode: "report" };
  let writeState = false;
  for (let index = 0; index < argv.length; index += 1) {
    const token = argv[index];
    if (token === "--root" || token === "--mode") {
      const value = argv[index + 1];
      if (typeof value !== "string") fail(`${token} requires a value`);
      options[token === "--root" ? "root" : "mode"] = value;
      index += 1;
    } else if (token === "--write-state") {
      writeState = true;
    } else {
      fail(`unknown scanner argument: ${token}`);
    }
  }
  const report = await scanReadiness(options);
  if (writeState) await writeReadinessState({ root: options.root, report });
  process.stdout.write(`${JSON.stringify(report, null, 2)}\n`);
}
