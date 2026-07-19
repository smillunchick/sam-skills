# Project Artifact Template

The first action for this skill is to create a project-specific Markdown artifact before design, audit, or implementation begins. The artifact is the running memory of the work: every dimension is visible, every primitive has a status, and every agent writes enough context for the next agent to continue without archaeology.

## Where to create it
Default path, unless the project has a better docs convention:

```text
docs/world-class-web-design-2026-artifact.md
```

If `docs/` does not exist, create:

```text
world-class-web-design-2026-artifact.md
```

If local project/Vault instructions require frontmatter or a specific notes directory, follow those instructions.

## Artifact rules
1. Create the artifact before asking detailed design/build questions, except for a single path/location question if needed.
2. Include every dimension and primitive from this template, even if many are marked N/A or Deferred.
3. For comprehensive audits, complete the tooling/access inventory and audit evidence matrix before scoring findings.
4. Update the artifact after each meaningful pass: discovery, decision gate, primitive run-through, wireframe choice, implementation batch, audit, validation, or handoff.
5. Every update must include full continuation context: current goal, user decisions, files touched, tool outputs/evidence, linked primitives, open questions, risks, and exact next step.
6. Do not replace history. Append log entries and update status tables.
7. If another agent will continue, end with a handoff entry that names the current artifact path, available tools/access, unavailable evidence, and the next primitive(s) to work on.

## Status vocabulary
- `Unreviewed` — not assessed yet.
- `Must` — required for this project.
- `Should` — important but not blocking all work.
- `Consider` — relevant if time/scope permits.
- `N/A` — explicitly not relevant; reason required.
- `Deferred` — relevant but intentionally postponed; owner/trigger required.
- `In progress` — actively being worked.
- `Blocked` — cannot proceed without decision/input/dependency.
- `Done` — decision/implementation/evidence recorded.
- `Validated` — tested/verified with evidence.

---

# Template to copy into the project artifact

````md
---
title: World-Class Web Design 2026 Artifact
project: [project name]
created_at: [ISO timestamp]
last_updated_at: [ISO timestamp]
artifact_version: 1
skill: world-class-web-design-2026
artifact_owner: [agent/user]
---

# World-Class Web Design 2026 Artifact: [project name]

## Artifact path
- Path: `[absolute or repo-relative path]`
- Repo/app path: `[path]`
- Branch/session: `[branch/session if known]`
- Last updated by: `[agent/session]`

## Current continuation context
Update this block on every write so the next agent starts here.

- Current objective:
- Current phase: Discovery / Gates / Primitive filter / Wireframes / Implementation / Audit / Validation / Handoff
- Current surface(s):
- User decisions so far:
- Assumptions in force:
- Files/URLs inspected:
- Files changed:
- Commands/checks run:
- Evidence collected:
- Active blockers/questions:
- Next exact step:
- Next primitive(s)/dimension(s) to update:

## Project snapshot
- Site/app type:
- Public/indexable? yes/no/partial + reason:
- Primary audience/user roles:
- Primary user task/action:
- Secondary tasks/actions:
- Business/product constraints:
- Technical constraints:
- Existing platform/framework:
- Hosting/deployment:
- CMS/content model:
- Integrations/third parties:
- Auth/data/PII/payment/AI surfaces:
- Existing design system:
- Accessibility target:
- Performance target:
- Browser/device support target:
- SEO/GEO target:
- Localization target:

## Tooling and access inventory
Use [audit-tooling-stack.md](audit-tooling-stack.md) for comprehensive audits. Mark every source Available, Pending, Unavailable, or Out of scope.

