---
name: design-system-visionix-creative
description: >
  Apply the Visionix Creative design system when building or updating UI.
  Use when creating components, choosing colors or typography,
  or reviewing designs for marketing interfaces.
---

# Visionix Creative — Design System Skill

## When to Use

- Building new UI components for Visionix Creative.
- Reviewing or updating existing component styles.
- Choosing colors, typography, or spacing for marketing pages.
- Checking designs against the extracted token set.

## Context

- **Product:** Visionix Creative — https://visionixcreative.ai/
- **Surface:** marketing
- **Audience:** Business decision-makers and potential customers
- **Character:** Conversion-focused marketing presence with a rich, diverse color palette and 3 typefaces.

## Tokens

### Colors

| Token | Value | Role |
|-------|-------|------|
| --text | `#142033` | Text Primary |
| color-6 | `#F3F8FB` | Background |
| color-2 | `#687487` | Text Secondary |
| color-3 | `#7A8595` | Text Secondary |
| color-4 | `#168BD6` | Accent |
| color-5 | `#35B7EE` | Accent |
| color-7 | `#FFFFFF` | Text Light |

### Typography

**Font stack:** Outfit, Inter, Times New Roman

| Level | Size | Usage |
|-------|------|-------|
| text-xs | 12px | Captions, metadata |
| text-sm | 14px | Labels, secondary text |
| text-base | 16px | Body text (default) |
| text-lg | 18px | Subheadings, emphasis |
| text-xl | 30px | Section headings |
| text-2xl | 60px | Section headings |
| text-3xl | 82px | Section headings |

**Weight scale:** 400 · 600 · 700 · 800 · 900
**Line heights:** 86.1px · 63px · 19.8px · 29.7px · 21.45px · 23.1px · 26.4px · 49.5px

### Spacing

**Base unit:** 4px

`space-1: 8px` · `space-2: 11px` · `space-3: 14px` · `space-4: 15px` · `space-5: 18px` · `space-6: 20px` · `space-7: 24px` · `space-8: 28px` · `space-9: 30px` · `space-10: 34px` · `space-11: 36px` · `space-12: 38px` · `space-13: 68px` · `space-14: 110px` · `space-15: 120px` · `space-16: 133px`

### Shapes

**Border radius:** `radius-sm: 8px` · `radius-md: 18px` · `radius-full: 50%` · `radius-xl: 999px`

### Elevation

- **shadow-sm:** `rgba(53, 183, 238, 0.24) 0px 14px 36px 0px`

### Motion

- **duration-fast:** `all`
- **duration-fast:** `none`
- **duration-base:** `0.25s`
- **duration-slow:** `opacity 0.75s, transform 0.75s`
- **duration-slow:** `opacity 0.75s 0.1s, transform 0.75s 0.1s`

## Component Inventory

- **Buttons:** 6 detected
- **Links:** 21 detected
- **Inputs:** 4 detected
- **Navigation:** 1 elements
- **Lists:** 1 detected
- **Forms:** 1 detected
- **Images:** 19 detected

## Constraints

### Always

- Use tokens from the tables above — do not introduce new values.
- Include hover, focus-visible, and disabled states for interactive elements.
- Follow the 4px spacing grid.
- Meet WCAG 2.2 AA contrast minimums.

### Never

- Do not introduce colors outside the extracted palette.
- Do not use arbitrary spacing values — stick to the scale.
- Do not mix border-radius values. Pin to the detected set (8px, 18px, 50%, 999px).
- Do not use full-uppercase text for body or paragraph content.
- Do not nest interactive elements (e.g. buttons inside links).
- Do not ship components without defining hover, focus-visible, and disabled states.

## Tone

Concise, confident, implementation-focused. Avoid filler preambles.

## Authoring Workflow

When creating or documenting a component for this system:

1. State intent — one sentence on purpose.
2. Map tokens — list every token the component uses.
3. Define anatomy — named parts with token assignments.
4. Specify states — default, hover, focus-visible, active, disabled, loading, error, empty.
5. Describe interactions — keyboard, pointer, touch, edge cases.
6. Add a11y criteria — testable pass/fail checks.
7. List anti-patterns — concrete misuse examples.
8. Close with the Definition of Done checklist.

## Output Structure

Component guidelines must contain, in order:

1. Overview (purpose, when to use, when not to use)
2. Tokens and foundations
3. Anatomy, variants, responsive behavior
4. States and interactions
5. Accessibility (ARIA, contrast, focus, screen reader)
6. Content guidelines (copy rules, tone)
7. Anti-patterns with reasoning

## Component Requirements

- Reference only tokens from the tables above.
- Define all states: default, hover, focus-visible, active, disabled, loading, error.
- Handle edge cases: empty, overflow, truncation, max content.
- Include keyboard navigation behavior.
- Document ARIA roles and labels.

## Definition of Done

- Default state renders (smoke test).
- All states visually verified.
- Zero hardcoded visual values — tokens only.
- Keyboard navigation works without pointer.
- No critical a11y violations.
- Tested at min and max breakpoint.
- At least one anti-pattern documented.
- Purpose, usage, and limitations documented.
