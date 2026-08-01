# Report contract

A report validates against `schemas/readiness-report.schema.json`. It includes:

- immutable report ID, schema version, mode, timestamp, and catalog digest;
- qualified support status and discovered application map;
- Git root, HEAD, dirty entries, deterministic SHA-256 worktree fingerprint, and declared exclusions;
- local-only remote evidence state with `uploaded: false`;
- only approved probe summaries, never raw command output or environment data;
- pinned convention evidence, each criterion status and reason, score caps, and prioritized repair classes.

The fingerprint covers relevant tracked and untracked regular content, with bounded reads. `.git/`, `.agent-readiness/`, dependency caches, and declared generated caches are exclusions. Dirty reports are provisional. Any changed fingerprint or catalog digest makes previous evidence stale.

Report validation rejects unknown top-level fields, duplicate criterion IDs, unknown/skipped/stale results without a reason, secret-like fields, invalid IDs, and any claim that a report was uploaded.
