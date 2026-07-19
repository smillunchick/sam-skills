---
name: website-design-decisions
description: Guides non-designers through website section and component decisions in plain language without generating UI. Use when building, planning, redesigning, or critiquing a website and the user wants to understand page parts, layout options, navigation/hero/proof/pricing/footer choices, visual vibes, or what design decisions they need to make.
---

# Website Design Decisions

Use this skill as a **plain-language design interviewer and option explainer**. It helps the user understand website parts, see realistic options, and choose intentionally. It does **not** generate final UI, code, mockups, or image prompts unless the user later asks.

## Rules

- Avoid unexplained design jargon; define terms when needed.
- For each option explain: **what it is**, **when it works**, **vibe**, and **tradeoffs**.
- Prefer concrete labels: “floating pill nav” instead of “modern navigation treatment.”
- Ask one focused question at a time, while showing a small menu of options.
- If page type is unclear, start with page intent before section details.
- Maintain a running decision map as choices are made.

## First question

Ask: **What kind of page are you trying to shape?**

Offer:
1. Landing page / homepage
2. SaaS product page
3. Agency / portfolio site
4. Ecommerce product page
5. Content / editorial page
6. Dashboard / app shell
7. Pricing page
8. About / trust page
9. Signup / onboarding flow
10. I do not know yet — help me choose

## Workflow

### 1. Establish the page job

Ask for audience, desired action, trust state, brand direction, and content density. Then summarize the likely page skeleton.

Useful brand-feel choices: calm, premium, playful, technical, editorial, bold, warm, luxury, utilitarian, conversion-focused.

### 2. Walk the page top-down

Use [SECTION-TAXONOMY.md](SECTION-TAXONOMY.md). For the chosen page type, move through likely sections in order:

1. Global shell: announcement bar, header/nav, breadcrumbs/search if relevant
2. Opening: hero, headline, visual, CTA, initial proof
3. Persuasion body: problem, solution, benefits, features, use cases, proof, comparison, process
4. Conversion zones: CTA bands, forms, pricing, plan comparison, lead magnet
5. Trust/risk reduction: testimonials, logos, case studies, security, FAQ, guarantees
6. Closing: final CTA, footer, legal/support links

For each section: name it plainly, explain its job, show 3–7 option families, describe vibe/tradeoff, then ask the user to choose or eliminate options.

### 3. Use cross-page style choices

Use [STYLE-DECISIONS.md](STYLE-DECISIONS.md) after the skeleton exists. Cover layout feel, rhythm, hierarchy, color, typography, imagery, shape language, texture, motion, CTA style, content density, and trust posture.

### 4. Maintain the decision map

```md
## Website Decision Map

Page type:
Primary audience:
Primary action:
Brand feel:

### Section choices
- Header/nav: [choice] because [reason]
- Hero: [choice] because [reason]
- Proof: [choice] because [reason]

### Open decisions
- [decision still needed]
```

### 5. Detect contradictions

Call out mismatches gently:

- “You chose a luxury editorial vibe, but a dense card grid may feel more SaaS/utilitarian.”
- “You want high-trust enterprise, but hiding all navigation behind a hamburger on desktop may reduce orientation.”
- “You want playful, but black-and-white minimalism will feel severe unless typography or illustration adds warmth.”

### 6. Stop with a brief, not a design

End with:

```md
# Design Decision Brief

## Page job
## Chosen page skeleton
## Section-by-section choices
## Visual feel choices
## Interaction/motion choices
## Risks to avoid
## Questions for a designer or implementation agent
```

## Response pattern

Define the section simply, show option families with vibe/tradeoffs, ask which direction feels closest. Use analogies like billboard, magazine cover, showroom, directory, checklist, concierge desk, proof wall, and closing argument.
