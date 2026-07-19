# Production Build Gates

Use after platform, SEO/GEO, UX/UI, and primitive decisions, before implementation is declared done. These gates convert a good design into a production-grade website/app.

## Required gate selection
At the start of implementation, mark each gate:
- **Required** — must pass before done.
- **Light** — minimal check acceptable for prototype/internal demo.
- **N/A** — not relevant; explain why.

| Gate | Reference | Default |
|---|---|---|
| Build validation | [build-validation-gates.md](build-validation-gates.md) | Required |
| Performance implementation | [performance-implementation-gates.md](performance-implementation-gates.md) | Required |
| Accessibility implementation | [accessibility-implementation-gates.md](accessibility-implementation-gates.md) | Required |
| Component contracts | [component-contract-template.md](component-contract-template.md) | Required for reusable UI |
| Security/privacy | [security-privacy-gates.md](security-privacy-gates.md) | Required for production/public/forms/auth/AI |
| Compatibility/progressive enhancement | [compatibility-progressive-enhancement.md](compatibility-progressive-enhancement.md) | Required |
| State/error architecture | [state-error-architecture.md](state-error-architecture.md) | Required for apps/forms/data/AI |
| Media asset pipeline | [media-asset-pipeline.md](media-asset-pipeline.md) | Required for image/video-heavy public sites |
| Observability | [observability-gates.md](observability-gates.md) | Required for production |
| i18n/localization | [i18n-localization-gates.md](i18n-localization-gates.md) | Required if multilingual/global/RTL possible |

## Required production recap
```md
## Production Build Recap
- Build validation gates:
- Performance implementation:
- Accessibility implementation:
- Component contracts:
- Security/privacy:
- Compatibility/progressive enhancement:
- State/error architecture:
- Media asset pipeline:
- Observability:
- i18n/localization:
- Remaining risks/deferred gates:
```

## Done means evidence
Do not say done with only intention. Provide evidence: commands run, screenshots, audit output, Lighthouse/axe results when available, files changed, and known limitations.