| Tool/data source | Status | Access type | Owner/provider | Scope/notes | Evidence location | Confidence impact if missing |
|---|---|---|---|---|---|---|
| Public URL(s) | Pending | URL |  |  |  | Blocks audit if missing |
| Permission to crawl/scan | Pending | Explicit permission |  |  |  | Blocks automated audit if missing |
| Playwright/CDP/browser screenshots | Pending | Local/browser |  |  |  | Limits rendered UX/responsive evidence |
| Firecrawl crawl (`FIRECRAWL_API_KEY`) | Pending | `~/.env` API |  | Primary for JS/Cloudflare sites |  | Limits site inventory on protected sites |
| Screaming Frog export | Pending | Desktop `.xlsx` |  | Free ≤500 URLs/domain; JS rendering paid-only |  | Limits technical SEO tabs on JS sites |
| sitemap/robots parse | Pending | Public |  |  |  | Limits index/crawl-block discovery |
| Lighthouse CLI (global) | Pending | Local CLI |  | `npm install -g lighthouse` |  | Limits lab audit depth |
| sitespeed.io (global) | Pending | Local CLI |  | Waterfalls/HAR; WPT free has no API |  | Limits third-party perf evidence |
| PageSpeed Insights API (`GOOGLE_PSI_API_KEY`) | Pending | `~/.env` API |  | Batch lab + field CrUX |  | Limits field CWV at scale |
| Chrome CrUX API (`CHROME_CRUX_API_KEY`) | Pending | `~/.env` API |  | Real-user CWV only |  | Limits field perf confirmation |
| Semrush OR Ahrefs API | Pending | `~/.env` API |  | Pick one; not both required |  | Limits competitive SEO confidence |
| OpenRouter GEO battery (`OPENROUTER_API_KEY`) | Pending | `~/.env` API |  | AI citation scorecard |  | Limits GEO/AI visibility confidence |
| axe-core/pa11y/accessibility scan | Pending | Local/tool |  |  |  | Limits a11y automation confidence |
| Security headers/CSP/cookie/script scan | Pending | Public/tool |  |  |  | Limits security/privacy confidence |
| Google Search Console | Pending | Read-only |  |  |  | Limits real index/query confidence |
| Bing Webmaster Tools | Pending | Read-only |  |  |  | Limits Bing/search coverage confidence |
| Ahrefs/Semrush/SEO export | Pending | API or export |  | Use one primary; see audit-tooling-stack overlap |  | Limits offsite/competitive SEO confidence |
| Analytics/funnel data | Pending | Read-only/export |  |  |  | Limits task success confidence |
| RUM/Core Web Vitals data | Pending | Read-only/export |  |  |  | Limits field performance confidence |
| Error/uptime monitoring | Pending | Read-only/export |  |  |  | Limits production reliability confidence |
| Test/staging account | Pending | Test credentials |  |  |  | Limits authenticated flow/state audit |
| Source repo/CI/build logs | Pending | Read-only/clone |  |  |  | Limits implementation/build validation |
| CMS/content model | Pending | Read-only/export |  |  |  | Limits content/media/SEO architecture audit |
| Hosting/deployment config | Pending | Read-only/export |  |  |  | Limits platform/cache/header audit |
| Figma/design system/Storybook | Pending | Read-only/export |  |  |  | Limits design-system confidence |
| Localization/i18n source | Pending | Read-only/export |  |  |  | Limits i18n/RTL confidence |

## Audit route/flow matrix
| Route/flow | Type/template | Public/auth | Priority | Viewports | Interactions/forms | Tools to run | Evidence status |
|---|---|---|---|---|---|---|---|
|  |  |  |  | Mobile / tablet / desktop / high zoom |  |  |  |

## Audit evidence matrix
| Evidence class | Tool/source | Status | Output path/link | Confidence label | Related dimensions/primitives | Notes |
|---|---|---|---|---|---|---|
| Crawl inventory | Firecrawl + SF export + sitemap | Pending |  | Unknown | IA, SEO/GEO, Content | Document crawl method per domain |
| Rendered screenshots | browser-harness/CDP | Pending |  | Unknown | Visual, Responsive, A11y | 375/768/1280 minimum |
| DOM/semantic snapshots | browser-harness/CDP | Pending |  | Unknown | Semantic, A11y, SEO/GEO |  |
| Network/HAR/third parties | sitespeed.io / CDP | Pending |  | Unknown | Perf, Security, Privacy |  |
| Performance lab | Lighthouse CLI + sitespeed.io | Pending |  | Unknown | Perf, Build, Media |  |
| Performance field | PSI API + CrUX API | Pending |  | Unknown | Perf, Measure |  |
| GEO / AI visibility | OpenRouter battery | Pending |  | Unknown | AI-native, SEO/GEO |  |
| Accessibility automation | axe/pa11y/Lighthouse | Pending |  | Unknown | A11y, Build |  |
| Manual keyboard/focus | Browser/manual | Pending |  | Unknown | A11y, State, Forms |  |
| SEO/GEO metadata/schema | Crawl/validators/GSC | Pending |  | Unknown | SEO/GEO, Semantic, AI |  |
| Offsite SEO/search visibility | GSC/Bing/Ahrefs/Semrush | Pending |  | Unknown | SEO/GEO, Measure |  |
| Security/privacy | Headers/CSP/cookies/scripts | Pending |  | Unknown | Security, Trust, Platform |  |
| Media pipeline | Asset extractor/CMS/CDN | Pending |  | Unknown | Media, Perf, A11y |  |
| Source/build validation | Repo/CI/package scripts | Pending |  | Unknown | Build, Platform, DS |  |
| Observability | Analytics/RUM/errors/uptime | Pending |  | Unknown | Measure, Observability |  |
| I18n/localization | Locale crawl/i18n config | Pending |  | Unknown | I18n, SEO/GEO, Visual |  |

## Decision gate ledger
Record user choices and agent tradeoff recommendations here.

| Gate | Status | Decision | Options considered | Tradeoffs | User/agent source | Date |
|---|---|---|---|---|---|---|
| Platform/system architecture | Unreviewed |  |  |  |  |  |
| SEO/GEO architecture | Unreviewed |  |  |  |  |  |
| Interactive design/build direction | Unreviewed |  |  |  |  |  |
| UX/UI structure | Unreviewed |  |  |  |  |  |
| Production build gates | Unreviewed |  |  |  |  |  |

## Dimension ledger
Every high-level dimension must be marked, even if N/A.

