import { APPLICATION_TYPES, DEFAULT_CATALOG_PATH, MAX_CATALOG_BYTES, PILLARS, REPORT_SCHEMA_VERSION, assertNoSecretLikeFields, fail, isSafeRelativePath, readBoundedJson, requireKnownKeys, requireRecord, requireString, requireStringArray } from "./readiness-foundation.ts";
import type { JsonRecord } from "./readiness-foundation.ts";

export function validateReadinessCatalog(value: unknown): asserts value is JsonRecord {
  const catalog = requireRecord(value, "criteria catalog");
  requireKnownKeys(catalog, ["$schema", "schemaVersion", "catalogId", "pillars", "criteria"], "criteria catalog");
  if (catalog.schemaVersion !== 1) fail("criteria catalog has an unsupported schema version");
  requireString(catalog.catalogId, "criteria catalog id");
  const pillars = requireStringArray(catalog.pillars, "criteria catalog pillars", { allowEmpty: false });
  if (pillars.length !== PILLARS.length || PILLARS.some((pillar) => !pillars.includes(pillar))) fail("criteria catalog must contain the eight readiness pillars exactly once");
  const criteria = catalog.criteria;
  if (!Array.isArray(criteria) || criteria.length === 0) fail("criteria catalog must contain criteria");
  const ids = new Set<string>();
  for (const item of criteria) {
    const criterion = requireRecord(item, "criterion");
    requireKnownKeys(criterion, ["id", "pillar", "appliesTo", "evidence", "safeProbe", "remote", "invalidationKeys", "dependencies", "remediationClass", "scoreCap"], "criterion");
    const id = requireString(criterion.id, "criterion id");
    if (!/^[a-z][a-z0-9-]*\.[a-z][a-z0-9-]*$/.test(id)) fail(`criterion id is invalid: ${id}`);
    if (ids.has(id)) fail(`duplicate criterion id: ${id}`);
    ids.add(id);
    if (!pillars.includes(requireString(criterion.pillar, `criterion ${id} pillar`))) fail(`criterion ${id} has an invalid pillar`);
    const appliesTo = requireStringArray(criterion.appliesTo, `criterion ${id} appliesTo`, { allowEmpty: false });
    if (appliesTo.some((kind) => !APPLICATION_TYPES.includes(kind as (typeof APPLICATION_TYPES)[number]))) fail(`criterion ${id} has invalid applicability`);
    const evidence = requireString(criterion.evidence, `criterion ${id} evidence`);
    if (evidence === "approved-probe") {
      const probe = requireRecord(criterion.safeProbe, `criterion ${id} safe probe`);
      requireKnownKeys(probe, ["declaredEffects", "network", "maxTimeoutMs", "maxOutputBytes"], `criterion ${id} safe probe`);
      if (!Array.isArray(probe.declaredEffects) || probe.declaredEffects.length !== 0 || probe.network !== "prohibited") fail(`criterion ${id} safe probe must prohibit effects and network access`);
      if (!Number.isInteger(probe.maxTimeoutMs) || (probe.maxTimeoutMs as number) < 50 || (probe.maxTimeoutMs as number) > 30_000) fail(`criterion ${id} safe probe timeout is invalid`);
      if (!Number.isInteger(probe.maxOutputBytes) || (probe.maxOutputBytes as number) < 128 || (probe.maxOutputBytes as number) > 65_536) fail(`criterion ${id} safe probe output bound is invalid`);
    } else if (criterion.safeProbe !== undefined) {
      fail(`criterion ${id} declares a safe probe without approved-probe evidence`);
    }
    requireStringArray(criterion.invalidationKeys, `criterion ${id} invalidation keys`, { allowEmpty: false });
    requireStringArray(criterion.dependencies, `criterion ${id} dependencies`);
    requireString(criterion.remediationClass, `criterion ${id} remediation class`);
    if (criterion.scoreCap !== undefined) {
      const cap = requireRecord(criterion.scoreCap, `criterion ${id} score cap`);
      requireKnownKeys(cap, ["statuses", "maxScore", "reason"], `criterion ${id} score cap`);
      const statuses = requireStringArray(cap.statuses, `criterion ${id} score cap statuses`, { allowEmpty: false });
      if (statuses.some((status) => !["failed", "unknown", "stale"].includes(status))) fail(`criterion ${id} score cap has invalid status`);
      if (!Number.isInteger(cap.maxScore) || (cap.maxScore as number) < 0 || (cap.maxScore as number) > 4) fail(`criterion ${id} score cap is invalid`);
      requireString(cap.reason, `criterion ${id} score cap reason`);
    }
  }
  for (const item of criteria) {
    const criterion = item as JsonRecord;
    for (const dependency of criterion.dependencies as string[]) {
      if (!ids.has(dependency)) fail(`criterion ${criterion.id as string} references missing dependency ${dependency}`);
    }
  }
}

