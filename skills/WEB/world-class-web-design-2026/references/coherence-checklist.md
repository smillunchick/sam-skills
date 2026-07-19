# Whole-System Coherence Checklist

Use after section-level design. A page is not world-class if good parts do not compose into one clear experience.

## 1. Page narrative
- What is the first impression?
- What does the user understand within 5 seconds?
- What is the UX sequence: context → available action → mechanism/workspace → validation/reassurance → completion?
- Are sections ordered by user need rather than company preference?
- Is there one primary action, with secondary actions clearly lower priority?

## 2. Hierarchy and rhythm
- Is there a single dominant hero idea?
- Are section headings scannable as an outline?
- Does spacing indicate relationships?
- Are repeated layouts intentionally varied to avoid monotony?
- Are dense sections balanced with breathing room?

## 3. Cross-section continuity
- Does each section answer a question raised by the previous one?
- Are validation/reassurance slots placed close to risky user decisions?
- Are CTAs repeated at natural decision points?
- Are transitions between region types smooth: context → details → workspace/content → action?

## 4. Accessibility and semantics
- Landmark outline is clean: header, nav, main, section, aside, footer.
- Heading order is logical.
- All interactive elements are keyboard-operable.
- Focus states are visible and designed.
- Reduced motion and high contrast remain usable.
- Content works at 200–400% zoom.

## 5. Responsiveness
- Each section has mobile, tablet, desktop, wide, and high-zoom behavior.
- Components adapt to container, not only viewport.
- Images and video crop intentionally.
- CTAs remain reachable on mobile.
- Tables/cards/lists have usable narrow alternatives.

## 6. Performance
- LCP element is identified and optimized.
- No section depends on heavy JS for basic content.
- Decorative effects do not block content or interaction.
- Fonts are subset and loaded with fallbacks.
- Third-party widgets are delayed, sandboxed, or justified.

## 7. Trust and ethics
- Pricing, limitations, privacy, security, and commitments are clear where relevant.
- Reassurance/trust slots are specific, not generic placeholders when final content exists.
- No forced continuity, hidden costs, deceptive countdowns, opt-out friction, or manipulative defaults.
- AI personalization or recommendations disclose enough for user trust.

## 8. Brand and craft
- The design has a recognizable point of view.
- Type, color, motion, imagery, and content structure share the same interface personality.
- The page avoids generic AI/SaaS sameness unless intentionally neutral.
- Delight appears at meaningful moments, not everywhere.

## 9. Measurement readiness
- Primary task/action and secondary actions are instrumented.
- RUM captures Core Web Vitals.
- Form errors, drop-off points, search terms, rage clicks, and support triggers are measurable.
- A/B tests have hypotheses, not random variants.

## Coherence verdict
Assign one:
- **World-class ready** — primitives align; only small polish remains.
- **Strong but uneven** — one or two primitives weaken the whole.
- **Fragmented** — sections are individually fine but narrative/system coherence is weak.
- **Unsafe to ship** — accessibility, performance, trust, or primary task failure.
