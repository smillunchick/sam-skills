# Primitive Filter and Network Map

Use this before designing or building. Not every primitive applies to every project, but every project must explicitly filter the catalog, then run the relevant primitives and resolve technical/design interactions and tradeoffs.

## Scope boundary
This is a UX/UI/frontend primitive network, not a copywriting or marketing-positioning system. “Content” means content structure, slots, labels, object fields, and placeholders needed for layout/semantics/accessibility — not final sales copy. Do not block work waiting for headlines or proof wording unless the missing content changes IA, component shape, or user flow.

## Required top-of-work filter
At the top of a design brief, implementation plan, or build response, include:

```md
## Primitive Filter
- Surface type: [public landing / app / ecommerce / docs / editorial / AI / other]
- Primary user task/action: ...
- High-risk dimensions: [accessibility / performance / task completion / trust/safety / AI / data / legal / responsiveness]
- Must-run primitive clusters: ...
- Should-run primitive clusters: ...
- Deferred / not relevant: ... with reasons
```

Then create a table:

```md
| Primitive | Relevance | Why | Linked primitives / tradeoffs | Decision |
|---|---|---|---|---|
| P001 Task clarity | Must | Primary user action depends on it | P039, P151, P052 | Header/hero/workspace prioritize one job |
```

Relevance labels:
- **Must** — required for this build to be good/safe.
- **Should** — materially improves outcome.
- **Consider** — useful if budget/scope allows.
- **N/A** — genuinely not applicable; explain why.
- **Deferred** — applicable but intentionally postponed; explain risk.

## Network tags
Each primitive has tags. Tags determine links and tradeoff checks.

- **Intent** — user task, goal, decision, action, state.
- **IA** — site tree, navigation, page structure, content hierarchy.
- **Semantic** — HTML, landmarks, headings, labels, machine-readable structure.
- **A11y** — accessibility, assistive tech, WCAG, keyboard, contrast.
- **Perf** — Core Web Vitals, JS, media, fonts, third parties.
- **Responsive** — viewport, container, device, input, zoom.
- **Visual** — typography, color, spacing, layout, imagery, brand.
- **Motion** — animation, transitions, state, continuity.
- **Trust** — consent, privacy, security, ethics, safety, system limits.
- **AI** — AI UI, provenance, agent-readable, personalization.
- **SEO/GEO** — indexability, metadata, schema, canonicals, internal links, AI answerability, local/international SEO.
- **DS** — design system, tokens, governance, reuse.
- **Measure** — analytics, RUM, experiments, QA signals.
- **Platform** — platform choice, rendering, hosting, CMS, integrations, deployment, ownership.
- **Build** — lint/typecheck/tests/build/bundle/audit/validation evidence.
- **Security** — headers, PII, auth/session, consent, third-party risk, AI data handling.
- **Compat** — browser/device support, progressive enhancement, no-JS/reduced-JS, feature detection.
- **State** — loading, empty, error, success, permission, offline, retry, undo, confirmation.
- **Media** — images, video, formats, renditions, dimensions, alt/captions/transcripts.
- **I18n** — localization, RTL, formatting, translation workflow, hreflang.
- **Forms** — input, validation, errors, submission/task flows.
- **Content** — content model, labels, fields, placeholders, editorial structure.

## Edge map: required tradeoff checks
When primitives share or oppose tags, compare them explicitly.

