import assert from "node:assert/strict";
import { execFileSync, spawnSync } from "node:child_process";
import { mkdir, mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import test from "node:test";

import { scanReadiness } from "../scripts/readiness-scan.mjs";
import {
  approveProbeManifest,
  createProbeManifest,
  executeApprovedProbe,
  reserveProbeApproval,
} from "../scripts/readiness-probe.mjs";

const FIXED_TIME = "2026-07-31T00:00:00.000Z";
const PROBE_CLI = new URL("../scripts/readiness-probe.mjs", import.meta.url);

async function createGitRepository(files = {}) {
  const root = await mkdtemp(join(tmpdir(), "agent-readiness-probe-"));
  const allFiles = {
    ".gitignore": ".agent-readiness/\n",
    "README.md": "# Fixture\n",
    "package.json": JSON.stringify({ name: "probe-fixture" }),
    "src/index.js": "export const value = 1;\n",
    ...files,
  };
  for (const [relativePath, content] of Object.entries(allFiles)) {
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

async function approvedManifest(root, { args, timeoutMs = 1_000, maxOutputBytes = 4_096, cwd = "." } = {}) {
  const report = await scanReadiness({ root, now: FIXED_TIME });
  const manifest = await createProbeManifest({
    report,
    criterionId: "testing.command-runnability",
    executable: process.execPath,
    args: args ?? ["-e", "process.stdout.write('ready')"],
    cwd,
    declaredEffects: [],
    network: "prohibited",
    timeoutMs,
    maxOutputBytes,
    now: FIXED_TIME,
    expiresAt: "2030-08-01T00:00:00.000Z",
  });
  return approveProbeManifest({ manifest, approvalId: "approval-probe-1", now: FIXED_TIME });
}

async function wait(milliseconds) {
  await new Promise((resolve) => setTimeout(resolve, milliseconds));
}

test("approved manifest runs the exact absolute command without a shell and the CLI returns bounded proof", async (t) => {
  const root = await createGitRepository();
  t.after(() => rm(root, { recursive: true, force: true }));
  const manifest = await approvedManifest(root);

  const result = await executeApprovedProbe({ root, manifest, now: FIXED_TIME });
  assert.equal(result.status, "passed");
  assert.equal(result.outcome, "completed");
  assert.equal(result.command.shell, false);
  assert.equal(result.output.bytes, 5);
  assert.equal("stdout" in result, false);

  const manifestDirectory = await mkdtemp(join(tmpdir(), "agent-readiness-manifest-"));
  t.after(() => rm(manifestDirectory, { recursive: true, force: true }));
  const cliManifest = await approvedManifest(root, { args: ["-e", "process.stdout.write('cli')"] });
  const manifestPath = join(manifestDirectory, "probe-manifest.json");
  await writeFile(manifestPath, `${JSON.stringify(cliManifest)}\n`, "utf8");
  const stdout = execFileSync(process.execPath, [PROBE_CLI.pathname, "--root", root, "--manifest", manifestPath], { encoding: "utf8" });
  const cliResult = JSON.parse(stdout);
  assert.equal(cliResult.status, "passed");
});

test("consumed probe approvals reject replay across processes and remain consumed after a pre-spawn crash boundary", async (t) => {
  const root = await createGitRepository();
  const manifest = await approvedManifest(root);
  const directory = await mkdtemp(join(tmpdir(), "agent-readiness-replay-"));
  const manifestPath = join(directory, "approved.json");
  await writeFile(manifestPath, `${JSON.stringify(manifest)}\n`, "utf8");
  t.after(() => Promise.all([rm(root, { recursive: true, force: true }), rm(directory, { recursive: true, force: true })]));

  execFileSync(process.execPath, [PROBE_CLI.pathname, "--root", root, "--manifest", manifestPath], { encoding: "utf8" });
  const replay = spawnSync(process.execPath, [PROBE_CLI.pathname, "--root", root, "--manifest", manifestPath], { encoding: "utf8" });
  assert.notEqual(replay.status, 0);
  assert.match(replay.stderr, /consumed|replay/i);

  const crashManifest = await approvedManifest(root, { args: ["-e", "process.stdout.write('crash')"] });
  await reserveProbeApproval({ root, manifest: crashManifest, now: FIXED_TIME });
  await assert.rejects(executeApprovedProbe({ root, manifest: crashManifest, now: FIXED_TIME }), /consumed|replay/i);
});

test("executor rejects a missing approval, root drift, unsafe cwd, and non-absolute executable", async (t) => {
  const root = await createGitRepository();
  const otherRoot = await createGitRepository();
  t.after(() => Promise.all([root, otherRoot].map((path) => rm(path, { recursive: true, force: true }))));
  const report = await scanReadiness({ root, now: FIXED_TIME });
  const unsigned = await createProbeManifest({
    report,
    criterionId: "testing.command-runnability",
    executable: process.execPath,
    args: ["-e", "process.exit(0)"],
    cwd: ".",
    declaredEffects: [],
    network: "prohibited",
    timeoutMs: 1_000,
    maxOutputBytes: 4_096,
    now: FIXED_TIME,
    expiresAt: "2030-08-01T00:00:00.000Z",
  });

  await assert.rejects(executeApprovedProbe({ root, manifest: unsigned, now: FIXED_TIME }), /approval/i);
  const approved = approveProbeManifest({ manifest: unsigned, approvalId: "approval-probe-2", now: FIXED_TIME });
  await assert.rejects(executeApprovedProbe({ root: otherRoot, manifest: approved, now: FIXED_TIME }), /repository root|drift/i);
  await assert.rejects(createProbeManifest({
    report,
    criterionId: "testing.command-runnability",
    executable: "node",
    args: ["-e", "process.exit(0)"],
    cwd: ".",
    declaredEffects: [],
    network: "prohibited",
    timeoutMs: 1_000,
    maxOutputBytes: 4_096,
    now: FIXED_TIME,
    expiresAt: "2030-08-01T00:00:00.000Z",
  }), /executable.*absolute/i);
  const unsafeCwd = structuredClone(approved);
  unsafeCwd.operation.cwd = "../escape";
  await assert.rejects(executeApprovedProbe({ root, manifest: unsafeCwd, now: FIXED_TIME }), /cwd|path/i);
});

test("probe environment excludes inherited secrets and disables interactive prompts", async (t) => {
  const root = await createGitRepository();
  t.after(() => rm(root, { recursive: true, force: true }));
  const originalSecret = process.env.TEST_PROBE_SECRET;
  process.env.TEST_PROBE_SECRET = "must-not-reach-probe";
  t.after(() => {
    if (originalSecret === undefined) delete process.env.TEST_PROBE_SECRET;
    else process.env.TEST_PROBE_SECRET = originalSecret;
  });
  const manifest = await approvedManifest(root, {
    args: ["-e", "const name = Buffer.from('VEVTVF9QUk9CRV9TRUNSRVQ=', 'base64').toString(); if (process.env[name] !== undefined || process.env.GIT_TERMINAL_PROMPT !== '0' || process.env.CI !== '1') process.exit(19)"],
  });

  const result = await executeApprovedProbe({ root, manifest, now: FIXED_TIME });
  assert.equal(result.status, "passed");
});

test("timeout ends the spawned process group and returns incomplete evidence", async (t) => {
  const root = await createGitRepository({ ".gitignore": ".agent-readiness/\n" });
  let childPid = null;
  t.after(async () => {
    if (childPid !== null) {
      try { process.kill(childPid, "SIGKILL"); } catch { /* already cleaned */ }
    }
    await rm(root, { recursive: true, force: true });
  });
  const code = [
    "const { spawn } = require('node:child_process');",
    "const { mkdirSync, writeFileSync } = require('node:fs');",
    "const child = spawn(process.execPath, ['-e', 'setInterval(() => {}, 1000)']);",
    "mkdirSync('.agent-readiness', { recursive: true }); writeFileSync('.agent-readiness/child.pid', String(child.pid));",
    "setInterval(() => {}, 1000);"
  ].join("");
  const manifest = await approvedManifest(root, { args: ["-e", code], timeoutMs: 100 });

  const result = await executeApprovedProbe({ root, manifest, now: FIXED_TIME });
  assert.equal(result.status, "unknown");
  assert.equal(result.outcome, "timeout");
  childPid = Number.parseInt(await readFile(join(root, ".agent-readiness", "child.pid"), "utf8"), 10);
  await wait(150);
  assert.throws(() => process.kill(childPid, 0), { code: "ESRCH" });
});

test("output overflow and tracked or relevant untracked mutations preserve files and return unknown evidence", async (t) => {
  const overflowRoot = await createGitRepository();
  const trackedRoot = await createGitRepository();
  const untrackedRoot = await createGitRepository();
  t.after(() => Promise.all([overflowRoot, trackedRoot, untrackedRoot].map((path) => rm(path, { recursive: true, force: true }))));

  const overflow = await executeApprovedProbe({
    root: overflowRoot,
    manifest: await approvedManifest(overflowRoot, { args: ["-e", "process.stdout.write('x'.repeat(1024))"], maxOutputBytes: 128 }),
    now: FIXED_TIME,
  });
  assert.equal(overflow.status, "unknown");
  assert.equal(overflow.outcome, "output-overflow");

  const tracked = await executeApprovedProbe({
    root: trackedRoot,
    manifest: await approvedManifest(trackedRoot, { args: ["-e", "require('node:fs').writeFileSync('src/index.js', 'changed\\n')"] }),
    now: FIXED_TIME,
  });
  assert.equal(tracked.status, "unknown");
  assert.equal(tracked.outcome, "worktree-mutated");
  assert.equal(await readFile(join(trackedRoot, "src/index.js"), "utf8"), "changed\n");

  const untracked = await executeApprovedProbe({
    root: untrackedRoot,
    manifest: await approvedManifest(untrackedRoot, { args: ["-e", "require('node:fs').writeFileSync('relevant-untracked.txt', 'preserved\\n')"] }),
    now: FIXED_TIME,
  });
  assert.equal(untracked.status, "unknown");
  assert.equal(untracked.outcome, "worktree-mutated");
  assert.equal(await readFile(join(untrackedRoot, "relevant-untracked.txt"), "utf8"), "preserved\n");
});
