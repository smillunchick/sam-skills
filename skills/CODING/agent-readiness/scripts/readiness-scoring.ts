import { realpath, stat } from "node:fs/promises";
import { DEFAULT_CATALOG_PATH, REPORT_SCHEMA_VERSION, fail, hash, isRecord, requireKnownKeys, requireRecord, requireString, stableJson } from "./readiness-foundation.ts";
import type { CriterionStatus, JsonRecord } from "./readiness-foundation.ts";
import { discoverApplications, discoverIdentity } from "./readiness-discovery.ts";
import { loadReadinessCatalog, validateReadinessReport } from "./readiness-validation.ts";

function criterionApplies(criterion: JsonRecord, applications: JsonRecord[], support: JsonRecord): boolean {
  const appliesTo = criterion.appliesTo as string[];
  const supportType = support.type as string | null;
  const logicalType = supportType === "javascript-typescript-monorepo" ? "monorepo" : supportType === "python-repository" ? "python" : supportType === "mixed-js-ts-python-workspace" ? "mixed" : null;
  return (logicalType !== null && appliesTo.includes(logicalType)) || applications.some((application) => appliesTo.includes(application.kind as string));
}

function testFileCount(files: string[]): number {
  return files.filter((path) => /(?:^|\/)(?:test|tests|__tests__|spec)(?:\/|$)|\.(?:test|spec)\.[cm]?[jt]sx?$|_test\.py$/.test(path)).length;
}

function hasRuntimePin(files: string[], applications: JsonRecord[]): boolean {
  if (files.some((path) => [".nvmrc", ".tool-versions", ".node-version", "packageManager"].includes(path))) return true;
  return applications.some((application) => (application.sharedControls as string[]).some((path) => path.endsWith("pyproject.toml")));
}

function isDeclaredCommand(files: string[], applications: JsonRecord[]): boolean {
  return files.some((path) => path === "Makefile" || path === "justfile" || path.endsWith("/package.json")) || applications.length > 0;
}

function normalizedProbe(value: unknown): { approval: string; exitCode: number; testsDiscovered: number } | null {
  if (!isRecord(value)) return null;
  const approval = value.approval;
  const exitCode = value.exitCode;
  const testsDiscovered = value.testsDiscovered;
  if (typeof approval !== "string" || approval.length === 0 || !Number.isInteger(exitCode) || !Number.isInteger(testsDiscovered) || (testsDiscovered as number) < 0) return null;
  return { approval, exitCode: exitCode as number, testsDiscovered: testsDiscovered as number };
}

function conventionStatus(evidence: unknown): { status: CriterionStatus; reason: string; conventions: JsonRecord } {
  if (!isRecord(evidence)) {
    return { status: "unknown", reason: "No reviewed Controlled Code Standard release and complete rule inventory were supplied.", conventions: { releaseDigest: null, profiles: [], ruleInventory: [] } };
  }
  const releaseDigest = evidence.releaseDigest;
  const profiles = evidence.profiles;
  const ruleInventory = evidence.ruleInventory;
  if (typeof releaseDigest !== "string" || !/^[a-f0-9]{64}$/.test(releaseDigest) || !Array.isArray(profiles) || !Array.isArray(ruleInventory)) {
    return { status: "unknown", reason: "Convention evidence is incomplete or not pinned to reviewed sources.", conventions: { releaseDigest: null, profiles: [], ruleInventory: [] } };
  }
  const validRules = ruleInventory.every((rule) => isRecord(rule) && typeof rule.id === "string" && ["observed-mechanical", "observed-review", "approved-deviation", "uncovered"].includes(rule.status as string));
  const unresolved = ruleInventory.some((rule) => isRecord(rule) && rule.status === "uncovered");
  if (!validRules || unresolved || ruleInventory.length === 0) {
    return { status: "failed", reason: "At least one applicable convention rule is uncovered or inventory evidence is incomplete.", conventions: { releaseDigest, profiles, ruleInventory } };
  }
  return { status: "passed", reason: "Every supplied applicable convention rule has reviewed evidence or an approved deviation.", conventions: { releaseDigest, profiles, ruleInventory } };
}

