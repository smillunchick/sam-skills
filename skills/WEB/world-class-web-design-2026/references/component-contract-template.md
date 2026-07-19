# Component Contract Template

Use for every reusable component or repeated section pattern. Components are production interfaces, not just visuals.

## Component contract
```md
## Component: [Name]
Purpose:
Used in:

### API / slots / props
- Required props/slots:
- Optional props/slots:
- Data dependencies:

### Variants
- Size:
- Tone/intent:
- Layout variants:
- Density variants:

### States
- Default:
- Hover:
- Focus:
- Active/pressed:
- Loading:
- Disabled:
- Empty:
- Error:
- Success:
- Selected/expanded/collapsed if relevant:

### Accessibility contract
- Native element/role:
- Accessible name source:
- Keyboard behavior:
- ARIA states/properties if any:
- Focus management:
- Reduced motion/contrast notes:

### Responsive contract
- Container-query behavior:
- Mobile behavior:
- High-zoom behavior:

### Performance contract
- Client JS required?
- Media required?
- Hydration risk?
- Third-party dependency?

### Tests/docs
- Unit/interaction tests:
- Accessibility tests:
- Visual regression/story:
- Documentation/example:
```

## Rules
- Prefer native HTML.
- Define states before styling.
- Component variants must map to tokens.
- Do not create one-off components when a token/variant should exist.
