# Prompt Pack Template

Output this when the interview has enough design intent. Keep it concise and copy-pastable.

Do not call it a PRD. Do not include a long explanation unless the user asks.

```markdown
# Agent-Ready Design Prompt Pack

## Role
Act as a [designer role] optimizing for [audience/context].

## Artifact
Design or revise [artifact] for [use case/surface].

## Outcome
The design should help [audience] [do/understand/feel primary outcome].

## Desired Read
The design should feel [plain-language mood words].

In designer language: [translated primitives: hierarchy, space/density, type voice, color mood, rhythm, visual weight, tension, etc.]

## Hierarchy Priorities
1. [First thing the eye should notice]
2. [Second priority]
3. [Third priority]

If hierarchy is unresolved, say what to ask before designing.

## Visual Direction

### Layout / Space
- [Dense vs spacious]
- [Stable vs dynamic]
- [Alignment, anchoring, rhythm, negative space]

### Typography
- [Type voice]
- [Hierarchy strength]
- [Reading vs scanning]
- [Leading/tracking/line-length direction if known]

### Color
- [Palette mood: restrained, saturated, muted, warm, cool, high contrast, etc.]
- [Accessibility/contrast requirements]

### Imagery / Texture
- [Photography, illustration, abstract, icons, product imagery, none]
- [Representation or subject constraints]

### Interaction / Motion
- [Only if relevant]
- [Motion feel and reduced-motion constraints]

## References
- [Reference]: borrow [specific aspect]; avoid [specific aspect].
- [Reference]: borrow [specific aspect]; avoid [specific aspect].

## Constraints
- [Hard requirement]
- [Brand/design-system/platform constraint]
- [Accessibility or inclusivity requirement]
- [Do-not-change item]

## Do Not Do
- Avoid [anti-goal or cliché].
- Avoid [unwanted style].
- Do not invent [brand/product/system element].

## Preference Strength
- Hard requirements: [list]
- Strong preferences: [list]
- Soft preferences: [list]
- Safe assumptions: [list]
- Ask before designing: [unresolved questions]

## Evaluation Checklist
- [ ] The first focal point is [x].
- [ ] The design feels [desired read], not [anti-goal].
- [ ] Spacing/density matches [direction].
- [ ] Typography is legible and supports the hierarchy.
- [ ] References are interpreted by aspect, not copied wholesale.
- [ ] Accessibility constraints are respected.
- [ ] Forbidden clichés or do-not-change violations are absent.
```

## Composition rules

- Prefer specific phrases over generic adjectives.
- Include anti-goals even if they feel negative; they protect the output.
- If a field is unknown but important, include it under "Ask before designing".
- If a field is unknown and low-risk, include it under "Safe assumptions".
- Do not add implementation architecture unless the user explicitly gave it as a constraint.
- Do not invent brand rules, product behavior, or references.

## Example: compact output

```markdown
# Agent-Ready Design Prompt Pack

## Role
Act as a senior visual/product designer optimizing for first-time B2B buyers evaluating a consulting offer.

## Artifact
Revise a landing page hero section.

## Outcome
The design should help a skeptical buyer quickly understand the offer and feel enough trust to continue reading.

## Desired Read
Quietly premium, credible, editorial, and specific.

In designer language: generous negative space, restrained palette, strong typographic hierarchy, one dominant focal point, low visual noise, and an anchored composition.

## Hierarchy Priorities
1. Clear offer headline
2. Proof or credibility cue
3. Primary CTA

## Visual Direction

### Layout / Space
- Spacious, not dense.
- Stable and anchored, not kinetic.
- Use breathing room around the headline and CTA.

### Typography
- Editorial and precise.
- Strong headline/body contrast.
- Comfortable line length for scanning.

### Color
- Restrained neutrals with one intentional accent.
- Preserve accessible contrast.

### Imagery / Texture
- Prefer specific product/process evidence over abstract gradients.

### Interaction / Motion
- Subtle only; no decorative motion.

## References
- Example site A: borrow editorial spacing and type scale; avoid its monochrome coldness.

## Constraints
- Keep existing copy meaning.
- Must work on mobile.
- Maintain WCAG-friendly contrast.

## Do Not Do
- Avoid generic SaaS blue gradients.
- Avoid sterile minimalism.
- Avoid meaningless 3D objects.

## Preference Strength
- Hard requirements: readable, credible, mobile-safe.
- Strong preferences: quiet premium, editorial spacing.
- Soft preferences: muted accent color.
- Safe assumptions: use existing brand typography if available.
- Ask before designing: whether the CTA text can change.

## Evaluation Checklist
- [ ] The offer headline is the first focal point.
- [ ] The design feels quietly premium, not generic SaaS.
- [ ] The spacing gives the hero room to breathe.
- [ ] Typography is legible and clearly hierarchical.
- [ ] No forbidden cliché appears.
```