function evaluateCriterion(
  criterion: JsonRecord,
  context: { applications: JsonRecord[]; support: JsonRecord; files: string[]; remote: JsonRecord; probeResults: JsonRecord; conventionEvidence: unknown },
): { result: JsonRecord; probe: JsonRecord | null; conventions: JsonRecord | null } {
  const id = criterion.id as string;
  const base = { id, pillar: criterion.pillar as string, invalidationKeys: criterion.invalidationKeys as string[] };
  if (!criterionApplies(criterion, context.applications, context.support)) {
    return { result: { ...base, status: "skipped", reason: "This criterion applies only to a deployed service; the discovered application type does not require it." }, probe: null, conventions: null };
  }
  if (criterion.remote === true) {
    if (context.remote.status === "not-configured") return { result: { ...base, status: "skipped", reason: "No remote is configured, so this remote-only criterion does not apply." }, probe: null, conventions: null };
    if (context.remote.status === "not-supported") return { result: { ...base, status: "unknown", reason: "The configured remote host is not supported by the version-one GitHub adapter." }, probe: null, conventions: null };
    return { result: { ...base, status: "unknown", reason: "Read-only GitHub evidence requires an exact current approval and has not been collected." }, probe: null, conventions: null };
  }
  if (id === "documentation.readme") {
    const present = context.files.some((path) => /(^|\/)README(?:\.md)?$/i.test(path));
    return { result: { ...base, status: present ? "passed" : "failed", reason: present ? "A repository README is present." : "No repository README was found." }, probe: null, conventions: null };
  }
  if (id === "testing.meaningful-tests") {
    const probe = normalizedProbe(context.probeResults["testing.command-runnability"]);
    const count = testFileCount(context.files);
    const zeroTests = probe?.exitCode === 0 && probe.testsDiscovered === 0;
    const passed = count > 0 && !zeroTests;
    return { result: { ...base, status: passed ? "passed" : "failed", reason: zeroTests ? "The approved test command discovered zero tests, so it cannot prove coverage." : count > 0 ? "Test files were discovered." : "No meaningful test files were discovered." }, probe: null, conventions: null };
  }
  if (id === "testing.command-runnability") {
    const probe = normalizedProbe(context.probeResults[id]);
    if (!probe) return { result: { ...base, status: "unknown", reason: "No exact approval and constrained test-command result were supplied." }, probe: null, conventions: null };
    const status: CriterionStatus = probe.exitCode === 0 ? "passed" : "failed";
    return { result: { ...base, status, reason: status === "passed" ? "An approved test command completed successfully." : "The approved test command failed." }, probe: { criterionId: id, status: status === "passed" ? "passed" : "failed", approval: probe.approval }, conventions: null };
  }
  if (id === "environment.runtime-pin") {
    const present = hasRuntimePin(context.files, context.applications);
    return { result: { ...base, status: present ? "passed" : "failed", reason: present ? "A supported runtime configuration was discovered." : "No supported runtime pin was found." }, probe: null, conventions: null };
  }
  if (id === "build.canonical-command") {
    const declared = isDeclaredCommand(context.files, context.applications);
    return { result: { ...base, status: declared ? "unknown" : "failed", reason: declared ? "A possible build command is declared but has not run under exact approval." : "No canonical build command was discovered." }, probe: null, conventions: null };
  }
  if (id === "code-quality.enforced-checks") {
    const discovered = context.files.some((path) => /(?:eslint|biome|ruff|mypy|tsconfig|pyproject)/.test(path));
    return { result: { ...base, status: discovered ? "unknown" : "failed", reason: discovered ? "A quality tool was discovered, but discovery alone is not proof of enforcement." : "No supported quality configuration was discovered." }, probe: null, conventions: null };
  }
  if (id === "standards.rule-inventory") {
    const convention = conventionStatus(context.conventionEvidence);
    return { result: { ...base, status: convention.status, reason: convention.reason }, probe: null, conventions: convention.conventions };
  }
  return { result: { ...base, status: "unknown", reason: "This criterion requires approved probe or explicit semantic review evidence." }, probe: null, conventions: null };
}

function aggregateScores(catalog: JsonRecord, results: JsonRecord[]): JsonRecord {
  const criteriaById = new Map(results.map((result) => [result.id as string, result]));
  const pillars: JsonRecord = {};
  for (const pillar of catalog.pillars as string[]) {
    const entries = results.filter((result) => result.pillar === pillar && result.status !== "skipped");
    if (entries.length === 0) {
      pillars[pillar] = { score: null, caps: [], evidenceCount: 0 };
      continue;
    }
    const raw = Math.floor(entries.reduce((total, entry) => total + (entry.status === "passed" ? 4 : 0), 0) / entries.length);
    const caps: JsonRecord[] = [];
    let score = raw;
    for (const definition of catalog.criteria as JsonRecord[]) {
      if (definition.pillar !== pillar || !isRecord(definition.scoreCap)) continue;
      const entry = criteriaById.get(definition.id as string);
      const statuses = definition.scoreCap.statuses as string[];
      if (entry && statuses.includes(entry.status as string)) {
        const maxScore = definition.scoreCap.maxScore as number;
        score = Math.min(score, maxScore);
        caps.push({ criterionId: definition.id, maxScore, reason: definition.scoreCap.reason });
      }
    }
    pillars[pillar] = { score, caps, evidenceCount: entries.length };
  }
  const known = Object.values(pillars).map((value) => value as JsonRecord).filter((value) => value.score !== null).map((value) => value.score as number);
  return { pillars, overall: known.length === 0 ? null : Math.floor(known.reduce((total, score) => total + score, 0) / known.length) };
}

