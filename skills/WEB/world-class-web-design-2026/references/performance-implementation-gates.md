# Performance Implementation Gates

Use for every production website/app. Tie decisions to Core Web Vitals: LCP, INP, CLS.

## Budgets
Define route/page budgets before build:
- JS per route.
- CSS per route.
- Image/media bytes above fold.
- Font files/weights/subsets.
- Third-party scripts.
- LCP target element.
- INP risk interactions.
- CLS risk regions.

## LCP implementation
- Identify the LCP element per key template.
- Prefer server/static rendered LCP content.
- Avoid LCP text inside late-loading client components.
- Use responsive image dimensions, `fetchpriority`, preload only when justified.
- Avoid heavy blur/video/WebGL on LCP path.

## INP implementation
- Minimize hydration and main-thread JS.
- Split long tasks.
- Debounce/throttle expensive handlers.
- Use CSS for simple animation.
- Use workers for heavy computation where practical.
- Keep form/input interactions responsive.

## CLS implementation
- Reserve image/video/ad/embed dimensions.
- Skeletons must match final layout.
- Avoid late font swaps that shift layout; use fallback metrics/`size-adjust` where possible.
- Reserve dynamic banners/toasts if they affect layout.

## Assets and delivery
- AVIF/WebP with fallback where supported.
- `srcset`/`sizes` for responsive images.
- Font subsetting and `font-display` strategy.
- CDN/cache headers.
- Lazy load noncritical media.
- Govern analytics/chat/tag-manager scripts.

## Evidence
```md
## Performance Evidence
- LCP element and strategy:
- JS/CSS/media/font budgets:
- INP risk interactions:
- CLS reservations:
- Third-party scripts:
- Lighthouse/WebPageTest/RUM result:
- Remaining risks:
```
