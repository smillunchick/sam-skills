# Comprehensive Website Audit Tooling Stack

Use this reference for comprehensive audits under `world-class-web-design-2026`. No single tool covers the rubric. A comprehensive audit needs rendered browser evidence, crawl/content evidence, technical SEO/GEO data, performance/a11y/security scans, and optionally source/build/telemetry when available.

**Operational workflow for external (no-backend) audits:** [external-audit-workflow.md](external-audit-workflow.md)

---

## Crawl routing summary

| Site profile | Primary crawler | Fallback |
|---|---|---|
| Static HTML, no bot protection | Screaming Frog free (≤500 URLs/crawl) | Firecrawl `/map` |
| JS-rendered or Cloudflare 403 | **Firecrawl** (`FIRECRAWL_API_KEY`) | SF List mode + partial export; Apify |
| SF paid + budget | Screaming Frog with JS rendering | Firecrawl |
| Need Excel-style technical tabs | Screaming Frog export | Parse Firecrawl JSON into tables |

**Screaming Frog free cannot enable JavaScript rendering** (paid feature). Do not rely on SF free for Cloudflare-protected or heavy-JS marketing sites.

**Semrush/Ahrefs Site Audit (web UI):** useful second opinion; **not** a substitute for Firecrawl ingest or SF exports.

**Cloudflare:** no public third-party crawl service. Use Firecrawl/browser tools; Observatory is single-URL perf only.

---

## Tooling tiers

### Tier 0 — Always usable from public URL (external audit core)

| Capability | Preferred tools | Env / install | Evidence produced |
|---|---|---|---|
| Rendered browser audit | browser-harness, Playwright/CDP | Local | Screenshots, DOM snapshots, viewport matrix, CTA/landmark inventory |
| Crawl (JS / bot-protected) | **Firecrawl** `/map` + `/crawl` | `FIRECRAWL_API_KEY` in `~/.env` | URL inventory, markdown/HTML, headings, links |
| Crawl (static / simple) | **Screaming Frog** free, sitemap parser | Desktop app; export `.xlsx` | Titles, meta, H1/H2, canonicals, hreflang, images/alt, status codes |
| Performance lab | **Lighthouse CLI** (global), **sitespeed.io** (global) | `npm install -g lighthouse sitespeed.io` | Lab CWV, audit categories, HAR/waterfalls/filmstrips |
| Performance field + lab batch | **PageSpeed Insights API**, **Chrome CrUX API** | `GOOGLE_PSI_API_KEY`, `CHROME_CRUX_API_KEY` in `~/.env` | Field CrUX + lab scores at scale |
| Performance manual deep-dive | WebPageTest **web UI** (free, no API), GTmetrix web, Cloudflare Observatory | No key | Shareable waterfall links; one-off only |
| Accessibility automation | axe-core CLI, pa11y, Lighthouse a11y | Local / global | Violations, nodes, severity |
| Accessibility visual | WAVE extension | Browser | Contrast/structure overlay |
| Security headers/privacy | securityheaders.com, Mozilla Observatory, SSL Labs | Public | Header grades, TLS |
| Platform fingerprint | BuiltWith, Wappalyzer, HTTP headers | Public / extension | CMS, CDN, analytics, CMP |
| SEO/GEO public checks | robots/sitemap, Rich Results Test, Schema Validator, `site:` operator | Public | Index hints, schema validity |
| GEO / AI visibility | **OpenRouter** prompt battery; manual ChatGPT/Perplexity/Google AIO | `OPENROUTER_API_KEY` | Citation scorecard |
| Media inspection | DOM/crawl extractors, Lighthouse | From crawl + browser | Alt gaps, formats, lazy-load patterns |

**Do not plan automated WebPageTest batches on the free tier** — WPT free has no API. Use **sitespeed.io** + PSI API instead.

### Tier 0b — SEO/competitive API (pick ONE)

