# UX/UI Structure Gates

Use after platform/system architecture gates, SEO/GEO gates where relevant, and technical/design decision gates, before visual styling or implementation. These gates shape the actual site/product experience: site tree, flows, screens, components, states, and responsive behavior. Platform constraints from `platform-architecture-gates.md` and public-page SEO/GEO constraints from `seo-geo-gates.md` should inform every UX/UI decision.

## Scope boundary
This is not a copywriting worksheet. Do not block on final headlines, brand claims, testimonials, pricing language, or sales copy. Use placeholders and identify content slots. Only ask content questions when content structure affects IA, component shape, accessibility, or data requirements.

## Required artifacts for new sites or major redesigns
Do not build until these exist, even if rough:

1. Site tree / sitemap
2. Primary user journeys
3. Page inventory and page roles
4. Key flows and interaction states
5. Section-level page architecture
6. UX wireframe choices
7. UI system direction
8. Content/data slots and state requirements
9. Platform-driven constraints from CMS, framework, hosting, and integrations
10. SEO/GEO-driven constraints for public/indexable routes

## Gate A — Site tree / Sitemap
Ask the user to choose or approve the information architecture.

Common sitemap patterns:
1. **Single surface** — one page/screen with section anchors or panels.
2. **Small public site** — Home, Product/Service, Resources, Contact/Login.
3. **SaaS/product site** — Home, Product, Use cases, Pricing, Docs, Login/Signup.
4. **Marketplace/ecommerce** — Home, Category, Product, Cart, Checkout, Account, Support.
5. **Editorial/content** — Home, Topics, Article, Author, Archive, Search.
6. **Docs/product-led** — Home, Docs, API, Guides, Examples, Changelog, Support, Dashboard.
7. **App/product shell** — Dashboard, Object list, Object detail, Create/edit flows, Settings, Notifications, Help.

Output:
```md
## Site Tree
- Home
  - Section anchors...
- Page...
```

## Gate B — User journey map
Map the journey before choosing sections/components.

Required journey fields:
- Entry point: route, referral, in-product trigger, search, notification, direct.
- User state: new, evaluating, returning, operating, blocked, advanced.
- User question or decision.
- Required UI object/content slot.
- User action.
- System feedback.
- Failure/drop-off risk.

Journey template:
```md
| Stage | User question/decision | Page/screen/section | UI object/content slot | Action | System feedback | Risk |
|---|---|---|---|---|---|---|
| Arrive | Am I in the right place? | Hero/header | [clear title/summary] | Continue / primary action | Visible next step | Bounce |
```

## Gate C — Page/screen roles
Every page/screen needs one primary job. Assign each a role:
- **Orient** — establish context and available paths.
- **Browse** — explore choices or objects.
- **Compare** — evaluate alternatives.
- **Transact** — submit, purchase, signup, book, or confirm.
- **Operate** — use product functionality.
- **Create/edit** — manipulate data or configuration.
- **Learn** — understand instructions/docs/content.
- **Support/recover** — resolve issue or error.
- **Onboard** — reach first successful action.

Ask: Which pages/screens are essential now, which can wait?

## Gate D — Key flows and states
For each important user action, define the flow.

Common flows:
- Land → inspect → choose path → act.
- Browse → filter/sort → detail → action.
- Search → results → detail → refinement.
- Signup → onboarding → first success.
- Dashboard → object list → detail → edit/create → confirmation.
- Form start → validation → submit → success/error.
- AI prompt → result → inspect provenance → refine → approve/export.
- Support search → article → escalation.

Flow template:
```md
## Flow: [name]
1. Trigger:
2. Screen/section sequence:
3. User decisions:
4. System feedback:
5. Empty/loading/error states:
6. Success state:
7. Accessibility notes:
```

## Gate E — Section/screen architecture
Before UI styling, choose section/screen order and component roles.

Common public-page section sequences:
1. Header → hero/context → key actions → supporting modules → details → FAQ/support → final action.
2. Header → interactive demo/input → examples/results → supporting modules → action.
3. Header → category/path chooser → tailored modules → comparison/detail → action.
4. Header → content index → featured content → topic modules → newsletter/support.

Common app-screen structures:
1. Header/context → status/summary → primary workspace → side context → actions.
2. Toolbar/filter → table/cards → detail drawer → bulk actions.
3. Empty state → setup checklist → first action → feedback.
4. Object header → tabs → detail panels → activity/history → actions.

Output for each page/screen:
```md
## Architecture: [Page/Screen]
1. Region/component — intent:
2. Region/component — intent:
```

## Gate F — UX wireframe decisions
For each section/screen, choose a wireframe family from `wireframe-options.md`.

Required decision fields:
- Section/screen intent.
- Candidate layouts considered.
- Selected layout.
- Why it wins technically/UX-wise.
- Mobile/high-zoom behavior.
- Accessibility/performance risks.

## Gate G — UI system direction
Only after UX is shaped, choose UI system primitives.

Decisions:
- Typography: editorial, technical, neutral, dense/productive, display-led.
- Density: spacious, balanced, compact.
- Corners: sharp, slight radius, pill, organic.
- Depth: flat, subtle elevation, layered, glass/material.
- Color: monochrome, restrained accent, expressive palette, dark-first.
- Media/data: product screenshots, icons, illustration, photography, abstract, data viz.
- Motion: none, subtle state, guided, workspace manipulation, immersive.

## Gate H — Content/data slots and state requirements
Before implementation, list structure, not final copy.

Examples:
- Required text slots: title, summary, labels, helper text, error text.
- Required media/data: screenshots, product images, icons, charts, tables.
- Required objects: user, product, plan, article, order, task, result.
- Required states: empty, loading, error, success, disabled, selected, expanded, permission denied.
- Required legal/security/compliance slots where relevant.
- Required AI provenance/result/retry/approval slots where relevant.

## Required pre-build recap
Before code/design execution, produce:
```md
## Pre-build UX/UI Recap
- Site tree:
- Primary journeys:
- Page/screen roles:
- Key flows/states:
- Page/screen architectures:
- Wireframe choices:
- UI system direction:
- Content/data slots:
- Technical/design tradeoffs accepted:
```
Ask user to approve or adjust unless they explicitly waived review.
