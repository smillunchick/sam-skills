# SEO/GEO Architecture Gates

Use for any public website, landing page, ecommerce site, docs/content hub, marketplace, local business site, SaaS marketing site, or AI-search-visible content. Skip only for private/authenticated app surfaces that should not be indexed.

SEO = search engine optimization for crawl/index/rank/snippet quality.
GEO = generative engine optimization / AI answerability: making pages understandable, attributable, and extractable by AI search/answer engines without compromising human UX.

## Scope boundary
This is technical information architecture, metadata, structured data, crawlability, and answerability. It is not keyword-stuffing or copywriting. Use placeholders for final titles/descriptions when copy is missing.

## Gate A — Indexability and crawl model
Decide what should be indexable.

Define:
- Indexable pages/routes.
- Non-indexable pages/routes.
- Canonical URL rules.
- Robots rules.
- XML sitemap strategy.
- Pagination/faceted/filter URL policy.
- Redirect and 404/410 policy.
- Staging/noindex safeguards.

Questions:
- Is this page intended to rank or only support a task?
- Are duplicate URL variants possible?
- Are filters/search results crawlable or blocked?
- Is generated/programmatic content high enough quality to index?

## Gate B — Page metadata model
Every indexable template needs metadata slots.

Required slots:
- `<title>` pattern.
- Meta description pattern.
- Canonical URL.
- OpenGraph title/description/image.
- Twitter/social card.
- Robots meta when needed.
- Language/locale.
- Last modified date where relevant.

Template:
```md
## Metadata Template: [Page Type]
- Title pattern:
- Description slot:
- Canonical:
- OG image source:
- Robots:
```

## Gate C — Structured data / schema.org
Choose schema by page type.

Common schemas:
- Organization / LocalBusiness.
- WebSite + SearchAction.
- BreadcrumbList.
- Article / BlogPosting / NewsArticle.
- Product / Offer / AggregateRating / Review.
- FAQPage where genuinely FAQ content exists.
- HowTo where step-by-step instructions exist.
- SoftwareApplication / WebApplication.
- Course / Event / JobPosting where relevant.
- VideoObject / ImageObject.
- Dataset / APIReference-like structured docs where relevant.

Rules:
- Schema must match visible content.
- Do not add fake reviews/ratings/FAQs.
- Validate schema in build/QA.
- Keep schema generation tied to CMS/data model where possible.

## Gate D — Information architecture for search
SEO/GEO depends on site structure.

Define:
- Topic/entity hierarchy.
- Hub pages and spoke/detail pages.
- Breadcrumb model.
- Internal linking rules.
- Related content/product rules.
- Anchor text/label rules based on user language.
- Orphan-page prevention.
- URL slug conventions.

For docs/content hubs:
- Topic index pages.
- Glossary/reference pages.
- Comparison pages if useful and honest.
- Changelog/version pages.
- Examples/templates pages.

For ecommerce:
- Category hierarchy.
- Product canonicalization.
- Variant URL policy.
- Faceted navigation policy.
- Out-of-stock/discontinued policy.

## Gate E — GEO / AI answerability
Make pages extractable and attributable by AI systems while preserving human UX.

Required patterns where relevant:
- Clear entity names: product, company, person, place, concept.
- Direct answer blocks for core questions.
- Definitions/glossary blocks for domain terms.
- Step lists for processes.
- Comparison tables for alternatives.
- Source/citation/provenance blocks for factual claims.
- Dates/versioning for time-sensitive content.
- Author/organization credibility metadata.
- Machine-readable summaries that match visible content.
- Clean headings and stable section anchors.

Emerging/optional, only if project supports it:
- `llms.txt` with canonical docs/content map.
- `agents.json` or equivalent agent-readable route/action manifest if ecosystem requires.
- AI-readable API/action documentation.
- Content licensing/usage policy for AI crawlers.

Rules:
- Do not create hidden AI-only claims that differ from visible page content.
- GEO must reinforce semantic HTML and accessibility, not bypass them.
- Treat emerging files like `llms.txt` as experimental unless required by project context.

## Gate F — Local and international SEO, if relevant

Local SEO requirements:
- NAP consistency: name, address, phone.
- LocalBusiness schema.
- Location pages only when real and useful.
- Map/contact/hours/accessibility details.
- Service-area policy.
- Review/testimonial policy if used.

International SEO requirements:
- Language/locale architecture.
- `hreflang` strategy.
- Localized slugs and metadata.
- Currency/units/date formats.
- Canonical relationships across locales.
- Translation workflow and fallbacks.

## Gate G — Performance and rendering for SEO/GEO
Search and AI systems need accessible rendered content.

Decide:
- Is primary content server-rendered or statically rendered?
- Does metadata exist at initial HTML response?
- Are important links real anchors?
- Does content require client JS to appear?
- Are images/video lazy-loaded without hiding LCP/critical content?
- Are Core Web Vitals budgets compatible with ranking/UX goals?

## Gate H — Measurement and monitoring
Define how search/AI visibility will be monitored.

SEO monitoring:
- Search Console / Bing Webmaster Tools.
- Index coverage and sitemap status.
- Core Web Vitals field data.
- Query/page CTR and impressions.
- Crawl errors, canonical conflicts, structured-data errors.
- Redirect/404 monitoring.

GEO monitoring:
- AI-search referral tracking where available.
- Brand/entity answer checks.
- Query set for answerability testing.
- Citation/source appearance monitoring.
- Log analysis for AI crawlers if relevant.
- Content freshness review cadence.

## Required SEO/GEO recap
Before building a public site/page, produce:

```md
## SEO/GEO Architecture Recap
- Indexable routes:
- Non-indexable routes:
- URL/canonical strategy:
- Metadata templates:
- Schema types:
- Internal linking model:
- AI answerability/GEO patterns:
- Local/international requirements:
- Rendering/performance constraints:
- Monitoring plan:
- Deferred SEO/GEO risks:
```

## Platform notes
- **Static HTML/Astro:** excellent metadata/static content control; pair with content collections/schema generation.
- **Next/Vercel:** strong SSR/SSG/metadata options; avoid client-only critical content.
- **Webflow:** good visual/CMS SEO basics; watch structured data customization, collection templates, and script bloat.
- **Framer:** verify metadata, semantic output, CMS, performance, and structured data manually.
- **WordPress:** strong SEO plugin ecosystem; govern plugins, performance, schema duplication, canonicals.
- **Shopify:** strong ecommerce SEO primitives; manage variants, faceted URLs, structured product data.
- **Headless CMS:** model metadata/schema fields explicitly; frontend owns rendering/canonicals/sitemaps.
