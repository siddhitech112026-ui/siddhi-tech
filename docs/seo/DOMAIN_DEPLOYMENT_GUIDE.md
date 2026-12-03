# Domain deployment

The canonical origin defaults to https://siddhitech.store. Build with VITE_SITE_URL=https://siddhitech.store. Keep staging behind access control or explicitly noindex it.

The host and authoritative DNS provider have not been confirmed. In GoDaddy, inspect the domain's nameservers and existing DNS records first. Obtain the apex A/AAAA or ALIAS values and www CNAME from the chosen host. Preserve MX, SPF, DKIM, DMARC and verification records. Do not change nameservers without understanding the existing services.

Provision certificates for both hostnames. Configure server or CDN redirects from HTTP and www to the HTTPS apex using one 301 or 308 while preserving path and query. Configure the host to serve prerendered paths and a real 404 for unknown paths. Validate with curl -I for both hostnames, an existing service path, a query and a nonexistent path. Confirm sitemap.xml and robots.txt over HTTPS before submitting the sitemap.