function actionItems(catalog: JsonRecord, results: JsonRecord[]): JsonRecord[] {
  const definitions = new Map((catalog.criteria as JsonRecord[]).map((criterion) => [criterion.id as string, criterion]));
  return results.filter((result) => ["failed", "unknown", "stale"].includes(result.status as string)).map((result) => {
    const definition = definitions.get(result.id as string) as JsonRecord;
    return { criterionId: result.id, priority: result.status === "failed" ? "high" : "medium", remediationClass: definition.remediationClass };
  });
}

function reportId(value: JsonRecord): string {
  const material = {
    catalog: value.catalog,
    support: value.support,
    applications: value.applications,
    identity: value.identity,
    criteria: value.criteria,
    conventions: value.conventions,
    generatedAt: value.generatedAt,
  };
  return `report-${hash(stableJson(material)).slice(0, 32)}`;
}

export async function scanReadiness(options: JsonRecord): Promise<JsonRecord> {
  requireKnownKeys(options, ["root", "now", "mode", "catalogPath", "probeResults", "conventionEvidence"], "scan options");
  const requestedRoot = requireString(options.root, "scan root");
  const root = await realpath(requestedRoot);
  const rootDetails = await stat(root);
  if (!rootDetails.isDirectory()) fail("scan root must be a directory");
  const now = options.now === undefined ? new Date().toISOString() : requireString(options.now, "scan time");
  if (Number.isNaN(Date.parse(now))) fail("scan time must be an ISO date-time");
  const mode = options.mode === undefined ? "report" : requireString(options.mode, "scan mode");
  if (mode !== "report" && mode !== "recheck") fail("scan mode must be report or recheck");
  const catalog = await loadReadinessCatalog(options.catalogPath === undefined ? DEFAULT_CATALOG_PATH : requireString(options.catalogPath, "catalog path"));
  const discovered = await discoverApplications(root);
  const identityAndRemote = await discoverIdentity(root);
  const probeResults = options.probeResults === undefined ? {} : requireRecord(options.probeResults, "probe results");
  if (discovered.support.status === "unsupported") {
    const report: JsonRecord = {
      schemaVersion: REPORT_SCHEMA_VERSION,
      id: "",
      mode,
      generatedAt: now,
      catalog: { id: catalog.catalogId, digest: hash(stableJson(catalog)) },
      support: discovered.support,
      applications: discovered.applications,
      identity: identityAndRemote.identity,
      remote: identityAndRemote.remote,
      probes: [],
      conventions: { releaseDigest: null, profiles: [], ruleInventory: [] },
      criteria: [],
      scores: null,
      actionItems: [{ criterionId: "repository.support", priority: "high", remediationClass: "supported-repository" }],
      provisional: (identityAndRemote.identity.git as JsonRecord).dirty === true,
    };
    report.id = reportId(report);
    return report;
  }
  const context = {
    applications: discovered.applications,
    support: discovered.support,
    files: discovered.files,
    remote: identityAndRemote.remote,
    probeResults,
    conventionEvidence: options.conventionEvidence,
  };
  const evaluations = (catalog.criteria as JsonRecord[]).map((criterion) => evaluateCriterion(criterion, context));
  const criteria = evaluations.map((evaluation) => evaluation.result);
  const probes = evaluations.flatMap((evaluation) => evaluation.probe === null ? [] : [evaluation.probe]);
  const conventions = evaluations.find((evaluation) => evaluation.conventions !== null)?.conventions ?? { releaseDigest: null, profiles: [], ruleInventory: [] };
  const report: JsonRecord = {
    schemaVersion: REPORT_SCHEMA_VERSION,
    id: "",
    mode,
    generatedAt: now,
    catalog: { id: catalog.catalogId, digest: hash(stableJson(catalog)) },
    support: discovered.support,
    applications: discovered.applications,
    identity: identityAndRemote.identity,
    remote: identityAndRemote.remote,
    probes,
    conventions,
    criteria,
    scores: aggregateScores(catalog, criteria),
    actionItems: actionItems(catalog, criteria),
    provisional: (identityAndRemote.identity.git as JsonRecord).dirty === true,
  };
  report.id = reportId(report);
  validateReadinessReport(report);
  return report;
}

