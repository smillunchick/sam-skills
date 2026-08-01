import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { chmod, link, lstat, mkdir, mkdtemp, readFile, rm, symlink, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import test from "node:test";

import {
  createRepairManifest,
  importRecognizedLegacyState,
  readReadinessState,
  scanReadiness,
  verifyRepairManifest,
  writeReadinessState,
} from "../scripts/readiness-scan.mjs";
import {
  checkCatalogParity,
  loadReadinessCatalog,
  validateReadinessCatalog,
} from "../scripts/readiness-catalog-check.mjs";
import { validateReadinessReport } from "../scripts/readiness-report-check.mjs";
import {
  createGitHubEvidenceRequest,
  parseGitHubEvidenceResponse,
} from "../scripts/github-evidence.mjs";

const FIXED_TIME = "2026-07-31T00:00:00.000Z";

async function createGitRepository(files) {
  const root = await mkdtemp(join(tmpdir(), "agent-readiness-security-"));
  for (const [relativePath, content] of Object.entries(files)) {
    const path = join(root, relativePath);
    await mkdir(dirname(path), { recursive: true });
    await writeFile(path, content, "utf8");
  }
  execFileSync("git", ["init", "-q"], { cwd: root });
  execFileSync("git", ["config", "user.email", "test@example.invalid"], { cwd: root });
  execFileSync("git", ["config", "user.name", "Readiness test"], { cwd: root });
  execFileSync("git", ["add", "."], { cwd: root });
  execFileSync("git", ["commit", "-qm", "fixture"], { cwd: root });
  return root;
}

test("catalog validation rejects duplicate and incomplete criteria and its human view stays in parity", async () => {
  const catalog = await loadReadinessCatalog();
  assert.doesNotThrow(() => validateReadinessCatalog(catalog));
  const duplicate = structuredClone(catalog);
  duplicate.criteria.push(structuredClone(duplicate.criteria[0]));
  assert.throws(() => validateReadinessCatalog(duplicate), /duplicate criterion id/i);

  const incomplete = structuredClone(catalog);
  delete incomplete.criteria[0].invalidationKeys;
  assert.throws(() => validateReadinessCatalog(incomplete), /invalidation/i);
  await assert.doesNotReject(() => checkCatalogParity());
});

test("report validation rejects secret-like fields and unknown evidence without a reason", async (t) => {
  const root = await createGitRepository({
    "README.md": "# Fixture\n",
    "package.json": JSON.stringify({ name: "fixture" }),
  });
  t.after(() => rm(root, { recursive: true, force: true }));
  const report = await scanReadiness({ root, now: FIXED_TIME });

  const secret = structuredClone(report);
  secret.token = "do-not-store";
  assert.throws(() => validateReadinessReport(secret), /unexpected field|secret-like/i);

  const unknownWithoutReason = structuredClone(report);
  unknownWithoutReason.criteria[0] = {
    ...unknownWithoutReason.criteria[0],
    status: "unknown",
    reason: "",
  };
  assert.throws(() => validateReadinessReport(unknownWithoutReason), /reason/i);

  const missingApplicationMapping = structuredClone(report);
  missingApplicationMapping.applications[0] = {};
  assert.throws(() => validateReadinessReport(missingApplicationMapping), /application/i);
});

test("local state requires an ignored, untracked, owner-only regular directory and writes immutable reports", async (t) => {
  const root = await createGitRepository({
    ".gitignore": ".agent-readiness/\n",
    "README.md": "# Fixture\n",
    "package.json": JSON.stringify({ name: "fixture" }),
  });
  t.after(() => rm(root, { recursive: true, force: true }));

  const report = await scanReadiness({ root, now: FIXED_TIME });
  const stored = await writeReadinessState({ root, report });
  const directory = await lstat(join(root, ".agent-readiness"));
  const reportFile = await lstat(stored.reportPath);
  assert.equal(directory.isDirectory(), true);
  assert.equal(directory.mode & 0o077, 0);
  assert.equal(reportFile.mode & 0o077, 0);
  const state = await readReadinessState({ root });
  assert.equal(state.latestReportId, report.id);
  assert.equal(JSON.parse(await readFile(stored.reportPath, "utf8")).id, report.id);

  await assert.rejects(writeReadinessState({ root, report }), /immutable|already exists/i);
  await writeFile(join(root, ".agent-readiness", "latest-v99.json"), "{}\n", "utf8");
  const laterReport = await scanReadiness({ root, now: "2026-07-31T00:01:00.000Z" });
  await assert.rejects(writeReadinessState({ root, report: laterReport }), /unknown version/i);
});

test("recognized legacy state imports one way without rewriting the human files", async (t) => {
  const root = await createGitRepository({
    ".gitignore": ".agent-readiness/\n",
    "README.md": "# Fixture\n",
    "package.json": JSON.stringify({ name: "fixture" }),
  });
  t.after(() => rm(root, { recursive: true, force: true }));
  const state = join(root, ".agent-readiness");
  await mkdir(state, { mode: 0o700 });
  await chmod(state, 0o700);
  for (const name of ["scorecard.md", "roadmap.md", "baseline.md", "journal.md"]) {
    const path = join(state, name);
    await writeFile(path, `legacy ${name}\n`, "utf8");
    await chmod(path, 0o600);
  }

  const imported = await importRecognizedLegacyState({ root });
  assert.equal(imported.imported, true);
  assert.equal(imported.sources.length, 4);
  assert.equal(await readFile(join(state, "scorecard.md"), "utf8"), "legacy scorecard.md\n");
  assert.doesNotMatch(await readFile(imported.importPath, "utf8"), /legacy scorecard\.md\n/);
});

test("unsafe state paths, links, tracked state, and unsafe permissions are rejected before a write", async (t) => {
  const linkedRoot = await createGitRepository({
    ".gitignore": ".agent-readiness/\n",
    "README.md": "# Fixture\n",
    "package.json": JSON.stringify({ name: "fixture" }),
  });
  const trackedRoot = await createGitRepository({
    "README.md": "# Fixture\n",
    "package.json": JSON.stringify({ name: "fixture" }),
    ".agent-readiness/owned.txt": "tracked\n",
  });
  t.after(() => Promise.all([linkedRoot, trackedRoot].map((root) => rm(root, { recursive: true, force: true }))));

  const linkedReport = await scanReadiness({ root: linkedRoot, now: FIXED_TIME });
  await symlink("/tmp", join(linkedRoot, ".agent-readiness"));
  await assert.rejects(writeReadinessState({ root: linkedRoot, report: linkedReport }), /symlink|regular directory/i);

  const trackedReport = await scanReadiness({ root: trackedRoot, now: FIXED_TIME });
  await assert.rejects(writeReadinessState({ root: trackedRoot, report: trackedReport }), /ignored|tracked/i);

  const unsafeRoot = await createGitRepository({
    ".gitignore": ".agent-readiness/\n",
    "README.md": "# Fixture\n",
    "package.json": JSON.stringify({ name: "fixture" }),
  });
  const permissionRoot = await createGitRepository({
    ".gitignore": ".agent-readiness/\n",
    "README.md": "# Fixture\n",
    "package.json": JSON.stringify({ name: "fixture" }),
  });
  const hardLinkRoot = await createGitRepository({
    ".gitignore": ".agent-readiness/\n",
    "README.md": "# Fixture\n",
    "package.json": JSON.stringify({ name: "fixture" }),
  });
  t.after(() => Promise.all([unsafeRoot, permissionRoot, hardLinkRoot].map((root) => rm(root, { recursive: true, force: true }))));
  const unsafeReport = await scanReadiness({ root: unsafeRoot, now: FIXED_TIME });
  await writeFile(join(unsafeRoot, ".agent-readiness"), "not a directory\n");
  await assert.rejects(writeReadinessState({ root: unsafeRoot, report: unsafeReport }), /regular directory/i);

  const permissionReport = await scanReadiness({ root: permissionRoot, now: FIXED_TIME });
  await mkdir(join(permissionRoot, ".agent-readiness"), { mode: 0o700 });
  await chmod(join(permissionRoot, ".agent-readiness"), 0o755);
  await assert.rejects(writeReadinessState({ root: permissionRoot, report: permissionReport }), /owner-only/i);

  const hardLinkReport = await scanReadiness({ root: hardLinkRoot, now: FIXED_TIME });
  await mkdir(join(hardLinkRoot, ".agent-readiness"), { mode: 0o700 });
  await chmod(join(hardLinkRoot, ".agent-readiness"), 0o700);
  await link(join(hardLinkRoot, "README.md"), join(hardLinkRoot, ".agent-readiness", "latest-v1.json"));
  await assert.rejects(writeReadinessState({ root: hardLinkRoot, report: hardLinkReport }), /non-linked regular file/i);
});

test("repair manifests are one-use, fingerprint-bound plans and stale worktrees receive no effect", async (t) => {
  const root = await createGitRepository({
    "README.md": "# Fixture\n",
    "package.json": JSON.stringify({ name: "fixture" }),
    "src/index.js": "export const value = 1;\n",
  });
  t.after(() => rm(root, { recursive: true, force: true }));

  const report = await scanReadiness({ root, now: FIXED_TIME });
  const manifest = createRepairManifest({
    report,
    now: FIXED_TIME,
    expiresAt: "2026-08-01T00:00:00.000Z",
    operations: [{ path: "README.md", preimage: report.identity.worktreeFingerprint.digest, operation: "document" }],
  });
  assert.equal(manifest.oneUse, true);
  assert.equal((await verifyRepairManifest({ root, manifest, now: FIXED_TIME })).valid, true);
  assert.throws(
    () => createRepairManifest({ report, now: FIXED_TIME, expiresAt: "2026-08-01T00:00:00.000Z", operations: [{ path: "../escape", preimage: report.identity.worktreeFingerprint.digest, operation: "document" }] }),
    /unsafe path/i,
  );

  await writeFile(join(root, "src/index.js"), "export const value = 2;\n");
  const stale = await verifyRepairManifest({ root, manifest, now: FIXED_TIME });
  assert.equal(stale.valid, false);
  assert.match(stale.reason, /fingerprint|drift/i);
  assert.equal(manifest.effectsApplied, 0);
});

test("GitHub contract rejects untrusted execution and response shapes without uploading or shell evaluation", () => {
  const request = createGitHubEvidenceRequest({
    executable: "/usr/bin/gh",
    host: "github.com",
    owner: "octo-org",
    repository: "readiness-fixture",
    approval: "remote-approval-1",
  });
  assert.equal(request.method, "GET");
  assert.equal(request.shell, false);
  assert.equal(request.uploaded, false);
  assert.deepEqual(request.environment, {
    GH_PAGER: "cat",
    GH_PROMPT_DISABLED: "1",
    NO_COLOR: "1",
    PAGER: "cat",
  });
  assert.throws(
    () => createGitHubEvidenceRequest({ ...request, executable: "gh" }),
    /trusted executable/i,
  );
  assert.throws(
    () => createGitHubEvidenceRequest({ ...request, host: "github.com.evil.invalid" }),
    /host/i,
  );
  assert.throws(
    () => parseGitHubEvidenceResponse({ endpoint: request.endpoint, body: '{"token":"secret"}' }),
    /allowlisted|sensitive/i,
  );
  assert.throws(
    () => parseGitHubEvidenceResponse({ endpoint: request.endpoint, body: "x".repeat(70_000) }),
    /bounded/i,
  );
});
