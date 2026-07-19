# External Audit Workflow (No Backend Access)

Use when auditing a public website **from outside the client's business** — e.g. proposal prep, competitive review, pre-engagement due diligence. No source repo, CMS, GSC, or GA4 required; optional read-only client access strengthens conversion/index confidence in Phase 2.

Pair with [audit-tooling-stack.md](audit-tooling-stack.md), [audit-rubric.md](audit-rubric.md), and the project artifact.

---

## Audit depth tiers

| Tier | Name | Crawl | Perf | SEO/competitive | GEO | Client access |
|---|---|---|---|---|---|---|
| 0 | Fast | Homepage only | Lighthouse on 1 URL | None | None | None |
| 1 | Standard | Priority URLs (5–10) | PSI API + Lighthouse on priority URLs | Semrush OR Ahrefs domain snapshot | 10 queries manual | None |
| 2 | Deep | Full site via Firecrawl and/or SF | PSI batch + sitespeed.io on 10–20 URLs | Semrush/Ahrefs gap + competitor set | 30 queries via OpenRouter | Optional |
| 3 | Comprehensive | Full crawl + rendered browser pass | Field CrUX matrix + waterfalls | Full competitive + cross-property cannibalization | 30–50 queries × multiple surfaces | GSC/GA4 if obtainable |

Default for proposal-grade work: **Tier 2** minimum; **Tier 3** when APIs and crawl exports are connected.

---

## Crawl routing (critical)

Do not assume one crawler works for every domain. Route by site behavior:

```
START
  │
  ├─ Simple static HTML, no bot protection?
  │     └─ Screaming Frog free (≤500 URLs/domain, separate crawl per domain)
  │
  ├─ JavaScript-rendered OR Cloudflare/bot challenge (403 on SF)?
  │     └─ Firecrawl primary (/map → /crawl)
  │         └─ Parse output into SEO tables (titles, H1/H2, status, links)
  │
  ├─ SF returns 403 mid-crawl?
  │     └─ Slow threads (1–2), browser UA, sitemap List mode
  │         └─ If still blocked → Firecrawl + export partial SF if any
  │
  └─ Need SF-style Excel and budget allows?
        └─ Screaming Frog paid (JS rendering) OR Firecrawl + custom parse
```

### Screaming Frog free — constraints

- **500 URLs per crawl** — run separate crawls per domain/subdomain.
- **JavaScript rendering is paid-only** — free tier cannot reliably crawl JS-heavy or Cloudflare-protected sites.
- **Best for:** static marketing sites, partner subsites without heavy bot protection (e.g. `intandem.example.com`).
- **Export minimum:** Internal, Response Codes, Page Titles, Meta Description, H1, H2, Images, Canonicals, Directives, Hreflang.

### Firecrawl — when required

- Cloudflare Bot Fight Mode / 403 on Screaming Frog or curl.
- Client-side rendered content (SPA, heavy JS marketing sites).
- Programmatic sitewide markdown/HTML ingest for IA and content analysis.
- **Does not** natively produce SF-style multi-tab Excel — agent parses `/map` + `/crawl` JSON into audit tables.

### Semrush / Ahrefs Site Audit (web UI)

- Can flag technical SEO issues and sometimes crawl through Cloudflare better than SF free.
- **Not** a full replacement for crawl exports or Firecrawl ingest.
- **API scope:** keywords, backlinks, domain metrics — **not** SF-style technical crawl export.
- **Pick ONE** of Ahrefs or Semrush for search/competitive layer (~90% overlap).

### Cloudflare

- **No public auditor crawler** — cannot ask Cloudflare to crawl a third-party site.
- **Cloudflare Observatory:** single-URL performance check only (useful when target site is on Cloudflare).
- Bot/challenge rules require **client dashboard read-only** to diagnose fully.

---

## Connected tool stack (Vectis default)

Load secrets from `~/.env`. Never commit API keys to the repo.

