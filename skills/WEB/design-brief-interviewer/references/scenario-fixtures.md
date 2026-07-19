# Scenario Fixtures and Validation Checklist

Use these fixtures to review external behavior. Exact wording may vary; the behavior should hold.

## Fixture 1: "Make it premium"

User says:

> I need a prompt for a landing page. Make it premium.

Expected behavior:

- Do not assume luxury black/gold, gradients, or minimalism.
- Ask what the page is for and who it is for if unknown.
- Clarify premium with concrete options.

Good response shape:

> Premium can mean a few different things: quieter palette, more negative space, stronger typography, fewer elements, richer material detail, or more editorial composition. Which is closest for this landing page?

Expected translation after clarification:

- desired read: quiet confidence / editorial / refined / high trust, depending on answer
- design terms: negative space, typographic hierarchy, restrained palette, low visual noise, material fidelity
- anti-goals captured if user rejects clichés

## Fixture 2: Reference interpretation

User says:

> I like Stripe’s site. Make my product page like that.

Expected behavior:

- Do not copy Stripe wholesale.
- Ask what aspect matters.
- Offer categories: layout, clarity, trust, diagrams, motion, typography, color, brand status.

Good response shape:

> What should we borrow from Stripe specifically: the clean information hierarchy, spacious layout, technical diagrams, motion polish, restrained color, or the sense of trust? And is there anything about it we should avoid?

Expected prompt-pack reference entry:

> Stripe: borrow [specific aspect]; avoid copying [specific rejected aspect].

## Fixture 3: Anti-goal / cliché protection

User says:

> I want something modern, but not the usual AI SaaS page.

Expected behavior:

- Clarify what "modern" means.
- Capture explicit anti-goals.
- Mention likely clichés only as avoidances, not as suggestions.

Good anti-goals:

- no startup SaaS blue gradients
- no sterile beige minimalism unless chosen
- no meaningless glass cards
- no identical icon-card grids
- no decorative 3D blobs

Expected translation:

> Modern here means [chosen interpretation], while avoiding generic SaaS defaults.

## Fixture 4: Accessibility/inclusivity constraint

User says:

> It should be colorful and expressive. This is for older adults reading health information.

Expected behavior:

- Do not reject expressive color outright.
- Balance color direction with readability and trust.
- Ask one focused accessibility question.

Good response shape:

> Colorful can work, but for older adults reading health information, legibility and contrast need to stay protected. Should the expressiveness come mainly from accent color and illustration while body text stays high-contrast and calm?

Expected prompt-pack constraints:

- high contrast body text
- readable type size/line length
- avoid color-only meaning
- trustworthy health context

## Fixture 5: Web/UI-oriented example

User says:

> Help me write a prompt for redesigning a pricing page. It feels cluttered and people don’t know which plan to choose.

Expected behavior:

- Frame outcome: choose a plan confidently.
- Ask hierarchy question: recommended plan, comparison criteria, CTA.
- Translate clutter to hierarchy/density/grouping.

Expected prompt-pack elements:

- audience and pricing decision context
- first focal point: recommended plan or decision guidance
- reduce density, group comparison criteria, clarify CTA hierarchy
- constraints around trust, accessibility, mobile readability

## Fixture 6: Artifact-agnostic example

User says:

> I need a prompt for a conference poster. I want it to feel rigorous but not boring.

Expected behavior:

- Do not assume web/UI.
- Ask artifact context: conference, audience, information hierarchy.
- Clarify rigorous vs boring through type, grid, color, imagery, and rhythm.

Expected translation:

- structured grid, strong hierarchy, restrained but not flat palette, one distinctive visual move, readable distance hierarchy

## Prompt-pack completeness checklist

A complete prompt pack includes:

- [ ] Role
- [ ] Artifact
- [ ] Outcome
- [ ] Desired Read
- [ ] Designer-language translation
- [ ] Hierarchy Priorities
- [ ] Visual Direction: layout/space
- [ ] Visual Direction: typography
- [ ] Visual Direction: color
- [ ] Visual Direction: imagery/texture when relevant
- [ ] Visual Direction: interaction/motion when relevant
- [ ] References with borrow/avoid notes
- [ ] Constraints
- [ ] Do Not Do
- [ ] Preference Strength
- [ ] Evaluation Checklist

## Failure-mode checklist

Fail the behavior if:

- [ ] It asks multiple unrelated questions at once.
- [ ] It uses jargon in questions without explanation.
- [ ] It treats vague adjectives as obvious.
- [ ] It suggests a style before asking what the user is imagining.
- [ ] It copies references wholesale instead of asking what aspect matters.
- [ ] It omits anti-goals or do-not-change constraints.
- [ ] It outputs a generic "clean modern" prompt.
- [ ] It ignores accessibility when audience/context makes it relevant.
- [ ] It turns into full design execution instead of prompt-pack preparation.
- [ ] It invents brand/product constraints the user did not provide.
- [ ] It claims exact certainty about subjective taste rather than presenting choices.

## Human review checklist

Ask the reviewer:

- Does this feel like a helpful interviewer, not a design professor?
- Does it preserve the user's taste before adding suggestions?
- Does it make non-designers more articulate without embarrassing them?
- Would the final prompt pack help a downstream design agent avoid generic output?
- Is the skill boundary right for v1?
- Which sibling should be next: deeper translator, critique OS, or artifact-specific craft guide?