1. **Intent ↔ IA ↔ Content**: user task determines site tree, screen/section order, labels, and content slots. Do not pick layouts before this is resolved.
2. **Semantic ↔ A11y ↔ SEO/GEO ↔ AI ↔ Measure**: semantic structure serves screen readers, search crawlers, AI extraction, analytics, and test automation.
3. **SEO/GEO ↔ Platform ↔ IA ↔ Content**: indexability, metadata, schema, internal linking, rendering, and CMS fields must be designed together for public pages.
4. **Visual ↔ A11y**: contrast, focus states, glass/blur, color reliance, typography, and density must remain perceivable and operable.
5. **Visual ↔ Perf**: heavy imagery, custom fonts, blur, WebGL, video, and decorative surfaces must fit performance budgets.
6. **Motion ↔ A11y ↔ Perf**: motion must explain, not distract; support reduced motion; avoid main-thread/scroll jank.
7. **Responsive ↔ IA ↔ A11y**: mobile/high-zoom layouts must preserve order, relationships, focus flow, and touch targets.
8. **Trust ↔ AI ↔ Personalization**: adaptive experiences require disclosure, consent, control, and recovery.
9. **Platform ↔ Perf ↔ A11y ↔ DS ↔ SEO/GEO**: platform choice constrains rendering, semantics, component model, editor workflow, performance budgets, accessibility feasibility, metadata, sitemaps, and schema.
10. **DS ↔ All implementation primitives**: repeated patterns should be tokenized/componentized with accessibility contracts.
11. **Measure ↔ All outcome claims**: if a design decision claims task-completion, performance, accessibility, SEO/GEO visibility, or UX improvement, define how it will be measured.
12. **Build ↔ All implementation primitives**: no primitive counts as done without validation evidence or an explicit skipped-check rationale.
13. **Security ↔ Forms ↔ Trust ↔ Platform**: forms, auth, analytics, AI, and third-party scripts require data/security/privacy review.
14. **Compat ↔ Responsive ↔ A11y ↔ Perf**: progressive enhancement and device/browser support constrain layout, interaction, and JS choices.
15. **State ↔ Forms ↔ A11y ↔ Motion**: loading/error/success/permission/offline states must be visible, announced, recoverable, and not motion-dependent.
16. **Media ↔ Perf ↔ A11y ↔ Visual**: image/video choices affect LCP, CLS, alt/captions, contrast, and brand expression.
17. **I18n ↔ IA ↔ SEO/GEO ↔ Visual**: locale routing, hreflang, text expansion, RTL, and font coverage affect page structure and layout.
18. **Forms ↔ Trust ↔ A11y ↔ Task completion**: forms are high-risk; labels, validation, privacy, and error recovery must be designed together.

## Complete primitive catalog

