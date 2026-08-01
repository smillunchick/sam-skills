# Active probes

Static reporting never starts a repository command. An active probe needs a reviewed catalog `safeProbe` declaration and an exact approved manifest that validates against `schemas/readiness-probe-manifest.schema.json`.

## Manifest contract

A manifest binds one criterion to:

- the report ID, real repository root, HEAD, and worktree fingerprint;
- one absolute executable, fixed argument list, and safe repository-relative working directory;
- an empty declared-effects list and `network: "prohibited"` contract;
- bounded timeout and output values no greater than the catalog declaration;
- an expiry and approval ID whose digest covers the unsigned manifest.

The executor rejects missing approval, altered manifest content, expired approval, non-absolute executables, path escapes, symlinked working directories, repository-root drift, HEAD drift, and fingerprint drift before starting a process.

## Execution contract

The executor starts the exact executable without a shell. It provides only a small fixed environment: `CI=1`, prompts disabled, fixed pager and locale values, a safe `PATH`, and no inherited secrets. It captures neither raw stdout nor raw stderr in its result; the result contains only combined byte count and SHA-256 digest.

On Unix, the process starts in its own process group. Timeout or output overflow sends `SIGTERM` to the group, waits briefly, then sends `SIGKILL`. The executor scans the worktree before and after the process. Any tracked or relevant untracked mutation remains in place and produces `unknown`, not success. Timeout, overflow, spawn error, and non-zero exit also produce incomplete `unknown` evidence.

The contract declares network access prohibited, but it is not an operating-system sandbox. Do not approve a command that could contact a remote. The version-one executor does not run GitHub checks or upload any data.