Ahrefs and Semrush overlap ~90% for proposal audits. **Use one, not both**, unless cross-validating a high-stakes finding.

| Capability | Ahrefs | Semrush |
|---|---|---|
| Domain authority / visibility | Domain Rating | Authority Score |
| Organic keywords, top pages | Yes | Yes |
| Backlinks | Stronger traditionally | Yes |
| Keyword gap vs competitors | Yes | Yes |
| Site Audit crawl UI | Yes (not API crawl export) | Yes (not API crawl export) |
| API for automation | `AHREFS_API_TOKEN` | `SEMRUSH_API_KEY` |

Default recommendation for **website/SEO proposals:** Ahrefs for backlink-heavy work; **Semrush** if already connected in `~/.env`.

### Tier 1 — Strong audit access (optional client read-only)

| Capability | Preferred tools/access | Evidence produced |
|---|---|---|
| Search visibility | Google Search Console, Bing Webmaster Tools | Indexed pages, queries, CTR, coverage errors |
| Authenticated flows | Test account, staging | Login, forms, permissions, states/errors |
| Analytics/task success | GA4, PostHog, Plausible, Amplitude | Funnel drop-off, CTA clicks, device mix |
| RUM/Core Web Vitals | CrUX (public API), SpeedCurve, Datadog RUM | Field LCP/INP/CLS by route/device |
| Error/uptime monitoring | Sentry, Datadog, uptime provider | Client errors, release regressions |
| Consent/privacy | CMP dashboard, GTM read-only | Pre/post-consent tag firing |
| Cloudflare dashboard | Read-only | Bot Fight Mode, challenge analytics, cache |

### Tier 2 — Implementation/deep production access

| Capability | Preferred tools/access | Evidence produced |
|---|---|---|
| Source/build validation | Git repo, CI logs | Lint/typecheck/test/build, bundle stats |
| Design-system audit | Storybook, Figma, tokens | Component/a11y contracts |
| CMS/content model | CMS admin read-only | Metadata workflow, alt-text governance |
| Deployment/hosting | Vercel/Netlify/Cloudflare/AWS read-only | Headers, cache, image pipeline |
| Localization | i18n config, locale routes | Hreflang, RTL, text expansion |

---

## Environment variables (`~/.env`)

Canonical names for automated audit runs. Never commit values to the repo.

```bash
# Crawl
FIRECRAWL_API_KEY=
APIFY_TOKEN=                 # optional backup

# Performance
GOOGLE_PSI_API_KEY=
CHROME_CRUX_API_KEY=         # often same Google Cloud key as PSI

# SEO/competitive — pick one primary
SEMRUSH_API_KEY=
AHREFS_API_TOKEN=

# GEO
OPENROUTER_API_KEY=
EXA_API_KEY=                 # optional retrieval

# Device lab (optional)
BROWSERSTACK_USERNAME=
BROWSERSTACK_ACCESS_KEY=
```

Global CLI (no env var): `lighthouse`, `sitespeed.io`

---

## Required user inputs for a comprehensive audit

**Minimum (external):**
- Public URL(s) and scope (full site vs priority routes).
- Permission to crawl and run automated scans.
- Competitor list (5–10 domains) for SEO gap analysis.
- Proposal angle (1 sentence) — ties findings to the offer.

**Strongly recommended:**
- Connected APIs in `~/.env` (see above).
- Screaming Frog `.xlsx` exports for domains that crawl cleanly.
- Priority URL list if not defaulting to crawl-derived top pages.

**Optional (Phase 2):**
- GSC/GA4 read-only, staging URLs, test signup/demo credentials.

**Sensitive/high-risk:**
- Never require production admin write access for an external audit.
- Prefer read-only roles, test accounts, sanitized exports.

---

## Audit setup sequence

