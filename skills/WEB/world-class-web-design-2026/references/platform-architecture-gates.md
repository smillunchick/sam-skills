# Platform and System Architecture Gates

Use before implementation or before choosing wireframes that depend on runtime, CMS, integrations, or maintainability. This is mandatory for new builds, rebuilds, migrations, CMS-backed sites, app surfaces, ecommerce, and any production implementation.

## Scope
This is the technical substrate decision layer: platform, rendering, hosting, CMS, data model, integrations, design-system implementation, performance budget, accessibility support, editor workflow, deployment, analytics, and ownership.

## Gate A — Platform class
Choose the build platform before implementation.

Options:
1. **Hand-coded static HTML/CSS/JS** — best control, speed, simplicity; weak editor workflow unless paired with CMS.
2. **Astro/static-first** — content-heavy, high performance, componentized islands; good for marketing/docs/editorial.
3. **Next.js/React on Vercel** — app-like UX, dynamic routes, auth/data, RSC/SSR/ISR; higher complexity/JS risk.
4. **Webflow** — visual CMS/editor workflow, marketing sites, fast iteration; custom logic and code governance constraints.
5. **Framer** — polished interactive marketing/prototype sites; accessibility/CMS/custom logic require scrutiny.
6. **WordPress** — mature CMS/editor ecosystem, plugins, SEO/content teams; performance/security/plugin governance required.
7. **Shopify** — ecommerce primitives, checkout, catalog, payments; design flexibility constrained by commerce model.
8. **Headless CMS + frontend** — best structured content + custom frontend; more integration/build complexity.
9. **Low-code/internal app platform** — speed for internal tools; design/performance/a11y limits vary.

Decision fields:
- Why this platform fits the user task and maintenance model.
- What it makes easy.
- What it makes hard/risky.
- What constraints it imposes on design primitives.

## Gate B — Rendering and runtime strategy
Choose how pages/screens render. For public/indexable routes, coordinate with `seo-geo-gates.md` so metadata, schema, canonical URLs, and primary content exist in crawlable HTML whenever possible.

Options:
1. **Static pre-render** — fastest/reliable; good for stable content.
2. **SSG + CMS rebuilds** — content-managed static pages.
3. **ISR / cached dynamic** — mostly static with periodic updates.
4. **SSR/server-first** — personalized/authenticated/dynamic pages.
5. **Client-heavy SPA** — app-like interactions; higher INP/SEO/a11y risk.
6. **Islands/partial hydration** — static shell plus targeted interactivity.
7. **Edge/runtime personalization** — powerful but raises caching/privacy/debug complexity.

Must specify:
- LCP strategy.
- JS/hydration strategy.
- Cache strategy.
- Failure/offline/degraded behavior if relevant.

## Gate C — Content/CMS architecture
If content changes after launch, define the content model and editor workflow. For public/indexable content, include SEO/GEO fields from `seo-geo-gates.md` in the CMS model: title, description, canonical, OG image, schema fields, last-modified, entity/source fields where relevant.

Options:
1. **No CMS** — code-owned content.
2. **Built-in CMS** — Webflow/WordPress/Shopify/Framer collections.
3. **Headless CMS** — Sanity, Contentful, Strapi, Payload, Directus, etc.
4. **File-based content** — Markdown/MDX/content collections.
5. **Database-backed content** — custom admin/app data.

Define:
- Content types and fields.
- Reusable sections/modules.
- Editor permissions/workflow.
- Draft/preview/publish.
- Localization needs.
- Media handling and alt-text workflow.

## Gate D — Data and integration architecture
List required systems before layout/code.

Common integrations:
- Forms/CRM/email automation.
- Auth/accounts.
- Payments/checkout/subscriptions.
- Search.
- Analytics/RUM/session replay.
- A/B testing/feature flags.
- Customer support/chat.
- CMS/media CDN.
- AI APIs/vector search/agent actions.
- Maps/calendar/booking.
- Internal APIs/admin data.

For each integration define:
- Source of truth.
- Client vs server call.
- Privacy/security implications.
- Loading/failure state.
- Performance budget.

## Gate E — Design-system implementation
Choose how UI primitives become production primitives.

Options:
1. **Plain CSS/custom properties** — simple, portable, fast.
2. **Utility CSS/Tailwind** — fast implementation, token discipline needed.
3. **Component library** — React/Vue/Svelte/etc. components with variants.
4. **Webflow/Framer style system** — classes/components/variables in visual builder.
5. **WordPress block/theme system** — blocks, patterns, theme.json, custom fields.
6. **Design tokens pipeline** — Figma variables → tokens → code/platform.

Must define:
- Token strategy: color, type, spacing, radius, elevation, motion.
- Component ownership.
- Variant/state model.
- Accessibility contracts.
- Documentation location.

## Gate F — Hosting/deployment/operations
Choose operational model.

Options:
1. **Static hosting/CDN** — Netlify, Vercel static, Cloudflare Pages, S3/CDN.
2. **Vercel/Netlify app hosting** — serverless/edge functions, previews.
3. **Managed platform hosting** — Webflow, Framer, Shopify, WordPress managed host.
4. **Custom server/container** — maximum control; more ops responsibility.

Define:
- Preview workflow.
- Environments: dev/staging/prod.
- Rollback.
- Domain/DNS/SSL.
- Monitoring/error tracking.
- Backups/export/lock-in risk.

## Gate G — Performance, accessibility, and SEO/GEO feasibility by platform
Before committing, check platform-specific risks.

Questions:
- Can this platform meet LCP/INP/CLS budgets?
- Can it produce semantic HTML and accessible components?
- Can public content, metadata, schema, canonicals, and internal links be rendered/indexed correctly?
- Can editors preserve alt text, headings, link text, metadata, schema fields, and media dimensions?
- Can custom interactions respect reduced motion and keyboard flow?
- Can third-party scripts be controlled?
- Can forms expose labels/errors/status accessibly?

## Gate H — Ownership and maintenance
Define who can change what after launch.

Options:
1. Developer-owned only.
2. Designer-owned visual edits.
3. Content-editor owned CMS fields.
4. Marketing/content team owned pages.
5. Product team owned components/data.
6. Client-owned no-code platform.

Must specify:
- Expected update frequency.
- Who edits content/layout/styles.
- Guardrails to prevent design/accessibility/performance regressions.
- Training/docs needed.

## Required architecture recap
Before implementation, produce:

```md
## Platform/System Architecture Recap
- Platform:
- Rendering/runtime:
- Hosting/deployment:
- CMS/content model:
- Data/integrations:
- Design-system implementation:
- Performance strategy:
- Accessibility feasibility:
- SEO/GEO feasibility:
- Editor/maintenance workflow:
- Lock-in/migration risks:
- Architecture tradeoffs accepted:
```

## Platform heuristics
- Choose **static HTML/Astro** when speed, simplicity, and content stability dominate.
- Choose **Next/Vercel** when dynamic app behavior, auth, data, or complex interactivity dominates.
- Choose **Webflow** when visual editing and marketing-site iteration dominate, and custom app logic is limited.
- Choose **Framer** when high-polish interactive marketing/prototype speed dominates, but audit accessibility carefully.
- Choose **WordPress** when editorial workflow, plugins, and nontechnical content operations dominate; budget for performance/security governance.
- Choose **Shopify** when ecommerce checkout/catalog/inventory are core; do not rebuild commerce primitives casually.
- Choose **headless CMS + frontend** when structured content and custom frontend quality both matter.
