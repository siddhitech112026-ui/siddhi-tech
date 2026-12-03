# Siddhi Tech Solution · Beyond Digital

A static, multi-page studio website built with React, JavaScript, Vite, Tailwind CSS and React Router. All six service pages, the pricing catalogue and the remaining public routes have pre-rendered HTML. React adds navigation, comparisons, enquiry selection and interactive demonstrations in the browser.

## Run locally

Use Node 22.19 or later in the Node 22 line and npm. From this directory run:

```bash
npm install
npm run dev
```

Open the localhost URL Vite prints. For the production version:

```bash
npm run build
npm run preview
```

The deployable site is in `dist/`. The intermediate server-rendering bundle in `.prerender/` is used only during the build. To reproduce the locked dependency versions in CI, use `npm ci`.

## Content and visual design

| Change | Location |
| --- | --- |
| Colors, type families and shared shadows | `src/tokens.css`, `src/beyond.css` |
| Responsive layout, navigation, forms and editorial sections | `src/style.css` |
| Services, packages, monthly rates, individual services and combination kits | `src/catalogue.js` |
| Industries, FAQs, workflows, mission and vision | `src/content.js` |
| Interactive showcase and illustrations | `src/Beyond.jsx`, `src/ServiceMedia.jsx`, `public/beyond/` |
| Pricing presentation and comparison | `src/Pricing.jsx`, `src/pricing.css` |
| Studio, process, industries, legal pages and service detail layout | `src/Pages.jsx` |
| Route titles, descriptions and structured data | `src/meta.js` |

Change the numeric rupee amount, billing type, price qualifier or features in the catalogue. The presenter formats amounts using Indian grouping. A null amount can represent a quote or a pending price according to its price type. Preserve each entry's slug so existing enquiry URLs continue working. The five-page updated brochure is the current source of prices.

To add a service, add catalogue entries and a service record with a unique slug, headline, description, capabilities and starting-price entry. Add its full and small WebP plates to the service media list in the same order. Navigation, service routes, metadata, the pricing selector and the generated pages read these records. Extend the integration tests if the new category introduces a new interaction.

The client portfolio requires owner approval. For a future portfolio, obtain the client's permission, approved images, descriptions, attribution and accessibility text. Add the route, metadata and navigation only when the page contains approved work. The approved five-page brochure is served from public/documents/siddhi-tech-brochure.pdf.

The supplied logo, brochures and inspector files are preserved in `siddhi-tech/`. Only public assets in `public/` enter the production build. Font licence notices ship in `public/licenses/`.

## Homepage transformation artwork

The hero uses local landscape and portrait videos. Replace the WebM and MP4 pairs and the poster together. The showroom reads service imagery from `src/ServiceMedia.jsx`. Edit the ordered `story` entries in `src/Beyond.jsx` with their corresponding numbered desktop and mobile images. See the [production guide](docs/MEDIA_PRODUCTION_GUIDE.md) and [motion guide](docs/ANIMATION_GUIDE.md).

## Enquiries and optional integrations

Copy `.env.example` to `.env.local` for local configuration or set the same variables in the hosting project's build environment. Restart Vite after local changes and rebuild after production changes. Each `VITE_` value is public. Keep private tokens and mailbox credentials out of these fields.

| Variable | Purpose |
| --- | --- |
| VITE_WEB3FORMS_ACCESS_KEY | Web3Forms public submission key for the verified receiving mailbox |
| VITE_BUSINESS_EMAIL | Published email and mailto link |
| VITE_BUSINESS_PHONE | Published telephone and tap-to-call link |
| VITE_WHATSAPP_NUMBER | International number including country code |
| VITE_SITE_URL | Final HTTPS site origin for canonicals, sharing URLs, robots and sitemap |
| VITE_SOCIAL_URL | Approved studio social profile |
| VITE_APPROVED_BROCHURE_URL | Owner-approved public HTTPS PDF location |

Create a public access key for the receiving mailbox through Web3Forms. Configure the provider's available spam protection and allowed domains. The form includes a honeypot, browser field validation and a duplicate-submit guard. It sends JSON to the provider's public submission endpoint. The confirmation requires a successful HTTP response and a positive provider acknowledgement. A failed response preserves entered values for retry. Without a key the contact page explains the unavailable state and displays any other configured contact channels.

Package CTAs use a service and package slug, for example `/contact?service=website-development&package=business-website`. The form checks the package belongs to the selected service. WhatsApp links contain only catalogue information unless the visitor adds information in WhatsApp. Confirm mailbox delivery and WhatsApp destination with an authorized test before enabling live enquiries.

## Verification

```bash
npm run build
npm run test:unit
npm run test:e2e
```

The browser suite serves the production output on localhost port 4173. It uses system Google Chrome when available. On another workstation run `npx playwright install chromium`, or set `CHROME_PATH` to a compatible browser executable. The suite exercises the production configuration with optional integrations unset. Vitest and React Testing Library supply controlled fetch responses for enquiry failures, retries and confirmations. No real business enquiries are sent. See [QA results](docs/QA_REPORT.md).

## Deploy

1. Review [pending owner decisions](docs/PENDING_CONTENT.md), especially contact delivery, brochure pricing and draft legal terms.
2. Use a static host such as Cloudflare Pages or Netlify. Select this directory as the project root, set the Node version and build-time variables, use `npm run build` and publish only `dist/`.
3. Configure the custom domain and DNS in the host's dashboard. Use the exact final HTTPS origin as `VITE_SITE_URL` and rebuild. The build generates `sitemap.xml` and its robots declaration once that origin is supplied.
4. Serve directory index files for friendly routes. The build creates each route's own `index.html` and a root `404.html`. Use the latter with a 404 status for unknown paths. Avoid a blanket 200 rewrite to the homepage.
5. Enable the provider's HTTPS certificate and redirect HTTP to HTTPS. The supplied `_headers` file sets immutable caching for hashed assets and browser security headers. On other hosts configure equivalent response headers and short-lived HTML caching.
6. Verify direct service URLs, the unknown-route response status, canonical origin, sitemap, configured contact alternatives and an authorized mailbox delivery. Submit the generated sitemap in the verified Search Console property.

[Reference audit](docs/VISIONIX_REFERENCE_ANALYSIS.md) · [Design system](docs/SIDDHI_TECH_DESIGN.md) · [Implementation guide](docs/SIDDHI_TECH_SKILL.md)

## SEO maintenance

The canonical origin defaults to https://siddhitech.store and can be set with VITE_SITE_URL. Update route metadata in src/meta.js and service information and approved prices in src/catalogue.js. Add approved service routes to the router and catalogue, then confirm they appear in the generated sitemap. The build prerenders the routes and creates robots.txt and sitemap.xml. Run npm run build and npm run validate:seo after changes.

The optional VITE_GOOGLE_ANALYTICS_ID enables consent-gated GA4. Search verification meta values can be supplied through VITE_GOOGLE_SITE_VERIFICATION and VITE_BING_SITE_VERIFICATION. See docs/seo for deployment, search-console setup, content review and recurring maintenance. Publish articles only after their source, author and content have been approved.
