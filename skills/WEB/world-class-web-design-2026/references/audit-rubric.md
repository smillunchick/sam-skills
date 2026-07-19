# World-Class Web Design 2026 Audit Rubric

Use when auditing an existing site, design comp, screenshot, prototype, or implementation. Produce evidence-backed findings, not vibes.

## Audit modes

### Fast audit
Use for quick feedback. Output top 10 issues and primitive scores. Browser/screenshot optional.

### Standard audit
Use by default. Inspect page visually and structurally. If site is runnable, use browser/screenshot plus available audits (Lighthouse, axe if available, manual keyboard checks).

### Deep audit
Use for high-stakes redesigns or shipping reviews. Check multiple breakpoints, keyboard flow, screen-reader semantics where possible, performance traces, representative journeys, forms, errors, and primary task/action paths.

### Comprehensive full-stack audit
Use when the user wants the rubric evaluated comprehensively. Pair this rubric with [audit-tooling-stack.md](audit-tooling-stack.md) and [external-audit-workflow.md](external-audit-workflow.md).

**External (no backend) minimum:**
- Artifact + tool/access inventory (`~/.env` keys: Firecrawl, PSI, CrUX, Semrush OR Ahrefs, OpenRouter).
- Crawl per domain: Firecrawl for JS/Cloudflare; Screaming Frog free for static (note SF free has no JS rendering).
- Priority URL batch: PSI API + Lighthouse CLI + sitespeed.io + axe/pa11y + browser-harness.
- Semrush OR Ahrefs competitive snapshot (not both unless validating).
- OpenRouter GEO battery when AI/marketing claims are material.
- securityheaders + schema validators on primary domains.

**With client access (optional Phase 2):** GSC/Bing/GA4/RUM/source/build.

Process:
- Crawl route/template inventory **before** scoring.
- Capture rendered browser screenshots/DOM/HAR evidence.
- Run performance, a11y, SEO/GEO, security/privacy, media, and link checks on priority URLs at minimum.
- Label every finding as Verified, Likely, Risk, or Unknown.
- Explicitly list missing tools/access, honest external ceiling, and confidence impact.

## Required audit process

1. **Context capture**
   - URL/file/screenshot/prototype scope.
   - Site type and primary business/user goal.
   - Primary audience and device assumptions.
   - Main user task/action.
   - Known constraints: platform, CMS, framework, hosting, integrations, legal, timeline.

2. **Evidence capture**
   - Tool/access inventory from [audit-tooling-stack.md](audit-tooling-stack.md) for comprehensive audits.
   - Screenshot or visual inspection notes.
   - DOM/semantic notes if available.
   - Responsive notes for mobile/tablet/desktop or available screenshots.
   - Build validation evidence if runnable: lint/typecheck/tests/build/bundle output.
   - Performance evidence if available: CWV/Lighthouse/RUM/lab estimates.
   - Accessibility evidence: keyboard path, focus, labels, contrast, reduced motion, automated scan if available.
   - Security/privacy evidence: forms/PII, headers/CSP, third parties, auth/AI data if relevant.
   - Compatibility evidence: browser/device support, no-JS/reduced-JS, feature detection, touch/keyboard parity.
   - State/error evidence: loading/empty/error/success/permission/offline states.
   - Media evidence: responsive renditions, dimensions, alt/captions/transcripts.
   - Observability evidence: RUM/error tracking/events/alerts if production.

3. **Primitive scoring**
   Score each primitive 0–3:
   - **0 Broken** — blocks task, trust, accessibility, performance, or comprehension.
   - **1 Weak** — usable but visibly flawed; likely harms outcomes.
   - **2 Solid** — meets baseline; some missed opportunities.
   - **3 World-class** — clear, robust, distinctive, resilient, measurable.

4. **Severity assignment**
   - **P0 Unsafe to ship** — legal/accessibility blocker, broken primary task, severe performance issue, deceptive UX, data/security trust issue.
   - **P1 High leverage** — materially harms task completion, comprehension, accessibility, speed, or responsiveness.
   - **P2 Quality gap** — polish, consistency, edge-case, secondary-flow issue.
   - **P3 Enhancement** — nice-to-have improvement or experiment.

5. **Section diagnosis**
   For each major section: identify intent, layout pattern, issue, better wireframe option, and expected improvement.

6. **Whole-system coherence verdict**
   Use `coherence-checklist.md`. Decide whether the page is: World-class ready, Strong but uneven, Fragmented, or Unsafe to ship.

