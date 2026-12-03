# SEO verification

The production validator checks each indexable HTML file for unique title, description, canonical, heading, Open Graph metadata, parseable JSON-LD and sitemap inclusion. It verifies sitemap URL count, uniqueness and production hostname. Build and browser regression results are recorded in the final delivery and should be rerun before deployment.

Production redirects, HTTP 404 behavior, live structured-data validation, actual indexing and physical mobile devices require the selected host or external access.

The local production suite passed 16 Playwright browser tests, including route rendering, responsive widths, accessibility checks, pricing enquiries, motion and video fallback. Nine unit tests passed, including the analytics consent and withdrawal test. The validator passed for 15 indexable routes and checked local root-relative link targets. External link destinations, fragments, live hosting and schema eligibility were not exhaustively validated.

The post-change Lighthouse 13.6 mobile run scored 92 Performance, 100 Accessibility and 100 SEO, with 3.4 s LCP, 0 CLS and 0 ms total blocking time. The recorded pre-change run had the same values. LCP remains above 2.5 s. The browser suite and Lighthouse ran against the production build before the final consent-revocation adjustment. The final rebuilt output passed SEO validation and the analytics unit test.