| Variable | Tool | Role |
|---|---|---|
| `FIRECRAWL_API_KEY` | Firecrawl | Primary crawl for JS/Cloudflare sites |
| `GOOGLE_PSI_API_KEY` | PageSpeed Insights API | Batch lab + field CrUX |
| `CHROME_CRUX_API_KEY` | Chrome UX Report API | Real-user CWV only (often same Google key as PSI) |
| `SEMRUSH_API_KEY` | Semrush API | Keywords, competitors, domain overview |
| `AHREFS_API_TOKEN` | Ahrefs API | Alternative to Semrush — **use one, not both** |
| `OPENROUTER_API_KEY` | OpenRouter | GEO prompt battery at scale |
| `APIFY_TOKEN` | Apify | Optional Firecrawl backup crawler |

### Global CLI (no API key)

Install once: `npm install -g lighthouse sitespeed.io`

| CLI | Role |
|---|---|
| `lighthouse` | Lab CWV, a11y/SEO/best-practices categories, JSON/HTML reports |
| `sitespeed.io` | HAR, waterfalls, filmstrips, third-party breakdown — **best free WebPageTest substitute** |

**WebPageTest:** free tier has **no API**. Use web UI for one-off manual result links only; do not plan automated WPT batches on free tier.

### Free public tools (no account)

| Tool | Role |
|---|---|
| browser-harness / Playwright CDP | Rendered DOM, screenshots, viewport matrix, interaction notes |
| axe-core CLI / pa11y | Batch WCAG on URL list from crawl |
| WAVE (extension) | Visual a11y overlay |
| securityheaders.com + Mozilla Observatory | Header grades |
| SSL Labs | TLS grading |
| Google Rich Results Test + Schema Markup Validator | JSON-LD validity |
| BuiltWith / Wappalyzer | Tech stack fingerprint |
| Wayback Machine | IA drift, historical claims |

---

## Comprehensive audit sequence

Run in order. Update the project artifact after each phase.

### Phase 0 — Setup (artifact + inventory)

1. Create/update artifact from [project-artifact-template.md](project-artifact-template.md).
2. Record **tool/access inventory** — mark each source Available / Pending / Unavailable / Out of scope.
3. Define **route/flow matrix**: home, pricing, signup/demo, top templates, industry/feature pages, blog sample.
4. Define **priority URL list** (10–20 URLs) for perf/a11y batch even if full crawl succeeds.
5. Record **competitor list** (5–10 domains) and **proposal angle** (1 sentence — what the audit supports).

### Phase 1 — Site inventory (Day 1)

1. **Per domain:** choose crawl route (SF free vs Firecrawl) per decision tree above.
2. **Firecrawl:** `/map` for URL discovery → `/crawl` for content (store JSON/markdown in evidence folder).
3. **Screaming Frog:** where applicable, export `.xlsx` to evidence folder.
4. **BuiltWith** on homepages — CDN, analytics, CMP, framework hints.
5. **robots.txt + sitemap.xml** — fetch and parse; note crawl blocks and index hints.
6. **Artifact update:** URL count, crawl method per domain, blockers (403, JS required, partial crawl).

### Phase 2 — Quality gates (Day 2)

Run on **priority URL list** from crawl:

1. **PSI API** — batch lab + field CrUX (mobile + desktop strategy per URL).
2. **Lighthouse CLI** — HTML + JSON reports for sanity check and a11y detail.
3. **sitespeed.io** — waterfalls + third-party weight on top 5–10 URLs.
4. **axe / pa11y** — batch on same URL set.
5. **browser-harness** — DOM landmarks, heading outline, CTA inventory, image alt counts, mobile screenshots (375 / 768 / 1280).
6. **securityheaders.com** + Rich Results Test on homepages.
7. **Manual keyboard pass** — homepage → primary CTA → pricing/signup/demo; note focus traps, unlabeled controls.

### Phase 3 — Market, SEO, GEO (Day 3)

1. **Semrush OR Ahrefs API** — domain overview, top pages, keyword overlap (multi-property cannibalization if applicable), competitor gap vs list.
2. **GEO battery** via OpenRouter — 20–50 buyer queries × score: cited / mentioned / absent / wrong / competitor cited.
3. Check **`robots.txt` AI bot rules** (`GPTBot`, `Google-Extended`, `CCBot`, etc.) and **`llms.txt`** if present.
4. **Public reviews** — G2, Capterra, Trustpilot vs on-site claims (public pages only).

### Phase 4 — Synthesis

