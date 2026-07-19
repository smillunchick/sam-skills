# Build Validation Gates

Use before declaring implementation done.

## Required checks
Run what exists in the repo/platform; if a check is unavailable, say so and add the recommended check.

### Code/build
- Install/dependency integrity check.
- Lint.
- Typecheck.
- Unit tests.
- Integration/E2E tests for critical flows.
- Production build.
- Bundle analysis or build output size review.

### Web quality
- Lighthouse/PageSpeed or equivalent lab audit.
- axe/pa11y/accessibility scan if available.
- Manual keyboard pass for critical flows.
- Responsive screenshot/viewport check.
- Link check for public pages.
- Metadata/schema validation for public pages.
- Sitemap/robots/canonical validation for public pages.

### Visual quality
- Screenshot before/after if modifying existing UI.
- Visual regression if available.
- Dark/light mode screenshots if theming exists.
- Reduced motion / high zoom spot check.

## Evidence template
```md
## Build Validation Evidence
- Lint:
- Typecheck:
- Tests:
- Build:
- Bundle/performance:
- Accessibility scan/manual keyboard:
- Responsive/screenshots:
- SEO/GEO validation:
- Known skipped checks and why:
```
