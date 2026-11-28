# Website verification

The delivery was checked on 28 November 2026 using Node 22.23.1 and Google Chrome. The production directory contains pre-rendered pages and content-hashed client assets.

## Build and content

- The release build produced 16 routes, including six service detail pages and the custom 404. Direct service URLs contain the page content and structured data in their initial HTML.
- A separate build using a reserved test origin produced 15 sitemap entries, the robots sitemap declaration, canonical URLs, ownership verification metadata and Service schema. The release was rebuilt with the test values removed.
- The clean-lockfile installation test passed in a fresh directory. The final dependency installation reported zero npm audit findings.
- The catalogue contains 49 service and package entries across seven categories. The unresolved 10-post price displays a pricing enquiry action. Flyer pricing and monthly handling entries remain separate by scope.

## Automated checks

| Suite | Coverage |
| --- | --- |
| Vitest and React Testing Library, six cases | Required fields, package selection, mocked failure and retry, successful response, encoded WhatsApp messages and pending pricing, phase boundaries and StrictMode timeline cleanup |
| Playwright, nine test groups | Direct routes, static HTML, desktop and mobile navigation, menu focus and Escape, FAQ, showcase keyboard navigation, viewport switching, pricing filters, all 49 enquiry selections, invalid parameters, motion settings, unknown routes, the service-card hover transition and all six brand transformation stages |
| axe-core in Chrome | Automated WCAG A/AA rule checks on all 16 routes, with zero serious or critical violations in the tested states |
| Responsive layout | All 16 routes at 320, 360, 390, 430, 768, 1024, 1280, 1440 and 1920 CSS pixels. The narrow contact-form overflow detected during development was corrected. |

The checks use local production assets. Form tests replace the network request with controlled responses. No test sends a real enquiry. Screenshots include [desktop](screenshots/home-1440.png), [tablet](screenshots/home-768.png) and [mobile](screenshots/home-390.png) examples. The [reference audit](REFERENCE_ANALYSIS.md) documents the observed source layout and independently implemented motion.

## Mobile Lighthouse

The final local homepage run used Lighthouse 13.6.0 mobile simulation. Performance scored **89**, accessibility **100**, best practices **100** and SEO **100**. First contentful paint was **0.9 s**, largest contentful paint **3.2 s**, cumulative layout shift **0** and total blocking time **220 ms**. The LCP measurement exceeds the brief's 2.5-second target. Production field LCP and INP require deployed traffic.

Run `npm run build` followed by `npm run audit:mobile` to repeat the measurement with Chrome installed. The audit serves the current build locally and saves the measured values in [lighthouse.json](lighthouse.json).

## Launch dependencies

Live email delivery, receiving mailbox, WhatsApp, appointment scheduling, analytics collection, production redirects, custom-domain HTTPS and host response headers require the owner's configuration and deployed environment. Verify each enabled channel before accepting enquiries. Pricing and legal decisions are recorded in [pending content](PENDING_CONTENT.md).