| ID | Primitive | Tags |
|---|---|---|
| P001 | Task clarity | Intent, IA, Content |
| P002 | Semantic structure | Semantic, A11y, AI, Measure |
| P003 | Accessibility | A11y, Semantic, Responsive |
| P004 | Performance | Perf, Responsive, Measure |
| P005 | Responsive systems | Responsive, IA, A11y |
| P006 | Trust | Trust, Content, Intent |
| P007 | Distinctive craft | Visual, Motion, Content |
| P008 | Continuous measurement | Measure, Perf, A11y, Intent |
| P009 | Clear hierarchy | IA, Visual, Content |
| P010 | Feedback | Motion, A11y, Intent |
| P011 | Consistency | IA, DS, Visual |
| P012 | Recognition over recall | IA, A11y, Content |
| P013 | Error prevention | Forms, A11y, Trust |
| P014 | Forgiving forms | Forms, A11y, Trust |
| P015 | Fast response | Perf, Motion, Intent |
| P016 | INP-era responsiveness | Perf, Motion, Responsive |
| P017 | WCAG 2.2 / EAA compliance pressure | A11y, Trust, Semantic |
| P018 | Container-query layouts | Responsive, DS, Visual |
| P019 | Tokenized design systems | DS, Visual, A11y |
| P020 | Privacy-aware personalization | Trust, AI, Measure |
| P021 | AI-interface transparency | AI, Trust, Content |
| P022 | Human-legible pages | Content, IA, Visual |
| P023 | Assistive-tech-legible pages | A11y, Semantic |
| P024 | Search-engine-legible pages | Semantic, Content, AI |
| P025 | Analytics-legible pages | Measure, Semantic, Intent |
| P026 | AI-agent-legible pages | AI, Semantic, Content |
| P027 | Clarity over novelty | Intent, Visual, IA |
| P028 | “Where am I?” clarity | IA, Semantic, Visual |
| P029 | “What is this?” clarity | Intent, Content, IA |
| P030 | “What can I do?” clarity | Intent, IA, Forms |
| P031 | “Why should I trust it?” clarity | Trust, Content |
| P032 | “What happens next?” clarity | Intent, Motion, Forms |
| P033 | Structure as design | Semantic, IA, DS |
| P034 | Speed as felt quality | Perf, Visual, Motion |
| P035 | Accessibility as quality floor | A11y, Trust, DS |
| P036 | Responsive design as context design | Responsive, IA, A11y |
| P037 | Disciplined expressiveness | Visual, Perf, A11y |
| P038 | AI trust layer | AI, Trust, A11y |
| P039 | Task-first IA | IA, Intent, Content |
| P040 | User-language navigation labels | IA, Content, A11y |
| P041 | Small, stable navigation | IA, Responsive, A11y |
| P042 | Search | IA, Content, Measure |
| P043 | Filters | IA, Forms, Responsive |
| P044 | Breadcrumbs | IA, Semantic, A11y |
| P045 | Local navigation | IA, Semantic, Responsive |
| P046 | Progressive disclosure | IA, A11y, Content |
| P047 | Visible form labels | Forms, A11y, Semantic |
| P048 | Grouped form fields | Forms, IA, A11y |
| P049 | Inline validation | Forms, A11y, Motion |
| P050 | Forgiving input formats | Forms, A11y, Trust |
| P051 | Clear form errors | Forms, A11y, Content |
| P052 | Visual hierarchy via type | Visual, IA, Content |
| P053 | Visual hierarchy via weight | Visual, IA |
| P054 | Visual hierarchy via spacing | Visual, IA, A11y |
| P055 | Visual hierarchy via color | Visual, A11y |
| P056 | Visual hierarchy via proximity | Visual, IA |
| P057 | Visual hierarchy via elevation | Visual, IA, Perf |
| P058 | Visual hierarchy via motion | Motion, Visual, A11y |
| P059 | Variable typography | Visual, Perf, DS |
| P060 | Fluid typography | Visual, Responsive, A11y |
| P061 | Disciplined line length | Visual, A11y, Content |
| P062 | Font fallback matching | Visual, Perf, DS |
| P063 | Semantic background colors | Visual, DS, A11y |
| P064 | Semantic surface colors | Visual, DS, A11y |
| P065 | Semantic text colors | Visual, DS, A11y |
| P066 | Semantic muted colors | Visual, DS, A11y |
| P067 | Semantic border colors | Visual, DS |
| P068 | Semantic focus colors | Visual, A11y, DS |
| P069 | Semantic success colors | Visual, Forms, A11y |
| P070 | Semantic warning colors | Visual, Forms, A11y |
| P071 | Semantic danger colors | Visual, Forms, A11y |
| P072 | Semantic info colors | Visual, Forms, A11y |
| P073 | Designed focus states | A11y, Visual, DS |
| P074 | Dark/light themes | Visual, A11y, DS |
| P075 | Contrast-aware image handling | Visual, A11y, Perf |
| P076 | Glass/blur/3D with safeguards | Visual, Perf, A11y |
| P077 | Multi-context component design | Responsive, DS, A11y |
| P078 | Narrow-card behavior | Responsive, DS, Visual |
| P079 | Mobile full-width behavior | Responsive, A11y, IA |
| P080 | Desktop-column behavior | Responsive, Visual, IA |
| P081 | Modal/drawer behavior | Responsive, A11y, Motion |
| P082 | High-zoom behavior | Responsive, A11y, Visual |
| P083 | Container queries | Responsive, DS, Perf |
| P084 | `clamp()` type scales | Responsive, Visual, DS |
| P085 | `clamp()` spacing scales | Responsive, Visual, DS |
| P086 | Responsive images | Responsive, Perf, Visual |
| P087 | Explicit media dimensions | Perf, Responsive, Visual |
| P088 | CLS prevention | Perf, Responsive, Visual |
| P089 | Touch targets | Responsive, A11y, Forms |
| P090 | Thumb zones | Responsive, Forms, IA |
| P091 | Hover alternatives | Responsive, A11y, Motion |
| P092 | Keyboard flow | A11y, IA, Forms |
| P093 | WCAG 2.2 AA acceptance criteria | A11y, Trust, DS |
| P094 | Native controls first | A11y, Semantic, Forms |
| P095 | ARIA only when needed | A11y, Semantic |
| P096 | ARIA tested when used | A11y, Semantic, Measure |
| P097 | Keyboard-only critical journeys | A11y, IA, Forms |
| P098 | Screen-reader names | A11y, Semantic, Content |
| P099 | Screen-reader roles | A11y, Semantic |
| P100 | Screen-reader states | A11y, Semantic, Motion |
| P101 | Automated scans in CI | A11y, Measure, DS |
| P102 | Manual accessibility audits | A11y, Measure, Trust |
| P103 | Disabled-user testing for high-stakes flows | A11y, Measure, Trust |
| P104 | RUM over Lighthouse-only testing | Measure, Perf |
| P105 | Route-level JS budgets | Perf, DS, Measure |
| P106 | Deliberate LCP element design | Perf, Visual, Content |
| P107 | INP protection | Perf, Motion, Forms |
| P108 | Reduced main-thread JS | Perf, Motion |
| P109 | Long-task reduction | Perf, Motion |
| P110 | CLS prevention with reserved space | Perf, Responsive, Visual |
| P111 | Third-party script governance | Perf, Trust, Measure |
| P112 | Motion scale | Motion, DS, A11y |
| P113 | Duration scale | Motion, DS, Perf |
| P114 | Easing/spring system | Motion, DS, Visual |
| P115 | Motion distance rules | Motion, A11y, Responsive |
| P116 | Opacity choreography | Motion, Visual, A11y |
| P117 | Reduced-motion variants | Motion, A11y, DS |
| P118 | Motion for state | Motion, A11y, Forms |
| P119 | Motion for causality | Motion, IA, A11y |
| P120 | Motion for continuity | Motion, IA, Visual |
| P121 | Motion for attention | Motion, Visual, A11y |
| P122 | Motion for brand feel | Motion, Visual, DS |
| P123 | Avoid scroll hijacking | Motion, A11y, Perf |
| P124 | Avoid decorative animation on core task paths | Motion, Perf, Intent |
| P125 | Tokens | DS, Visual, A11y |
| P126 | Components | DS, Semantic, A11y |
| P127 | Patterns | DS, IA, Forms |
| P128 | Documentation | DS, Content, Measure |
| P129 | Governance | DS, Trust, Measure |
| P130 | Accessibility contracts | DS, A11y, Semantic |
| P131 | Content voice | DS, Content, Trust |
| P132 | Motion rules | DS, Motion, A11y |
| P133 | AI-generation guardrails | DS, AI, Trust |
| P134 | Design system as internal platform | DS, Measure, Governance |
| P135 | State what AI can do | AI, Trust, Content |
| P136 | State what AI cannot do | AI, Trust, Content |
| P137 | Show sources/provenance for factual outputs | AI, Trust, Semantic |
| P138 | Undo | AI, Forms, Trust |
| P139 | Retry | AI, Forms, Motion |
| P140 | Edit | AI, Forms, Intent |
| P141 | Escalate | AI, Trust, Support |
| P142 | Human handoff | AI, Trust, Support |
| P143 | Avoid fake friendship/humanization | AI, Trust, Content |
| P144 | Consent-aware personalization | AI, Trust, Forms |
| P145 | Explanation-aware personalization | AI, Trust, Content |
| P146 | User-controlled personalization | AI, Trust, Forms |
| P147 | AI does not automatically fix accessibility | AI, A11y, Trust |
| P148 | Trendy visuals must prove usability/performance value | Visual, Perf, A11y |
| P149 | WCAG conformance is not the same as usable accessibility | A11y, Measure, Trust |
| P150 | Personalization must not become manipulation | AI, Trust, Forms |
| P151 | Clarify primary jobs-to-be-done | Intent, IA, Content |
| P152 | Clarify trust barriers | Trust, Intent, Content |
| P153 | Build semantic content/page model | Semantic, IA, Content |
| P154 | Establish accessibility budgets | A11y, DS, Measure |
| P155 | Establish performance budgets | Perf, DS, Measure |
| P156 | Design responsive components with container queries | Responsive, DS, Visual |
| P157 | Create distinctive visual language within usability constraints | Visual, A11y, Trust |
| P158 | Add motion only where it improves outcomes | Motion, Intent, Perf |
| P159 | Add AI only where it improves outcomes | AI, Intent, Trust |
| P160 | Instrument RUM | Measure, Perf |
| P161 | Instrument accessibility regression checks | Measure, A11y, DS |
| P162 | Instrument analytics | Measure, Intent, Semantic |
| P163 | Instrument support signals | Measure, Trust, Content |
| P164 | Instrument experiments | Measure, Intent, Trust |
| P165 | Platform choice fit | Platform, Perf, A11y, DS |
| P166 | Rendering/runtime strategy | Platform, Perf, Semantic |
| P167 | Hosting/deployment model | Platform, Perf, Measure |
| P168 | CMS/content model | Platform, Content, Semantic |
| P169 | Editor workflow and permissions | Platform, DS, Content |
| P170 | Integration architecture | Platform, Trust, Perf |
| P171 | Form/CRM/action plumbing | Platform, Forms, Measure |
| P172 | Auth/account architecture | Platform, Trust, A11y |
| P173 | Ecommerce/payment architecture | Platform, Forms, Trust |
| P174 | Search architecture | Platform, IA, Measure |
| P175 | Analytics/RUM architecture | Platform, Measure, Perf |
| P176 | Design-system implementation substrate | Platform, DS, Visual |
| P177 | Platform accessibility feasibility | Platform, A11y, Semantic |
| P178 | Platform performance feasibility | Platform, Perf, Responsive |
| P179 | Lock-in/export/migration risk | Platform, Trust, DS |
| P180 | Maintenance ownership model | Platform, DS, Measure |
| P181 | Indexability model | SEO/GEO, Platform, Semantic |
| P182 | Canonical URL strategy | SEO/GEO, Platform, IA |
| P183 | Robots and sitemap strategy | SEO/GEO, Platform, Measure |
| P184 | Metadata templates | SEO/GEO, Content, Platform |
| P185 | OpenGraph/social metadata | SEO/GEO, Content, Visual |
| P186 | Schema.org structured data | SEO/GEO, Semantic, Content |
| P187 | Internal linking architecture | SEO/GEO, IA, Content |
| P188 | Breadcrumb schema and UX | SEO/GEO, IA, Semantic |
| P189 | Faceted navigation SEO policy | SEO/GEO, IA, Ecommerce |
| P190 | Programmatic content quality guardrails | SEO/GEO, Content, Trust |
| P191 | AI answerability blocks | SEO/GEO, AI, Content |
| P192 | Entity clarity | SEO/GEO, Semantic, Content |
| P193 | Source/provenance blocks | SEO/GEO, AI, Trust |
| P194 | Freshness/versioning model | SEO/GEO, Content, Measure |
| P195 | Local SEO model | SEO/GEO, Trust, Content |
| P196 | International SEO/hreflang model | SEO/GEO, Platform, Content |
| P197 | SEO/GEO rendering feasibility | SEO/GEO, Platform, Perf |
| P198 | Search visibility monitoring | SEO/GEO, Measure, Platform |
| P199 | AI-search/GEO monitoring | SEO/GEO, AI, Measure |
| P200 | Experimental AI-readable files policy | SEO/GEO, AI, Platform |
| P201 | Build validation gates | Build, Measure, Platform |
| P202 | Lint/typecheck/test/build evidence | Build, Measure, DS |
| P203 | Bundle analysis/build output review | Build, Perf, Measure |
| P204 | Visual regression/screenshot evidence | Build, Visual, Responsive |
| P205 | Lighthouse/WebPageTest lab audit | Build, Perf, Measure |
| P206 | Axe/pa11y/accessibility scan | Build, A11y, Measure |
| P207 | Manual keyboard validation evidence | Build, A11y, Forms |
| P208 | Metadata/schema/link validation | Build, SEO/GEO, Measure |
| P209 | Concrete LCP implementation strategy | Perf, Build, Media |
| P210 | Concrete INP implementation strategy | Perf, Build, State |
| P211 | Concrete CLS implementation strategy | Perf, Build, Media |
| P212 | Font loading/subsetting strategy | Perf, Visual, Build |
| P213 | Third-party script loading policy | Perf, Security, Platform |
| P214 | Accessibility implementation test matrix | A11y, Build, Compat |
| P215 | Focus management contract | A11y, State, Motion |
| P216 | Live region/status announcement policy | A11y, State, Forms |
| P217 | Component API/slots/props contract | DS, Build, Platform |
| P218 | Component variant/state contract | DS, State, Visual |
| P219 | Component responsive/container contract | DS, Responsive, Compat |
| P220 | Component accessibility contract | DS, A11y, Build |
| P221 | Security headers/CSP policy | Security, Platform, Trust |
| P222 | PII/form data handling | Security, Forms, Trust |
| P223 | Consent and analytics privacy policy | Security, Trust, Measure |
| P224 | Auth/session security model | Security, Platform, Trust |
| P225 | AI data handling policy | Security, AI, Trust |
| P226 | Browser/device support baseline | Compat, Responsive, Platform |
| P227 | Progressive enhancement/no-JS policy | Compat, Semantic, Platform |
| P228 | Feature detection/polyfill policy | Compat, Build, Platform |
| P229 | Input parity/touch-keyboard policy | Compat, A11y, Responsive |
| P230 | State inventory | State, Forms, A11y |
| P231 | Error taxonomy | State, Trust, Content |
| P232 | Retry/undo/confirmation policy | State, Forms, Trust |
| P233 | Media rendition/format pipeline | Media, Perf, Build |
| P234 | Alt/caption/transcript workflow | Media, A11y, Content |
| P235 | LCP/media priority policy | Media, Perf, Build |
| P236 | RUM/error/uptime observability | Measure, Build, Platform |
| P237 | Event taxonomy for primary actions | Measure, Intent, State |
| P238 | Alert thresholds/regression monitoring | Measure, Build, Perf |
| P239 | I18n locale/routing/translation workflow | I18n, Platform, Content |
| P240 | RTL/text expansion/formatting support | I18n, Visual, Responsive |

