# Interactive Technical/Design Decision Gates

Use for new builds, redesigns, product surfaces, landing pages, or major UI changes where design direction is not already fixed. Run platform/system architecture gates first when implementation platform is not already fixed.

## Scope boundary
This is a **technical UX/UI design gate**, not a copywriting or marketing strategy interview. Do not get stuck asking for titles, brand slogans, validation wording, positioning, or sales narrative. If content is missing, use structural placeholders (`[title slot]`, `[validation slot]`, `[primary action]`) and keep moving.

Only ask copy/marketing questions when they block layout, flow, accessibility, or data architecture. Otherwise, infer placeholder content and mark it as replaceable.

## Failure mode this prevents
Do not silently infer all technical/design choices and start building. The skill must surface choices, tradeoffs, and consequences before committing to layout, flow, component model, responsive behavior, interaction model, or implementation architecture.

## When gates are required
Required unless the user explicitly says: "no questions", "decide for me", "autonomous", "just build", or provides a sufficiently detailed brief that answers the gate.

Even in autonomous mode, state assumed technical/design choices before acting.

## Gate rules
- Ask exactly one focused question at a time when using `ask_user`.
- Present 3–5 concrete technical/design options.
- Explain tradeoffs briefly.
- Record the chosen direction in the design brief.
- Do not implement visual/code direction until Gate 1–5 are resolved.
- Gate 6–8 can be batched only if user asks for speed.

## Gate 0 — Build surface and constraints
Ask if missing: surface type, implementation target/platform, existing design system, required pages/screens, primary user action, hard constraints.

Example:
> What kind of web surface are we designing first?
Options: public landing page, product app/dashboard, ecommerce flow, editorial/content, docs/knowledge base, AI-native interface, other.

## Gate 1 — Information architecture shape
Choose the structural model, not the sales narrative.

Options:
1. **Single-page section flow** — one page with anchored sections.
2. **Small site tree** — home + a few secondary pages.
3. **Content hub** — index/search/topics/detail pages.
4. **Transactional funnel** — browse/configure/form/checkout/confirmation.
5. **App shell** — nav + workspace + object/detail/settings screens.

## Gate 2 — Primary user flow model
Choose the core interaction path.

Options:
1. **Linear flow** — user proceeds step by step.
2. **Hub-and-spoke** — user starts central and branches by goal.
3. **Search/filter led** — user narrows large information/object space.
4. **Object lifecycle** — list → detail → create/edit → state change.
5. **Conversational/delegated** — user intent → AI/system action → review/confirm.

## Gate 3 — Page/screen layout system
Choose the wireframe family before visual styling.

Options:
1. **Editorial column** — linear content, strong reading rhythm.
2. **Split layout** — primary content/action paired with visual/detail panel.
3. **Card/grid system** — modular sections, bento, object collections.
4. **Sidebar + workspace** — navigation/filter/context plus main work area.
5. **Dashboard/data layout** — metrics, tables, charts, status, controls.

## Gate 4 — Component/state complexity
Choose how much UI state the build needs.

Options:
1. **Static content components** — sections, cards, CTAs, images.
2. **Interactive content components** — tabs, accordions, carousels, filters.
3. **Form workflow components** — validation, errors, multi-step, submission states.
4. **Data/object components** — tables, lists, detail drawers, bulk actions.
5. **AI/action components** — prompt input, generated results, provenance, approval/retry.

## Gate 5 — Responsive behavior model
Choose the adaptation strategy.

Options:
1. **Simple fluid stack** — mobile-first sections stack cleanly.
2. **Container-query components** — components adapt to their parent contexts.
3. **Adaptive navigation** — different nav patterns by viewport/input.
4. **Dense data adaptation** — tables/cards/detail views transform for small screens.
5. **High-zoom/accessibility-first** — optimized for zoom, keyboard, reduced motion, large text.

## Gate 6 — UI system primitives
Choose the interface material, not copy tone.

Options:
1. **Quiet system UI** — neutral, utilitarian, low visual noise.
2. **Editorial premium** — typography/spacing-led, restrained components.
3. **Technical/productive** — compact density, tables, panels, clear controls.
4. **Expressive brand system** — stronger color/shape/illustration, still accessible.
5. **Layered/material** — depth/glass/elevation, strict contrast/performance safeguards.

## Gate 7 — Interaction/motion model
Choose motion by function.

Options:
1. **Minimal** — focus/hover/loading only; max performance.
2. **Stateful** — transitions clarify open/close, selection, validation, loading.
3. **Guided** — reveals, callouts, progress, product tours.
4. **Manipulative workspace** — drag/drop, resize, reorder, command palette.
5. **Immersive** — scroll/3D/video; requires reduced-motion and performance budgets.

## Gate 8 — Implementation priority
Choose the engineering/design priority. If platform/runtime/CMS/hosting are not fixed, run `platform-architecture-gates.md` before this gate.

Options:
1. Fastest shippable version.
2. Best accessibility/compliance confidence.
3. Best performance/Core Web Vitals.
4. Most reusable design-system foundation.
5. Best editor/CMS maintainability.
6. Highest visual craft within technical guardrails.

## Required post-gate summary
Before building, summarize:
- Surface, platform, and constraints
- IA shape
- Primary flow model
- Layout system
- Component/state complexity
- Responsive behavior model
- UI system primitives
- Interaction/motion model
- Implementation priority
- Key technical/design tradeoffs accepted
- Copy/content placeholders, if any

Ask: “Do you want to change any technical/design choice before I proceed?”

If user says proceed, then build/design.
