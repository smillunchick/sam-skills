import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { mkdir, mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import test from "node:test";

import {
  recheckReadiness,
  scanReadiness,
} from "../scripts/readiness-scan.mjs";
import { validateReadinessReport } from "../scripts/readiness-report-check.mjs";

const FIXED_TIME = "2026-07-31T00:00:00.000Z";

async function createGitRepository(files, { remote } = {}) {
  const root = await mkdtemp(join(tmpdir(), "agent-readiness-scan-"));
  for (const [relativePath, content] of Object.entries(files)) {
    const path = join(root, relativePath);
    await mkdir(dirname(path), { recursive: true });
    await writeFile(path, content, "utf8");
  }

  execFileSync("git", ["init", "-q"], { cwd: root });
  execFileSync("git", ["config", "user.email", "test@example.invalid"], { cwd: root });
  execFileSync("git", ["config", "user.name", "Readiness test"], { cwd: root });
  if (remote) {
    execFileSync("git", ["remote", "add", "origin", remote], { cwd: root });
  }
  execFileSync("git", ["add", "."], { cwd: root });
  execFileSync("git", ["commit", "-qm", "fixture"], { cwd: root });
  return root;
}

function criterion(report, id) {
  const found = report.criteria.find((item) => item.id === id);
  assert.ok(found, `expected criterion ${id}`);
  return found;
}

test("report performs static JavaScript library assessment without running a repository test command", async (t) => {
  const root = await createGitRepository({
    "README.md": "# Fixture\n",
    "package.json": JSON.stringify({
      name: "fixture-library",
      scripts: {
        test: "node -e \"require('node:fs').writeFileSync('probe-ran', 'yes')\"",
      },
    }),
    "src/index.js": "export const answer = 42;\n",
  });
  t.after(() => rm(root, { recursive: true, force: true }));

  const report = await scanReadiness({ root, now: FIXED_TIME });

  assert.equal(report.mode, "report");
  assert.equal(report.support.status, "supported");
  assert.equal(report.applications[0].kind, "library");
  assert.equal(report.identity.git.dirty, false);
  assert.equal(report.identity.head.length, 40);
  assert.equal(report.identity.worktreeFingerprint.algorithm, "sha256");
  assert.equal(report.probes.length, 0);
  await assert.rejects(readFile(join(root, "probe-ran"), "utf8"), { code: "ENOENT" });
  assert.equal(criterion(report, "testing.command-runnability").status, "unknown");
  assert.ok(report.actionItems.length > 0);
  assert.doesNotThrow(() => validateReadinessReport(report));

  await writeFile(join(root, "src/index.js"), "export const answer = 43;\n");
  const dirtyReport = await scanReadiness({ root, now: FIXED_TIME });
  assert.equal(dirtyReport.identity.git.dirty, true);
  assert.equal(dirtyReport.provisional, true);
  assert.notEqual(
    dirtyReport.identity.worktreeFingerprint.digest,
    report.identity.worktreeFingerprint.digest,
  );
});

test("repository-type applicability skips service controls for libraries and selects them for services", async (t) => {
  const library = await createGitRepository({
    "README.md": "# Library\n",
    "package.json": JSON.stringify({ name: "library" }),
    "src/index.ts": "export const library = true;\n",
  });
  const service = await createGitRepository({
    "README.md": "# Service\n",
    "package.json": JSON.stringify({ name: "service", scripts: { start: "node server.js" } }),
    "server.js": "console.log('service');\n",
    Dockerfile: "FROM node:22\n",
  });
  t.after(() => Promise.all([library, service].map((root) => rm(root, { recursive: true, force: true }))));

  const libraryReport = await scanReadiness({ root: library, now: FIXED_TIME });
  const serviceReport = await scanReadiness({ root: service, now: FIXED_TIME });

  for (const id of [
    "observability.production-signals",
    "security.dast",
    "build.rollout-control",
    "security.service-health",
  ]) {
    const skipped = criterion(libraryReport, id);
    assert.equal(skipped.status, "skipped");
    assert.match(skipped.reason, /service/i);
    assert.notEqual(criterion(serviceReport, id).status, "skipped");
  }
});

test("maps qualified monorepos, Python, and mixed workspaces without guessing unsupported repositories", async (t) => {
  const monorepo = await createGitRepository({
    "README.md": "# Mono\n",
    "package.json": JSON.stringify({ name: "mono", workspaces: ["packages/*"] }),
    "packages/a/package.json": JSON.stringify({ name: "a" }),
    "packages/b/package.json": JSON.stringify({ name: "b", bin: "cli.js" }),
    "packages/b/cli.js": "console.log('cli');\n",
  });
  const python = await createGitRepository({
    "README.md": "# Python\n",
    "pyproject.toml": "[project]\nname = 'fixture'\n",
    "src/fixture.py": "VALUE = 1\n",
  });
  const mixed = await createGitRepository({
    "README.md": "# Mixed\n",
    "package.json": JSON.stringify({ name: "mixed" }),
    "pyproject.toml": "[project]\nname = 'mixed'\n",
    "src/main.ts": "export const value = 1;\n",
    "src/worker.py": "VALUE = 1\n",
  });
  const unsupported = await createGitRepository({
    "README.md": "# Rust only\n",
    "Cargo.toml": "[package]\nname = 'fixture'\nversion = '0.1.0'\n",
  });
  t.after(() => Promise.all([monorepo, python, mixed, unsupported].map((root) => rm(root, { recursive: true, force: true }))));

  const monorepoReport = await scanReadiness({ root: monorepo, now: FIXED_TIME });
  const pythonReport = await scanReadiness({ root: python, now: FIXED_TIME });
  const mixedReport = await scanReadiness({ root: mixed, now: FIXED_TIME });
  const unsupportedReport = await scanReadiness({ root: unsupported, now: FIXED_TIME });

  assert.equal(monorepoReport.support.type, "javascript-typescript-monorepo");
  assert.equal(monorepoReport.applications.length, 3);
  assert.equal(pythonReport.support.type, "python-repository");
  assert.equal(mixedReport.support.type, "mixed-js-ts-python-workspace");
  assert.equal(unsupportedReport.support.status, "unsupported");
  assert.equal(unsupportedReport.scores, null);
  assert.match(unsupportedReport.support.reason, /unsupported/i);
});

test("a zero-test successful probe proves runnability only and caps testing readiness", async (t) => {
  const root = await createGitRepository({
    "README.md": "# Fixture\n",
    "package.json": JSON.stringify({ name: "zero-tests", scripts: { test: "exit 0" } }),
    "src/index.js": "export const value = 1;\n",
  });
  t.after(() => rm(root, { recursive: true, force: true }));

  const report = await scanReadiness({
    root,
    now: FIXED_TIME,
    probeResults: {
      "testing.command-runnability": {
        approval: "test-approval-1",
        exitCode: 0,
        testsDiscovered: 0,
      },
    },
  });

  assert.equal(criterion(report, "testing.command-runnability").status, "passed");
  assert.equal(criterion(report, "testing.meaningful-tests").status, "failed");
  assert.ok(report.scores.pillars.testing.score <= 1);
  assert.ok(report.scores.pillars.testing.caps.some((cap) => /zero tests/i.test(cap.reason)));
});

test("remote evidence remains local: absent remote skips, configured remote is unknown, and stale reports recheck", async (t) => {
  const noRemote = await createGitRepository({
    "README.md": "# No remote\n",
    "package.json": JSON.stringify({ name: "no-remote" }),
  });
  const configuredRemote = await createGitRepository(
    {
      "README.md": "# Configured remote\n",
      "package.json": JSON.stringify({ name: "remote" }),
      "src/index.js": "export const value = 1;\n",
    },
    { remote: "git@github.com:octo-org/readiness-fixture.git" },
  );
  t.after(() => Promise.all([noRemote, configuredRemote].map((root) => rm(root, { recursive: true, force: true }))));

  const noRemoteReport = await scanReadiness({ root: noRemote, now: FIXED_TIME });
  const configuredReport = await scanReadiness({ root: configuredRemote, now: FIXED_TIME });

  assert.equal(criterion(noRemoteReport, "security.remote-branch-protection").status, "skipped");
  assert.equal(criterion(configuredReport, "security.remote-branch-protection").status, "unknown");
  assert.equal(configuredReport.remote.status, "approval-required");
  assert.equal(configuredReport.remote.uploaded, false);
  assert.ok(configuredReport.scores.pillars.security.caps.some((cap) => cap.criterionId === "security.remote-branch-protection"));

  await writeFile(join(configuredRemote, "src/index.js"), "export const value = 2;\n");
  const recheck = await recheckReadiness({
    root: configuredRemote,
    previousReport: configuredReport,
    now: FIXED_TIME,
  });
  assert.equal(recheck.previousEvidenceStale, true);
  assert.equal(recheck.report.provisional, true);
  assert.equal(recheck.report.remote.status, "approval-required");
});
