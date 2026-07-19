---
name: world-class-web-design-2026
description: Forces technical web design work through a 2026 world-class primitive process across platform/system architecture, SEO/GEO, IA, user journeys, UX flows, UI systems, production build validation, responsiveness, accessibility, performance, security/privacy, compatibility, observability, motion, design systems, AI UX, and measurement. Use when designing, redesigning, auditing, wireframing, polishing, or implementing any website, landing page, web app, ecommerce flow, SaaS UI, editorial site, AI-native interface, or conversion page; not for copywriting or marketing positioning.
---

# World-Class Web Design 2026

## Subagent orchestration

For non-trivial web design/audit/build work, keep the main agent available for steering and follow `../references/subagent-orchestration-doctrine.md`. Use async specialists for platform/system architecture, SEO/GEO, IA/user journeys, design-system context, accessibility/responsiveness, performance/security/privacy, browser validation, and visual critique. Keep artifact ownership and final tradeoff decisions in the parent. Use one implementation writer in the active checkout unless using `worktree: true`; validators should be read-only and evidence/screenshot-driven.

## Non-negotiable rule
Do not jump straight to visuals or code. The first step is to create a project-specific Markdown artifact from [project-artifact-template.md](references/project-artifact-template.md). Every public web design must pass through **artifact initialization**, **platform/system architecture gates**, **SEO/GEO gates**, then **technical/design decision gates**, then a **primitive relevance filter + networked primitive run-through**, then **primitive passes**, then **production build gates**, then a **whole-system coherence pass**. Private/authenticated app surfaces may mark SEO/GEO N/A with reason. If implementing, keep these passes visible in the artifact and verify with screenshots/browser checks when possible.

## Scope boundary: not a copywriting skill
This skill must not get stuck on titles, positioning, validation wording, sales narrative, or marketing copy. Use placeholders when content is missing. Ask content questions only when they block IA, layout, accessibility, data structure, or implementation. Default to technical/design decisions: platform, hosting, rendering, CMS/content model, integrations, SEO/GEO architecture, site tree, flows, components, states, responsive behavior, accessibility, performance, security/privacy, compatibility, media pipeline, observability, visual system, and design-system architecture.

## Project artifact requirement
Before detailed design, audit, or implementation work, create a running Markdown artifact using [project-artifact-template.md](references/project-artifact-template.md). Default path: `docs/world-class-web-design-2026-artifact.md`; if `docs/` does not exist, use `world-class-web-design-2026-artifact.md`, unless project instructions specify another location.

The artifact must include every dimension and every primitive for the project, even when marked N/A or Deferred. Treat it as the canonical work ledger. Every meaningful pass must update it before continuing:
- discovery and project snapshot;
- platform/system architecture decisions;
- SEO/GEO decisions or N/A reason;
- interactive decision-gate answers;
- UX/UI structure decisions;
- primitive filter statuses;
- primitive run-through decisions/tradeoffs;
- wireframe choices;
- implementation batches;
- audit findings;
- validation evidence;
- handoff notes.

Every artifact write must include full continuation context: current objective, phase, surface(s), user decisions, assumptions, files/URLs inspected, files changed, commands/checks run, evidence, active blockers/questions, linked primitives/tradeoffs, and the next exact step. Do not overwrite history; append log entries and update status tables. If another agent continues, the artifact must be sufficient for them to resume without reading the whole conversation.

## Interaction requirement for new builds
For new builds, redesigns, landing pages, platform choices, migrations, or major visual direction changes, you MUST use [platform-architecture-gates.md](references/platform-architecture-gates.md), [seo-geo-gates.md](references/seo-geo-gates.md) when the surface is public/indexable, [interactive-decision-gates.md](references/interactive-decision-gates.md), and [ux-ui-structure-gates.md](references/ux-ui-structure-gates.md) before choosing the design/build direction, unless the user explicitly says “no questions,” “decide for me,” “autonomous,” or “just build.”

