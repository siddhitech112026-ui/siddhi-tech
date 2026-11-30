# Visionix Creative

## Overview

**Product:** Visionix Creative
**URL:** https://visionixcreative.ai/
**Surface type:** marketing
**Audience:** Business decision-makers and potential customers
**Brand character:** Conversion-focused marketing presence with a rich, diverse color palette and 3 typefaces.

### Design Principles

- Consistency over novelty — reuse existing patterns before inventing new ones.
- Token-driven — every visual decision references a token, not a magic number.
- Accessible by default — compliance is a baseline, not a feature.

## Colors

| Token | Value | Role |
|-------|-------|------|
| --text | `#142033` | Text Primary |
| color-6 | `#F3F8FB` | Background |
| color-2 | `#687487` | Text Secondary |
| color-3 | `#7A8595` | Text Secondary |
| color-4 | `#168BD6` | Accent |
| color-5 | `#35B7EE` | Accent |
| color-7 | `#FFFFFF` | Text Light |

## Typography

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

## Spacing

**Base unit:** 4px

`space-1: 8px` · `space-2: 11px` · `space-3: 14px` · `space-4: 15px` · `space-5: 18px` · `space-6: 20px` · `space-7: 24px` · `space-8: 28px` · `space-9: 30px` · `space-10: 34px` · `space-11: 36px` · `space-12: 38px` · `space-13: 68px` · `space-14: 110px` · `space-15: 120px` · `space-16: 133px`

## Shapes

**Border radius:** `radius-sm: 8px` · `radius-md: 18px` · `radius-full: 50%` · `radius-xl: 999px`

## Elevation

- **shadow-sm:** `rgba(53, 183, 238, 0.24) 0px 14px 36px 0px`

## Motion

- **duration-fast:** `all`
- **duration-fast:** `none`
- **duration-base:** `0.25s`
- **duration-slow:** `opacity 0.75s, transform 0.75s`
- **duration-slow:** `opacity 0.75s 0.1s, transform 0.75s 0.1s`

## Components

- **Buttons:** 6 detected
- **Links:** 21 detected
- **Inputs:** 4 detected
- **Navigation:** 1 elements
- **Lists:** 1 detected
- **Forms:** 1 detected
- **Images:** 19 detected

## Do's and Don'ts

### Do

- Reference tokens by name, not raw values — agents and developers should use `color.text.primary`, not `#171717`.
- Define all interactive states: default, hover, focus-visible, active, disabled.
- Use the spacing scale for all padding, margin, and gap values.
- Write content in sentence case. Reserve ALL CAPS for acronyms only.
- Test every component at the smallest and largest breakpoint before shipping.

### Don't

- Do not introduce colors outside the extracted palette.
- Do not use arbitrary spacing values — stick to the scale.
- Do not mix border-radius values. Pin to the detected set (8px, 18px, 50%, 999px).
- Do not use full-uppercase text for body or paragraph content.
- Do not nest interactive elements (e.g. buttons inside links).
- Do not ship components without defining hover, focus-visible, and disabled states.

## Writing Tone

Concise, confident, implementation-focused. Avoid filler preambles.

## Authoring Workflow

When creating or updating a component guideline for this system, follow this sequence:

1. **State the intent** — one sentence on what the component does and why it exists.
2. **Map tokens** — list every color, spacing, typography, and radius token the component uses. No raw values.
3. **Define anatomy** — break the component into named parts (container, label, icon, etc.) with their token assignments.
4. **Specify states** — document every state: default, hover, focus-visible, active, disabled, loading, error, empty.
5. **Describe interactions** — keyboard, pointer, and touch behavior, including edge cases (long content, overflow, truncation).
6. **Add accessibility criteria** — write testable pass/fail checks (e.g. "focus ring must be visible at 3:1 contrast").
7. **List anti-patterns** — concrete examples of misuse with a brief explanation of why each is wrong.
8. **Close with a QA checklist** — a mechanical list of verifiable items (see Definition of Done below).

## Required Output Structure

Every component guideline produced from this system must contain these sections, in order:

1. Overview — purpose, when to use, when not to use.
2. Tokens and foundations — all referenced tokens from the tables above.
3. Anatomy and variants — named parts, variant matrix, responsive behavior.
4. States and interactions — full state table, keyboard/pointer/touch behavior.
5. Accessibility — ARIA attributes, contrast requirements, focus management, screen reader behavior.
6. Content guidelines — copy length, tone, capitalisation, placeholder text rules.
7. Anti-patterns — explicit examples of what not to build, with reasoning.

## Component Requirements

Every component built against this system must:

- Reference only tokens defined in the tables above — no hardcoded hex, px, or font values.
- Define all interactive states: default, hover, focus-visible, active, disabled, loading, error.
- Specify responsive behavior at the smallest and largest supported breakpoint.
- Handle edge cases: empty state, overflow / truncation, maximum content length.
- Include keyboard navigation (Tab, Enter, Escape, Arrow keys where applicable).
- Document ARIA roles, labels, and live-region behavior where relevant.
- Include known page component density: - **Buttons:** 6 detected
- **Links:** 21 detected
- **Inputs:** 4 detected
- **Navigation:** 1 elements
- **Lists:** 1 detected
- **Forms:** 1 detected
- **Images:** 19 detected

## Definition of Done

A component is not complete until every item below is checked:

- Renders correctly in its default state (smoke test).
- All states documented and visually verified (hover, focus, disabled, loading, error, empty).
- All visual values use design tokens — zero hardcoded values.
- Keyboard navigation works without a pointer.
- No critical accessibility violations (contrast, ARIA, focus order).
- Tested at smallest and largest breakpoint.
- Anti-patterns section lists at least one concrete misuse example.
- Documentation covers purpose, usage, props/API, and limitations.