| Dimension | Status | Relevance | Decision/requirements | Evidence | Linked dimensions | Next action |
|---|---|---|---|---|---|---|
| Intent architecture | Unreviewed |  |  |  | IA, Content, Measure |  |
| Information architecture | Unreviewed |  |  |  | Intent, SEO/GEO, Semantic |  |
| Semantic structure | Unreviewed |  |  |  | A11y, SEO/GEO, AI, Measure |  |
| Responsive architecture | Unreviewed |  |  |  | A11y, IA, Compat |  |
| Accessibility baseline | Unreviewed |  |  |  | Semantic, Responsive, Motion, Forms |  |
| Performance budget | Unreviewed |  |  |  | Visual, Media, Platform, Build |  |
| Visual system | Unreviewed |  |  |  | A11y, Perf, Brand, DS |  |
| Interaction + motion | Unreviewed |  |  |  | State, A11y, Perf |  |
| Trust + ethics | Unreviewed |  |  |  | Security, Forms, AI |  |
| AI-native layer | Unreviewed |  |  |  | Trust, Semantic, State, Security |  |
| Design-system fit | Unreviewed |  |  |  | Components, A11y, Visual, Build |  |
| System/platform architecture | Unreviewed |  |  |  | Perf, A11y, SEO/GEO, Security |  |
| SEO/GEO architecture | Unreviewed |  |  |  | Platform, IA, Semantic, Content |  |
| Production build validation | Unreviewed |  |  |  | Build, Measure, Perf, A11y |  |
| Security/privacy implementation | Unreviewed |  |  |  | Trust, Forms, Platform, AI |  |
| Compatibility/progressive enhancement | Unreviewed |  |  |  | Responsive, A11y, Perf |  |
| State/error architecture | Unreviewed |  |  |  | Forms, A11y, Motion, Trust |  |
| Media asset pipeline | Unreviewed |  |  |  | Perf, A11y, Visual, Content |  |
| Observability | Unreviewed |  |  |  | Measure, Build, Platform |  |
| I18n/localization | Unreviewed |  |  |  | SEO/GEO, IA, Visual, Content |  |
| Measurement loop | Unreviewed |  |  |  | Intent, Perf, A11y, SEO/GEO |  |
| Whole-system coherence | Unreviewed |  |  |  | All dimensions |  |

## Primitive filter ledger
Use this as the authoritative status table for all primitives. Update rows as work progresses.