Do not silently infer platform, hosting, rendering strategy, CMS/editor workflow, integrations, deployment model, SEO/GEO/indexability strategy, site tree, user journey, page roles, key flows, layout system, component/state model, responsive behavior, UI system, accessibility/performance posture, or motion level. Ask the user to choose among concrete technical/design options and explain tradeoffs. Use `ask_user` when available; otherwise ask in chat. Ask one focused question at a time. Do not ask marketing/copy questions unless technically blocking. Record each choice and tradeoff in the project artifact.

## Quick start
1. Create the project artifact from [project-artifact-template.md](references/project-artifact-template.md) and record the project snapshot/current continuation context.
2. Identify whether this is an audit, small polish, or new/major design direction; write the classification to the artifact.
3. For new/major direction: run platform/system architecture gates, SEO/GEO gates for public/indexable surfaces, and interactive decision gates before designing/building; record choices in the artifact.
4. Run UX/UI structure gates: site tree, user journeys, page roles, key flows, section architecture, UI system direction; record the resulting structure.
5. Identify site type, platform, audience, primary user task/action, technical constraints, and existing design system.
6. Create a top-level primitive filter using [primitive-network.md](references/primitive-network.md): Must / Should / Consider / N/A / Deferred; update the artifact primitive ledger.
7. Run every Must/Should primitive with linked primitive tradeoffs before finalizing the design; write decisions, acceptance criteria, and evidence to the artifact.
8. Run the primitive passes below in order, updating the relevant dimension and primitive rows as each pass completes.
9. Choose section wireframes from [wireframe-options.md](references/wireframe-options.md); record options, winning choice, and tradeoffs.
10. For implementation, run production build gates from [production-build-gates.md](references/production-build-gates.md); record evidence and skipped checks.
11. Run the coherence pass from [coherence-checklist.md](references/coherence-checklist.md); write the coherence verdict.
12. Output either: artifact path + design brief, wireframe plan, implementation plan, audit, or code changes.

## Platform/system architecture gates
For new builds, migrations, CMS-backed sites, ecommerce, app surfaces, or any production implementation, create or confirm the platform/system architecture using [platform-architecture-gates.md](references/platform-architecture-gates.md). These gates cover platform class, rendering/runtime, CMS/content model, integrations, design-system implementation, hosting/deployment, platform-specific accessibility/performance feasibility, and maintenance ownership.

## SEO/GEO architecture gates
For public/indexable websites and pages, create or confirm SEO/GEO architecture using [seo-geo-gates.md](references/seo-geo-gates.md). Cover indexability, canonical URLs, metadata templates, schema.org, internal linking, local/international SEO when relevant, AI answerability/GEO patterns, rendering constraints, and monitoring. For private/authenticated app surfaces, explicitly mark SEO/GEO as N/A and state why.

## Production build gates
For production implementation, run [production-build-gates.md](references/production-build-gates.md). It links required gates for build validation, performance implementation, accessibility implementation, component contracts, security/privacy, compatibility/progressive enhancement, state/error architecture, media pipeline, observability, and i18n/localization. Do not declare implementation done without evidence for relevant gates.

## Primitive filter and networked run-through
Before designing/building, use [primitive-network.md](references/primitive-network.md) to filter the full primitive catalog. At the top of the design/build plan, list which primitive clusters are Must, Should, Consider, N/A, or Deferred.

For every primitive marked Must or Should:
- state why it is relevant;
- list linked primitives/tradeoffs from the network map;
- compare interacting primitives when they reinforce or conflict;
- record the design decision and acceptance criteria in the artifact;
- update status, evidence/context, and next action in the artifact primitive ledger.

Do not treat primitives as a checklist of isolated items. They are a network: performance changes visual choices; accessibility changes motion and forms; semantics affects AI/search/analytics; trust changes personalization; design systems govern all repeated choices.

## Primitive passes
For every page/feature, evaluate and explicitly resolve:

1. **Intent architecture** — What user task does this serve? What decision/action/state exists at each step? Avoid marketing positioning debates.
2. **Information architecture** — Navigation, hierarchy, page outline, labels, content grouping, progressive disclosure.
3. **Semantic structure** — Landmarks, headings, labels, native controls, accessible names, machine-readable content.
4. **Responsive architecture** — Mobile, desktop, high zoom, split view, coarse/fine pointer, container-query behavior.
5. **Accessibility baseline** — WCAG 2.2 AA, keyboard flow, focus states, screen reader states, contrast, reduced motion.
6. **Performance budget** — LCP element, JS budget, image/font strategy, INP risk, CLS prevention, third-party scripts.
7. **Visual system** — Type scale, spacing, color roles, surfaces, depth, rhythm, iconography, imagery, brand distinctiveness.
8. **Interaction + motion** — Feedback, state changes, transitions, loading/empty/error states, motion purpose, reduced-motion alternative.
9. **Trust + ethics** — Privacy, security, consent, transparent personalization, no dark patterns, clear system limits. Use validation/content placeholders if content is missing.
10. **AI-native layer** — If AI appears: capability disclosure, provenance/citations, user control, recovery, human handoff.
11. **Design-system fit** — Tokens, components, variants, docs, governance, reuse, accessibility contracts.
12. **System architecture fit** — Platform, rendering/runtime, hosting, CMS/content model, integrations, deployment, maintenance workflow, lock-in risk.
13. **SEO/GEO architecture fit** — Indexability, metadata, schema, canonicals, internal linking, AI answerability, local/international SEO, monitoring.
14. **Production build validation** — Lint/typecheck/tests/build, bundle review, screenshots, accessibility/performance/SEO checks, known skipped checks.
15. **Security/privacy implementation** — CSP/security headers, PII/form handling, consent, auth/session, third-party and AI data handling.
16. **Compatibility/progressive enhancement** — Browser/device baseline, no-JS/reduced-JS behavior, feature detection, input parity, slow network/degraded behavior.
17. **State/error architecture** — Loading/empty/error/success/permission/offline/dirty states, retry/undo/confirmation, accessible async status.
18. **Media asset pipeline** — Responsive renditions, AVIF/WebP, dimensions, alt/captions/transcripts, LCP media priority, CMS media workflow.
19. **Observability/i18n** — RUM/errors/uptime/events/alerts, localization/RTL/text expansion/formatting/hreflang when relevant.
20. **Measurement loop** — RUM, analytics, task success/action completion, accessibility regressions, support signals, experiments.

## Whole-system coherence pass
After section decisions, check the page/site as one experience:
- Does the page tell one clear story from first impression to final action?
- Are hierarchy, spacing, placeholder/content structure, imagery, and motion all reinforcing the same user task?
- Does every section earn its place, or should it be removed/merged?
- Are trust, validation, or reassurance elements placed near high-friction decisions, using placeholders if final content is unavailable?
- Does the design still work when slow, zoomed, keyboard-only, screen-reader-only, mobile, dark mode, and reduced motion?
- Is the distinctive brand expression present without sacrificing clarity or speed?

Use the full checklist: [coherence-checklist.md](references/coherence-checklist.md).

## UX/UI structure gates
For new sites, redesigns, product surfaces, or multi-page work, create or confirm the site tree, user journey map, page roles, key flows, and page architecture using [ux-ui-structure-gates.md](references/ux-ui-structure-gates.md). These are required before visual styling or implementation unless explicitly waived.

## Wireframe selection
When shaping a page, choose from the section layout taxonomy in [wireframe-options.md](references/wireframe-options.md). For each major section, provide 2–4 viable layout options and name why one wins. If choices materially affect site tree, user journey, flow, strategy, narrative, density, responsiveness, accessibility, performance, or brand, ask the user to choose before implementing.

## Audit feature
When auditing an existing site, design, screenshot, prototype, or implementation, use [audit-rubric.md](references/audit-rubric.md). For comprehensive website audits, also use [audit-tooling-stack.md](references/audit-tooling-stack.md).