## Cluster defaults by surface type

| Surface type | Must-run clusters |
|---|---|
| Public landing | Platform, SEO/GEO, Intent, IA, Content slots, Visual, A11y, Perf, Compat, Build, Security if forms/scripts, Media if visual, Measure |
| SaaS/product app | Platform, Intent, IA, Semantic, A11y, Responsive, Forms, State, DS, Security, Compat, Build, Measure, Perf; add SEO/GEO for public marketing/docs routes |
| Ecommerce | Platform, SEO/GEO, Intent, IA, Forms, State, Trust, Security, A11y, Perf, Responsive, Media, Compat, Build, Measure |
| Docs/knowledge base | Platform, SEO/GEO, IA, Semantic, Content slots, A11y, Perf, Compat, Build, Measure, I18n if global |
| Editorial/content | Platform, SEO/GEO, Content structure, IA, Visual, Semantic, A11y, Perf, Media, Compat, Build |
| AI-native surface | Platform, SEO/GEO if public, AI, Trust, Security, A11y, Semantic, Forms, State, Compat, Build, Measure, Perf |
| Regulated/high-risk | Platform, SEO/GEO if public, A11y, Trust, Security, Semantic, Measure, Forms, State, DS, Build, Compat |

## Required primitive run-through
For each primitive marked Must or Should:
1. State current design decision.
2. Name linked primitives.
3. Identify tradeoff or reinforcement.
4. Resolve the tradeoff.
5. Define acceptance criteria.

Example:
```md
### P076 Glass/blur/3D with safeguards — Consider
- Linked: P075 contrast-aware images, P106 LCP element, P117 reduced-motion variants, P148 trendy visuals prove value.
- Tradeoff: premium materiality vs contrast/LCP.
- Decision: use glass only on non-critical decorative cards, not hero text container.
- Acceptance: text contrast passes, no backdrop-filter on LCP hero, reduced transparency fallback.
```
