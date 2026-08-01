---
name: agent-readiness
description: Assess or improve a code repository for coding agents with an evidence-bound, eight-pillar readiness report. Use for repository readiness assessments, bounded repair proposals, or rechecks of a prior local report. Default reporting is static and local; it does not run repository commands, contact remotes, or upload data.
---

# Agent readiness

Use this skill in the repository being assessed. It is repository-wide and independent of any coding-control lifecycle state.

## Modes

1. **`report`** is the default. Discover supported applications, collect static local evidence, bind the report to Git and worktree identity, score the eight pillars, and return prioritized gaps. It may write private state only when `.agent-readiness/` is already safe and Git-ignored.
2. **`fix`** prepares the smallest repair manifest. It does not change files. Each eventual repair needs a one-use, unexpired manifest bound to the report, HEAD, worktree fingerprint, exact paths, preimages, and effects.
3. **`recheck`** refreshes stale or invalidated evidence after approved changes. It rediscovers shared controls and uses a full recheck if invalidation coverage is incomplete.

Run static reporting with:

```bash
node /path/to/agent-readiness/scripts/readiness-scan.mjs --root "$PWD"
```

Add `--write-state` only after confirming that the repository's `.agent-readiness/` path is ignored, untracked, owner-only, and suitable for private reports.

## Report workflow

1. Read repository instructions and inspect the report before proposing a repair.
2. Run `report`. Do not run a repository test, build, linter, formatter, scanner, or deploy command as part of static reporting.
3. Treat `passed`, `failed`, `unknown`, `skipped`, and `stale` as distinct. Do not turn tool discovery, config presence, prose, proposals, a zero-test command, inaccessible controls, or skipped criteria into proof.
4. Before an active probe, show the exact executable, arguments, working directory, empty declared-effects list, network prohibition, timeout, output bound, and approval scope. Create and approve a manifest bound to the report ID, repository root, HEAD, and worktree fingerprint. Run only that exact manifest with a minimal secret-free environment, no shell or prompt, bounded output, process-group cleanup, and before/after worktree comparison. Stop on unexpected mutation, timeout, overflow, or execution failure, preserve changed files, and mark evidence unknown.
5. Keep remote evidence local. Do not run a live GitHub check unless the user gives exact approval for the fixed read-only adapter contract. Never upload a report or repository data by default.
6. For a repair, prepare a bounded manifest first. Revalidate its report ID, commit, fingerprint, preimages, expiry, and scope before each effect. Stop at drift and preserve all existing work.
7. Run `recheck` after approved repair work. Refresh every affected and applicable remote criterion, or leave it stale or unknown. Do not preserve a score without fresh proof.

## Active probe executor

The executor accepts only an approved, absolute-path manifest that validates against [`readiness-probe-manifest.schema.json`](schemas/readiness-probe-manifest.schema.json). It does not use the shell, inherited environment, or live remote access.

```bash
npm run readiness:probe -- --root "$PWD" --manifest /absolute/path/to/approved-probe.json
```

The manifest must remain outside the fingerprinted repository content or under its ignored `.agent-readiness/` directory. The returned result stores only bounded output size and digest, never raw output. See [active-probes.md](references/active-probes.md).

## Repository classes

Version one supports a single JavaScript/TypeScript library, CLI, or service; JavaScript/TypeScript workspaces; Python repositories; and mixed JavaScript/TypeScript plus Python workspaces. Mark other repository types `unsupported`; do not infer a score.

Use [supported-repositories.md](references/supported-repositories.md) for discovery rules.

## Scoring and conventions

Use the eight-pillar rubric in [readiness-rubric.md](references/readiness-rubric.md) and the authoritative catalog in `criteria/readiness-criteria.json`. Validate catalog parity before use:

```bash
npm run readiness:catalog
```

The catalog, not a raw count, governs applicability, prerequisites, invalidation, caps, and remediation classes. Semantic review remains explicit.

For JavaScript or TypeScript repositories, pin a reviewed Controlled Code Standard release and selected profile digests. Inventory every applicable rule as observed mechanical proof, observed review proof, approved deviation, or uncovered. A named profile and a proposed check are context, not proof. Do not weaken existing instructions, security controls, or validation controls.

## References

- [Criteria catalog](references/criteria-catalog.md)
- [Scoring specification](references/scoring-specification.md)
- [Report contract](references/report-contract.md)
- [State layout and migration](references/state-layout-and-migration.md)
- [Remote evidence](references/remote-evidence.md)
- [Fix and recheck](references/fix-and-recheck.md)
- [Active probes](references/active-probes.md)

## Final report

State the assessed repository, report ID, commit and worktree identity, supported type, pillar scores and caps, evidence status for each gap, approved probes or remote reads actually performed, any private-state write, repair authority status, and remaining unknowns. Do not claim readiness until direct evidence supports it.