1. Primitive relevance filter → score Must/Should primitives 0–3.
2. P0/P1/P2/P3 findings with evidence paths, fix, acceptance criteria.
3. Section-by-section notes + wireframe recommendations from [wireframe-options.md](wireframe-options.md).
4. Coherence verdict from [coherence-checklist.md](coherence-checklist.md).
5. **Honest ceiling** — list what external audit cannot prove (conversion rates, GSC index truth, post-consent tags, template fix hours).
6. **Evidence pack index** in artifact — every export path/link.

---

## Evidence folder convention

Default under project root:

```text
.audit/world-class-web-design-2026/
  artifact.md                    # or pointer to docs/world-class-web-design-2026-artifact.md
  crawl/
    firecrawl-map.json
    firecrawl-pages/
    screaming-frog-{domain}.xlsx
  perf/
    psi-batch.json
    lighthouse/
    sitespeed/
  accessibility/
    axe/
    pa11y/
  screenshots/
  seo-geo/
    semrush-export.csv
    geo-scorecard.md
  security/
```

If project uses a named audit folder (e.g. `vcita-audit/exports/`), record that path in the artifact instead.

---

## Subagent orchestration (comprehensive tier)

For Tier 2–3 audits, parallelize read-only specialists; parent owns artifact and final tradeoffs:

| Subagent focus | Inputs | Outputs to artifact |
|---|---|---|
| Crawl / IA | Firecrawl + SF exports, sitemap | URL inventory, site tree, duplicate titles/H1 |
| Performance | PSI API, Lighthouse, sitespeed.io | CWV matrix, third-party breakdown, P0 perf |
| Accessibility | axe, Lighthouse a11y, browser-harness | Violation inventory, keyboard notes |
| SEO / competitive | Semrush OR Ahrefs | Keyword gap, cannibalization, top pages |
| GEO | OpenRouter battery | Citation scorecard |
| Security / trust | Headers, BuiltWith, cookie banner screenshots | Header grades, third-party inventory |
| Visual / coherence | Screenshots, section map | Coherence verdict, wireframe recs |

Validators must be read-only and evidence-driven. One writer synthesizes the final audit report.

---

## Screaming Frog quick reference (when SF applies)

| Setting | Static / partner site | JS / Cloudflare site |
|---|---|---|
| JS rendering | OFF | **Paid SF only** — else use Firecrawl |
| Max threads | 2–5 | 1–2 if 403 appears |
| User-Agent | Default or browser-like | Browser-like Chrome UA |
| Crawl source | Sitemap + homepage | List mode from sitemap if spider blocked |
| Separate crawl | **One per domain** | **One per domain** |

If vcita-style 403 persists: stop SF for that domain, document partial export, complete inventory via Firecrawl.

---

## Minimum viable external stack

No client access, minimal cost:

1. Firecrawl (`FIRECRAWL_API_KEY`)
2. Screaming Frog free (domains that crawl cleanly)
3. Lighthouse + sitespeed.io (global CLI)
4. `GOOGLE_PSI_API_KEY` + `CHROME_CRUX_API_KEY`
5. Semrush OR Ahrefs API (one)
6. `OPENROUTER_API_KEY` (GEO)
7. browser-harness + axe/pa11y

---

## Phase 2 optional client access (not required)

Ask only if proposal needs conversion ROI or index ground truth:

| Access | Unlocks |
|---|---|
| GSC read-only | Index coverage, queries, CTR, sitemap errors |
| GA4 viewer | Funnel drop-off, CTA events |
| Cloudflare read-only | Bot rule diagnosis |
| GTM + Cookiebot read-only | Post-consent tag behavior |
| Staging + test signup/demo | Post-click UX, form errors |

Frame in proposal: **Phase 1 = external evidence; Phase 2 = read-only analytics validates priorities.**

---

## Ready-to-run gate

Before declaring audit complete, confirm in artifact:

- [ ] Crawl inventory exists per domain (method documented)
- [ ] Priority URLs have PSI + at least one lab perf source
- [ ] Home + priority URLs have a11y automation + one manual keyboard note
- [ ] SEO/competitive snapshot from Semrush OR Ahrefs
- [ ] GEO scorecard (if AI/marketing claims are material)
- [ ] Security headers checked on primary domain(s)
- [ ] Screenshots at ≥2 breakpoints for homepage
- [ ] P0/P1 list with evidence paths
- [ ] Honest ceiling / unavailable tools section filled
