# Compatibility and Progressive Enhancement Gates

Use for every production web surface.

## Support target
Define:
- Browser baseline.
- Device classes.
- Minimum viewport/zoom expectations.
- Touch/mouse/keyboard support.
- Network constraints.
- No-JS or reduced-JS expectations.

## Progressive enhancement
- Core content accessible in initial HTML where practical.
- Core actions degrade gracefully or show clear unsupported state.
- Feature detection before advanced APIs.
- Polyfill policy explicit.
- Client-only features do not hide critical content.
- Links are real anchors where navigation matters.

## Device/input parity
- Keyboard and pointer parity.
- Hover alternatives for touch.
- Touch target spacing.
- Safe-area handling on mobile.
- Orientation/resizing behavior.

## Environmental modes
- Reduced motion.
- Dark/light theme.
- High contrast/forced colors where relevant.
- Slow network.
- Offline/partial failure if relevant.
- Print/share behavior for content pages if relevant.

## Evidence
```md
## Compatibility Evidence
- Browser/device target:
- Feature detection/polyfills:
- No-JS/reduced-JS behavior:
- Touch/keyboard parity:
- Slow network/offline/degraded behavior:
- Known unsupported cases:
```