7. **Fix plan**
   Prioritize by risk and leverage. Include quick wins, structural changes, and experiments.

## Primitive scoring sheet

| Primitive | Questions | Score |
|---|---|---|
| Intent architecture | Is the user job clear? Are anxieties/actions handled in order? | 0–3 |
| Information architecture | Is nav/page outline obvious and scannable? | 0–3 |
| Semantic structure | Are headings, landmarks, labels, controls meaningful? | 0–3 |
| Responsive architecture | Does it work across viewport, zoom, input, and component contexts? | 0–3 |
| Accessibility baseline | WCAG 2.2 AA, keyboard, focus, contrast, names, reduced motion? | 0–3 |
| Performance budget | LCP/INP/CLS risks, media/fonts/JS/third-party discipline? | 0–3 |
| Visual system | Type, spacing, color, depth, rhythm, imagery, brand distinctiveness? | 0–3 |
| Interaction + motion | States, feedback, transitions, loading/error/empty, reduced-motion? | 0–3 |
| Trust + ethics | Privacy, security, consent, transparent personalization, no dark patterns, clear system limits? | 0–3 |
| AI-native layer | If AI exists: scope, provenance, control, recovery, handoff? | 0–3 or N/A |
| Design-system fit | Tokens, reusable components, variants, docs, accessibility contracts? | 0–3 |
| System architecture fit | Platform, rendering, hosting, CMS, integrations, deployment, ownership, lock-in? | 0–3 |
| SEO/GEO architecture fit | Indexability, metadata, schema, canonicals, internal links, AI answerability, monitoring? | 0–3 or N/A |
| Build validation fit | Lint/typecheck/tests/build, bundle review, screenshots, a11y/perf/SEO checks? | 0–3 |
| Security/privacy fit | CSP/headers, PII/form handling, consent, auth/session, third parties, AI data? | 0–3 or N/A |
| Compatibility/progressive enhancement fit | Browser/device baseline, no-JS/reduced-JS, feature detection, input parity? | 0–3 |
| State/error architecture fit | Loading/empty/error/success/permission/offline, retry/undo/confirmation? | 0–3 or N/A |
| Media pipeline fit | Responsive renditions, formats, dimensions, alt/captions/transcripts, LCP media? | 0–3 or N/A |
| Observability fit | RUM, error tracking, uptime, events, alerts, regression monitoring? | 0–3 or N/A |
| I18n/localization fit | Locale routing, translation, RTL, text expansion, formatting, hreflang? | 0–3 or N/A |
| Measurement loop | Analytics, RUM, task/action completion, support, experiments, regression checks? | 0–3 |

## Audit output template

```md
# Web Design Audit — [Site/Page]

## Verdict
- Overall: [World-class ready / Strong but uneven / Fragmented / Unsafe to ship]
- Score: [earned]/[applicable max] based on scored dimensions; mark N/A dimensions explicitly
- Biggest blocker: ...
- Biggest opportunity: ...

## Evidence inspected
- Sources/screens/breakpoints/tools:
- Tool/access inventory:
- Crawl/route inventory:
- Build validation:
- Performance/a11y/security/SEO checks:
- Telemetry/search/source data available:
- Unavailable tools/access and confidence impact:
- Limitations:

## Primitive scores
| Primitive | Score | Rationale |
|---|---:|---|

## P0/P1 findings
### P[0/1] — [Finding]
- Evidence:
- Why it matters:
- Fix:
- Acceptance criteria:

## Section-by-section notes
| Section | Current pattern | Issue | Better wireframe option | Priority |
|---|---|---|---|---|

## Coherence pass
- User journey/task flow:
- Hierarchy:
- Accessibility/responsiveness/performance:
- Build/security/compatibility readiness:
- Trust:
- Brand:

## Fix plan
### Now
### Next
### Later / experiments
```

## Audit discipline
- Do not over-index on taste. Tie findings to task success, comprehension, accessibility, performance, trust, or maintainability.
- If evidence is missing, label the finding as Risk or Unknown and say what to test.
- Do not claim WCAG conformance without appropriate testing.
- Do not claim performance failure without measurement unless phrased as risk.
- Do not claim production readiness without build validation evidence or explicit skipped-check rationale.
- Do not ignore platform constraints: platform/CMS/runtime can invalidate otherwise good UX decisions.
- Prefer fewer high-leverage findings over a long undifferentiated issue list.