export async function loadReadinessCatalog(path = DEFAULT_CATALOG_PATH): Promise<JsonRecord> {
  const catalog = await readBoundedJson(path, MAX_CATALOG_BYTES, "criteria catalog");
  validateReadinessCatalog(catalog);
  return catalog;
}

export function validateReadinessReport(value: unknown): asserts value is JsonRecord {
  const report = requireRecord(value, "readiness report");
  requireKnownKeys(report, ["schemaVersion", "id", "mode", "generatedAt", "catalog", "support", "applications", "identity", "remote", "probes", "conventions", "criteria", "scores", "actionItems", "provisional"], "readiness report");
  assertNoSecretLikeFields(report, "readiness report");
  if (report.schemaVersion !== REPORT_SCHEMA_VERSION) fail("readiness report has an unsupported schema version");
  if (typeof report.id !== "string" || !/^report-[a-f0-9]{32}$/.test(report.id)) fail("readiness report id is invalid");
  if (report.mode !== "report" && report.mode !== "recheck") fail("readiness report mode is invalid");
  requireString(report.generatedAt, "readiness report generatedAt");
  const support = requireRecord(report.support, "readiness report support");
  requireKnownKeys(support, ["status", "type", "reason"], "readiness report support");
  if (support.status !== "supported" && support.status !== "unsupported") fail("readiness report support status is invalid");
  requireString(support.reason, "readiness report support reason");
  if (!Array.isArray(report.applications) || report.applications.length > 128) fail("readiness report applications are invalid");
  for (const item of report.applications) {
    const application = requireRecord(item, "readiness report application");
    requireKnownKeys(application, ["path", "kind", "languages", "generatedAreas", "deploymentUnits", "sharedControls"], "readiness report application");
    const path = requireString(application.path, "readiness report application path");
    if (path !== "." && !isSafeRelativePath(path)) fail("readiness report application path is unsafe");
    if (!["library", "cli", "service"].includes(requireString(application.kind, "readiness report application kind"))) fail("readiness report application kind is invalid");
    for (const field of ["languages", "generatedAreas", "deploymentUnits", "sharedControls"]) {
      requireStringArray(application[field], `readiness report application ${field}`);
    }
  }
  const identity = requireRecord(report.identity, "readiness report identity");
  requireKnownKeys(identity, ["repositoryRoot", "head", "git", "worktreeFingerprint"], "readiness report identity");
  requireString(identity.repositoryRoot, "readiness report repository root");
  const fingerprint = requireRecord(identity.worktreeFingerprint, "readiness report fingerprint");
  if (fingerprint.algorithm !== "sha256" || typeof fingerprint.digest !== "string" || !/^[a-f0-9]{64}$/.test(fingerprint.digest)) fail("readiness report fingerprint is invalid");
  const remote = requireRecord(report.remote, "readiness report remote");
  requireKnownKeys(remote, ["status", "provider", "repository", "uploaded"], "readiness report remote");
  if (remote.uploaded !== false) fail("readiness reports must never record an upload");
  if (!Array.isArray(report.criteria) || report.criteria.length > 256) fail("readiness report criteria are invalid");
  const ids = new Set<string>();
  for (const item of report.criteria) {
    const criterion = requireRecord(item, "readiness report criterion");
    requireKnownKeys(criterion, ["id", "pillar", "status", "reason", "invalidationKeys"], "readiness report criterion");
    const id = requireString(criterion.id, "readiness report criterion id");
    if (ids.has(id)) fail(`readiness report has duplicate criterion ${id}`);
    ids.add(id);
    if (!["passed", "failed", "unknown", "skipped", "stale"].includes(requireString(criterion.status, "readiness report criterion status"))) fail("readiness report criterion status is invalid");
    const reason = requireString(criterion.reason, "readiness report criterion reason");
    if (["unknown", "skipped", "stale"].includes(criterion.status as string) && reason.trim().length === 0) fail("unknown, skipped, and stale evidence require a reason");
    requireStringArray(criterion.invalidationKeys, "readiness report criterion invalidation keys", { allowEmpty: false });
  }
  if (support.status === "supported" && report.criteria.length === 0) fail("supported report must include criteria");
  if (typeof report.provisional !== "boolean") fail("readiness report provisional is invalid");
}

