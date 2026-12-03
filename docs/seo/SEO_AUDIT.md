# SEO audit

The production build prerenders 17 routes. Fifteen are indexable. The 404 and UI demo use noindex. Before this update, canonicals and the sitemap disappeared when VITE_SITE_URL was unset, and the sitemap included the noindex demo. The build now defaults to the official domain and filters noindex routes.

The current site has a single metadata module, descriptive service links, reserved media dimensions, a poster fallback, and a query-driven pricing interface. Local HTML validation now checks indexable route titles, descriptions, canonical tags, headings, social tags, JSON-LD and sitemap entries. It does not check the full link graph or validate schema semantics against an external service.

High priority owner-dependent checks are production DNS and hosting, 301/308 redirects, real 404 responses, HTTPS, privacy review, search verification and actual index coverage. Static Vite preview behavior cannot establish hosting status codes. The brochure text extraction did not confirm the supplied contact details, so the owner must verify them against the approved brochure. Search volumes and live rankings were unavailable.

The previously recorded mobile Lighthouse baseline was 92 performance, 100 SEO, 100 accessibility, LCP 3.4 s, CLS 0 and TBT 0 ms. See the motion performance report for measurement conditions.
