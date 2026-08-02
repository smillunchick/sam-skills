# Criteria catalog

`criteria/readiness-criteria.json` is the authoritative version-one catalog. This page is a checked human view; `npm run readiness:catalog` fails when an ID is absent here.

| ID | Pillar | Static default |
| --- | --- | --- |
| `testing.command-runnability` | Testing | Unknown until an exactly approved manifest-driven probe runs. |
| `testing.meaningful-tests` | Testing | Counts meaningful test files; a zero-test probe fails it. |
| `documentation.readme` | Documentation | Checks for a repository README. |
| `code-quality.enforced-checks` | Code quality | A tool may be found, but enforcement stays unknown without approved proof. |
| `build.canonical-command` | Build systems | A declared command remains unknown until approved proof. |
| `environment.runtime-pin` | Development environment | Checks supported runtime configuration. |
| `observability.production-signals` | Observability | Service-only semantic review boundary. |
| `security.dast` | Security | Service-only approved probe boundary. |
| `build.rollout-control` | Build systems | Service-only semantic review boundary. |
| `security.service-health` | Security | Service-only semantic review boundary. |
| `security.remote-branch-protection` | Security | Read-only GitHub evidence after exact approval. |
| `standards.rule-inventory` | Standards | Requires a reviewed release, profile digests, and complete rule inventory. |

Every catalog item lists applicability, evidence kind, invalidation keys, dependencies, remediation class, and any score cap. Every `approved-probe` item also declares no effects, prohibited network access, and maximum timeout and output bounds. A catalog check rejects duplicate IDs, missing dependencies, unknown applicability, malformed caps, unsafe probe declarations, and missing invalidation keys.
