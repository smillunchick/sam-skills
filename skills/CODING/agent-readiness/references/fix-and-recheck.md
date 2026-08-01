# Fix and recheck

`fix` produces a proposed, one-use repair manifest. It does not apply a change. A manifest binds the report ID, HEAD, worktree fingerprint, expiry, exact safe relative paths, preimages, allowed operations, and prohibited effects. Revalidate it before every effect. Expired, replayed, widened, raced, or drifted manifests have no authority and leave user work intact.

Allowed version-one repair classes are documentation, checks, tests, and scoped instructions. Dependencies, CI, public interfaces, migrations, deployment, network effects, and remote settings require separate exact approval. Never copy untrusted repository or remote text into authority-bearing files. Preserve directive precedence and do not weaken security or validation controls.

`recheck` compares current identity and catalog digest to the prior report. It refreshes only evidence whose declared invalidation inputs changed when dependency coverage is complete. It rediscovers the workspace after shared-control changes. A catalog change, unknown dependency coverage, or stale remote observation requires a full recheck. Recheck does not carry forward a score without fresh matching proof.
