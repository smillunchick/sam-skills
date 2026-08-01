# Scoring specification

The catalog uses schema version 1. Each applicable criterion has one status:

- `passed`: direct admissible evidence exists.
- `failed`: direct evidence shows the control is absent or insufficient.
- `unknown`: the criterion applies, but required evidence is absent, unavailable, unapproved, or unsafe to collect.
- `skipped`: the criterion does not apply. A skip always includes a reason.
- `stale`: previously collected evidence no longer matches current inputs.

Pillar scores average only applicable non-skipped criteria. A pass contributes 4; every other status contributes 0. The result is rounded down and then reduced by all matching catalog caps. The overall score averages non-null pillar scores. A null pillar has no applicable criteria and is not a penalty.

Only direct static evidence, an exact approved constrained probe, reviewed semantic evidence, or a parsed allowlisted remote response can pass a criterion. Tool discovery, config presence, prose, plans, proposals, hosted reports, zero-test success, skipped evidence, and inaccessible controls cannot pass a criterion.

The report stores source catalog digest, report identity, criterion statuses, caps, and action items. It never treats a profile name as proof. Convention evidence must pin a reviewed release and profiles and classify every applicable rule as observed mechanical proof, observed review proof, approved deviation, or uncovered.
