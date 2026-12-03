# Structured data

src/meta.js generates one JSON-LD graph per prerendered route. It includes Organization and WebSite entities. The six service pages add a Service and a three-item breadcrumb matching visible navigation. Prices, ratings, fabricated addresses and FAQ rich-result markup are omitted. scripts/validate-seo.mjs parses the JSON, but cannot guarantee Google feature eligibility. After deployment use Google's Rich Results Test and URL Inspection on representative URLs.
