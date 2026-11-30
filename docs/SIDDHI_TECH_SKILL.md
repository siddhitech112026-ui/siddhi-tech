# Maintaining the studio website

1. Check proposed service and price changes against both original brochures in the [source folder](../siddhi-tech). Record discrepancies in the [content map](CONTENT_SOURCE_MAP.md) and request a confirmed price before publishing it.
2. Edit services and packages in the [catalogue](../src/catalogue.js). Preserve public slugs and distinguish monthly fees, minimums, per-item pricing and custom quotes.
3. Update the [homepage composition](../src/Beyond.jsx) and [shared service imagery](../src/ServiceMedia.jsx) together when adding a service. Use optimized local media and descriptive alternative text.
4. Rebuild the static pages and run unit, production browser and mobile performance checks using the commands in the [README](../README.md). Inspect the phone and desktop screenshots and test keyboard controls.
5. Configure the final domain, contact destinations and public submission key in the hosting environment. Rebuild after configuration changes and confirm mailbox delivery with an authorized test.
