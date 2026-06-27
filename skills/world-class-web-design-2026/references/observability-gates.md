# Observability Gates

Use for production sites/apps. If it can break or regress, define how it will be seen.

## Required monitoring decisions
- RUM provider or field data source.
- Error tracking.
- Uptime/availability checks.
- Core Web Vitals dashboard.
- Accessibility regression checks where possible.
- Analytics events for primary task/action.
- Form/search/funnel failure events.
- SEO index/schema/crawl monitoring for public sites.
- AI-search/GEO monitoring if relevant.

## Event taxonomy
Define events for:
- Primary action started/completed/failed.
- Form validation errors.
- Search zero-results/refinements.
- Checkout/signup step drop-off.
- AI result accepted/retried/escalated.
- Support/contact triggers.
- Client errors and API failures.

## Alert thresholds
- Critical page down.
- Error rate spike.
- CWV regression.
- Conversion/task completion drop.
- Form failure spike.
- Index/schema errors.

## Evidence
```md
## Observability Plan
- RUM/CWV:
- Error tracking:
- Analytics events:
- Funnel/task events:
- SEO/GEO monitoring:
- Alerts:
- Gaps:
```
