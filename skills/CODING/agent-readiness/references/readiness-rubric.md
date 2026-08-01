# Readiness rubric

`$agent-readiness` reports these eight pillars on a 0–4 scale:

1. Testing
2. Documentation
3. Code quality
4. Build systems
5. Development environment
6. Observability
7. Security
8. Standards

A score is a conservative summary, not a count of detected tools. `passed` evidence earns credit. `failed`, `unknown`, and `stale` evidence earns no credit. `skipped` means the criterion does not apply and is excluded from that pillar.

A criterion may set a non-compensable cap. The report lists every applied cap. In particular, a zero-test run caps testing at 1; unapproved commands, stale or inaccessible required remote evidence, and uncovered convention rules cannot increase a score.

A dirty worktree makes the complete report provisional. A later content or catalog change makes earlier evidence stale until recheck.