1. **Create/update the project artifact** from `project-artifact-template.md`.
2. **Record tool/access inventory** — Available / Pending / Unavailable / Out of scope.
3. **Choose crawl route per domain** (see [external-audit-workflow.md](external-audit-workflow.md)).
4. **Define route/flow matrix** and priority URL list.
5. **Run crawl inventory first** (Firecrawl and/or Screaming Frog).
6. **Run automated scans** on priority URLs: PSI API, Lighthouse, sitespeed.io, axe/pa11y.
7. **Run browser-harness pass** — screenshots, DOM semantics, mobile breakpoints.
8. **Run SEO/competitive API** (Semrush OR Ahrefs) + GEO battery (OpenRouter).
9. **Run security/header/schema checks** on primary domains.
10. **Manual passes** — keyboard, forms, primary journey.
11. **Write findings to artifact** with evidence paths and confidence labels.
12. **End with limitations** — name every unavailable source and impact on confidence.

---

## Tool-to-rubric map

| Rubric dimension | Minimum tools (external) | Strong tools | Artifact evidence |
|---|---|---|---|
| Intent/user journeys | browser-harness walkthrough | GA4 funnels, session replay | Flow matrix, friction notes |
| IA/site tree | Firecrawl + SF export | GSC coverage | URL inventory, page roles |
| Semantic structure | browser-harness DOM | Source templates | Landmarks, headings, labels |
| Accessibility | axe/pa11y + Lighthouse a11y | BrowserStack + SR smoke | Violations, keyboard paths |
| Responsive architecture | browser-harness viewports | Device lab | Screenshots 375/768/1280 |
| Performance | PSI API + Lighthouse + sitespeed.io | CrUX API, RUM | Lab + field matrix, waterfalls |
| Visual system | Screenshots, section map | Figma/tokens | Consistency notes |
| Interaction/state/error | browser flows | Test account | State/error matrix |
| Trust/security/privacy | securityheaders, BuiltWith | CMP/GTM read-only | Headers, third-party inventory |
| AI-native/GEO | OpenRouter battery, schema check | Otterly/Profound monitoring | Citation scorecard |
| SEO/GEO | Crawl metadata + Semrush OR Ahrefs | GSC/Bing | Keywords, cannibalization, schema |
| Media pipeline | Crawl + DOM image audit | CMS access | Alt/format/dimension gaps |
| Platform architecture | BuiltWith, headers | Repo/hosting | CDN, CMS, bot protection notes |
| Build validation | N/A external | Repo/CI | Lint/build/bundle |
| Observability | N/A external | Analytics/RUM | Funnel and error gaps |

---

## Evidence folder convention

```text
.audit/world-class-web-design-2026/
  artifact.md
  crawl/
    firecrawl-map.json
    firecrawl-pages/
    screaming-frog-{domain}.xlsx
  perf/
    psi-batch.json
    lighthouse/
    sitespeed/
  accessibility/
  screenshots/
  seo-geo/
  security/
```

Record actual paths in the artifact. Project-specific folders (e.g. `{client}-audit/exports/`) are fine if documented.

---

## Confidence labels

- **Verified** — directly measured with tool output in evidence folder.
- **Likely** — strong inference, not directly measured on this URL set.
- **Risk** — pattern-based; needs measurement to confirm.
- **Unknown** — data source unavailable; do not present as fact.

Never present unavailable-tool assumptions as verified findings.

---

## Tool overlap quick reference

| Need | Use | Do not duplicate with |
|---|---|---|
| Full crawl JS/Cloudflare site | Firecrawl | SF free (no JS) |
| Technical SEO Excel export | Screaming Frog | Semrush Site Audit alone |
| Search rankings + competitors | Semrush OR Ahrefs | Both unless validating |
| Field CWV at scale | PSI API + CrUX API | Lighthouse alone |
| Waterfalls / third-party weight | sitespeed.io | WPT API (paid) |
| Lab audit categories | Lighthouse CLI | — |
| AI citation visibility | OpenRouter GEO battery | Standard SEO tools |
| Rendered DOM + screenshots | browser-harness | curl/wget on protected sites |
