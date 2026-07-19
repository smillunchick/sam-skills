# Accessibility Implementation Gates

Use for every production implementation. WCAG 2.2 AA is the baseline; automated scans are not enough.

## Semantic baseline
- One logical `h1` per page/template unless app shell justifies otherwise.
- Landmarks: header/nav/main/footer/aside where appropriate.
- Buttons are buttons; links are links.
- Form controls have visible labels and programmatic names.
- Images have correct decorative vs informative treatment.

## Keyboard and focus
- All interactive controls reachable by keyboard.
- Visible focus indicator on every focusable element.
- Logical focus order matches visual/task order.
- Modals/drawers trap focus and restore focus on close.
- Menus/tabs/accordions follow expected keyboard patterns.
- Skip link for content-heavy pages.

## Screen reader semantics
- Accessible names for icon buttons and custom controls.
- Roles/states/properties only when native HTML is insufficient.
- Live regions for async status/errors when needed.
- Form errors announced and associated with fields.
- Loading/empty/success/error states are perceivable.

## Visual/accessibility settings
- Contrast meets WCAG 2.2 AA.
- Works at 200% zoom/reflow; spot-check 400% if high-risk.
- Supports reduced motion.
- Supports forced colors/high contrast when relevant.
- Touch targets are large enough and spaced.
- Does not rely on color alone.

## Test matrix
Minimum manual checks:
- Keyboard-only critical flow.
- Screen reader smoke test: VoiceOver/Safari or NVDA/Firefox/Chrome if available.
- Mobile touch target check.
- Reduced motion check.
- High zoom/reflow check.
- Automated axe/pa11y/Lighthouse a11y scan if available.

## Evidence
```md
## Accessibility Evidence
- Semantic/landmark notes:
- Keyboard path tested:
- Focus management:
- Screen reader smoke test:
- Contrast/zoom/reduced-motion:
- Automated scan:
- Known limitations:
```
