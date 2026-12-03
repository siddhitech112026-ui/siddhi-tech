# Royal Motion verification

Verified on 3 December 2026 against the finished local production build.

| Check | Result |
| --- | --- |
| Build | Vite client and SSR builds succeeded. The prerender step wrote 17 routes. Vite reported that the SSR entry also statically imports Pages. |
| Unit tests | All 8 passed, including catalogue, contact and brand-engine coverage. |
| Browser regression tests | All 16 Playwright tests passed in Chrome. Coverage includes native shared-image capture, unsupported-API fallback, main focus, fragments, Back and Forward restoration, desktop wheel scrolling, keyboard interaction, touch and live reduced-motion changes. |
| Responsive layout | The route matrix passed at 320, 360, 390, 430, 768, 1024, 1280, 1440 and 1920 CSS pixels. A touch session also changed from phone portrait to tablet landscape. |
| Accessibility | The route matrix passed the configured axe serious/critical A and AA checks. The suite verified reduced-motion video, static HTML, and visible story content. |
| Component regression | Pricing selections, offer and add-on enquiries, the showroom, timeline workflows, FAQ and hero fallback passed. |
| Additional desktop check | Five service round trips completed in each of throttled Chrome and Brave. See the performance report for timing and memory observations. |

[Service image after the native transition](screenshots/motion-service-destination.png) · [Desktop home](screenshots/home-1440.png) · [Phone home](screenshots/home-390.png) · [Performance report](MOTION_PERFORMANCE_REPORT.md)

---

# Beyond Digital release verification

Verified on 1 December 2026 against the local production build using Google Chrome.

| Check | Result |
| --- | --- |
| Production build | Vite built and pre-rendered 16 routes with route-specific headings and structured data. The media in the deployable directory matches the source media. |
| Unit tests | Seven passed, including controlled provider failure, retry, acknowledgement, package selection and phone-only compact-form validation. |
| Production browser tests | Eleven tests cover the six service pages, all 49 package selections, navigation, FAQ, both workflows, static industry entries, film controls and fallback, keyboard showroom selection and forward/reverse story scrolling. |
| Responsive layout | Tested all routes at 320, 360, 390, 430, 768, 1024, 1280, 1440 and 1920 CSS pixels. |
| Accessibility | Automated axe WCAG A/AA checks covered all 16 routes. The suite flags serious and critical violations and records browser page errors. |
| Visual review | Checked the hero at phone and desktop sizes, service images, story, showroom, pricing and form. Confirmed the computed price-section heading font in Chrome is Outfit. |
| Media | Both portrait and landscape cuts have silent 20-second, 24-fps H.264 and VP9 versions. Mobile chapters load individual images. The hero retains its poster and enquiry action when video requests fail. |

The mobile Lighthouse lab run scored **90 performance, 100 accessibility, 100 best practices and 100 SEO**. First contentful paint was 0.8 s, largest contentful paint 3.4 s, total blocking time 160 ms and cumulative layout shift 0. Production hosting and device conditions will affect these measurements. [Machine-readable results](lighthouse.json)

See the [desktop](screenshots/home-1440.png), [tablet](screenshots/home-768.png), [phone](screenshots/home-390.png), [showroom](screenshots/showroom-1440.jpg), [pricing](screenshots/pricing-1440.jpg) and [enquiry](screenshots/enquiry-1440.jpg) captures.

The build used unset optional integrations. Live mailbox delivery, a final hosting domain, analytics and business contact destinations require owner configuration. The 10-post package still awaits price confirmation. [Owner review items](PENDING_CONTENT.md)
