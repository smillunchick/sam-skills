# State layout and migration

Reports stay local. State exists only at the assessed repository root:

```text
.agent-readiness/
  latest-v1.json
  reports/
    v1/
      report-<digest>.json
  imports/
    v1/
      legacy-<digest>.json
  probes/
    v1/
      probe-<digest>.json
```

Before a write, the harness requires `.agent-readiness/` to be root-contained, Git-ignored, untracked, a regular directory, and owner-only. A probe consumes its exact approval with an exclusive no-follow immutable write before process start; a matching state file rejects replay after a crash or in another process. It rejects links, non-directories, unsafe permissions, path escapes, oversized JSON, secret-like field names, and tracked state. Report files use exclusive no-follow creation and are immutable. The latest pointer uses an owner-only atomic replacement. The harness retains at most 50 reports and asks the owner to review retention before another write.

Version one recognizes only schema-version-1 report pointers. An unknown report or import version fails closed and is never rewritten. Recognized owner-only legacy `scorecard.md`, `roadmap.md`, `baseline.md`, and `journal.md` files may receive a one-way import index containing only their path, byte count, and digest. The scanner does not overwrite or copy their content.
