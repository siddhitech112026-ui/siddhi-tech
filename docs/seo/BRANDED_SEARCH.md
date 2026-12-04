# Siddhi Tech branded search baseline and operating plan

## Baseline recorded 4 December 2026

The owner reports a verified Search Console property, an indexed homepage, successful sitemap submission and 15 discovered URLs. The public sitemap contained 15 canonical pages. All returned 200. The apex homepage used a service-first title, and its initial HTML lacked the short name in entity markup and the Open Graph site name. HTTPS www served a duplicate About page with 200. HTTP on the apex redirected with 308 and retained the path and query. The live square favicon and studio logo both returned 200. The owner’s Search Console performance export and Vercel deployment alias were unavailable.

## Businesses sharing the name

| Observed search title | Identity and evidence | Implication for the studio |
| --- | --- | --- |
| Home | Siddhi TechNet Solution Pvt Ltd uses “Siddhi Tech Solution” for security systems and IT infrastructure. Its site leads into product categories. A LinkedIn directory names the company and an EasyLeadz profile associates its domain with Kalyan, Maharashtra. [Company website](https://www.siddhitechsolution.com/) · [LinkedIn directory](https://in.linkedin.com/directory/companies/s-30) · [Public domain citation](https://www.easyleadz.com/company/siddhi-tech-solution) | The full name alone is ambiguous. Pair it with Bengaluru and specific creative services in profile descriptions. |
| Perfect Solutions | Siddhi Tech Services presents IT support, cloud and networks on a single services page. Its homepage does not establish a Bengaluru location. [Company website](https://siddhitechservices.co.in/) | Give prospective customers direct routes to portfolio evidence, design packages and website pricing. |
| SIDDHI TECH LTD overview | UK Companies House identifies a separate software and consultancy business in Welling. [Official register](https://find-and-update.company-information.service.gov.uk/company/13376937) | Use the studio’s official domain in every approved profile so customers can distinguish the businesses. |

These results document name collisions. Their order in an individual Google India search and the competitors’ backlink totals are unknown. The EasyLeadz listing displays a website reference. Its link attributes and referral traffic were not verified.

## Establish the performance baseline

Before deploying, open the verified Domain property, Performance → Search results, Web. Select the latest complete 28 days, record the exact dates, filter Country to India and export the Queries and Pages tables. Use a custom query regex:

    ^(siddhi tech|siddhi tech solution|siddhitech|siddhi tech bangalore|siddhi tech bengaluru|siddhi tech digital marketing|siddhi tech website development|siddhi tech branding|siddhitech\.store)$

For each exact query, select its row, open Pages and export clicks, impressions, CTR and average position by landing URL. Repeat with Mobile and Desktop filters. Keep unavailable or anonymized queries marked unavailable. Save the deployment date with the exports and repeat using complete 28-day windows at each review. Verify that the homepage earns the general brand queries and inspect service pages for qualified service searches.

## Owner checklist and review dates

- **By day 30:** Deploy and verify the apex homepage title, About page and www redirect including a query string. In Vercel Domains check the actual production vercel.app alias and configure a permanent redirect to the apex if it serves a duplicate. Protect previews where appropriate. Confirm the brochure contact details and Instagram ownership. Align the Instagram business bio, LinkedIn Company Page and Facebook Business Page with the official name, logo, domain, city and services. Record the approved profile URLs. Import the verified property into Bing Webmaster Tools or use the existing Bing verification setting and submit the sitemap once.
- **By day 60:** Check Google Business Profile eligibility based on actual in-person customer contact and Bing Places eligibility for the real service model. Claim eligible existing records before creating a listing. Select a genuine trade association or local business directory the studio qualifies for. Ask a consenting client for a contextual project credit, and publish one approved case study describing the brief, delivered work and documented results. [Google eligibility guidelines](https://support.google.com/business/answer/3038177)
- **By day 90:** Ask a real delivery partner or Bengaluru community organiser to credit a shared project or event on its relevant page. Review branded query performance by device and landing page, referral visits and enquiries. If the homepage gains impressions but few clicks, inspect the displayed title and competing entities for that query. If a different page ranks, review its purpose and the internal links pointing to it.
- **Optional IndexNow after deployment:** Generate a key, place its exact value in a UTF-8 public file named KEY.txt at the apex root and verify it returns 200. POST host, key and urlList to the IndexNow endpoint for the specific pages whose content changed. Keep the deployed revision and submitted URL list to avoid repeating the same notification. This release’s substantive page edits are the homepage and About. [IndexNow protocol](https://www.indexnow.org/documentation)