| ID | Primitive | Tags | Status | Relevance reason | Linked primitives/tradeoffs | Decision | Acceptance criteria | Evidence/context |
|---|---|---|---|---|---|---|---|---|
| P001 | Task clarity | Intent, IA, Content | Unreviewed |  |  |  |  |  |
| P002 | Semantic structure | Semantic, A11y, AI, Measure | Unreviewed |  |  |  |  |  |
| P003 | Accessibility | A11y, Semantic, Responsive | Unreviewed |  |  |  |  |  |
| P004 | Performance | Perf, Responsive, Measure | Unreviewed |  |  |  |  |  |
| P005 | Responsive systems | Responsive, IA, A11y | Unreviewed |  |  |  |  |  |
| P006 | Trust | Trust, Content, Intent | Unreviewed |  |  |  |  |  |
| P007 | Distinctive craft | Visual, Motion, Content | Unreviewed |  |  |  |  |  |
| P008 | Continuous measurement | Measure, Perf, A11y, Intent | Unreviewed |  |  |  |  |  |
| P009 | Clear hierarchy | IA, Visual, Content | Unreviewed |  |  |  |  |  |
| P010 | Feedback | Motion, A11y, Intent | Unreviewed |  |  |  |  |  |
| P011 | Consistency | IA, DS, Visual | Unreviewed |  |  |  |  |  |
| P012 | Recognition over recall | IA, A11y, Content | Unreviewed |  |  |  |  |  |
| P013 | Error prevention | Forms, A11y, Trust | Unreviewed |  |  |  |  |  |
| P014 | Forgiving forms | Forms, A11y, Trust | Unreviewed |  |  |  |  |  |
| P015 | Fast response | Perf, Motion, Intent | Unreviewed |  |  |  |  |  |
| P016 | INP-era responsiveness | Perf, Motion, Responsive | Unreviewed |  |  |  |  |  |
| P017 | WCAG 2.2 / EAA compliance pressure | A11y, Trust, Semantic | Unreviewed |  |  |  |  |  |
| P018 | Container-query layouts | Responsive, DS, Visual | Unreviewed |  |  |  |  |  |
| P019 | Tokenized design systems | DS, Visual, A11y | Unreviewed |  |  |  |  |  |
| P020 | Privacy-aware personalization | Trust, AI, Measure | Unreviewed |  |  |  |  |  |
| P021 | AI-interface transparency | AI, Trust, Content | Unreviewed |  |  |  |  |  |
| P022 | Human-legible pages | Content, IA, Visual | Unreviewed |  |  |  |  |  |
| P023 | Assistive-tech-legible pages | A11y, Semantic | Unreviewed |  |  |  |  |  |
| P024 | Search-engine-legible pages | Semantic, Content, AI | Unreviewed |  |  |  |  |  |
| P025 | Analytics-legible pages | Measure, Semantic, Intent | Unreviewed |  |  |  |  |  |
| P026 | AI-agent-legible pages | AI, Semantic, Content | Unreviewed |  |  |  |  |  |
| P027 | Clarity over novelty | Intent, Visual, IA | Unreviewed |  |  |  |  |  |
| P028 | “Where am I?” clarity | IA, Semantic, Visual | Unreviewed |  |  |  |  |  |
| P029 | “What is this?” clarity | Intent, Content, IA | Unreviewed |  |  |  |  |  |
| P030 | “What can I do?” clarity | Intent, IA, Forms | Unreviewed |  |  |  |  |  |
| P031 | “Why should I trust it?” clarity | Trust, Content | Unreviewed |  |  |  |  |  |
| P032 | “What happens next?” clarity | Intent, Motion, Forms | Unreviewed |  |  |  |  |  |
| P033 | Structure as design | Semantic, IA, DS | Unreviewed |  |  |  |  |  |
| P034 | Speed as felt quality | Perf, Visual, Motion | Unreviewed |  |  |  |  |  |
| P035 | Accessibility as quality floor | A11y, Trust, DS | Unreviewed |  |  |  |  |  |
| P036 | Responsive design as context design | Responsive, IA, A11y | Unreviewed |  |  |  |  |  |
| P037 | Disciplined expressiveness | Visual, Perf, A11y | Unreviewed |  |  |  |  |  |
| P038 | AI trust layer | AI, Trust, A11y | Unreviewed |  |  |  |  |  |
| P039 | Task-first IA | IA, Intent, Content | Unreviewed |  |  |  |  |  |
| P040 | User-language navigation labels | IA, Content, A11y | Unreviewed |  |  |  |  |  |
| P041 | Small, stable navigation | IA, Responsive, A11y | Unreviewed |  |  |  |  |  |
| P042 | Search | IA, Content, Measure | Unreviewed |  |  |  |  |  |
| P043 | Filters | IA, Forms, Responsive | Unreviewed |  |  |  |  |  |
| P044 | Breadcrumbs | IA, Semantic, A11y | Unreviewed |  |  |  |  |  |
| P045 | Local navigation | IA, Semantic, Responsive | Unreviewed |  |  |  |  |  |
| P046 | Progressive disclosure | IA, A11y, Content | Unreviewed |  |  |  |  |  |
| P047 | Visible form labels | Forms, A11y, Semantic | Unreviewed |  |  |  |  |  |
| P048 | Grouped form fields | Forms, IA, A11y | Unreviewed |  |  |  |  |  |
| P049 | Inline validation | Forms, A11y, Motion | Unreviewed |  |  |  |  |  |
| P050 | Forgiving input formats | Forms, A11y, Trust | Unreviewed |  |  |  |  |  |
| P051 | Clear form errors | Forms, A11y, Content | Unreviewed |  |  |  |  |  |
| P052 | Visual hierarchy via type | Visual, IA, Content | Unreviewed |  |  |  |  |  |
| P053 | Visual hierarchy via weight | Visual, IA | Unreviewed |  |  |  |  |  |
| P054 | Visual hierarchy via spacing | Visual, IA, A11y | Unreviewed |  |  |  |  |  |
| P055 | Visual hierarchy via color | Visual, A11y | Unreviewed |  |  |  |  |  |
| P056 | Visual hierarchy via proximity | Visual, IA | Unreviewed |  |  |  |  |  |
| P057 | Visual hierarchy via elevation | Visual, IA, Perf | Unreviewed |  |  |  |  |  |
| P058 | Visual hierarchy via motion | Motion, Visual, A11y | Unreviewed |  |  |  |  |  |
| P059 | Variable typography | Visual, Perf, DS | Unreviewed |  |  |  |  |  |
| P060 | Fluid typography | Visual, Responsive, A11y | Unreviewed |  |  |  |  |  |
| P061 | Disciplined line length | Visual, A11y, Content | Unreviewed |  |  |  |  |  |
| P062 | Font fallback matching | Visual, Perf, DS | Unreviewed |  |  |  |  |  |
| P063 | Semantic background colors | Visual, DS, A11y | Unreviewed |  |  |  |  |  |
| P064 | Semantic surface colors | Visual, DS, A11y | Unreviewed |  |  |  |  |  |
| P065 | Semantic text colors | Visual, DS, A11y | Unreviewed |  |  |  |  |  |
| P066 | Semantic muted colors | Visual, DS, A11y | Unreviewed |  |  |  |  |  |
| P067 | Semantic border colors | Visual, DS | Unreviewed |  |  |  |  |  |
| P068 | Semantic focus colors | Visual, A11y, DS | Unreviewed |  |  |  |  |  |
| P069 | Semantic success colors | Visual, Forms, A11y | Unreviewed |  |  |  |  |  |
| P070 | Semantic warning colors | Visual, Forms, A11y | Unreviewed |  |  |  |  |  |
| P071 | Semantic danger colors | Visual, Forms, A11y | Unreviewed |  |  |  |  |  |
| P072 | Semantic info colors | Visual, Forms, A11y | Unreviewed |  |  |  |  |  |
| P073 | Designed focus states | A11y, Visual, DS | Unreviewed |  |  |  |  |  |
| P074 | Dark/light themes | Visual, A11y, DS | Unreviewed |  |  |  |  |  |
| P075 | Contrast-aware image handling | Visual, A11y, Perf | Unreviewed |  |  |  |  |  |
| P076 | Glass/blur/3D with safeguards | Visual, Perf, A11y | Unreviewed |  |  |  |  |  |
| P077 | Multi-context component design | Responsive, DS, A11y | Unreviewed |  |  |  |  |  |
| P078 | Narrow-card behavior | Responsive, DS, Visual | Unreviewed |  |  |  |  |  |
| P079 | Mobile full-width behavior | Responsive, A11y, IA | Unreviewed |  |  |  |  |  |
| P080 | Desktop-column behavior | Responsive, Visual, IA | Unreviewed |  |  |  |  |  |
| P081 | Modal/drawer behavior | Responsive, A11y, Motion | Unreviewed |  |  |  |  |  |
| P082 | High-zoom behavior | Responsive, A11y, Visual | Unreviewed |  |  |  |  |  |
| P083 | Container queries | Responsive, DS, Perf | Unreviewed |  |  |  |  |  |
| P084 | `clamp()` type scales | Responsive, Visual, DS | Unreviewed |  |  |  |  |  |
| P085 | `clamp()` spacing scales | Responsive, Visual, DS | Unreviewed |  |  |  |  |  |
| P086 | Responsive images | Responsive, Perf, Visual | Unreviewed |  |  |  |  |  |
| P087 | Explicit media dimensions | Perf, Responsive, Visual | Unreviewed |  |  |  |  |  |
| P088 | CLS prevention | Perf, Responsive, Visual | Unreviewed |  |  |  |  |  |
| P089 | Touch targets | Responsive, A11y, Forms | Unreviewed |  |  |  |  |  |
| P090 | Thumb zones | Responsive, Forms, IA | Unreviewed |  |  |  |  |  |
| P091 | Hover alternatives | Responsive, A11y, Motion | Unreviewed |  |  |  |  |  |
| P092 | Keyboard flow | A11y, IA, Forms | Unreviewed |  |  |  |  |  |
| P093 | WCAG 2.2 AA acceptance criteria | A11y, Trust, DS | Unreviewed |  |  |  |  |  |
| P094 | Native controls first | A11y, Semantic, Forms | Unreviewed |  |  |  |  |  |
| P095 | ARIA only when needed | A11y, Semantic | Unreviewed |  |  |  |  |  |
| P096 | ARIA tested when used | A11y, Semantic, Measure | Unreviewed |  |  |  |  |  |
| P097 | Keyboard-only critical journeys | A11y, IA, Forms | Unreviewed |  |  |  |  |  |
| P098 | Screen-reader names | A11y, Semantic, Content | Unreviewed |  |  |  |  |  |
| P099 | Screen-reader roles | A11y, Semantic | Unreviewed |  |  |  |  |  |
| P100 | Screen-reader states | A11y, Semantic, Motion | Unreviewed |  |  |  |  |  |
| P101 | Automated scans in CI | A11y, Measure, DS | Unreviewed |  |  |  |  |  |
| P102 | Manual accessibility audits | A11y, Measure, Trust | Unreviewed |  |  |  |  |  |
| P103 | Disabled-user testing for high-stakes flows | A11y, Measure, Trust | Unreviewed |  |  |  |  |  |
| P104 | RUM over Lighthouse-only testing | Measure, Perf | Unreviewed |  |  |  |  |  |
| P105 | Route-level JS budgets | Perf, DS, Measure | Unreviewed |  |  |  |  |  |
| P106 | Deliberate LCP element design | Perf, Visual, Content | Unreviewed |  |  |  |  |  |
| P107 | INP protection | Perf, Motion, Forms | Unreviewed |  |  |  |  |  |
| P108 | Reduced main-thread JS | Perf, Motion | Unreviewed |  |  |  |  |  |
| P109 | Long-task reduction | Perf, Motion | Unreviewed |  |  |  |  |  |
| P110 | CLS prevention with reserved space | Perf, Responsive, Visual | Unreviewed |  |  |  |  |  |
| P111 | Third-party script governance | Perf, Trust, Measure | Unreviewed |  |  |  |  |  |
| P112 | Motion scale | Motion, DS, A11y | Unreviewed |  |  |  |  |  |
| P113 | Duration scale | Motion, DS, Perf | Unreviewed |  |  |  |  |  |
| P114 | Easing/spring system | Motion, DS, Visual | Unreviewed |  |  |  |  |  |
| P115 | Motion distance rules | Motion, A11y, Responsive | Unreviewed |  |  |  |  |  |
| P116 | Opacity choreography | Motion, Visual, A11y | Unreviewed |  |  |  |  |  |
| P117 | Reduced-motion variants | Motion, A11y, DS | Unreviewed |  |  |  |  |  |
| P118 | Motion for state | Motion, A11y, Forms | Unreviewed |  |  |  |  |  |
| P119 | Motion for causality | Motion, IA, A11y | Unreviewed |  |  |  |  |  |
| P120 | Motion for continuity | Motion, IA, Visual | Unreviewed |  |  |  |  |  |
| P121 | Motion for attention | Motion, Visual, A11y | Unreviewed |  |  |  |  |  |
| P122 | Motion for brand feel | Motion, Visual, DS | Unreviewed |  |  |  |  |  |
| P123 | Avoid scroll hijacking | Motion, A11y, Perf | Unreviewed |  |  |  |  |  |
| P124 | Avoid decorative animation on core task paths | Motion, Perf, Intent | Unreviewed |  |  |  |  |  |
| P125 | Tokens | DS, Visual, A11y | Unreviewed |  |  |  |  |  |
| P126 | Components | DS, Semantic, A11y | Unreviewed |  |  |  |  |  |
| P127 | Patterns | DS, IA, Forms | Unreviewed |  |  |  |  |  |
| P128 | Documentation | DS, Content, Measure | Unreviewed |  |  |  |  |  |
| P129 | Governance | DS, Trust, Measure | Unreviewed |  |  |  |  |  |
| P130 | Accessibility contracts | DS, A11y, Semantic | Unreviewed |  |  |  |  |  |
| P131 | Content voice | DS, Content, Trust | Unreviewed |  |  |  |  |  |
| P132 | Motion rules | DS, Motion, A11y | Unreviewed |  |  |  |  |  |
| P133 | AI-generation guardrails | DS, AI, Trust | Unreviewed |  |  |  |  |  |
| P134 | Design system as internal platform | DS, Measure, Governance | Unreviewed |  |  |  |  |  |
| P135 | State what AI can do | AI, Trust, Content | Unreviewed |  |  |  |  |  |
| P136 | State what AI cannot do | AI, Trust, Content | Unreviewed |  |  |  |  |  |
| P137 | Show sources/provenance for factual outputs | AI, Trust, Semantic | Unreviewed |  |  |  |  |  |
| P138 | Undo | AI, Forms, Trust | Unreviewed |  |  |  |  |  |
| P139 | Retry | AI, Forms, Motion | Unreviewed |  |  |  |  |  |
| P140 | Edit | AI, Forms, Intent | Unreviewed |  |  |  |  |  |
| P141 | Escalate | AI, Trust, Support | Unreviewed |  |  |  |  |  |
| P142 | Human handoff | AI, Trust, Support | Unreviewed |  |  |  |  |  |
| P143 | Avoid fake friendship/humanization | AI, Trust, Content | Unreviewed |  |  |  |  |  |
| P144 | Consent-aware personalization | AI, Trust, Forms | Unreviewed |  |  |  |  |  |
| P145 | Explanation-aware personalization | AI, Trust, Content | Unreviewed |  |  |  |  |  |
| P146 | User-controlled personalization | AI, Trust, Forms | Unreviewed |  |  |  |  |  |
| P147 | AI does not automatically fix accessibility | AI, A11y, Trust | Unreviewed |  |  |  |  |  |
| P148 | Trendy visuals must prove usability/performance value | Visual, Perf, A11y | Unreviewed |  |  |  |  |  |
| P149 | WCAG conformance is not the same as usable accessibility | A11y, Measure, Trust | Unreviewed |  |  |  |  |  |
| P150 | Personalization must not become manipulation | AI, Trust, Forms | Unreviewed |  |  |  |  |  |
| P151 | Clarify primary jobs-to-be-done | Intent, IA, Content | Unreviewed |  |  |  |  |  |
| P152 | Clarify trust barriers | Trust, Intent, Content | Unreviewed |  |  |  |  |  |
| P153 | Build semantic content/page model | Semantic, IA, Content | Unreviewed |  |  |  |  |  |
| P154 | Establish accessibility budgets | A11y, DS, Measure | Unreviewed |  |  |  |  |  |
| P155 | Establish performance budgets | Perf, DS, Measure | Unreviewed |  |  |  |  |  |
| P156 | Design responsive components with container queries | Responsive, DS, Visual | Unreviewed |  |  |  |  |  |
| P157 | Create distinctive visual language within usability constraints | Visual, A11y, Trust | Unreviewed |  |  |  |  |  |
| P158 | Add motion only where it improves outcomes | Motion, Intent, Perf | Unreviewed |  |  |  |  |  |
| P159 | Add AI only where it improves outcomes | AI, Intent, Trust | Unreviewed |  |  |  |  |  |
| P160 | Instrument RUM | Measure, Perf | Unreviewed |  |  |  |  |  |
| P161 | Instrument accessibility regression checks | Measure, A11y, DS | Unreviewed |  |  |  |  |  |
| P162 | Instrument analytics | Measure, Intent, Semantic | Unreviewed |  |  |  |  |  |
| P163 | Instrument support signals | Measure, Trust, Content | Unreviewed |  |  |  |  |  |
| P164 | Instrument experiments | Measure, Intent, Trust | Unreviewed |  |  |  |  |  |
| P165 | Platform choice fit | Platform, Perf, A11y, DS | Unreviewed |  |  |  |  |  |
| P166 | Rendering/runtime strategy | Platform, Perf, Semantic | Unreviewed |  |  |  |  |  |
| P167 | Hosting/deployment model | Platform, Perf, Measure | Unreviewed |  |  |  |  |  |
| P168 | CMS/content model | Platform, Content, Semantic | Unreviewed |  |  |  |  |  |
| P169 | Editor workflow and permissions | Platform, DS, Content | Unreviewed |  |  |  |  |  |
| P170 | Integration architecture | Platform, Trust, Perf | Unreviewed |  |  |  |  |  |
| P171 | Form/CRM/action plumbing | Platform, Forms, Measure | Unreviewed |  |  |  |  |  |
| P172 | Auth/account architecture | Platform, Trust, A11y | Unreviewed |  |  |  |  |  |
| P173 | Ecommerce/payment architecture | Platform, Forms, Trust | Unreviewed |  |  |  |  |  |
| P174 | Search architecture | Platform, IA, Measure | Unreviewed |  |  |  |  |  |
| P175 | Analytics/RUM architecture | Platform, Measure, Perf | Unreviewed |  |  |  |  |  |
| P176 | Design-system implementation substrate | Platform, DS, Visual | Unreviewed |  |  |  |  |  |
| P177 | Platform accessibility feasibility | Platform, A11y, Semantic | Unreviewed |  |  |  |  |  |
| P178 | Platform performance feasibility | Platform, Perf, Responsive | Unreviewed |  |  |  |  |  |
| P179 | Lock-in/export/migration risk | Platform, Trust, DS | Unreviewed |  |  |  |  |  |
| P180 | Maintenance ownership model | Platform, DS, Measure | Unreviewed |  |  |  |  |  |
| P181 | Indexability model | SEO/GEO, Platform, Semantic | Unreviewed |  |  |  |  |  |
| P182 | Canonical URL strategy | SEO/GEO, Platform, IA | Unreviewed |  |  |  |  |  |
| P183 | Robots and sitemap strategy | SEO/GEO, Platform, Measure | Unreviewed |  |  |  |  |  |
| P184 | Metadata templates | SEO/GEO, Content, Platform | Unreviewed |  |  |  |  |  |
| P185 | OpenGraph/social metadata | SEO/GEO, Content, Visual | Unreviewed |  |  |  |  |  |
| P186 | Schema.org structured data | SEO/GEO, Semantic, Content | Unreviewed |  |  |  |  |  |
| P187 | Internal linking architecture | SEO/GEO, IA, Content | Unreviewed |  |  |  |  |  |
| P188 | Breadcrumb schema and UX | SEO/GEO, IA, Semantic | Unreviewed |  |  |  |  |  |
| P189 | Faceted navigation SEO policy | SEO/GEO, IA, Ecommerce | Unreviewed |  |  |  |  |  |
| P190 | Programmatic content quality guardrails | SEO/GEO, Content, Trust | Unreviewed |  |  |  |  |  |
| P191 | AI answerability blocks | SEO/GEO, AI, Content | Unreviewed |  |  |  |  |  |
| P192 | Entity clarity | SEO/GEO, Semantic, Content | Unreviewed |  |  |  |  |  |
| P193 | Source/provenance blocks | SEO/GEO, AI, Trust | Unreviewed |  |  |  |  |  |
| P194 | Freshness/versioning model | SEO/GEO, Content, Measure | Unreviewed |  |  |  |  |  |
| P195 | Local SEO model | SEO/GEO, Trust, Content | Unreviewed |  |  |  |  |  |
| P196 | International SEO/hreflang model | SEO/GEO, Platform, Content | Unreviewed |  |  |  |  |  |
| P197 | SEO/GEO rendering feasibility | SEO/GEO, Platform, Perf | Unreviewed |  |  |  |  |  |
| P198 | Search visibility monitoring | SEO/GEO, Measure, Platform | Unreviewed |  |  |  |  |  |
| P199 | AI-search/GEO monitoring | SEO/GEO, AI, Measure | Unreviewed |  |  |  |  |  |
| P200 | Experimental AI-readable files policy | SEO/GEO, AI, Platform | Unreviewed |  |  |  |  |  |
| P201 | Build validation gates | Build, Measure, Platform | Unreviewed |  |  |  |  |  |
| P202 | Lint/typecheck/test/build evidence | Build, Measure, DS | Unreviewed |  |  |  |  |  |
| P203 | Bundle analysis/build output review | Build, Perf, Measure | Unreviewed |  |  |  |  |  |
| P204 | Visual regression/screenshot evidence | Build, Visual, Responsive | Unreviewed |  |  |  |  |  |
| P205 | Lighthouse/WebPageTest lab audit | Build, Perf, Measure | Unreviewed |  |  |  |  |  |
| P206 | Axe/pa11y/accessibility scan | Build, A11y, Measure | Unreviewed |  |  |  |  |  |
| P207 | Manual keyboard validation evidence | Build, A11y, Forms | Unreviewed |  |  |  |  |  |
| P208 | Metadata/schema/link validation | Build, SEO/GEO, Measure | Unreviewed |  |  |  |  |  |
| P209 | Concrete LCP implementation strategy | Perf, Build, Media | Unreviewed |  |  |  |  |  |
| P210 | Concrete INP implementation strategy | Perf, Build, State | Unreviewed |  |  |  |  |  |
| P211 | Concrete CLS implementation strategy | Perf, Build, Media | Unreviewed |  |  |  |  |  |
| P212 | Font loading/subsetting strategy | Perf, Visual, Build | Unreviewed |  |  |  |  |  |
| P213 | Third-party script loading policy | Perf, Security, Platform | Unreviewed |  |  |  |  |  |
| P214 | Accessibility implementation test matrix | A11y, Build, Compat | Unreviewed |  |  |  |  |  |
| P215 | Focus management contract | A11y, State, Motion | Unreviewed |  |  |  |  |  |
| P216 | Live region/status announcement policy | A11y, State, Forms | Unreviewed |  |  |  |  |  |
| P217 | Component API/slots/props contract | DS, Build, Platform | Unreviewed |  |  |  |  |  |
| P218 | Component variant/state contract | DS, State, Visual | Unreviewed |  |  |  |  |  |
| P219 | Component responsive/container contract | DS, Responsive, Compat | Unreviewed |  |  |  |  |  |
| P220 | Component accessibility contract | DS, A11y, Build | Unreviewed |  |  |  |  |  |
| P221 | Security headers/CSP policy | Security, Platform, Trust | Unreviewed |  |  |  |  |  |
| P222 | PII/form data handling | Security, Forms, Trust | Unreviewed |  |  |  |  |  |
| P223 | Consent and analytics privacy policy | Security, Trust, Measure | Unreviewed |  |  |  |  |  |
| P224 | Auth/session security model | Security, Platform, Trust | Unreviewed |  |  |  |  |  |
| P225 | AI data handling policy | Security, AI, Trust | Unreviewed |  |  |  |  |  |
| P226 | Browser/device support baseline | Compat, Responsive, Platform | Unreviewed |  |  |  |  |  |
| P227 | Progressive enhancement/no-JS policy | Compat, Semantic, Platform | Unreviewed |  |  |  |  |  |
| P228 | Feature detection/polyfill policy | Compat, Build, Platform | Unreviewed |  |  |  |  |  |
| P229 | Input parity/touch-keyboard policy | Compat, A11y, Responsive | Unreviewed |  |  |  |  |  |
| P230 | State inventory | State, Forms, A11y | Unreviewed |  |  |  |  |  |
| P231 | Error taxonomy | State, Trust, Content | Unreviewed |  |  |  |  |  |
| P232 | Retry/undo/confirmation policy | State, Forms, Trust | Unreviewed |  |  |  |  |  |
| P233 | Media rendition/format pipeline | Media, Perf, Build | Unreviewed |  |  |  |  |  |
| P234 | Alt/caption/transcript workflow | Media, A11y, Content | Unreviewed |  |  |  |  |  |
| P235 | LCP/media priority policy | Media, Perf, Build | Unreviewed |  |  |  |  |  |
| P236 | RUM/error/uptime observability | Measure, Build, Platform | Unreviewed |  |  |  |  |  |
| P237 | Event taxonomy for primary actions | Measure, Intent, State | Unreviewed |  |  |  |  |  |
| P238 | Alert thresholds/regression monitoring | Measure, Build, Perf | Unreviewed |  |  |  |  |  |
| P239 | I18n locale/routing/translation workflow | I18n, Platform, Content | Unreviewed |  |  |  |  |  |
| P240 | RTL/text expansion/formatting support | I18n, Visual, Responsive | Unreviewed |  |  |  |  |  |