**External audit (no client backend):** follow [external-audit-workflow.md](references/external-audit-workflow.md). Load API keys from `~/.env` (`FIRECRAWL_API_KEY`, `GOOGLE_PSI_API_KEY`, `CHROME_CRUX_API_KEY`, `SEMRUSH_API_KEY` or `AHREFS_API_TOKEN`, `OPENROUTER_API_KEY`). Use global `lighthouse` + `sitespeed.io` CLI for lab perf and waterfalls. Route crawls: **Firecrawl** for JS/Cloudflare sites; **Screaming Frog free** for static sites (≤500 URLs/domain; JS rendering is paid-only). Pick **Semrush OR Ahrefs**, not both. WebPageTest free tier has no API — use sitespeed.io + PSI API instead.

Audit modes:
- **Fast audit** — top issues, primitive scores, quick recommendations. Public URL + Lighthouse on homepage may be enough.
- **Standard audit** — default; browser-harness + priority URLs + Lighthouse/axe; responsive/accessibility/performance risks.
- **Deep audit** — high-stakes; Firecrawl or SF crawl, PSI API batch, sitespeed.io waterfalls, multiple breakpoints, keyboard flow, Semrush/Ahrefs snapshot, GEO sample.
- **Comprehensive full-stack audit** — full [external-audit-workflow.md](references/external-audit-workflow.md) Tier 2–3: crawl inventory, rendered browser evidence, PSI/CrUX field matrix, SEO/competitive API, OpenRouter GEO battery, security/schema, optional GSC/GA4/source/telemetry. Must create tool/access inventory in the artifact **before** scoring.

Audit outputs must include: artifact path, tooling/access inventory, crawl method per domain, verdict, evidence inspected (with export paths), primitive scores, P0/P1 findings, section-by-section notes, coherence pass, prioritized fix plan, honest ceiling (what external audit cannot prove), unavailable-tool limitations, and confidence labels.

## Output formats

### Design brief
- Project artifact path and current continuation context
- Platform/System Architecture Recap
- SEO/GEO Architecture Recap or N/A reason
- Production Build Gate plan: required/light/N/A gates and evidence expected
- Primitive Filter: Must / Should / Consider / N/A / Deferred with reasons
- Networked primitive run-through: relevant primitives, linked tradeoffs, decisions, acceptance criteria
- User-selected decision-gate answers and tradeoffs
- Site tree / sitemap
- Primary user journeys
- Page roles and key flows
- Goal / audience / primary user task/action
- User journey and section architecture
- Section-by-section wireframe choices
- UI system direction
- Primitive pass decisions
- Whole-system risks
- Acceptance criteria

### Audit
- Create/update the project artifact first and include artifact path in the audit output
- For comprehensive/external audits, run [external-audit-workflow.md](references/external-audit-workflow.md) and [audit-tooling-stack.md](references/audit-tooling-stack.md): tool/access inventory and evidence plan **before** scoring findings
- Use [audit-rubric.md](references/audit-rubric.md), [primitive-network.md](references/primitive-network.md), [seo-geo-gates.md](references/seo-geo-gates.md) for public/indexable surfaces, and [production-build-gates.md](references/production-build-gates.md) for implemented/runnable surfaces
- Start with a primitive relevance filter for the audited surface and write it to the artifact
- Score each relevant primitive 0–3
- Identify linked primitive failures and tradeoffs, not just isolated issues
- Assign P0/P1/P2/P3 severity
- Include evidence, why it matters, fix, and acceptance criteria
- Recommend better section/layout patterns from [wireframe-options.md](references/wireframe-options.md)
- End with coherence verdict and prioritized fix plan

### Implementation
- Create/update the project artifact first and include artifact path in final notes
- For new/major design direction, do not implement until platform/system architecture gates, SEO/GEO gates where relevant, technical/design decision gates, UX/UI structure gates, and primitive filter/run-through are complete or explicitly waived and recorded in the artifact
- Before declaring done, run relevant production build gates from [production-build-gates.md](references/production-build-gates.md) and write evidence/skips to the artifact
- Preserve semantics and accessibility first
- Implement responsive behavior with intrinsic components/container queries where possible
- Resolve primitive tradeoffs in code comments or final notes when material
- Provide validation evidence: commands, screenshots, performance/a11y/SEO checks when available, skipped checks with reasons
