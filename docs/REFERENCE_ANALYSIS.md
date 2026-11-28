# Reference study

## Source material

The project includes the original 512 × 512 handwritten logo in JPEG format. The four-page Digital Experiences PDF contains raster artwork. Each page was rendered and compared with the editable text in the five-slide PowerPoint. The supplied inspector files describe the reference's colors, typefaces, dimensions, shadows and motion values. The project brief takes precedence for the Royal Violet palette.

| Source | Decisions it supports |
| --- | --- |
| PDF page 1 and slide 1 | Brand statement, positioning, Bengaluru location and audience. |
| PDF page 2 and slide 2 | Exact mission and vision, five website stages, six benefits and ten industries. |
| PDF page 3 and slide 3 | Four website packages, individual branding, social and print services, three SEO plans, three maintenance plans and four combination kits. |
| PDF page 4 and slide 4 | Social design packages, handling inclusions, delivery formats and the separate creative workflow. |
| Slide 5 | Proposal-dependent commercial terms and the need for owner review. |

The pricing discrepancy and unresolved business configuration are tracked in [Pending content](PENDING_CONTENT.md). The original inspector documents remain in the supplied reference folder.

## Browser observations

The [reference homepage](https://www.onezerolabs.in/) was opened in headless Google Chrome at three viewport sizes. The first screen uses a centered two-line serif headline with an italic second line. The small location line sits between fine rules. A compact description and two pill buttons follow. A blue field fades into white before a monochrome horizontal marquee. At desktop width, the header places the logo left, links near the center and the booking action at the right. Narrow screens expose a separate full-screen menu with an explicit close control.

| Viewport | Computed headline size / line height | Headline bounds | Screenshot |
| --- | --- | --- | --- |
| 1440 × 900 | 84 / 85.68 px | 864 px wide, starts at x 288 | [Desktop](reference-screenshots/home-1440.png) |
| 768 × 1024 | 84 / 85.68 px | 684 px wide, starts at x 42 | [Tablet](reference-screenshots/home-768.png) |
| 390 × 844 | 40 / 41.6 px | 355 px wide, starts at x 17.5 | [Mobile](reference-screenshots/home-390.png) |

The desktop headline uses Instrument Serif. The reference's broader toolkit includes EB Garamond, Syne, Geist, Inter and system monospace. Its sampled secondary heading size is 56 px. The inspector records 150 ms color and opacity transitions, 200–300 ms transitions for transforms and color, 500 ms opacity transitions, and a 140-second linear repeating marquee. Shadows combine a thin boundary, broad low-opacity elevation and inset highlights.

The homepage moves from the marquee to a miniature product dashboard, service demonstrations, numbered principles, benefits, testimonials, expandable questions, a contact prompt and multi-column footer navigation. The miniature dashboard exposes reporting periods, sorting and separate views. The mobile menu overlays the page. [Mobile menu screenshot](reference-screenshots/menu.png)

## Siddhi Tech adaptations

Use the handwritten wordmark and the brochure's violet identity. Replace collaborator logos with supported industries. The interactive showcase should explain website, brand, social and search services using illustrative content. Retain clear separation between illustrative work and actual customer outcomes. The exact entrance choreography, scroll offsets, easing of scripted effects and visual trajectory of the reference's proprietary graphics require independent interpretation. The user-provided brief also calls for compact expandable navigation at all widths.

## Installation references

Vite's guide lists Node 20.19+ or 22.12+. The local Node runtime is 22.23.1. Use the JSX React template with a compatible Vite React plugin. Tailwind documents its Vite plugin and CSS import. React Router documents declarative browser routing. The motion packages document component animations, scroll triggers and optional smooth scrolling. Lucide provides named React icon imports.

- [Vite setup](https://vite.dev/guide/)
- [Tailwind Vite integration](https://tailwindcss.com/docs/installation/using-vite)
- [React Router declarative installation](https://reactrouter.com/start/declarative/installation)
- [Motion for React](https://motion.dev/docs/react)
- [GSAP installation](https://gsap.com/docs/v3/Installation/)
- [Lenis installation and GSAP integration](https://github.com/darkroomengineering/lenis)
- [Lucide React](https://lucide.dev/guide/react)

## Interaction and internal-page checks

Chrome opened and closed the mobile overlay, scrolled through homepage sections, expanded the project-cost FAQ and observed its expanded accessibility state. The miniature reporting interface accepted a week selection. Hovering a service navigation link revealed 150 ms color transitions with cubic-bezier(0.4, 0, 0.2, 1). Activating the link navigated to its digital infrastructure detail page.

Chrome also inspected the service index, all five linked service detail pages, About, Portfolio and Contact. The service detail pages share a title, benefit headline, core offerings, studio approach and closing action. About alternates between philosophy, services, approach, work, mission and team content. Portfolio groups work by discipline, while Contact pairs a project introduction with a separate enquiry area. Siddhi Tech's brochure supplies the content for these patterns. Client evidence and team biographies require separate approval.