## Site tree / sitemap
```text
[Add proposed or existing tree]
```

## User journeys and key flows
| Flow | User goal | Entry | Steps | States/errors | Success criteria | Related primitives |
|---|---|---|---|---|---|---|
|  |  |  |  |  |  |  |

## Page/section architecture
| Page/section | Role | User task | Content slots/placeholders | Wireframe option | Responsive behavior | Related primitives | Status |
|---|---|---|---|---|---|---|---|
|  |  |  | `[title slot]`, `[validation slot]`, `[primary action]` |  |  |  |  |

## Component contracts
| Component | Purpose | Props/slots | States | A11y contract | Responsive contract | Performance risk | Tests/evidence |
|---|---|---|---|---|---|---|---|
|  |  |  |  |  |  |  |  |

## Production build gate ledger
| Gate | Status | Required/light/N/A | Evidence | Risks/skips | Next action |
|---|---|---|---|---|---|
| Build validation | Unreviewed |  |  |  |  |
| Performance implementation | Unreviewed |  |  |  |  |
| Accessibility implementation | Unreviewed |  |  |  |  |
| Component contracts | Unreviewed |  |  |  |  |
| Security/privacy | Unreviewed |  |  |  |  |
| Compatibility/progressive enhancement | Unreviewed |  |  |  |  |
| State/error architecture | Unreviewed |  |  |  |  |
| Media asset pipeline | Unreviewed |  |  |  |  |
| Observability | Unreviewed |  |  |  |  |
| I18n/localization | Unreviewed |  |  |  |  |

## Validation evidence log
| Date | Check | Command/tool | Result | Evidence path/output | Follow-up |
|---|---|---|---|---|---|
|  |  |  |  |  |  |

## Running work log
Append after every meaningful pass. Each entry must be self-contained.

### [ISO timestamp] — [agent/session] — [primitive(s)/dimension(s)]
- Objective of this pass:
- Starting context:
- User decisions/assumptions used:
- Files/URLs inspected:
- Files changed:
- Primitive rows updated:
- Dimension rows updated:
- Decisions made:
- Linked tradeoffs resolved:
- Evidence/commands/screenshots:
- Risks/blockers/open questions:
- Next exact step:
- Handoff note for next agent:

## Open questions
| Question | Blocks what? | Options | Recommended default | Owner | Status |
|---|---|---|---|---|---|
|  |  |  |  |  |  |

## Deferred decisions and debt
| Item | Why deferred | Trigger to revisit | Owner | Related primitives |
|---|---|---|---|---|
|  |  |  |  |  |

## Final coherence verdict
- Overall verdict:
- What is strong:
- What is weak:
- Production readiness:
- Remaining risks:
- Recommended next iteration:
````
