# Siddhi Tech design system

Use a light editorial canvas with generous margins and clear entry points into the service catalogue. The hero pairs the studio statement with a six-stage illustrative interiors brand transformation. The original handwritten wordmark identifies the studio. Service demonstrations illustrate work types without suggesting a client engagement.

## Foundations

Use the Royal Violet palette in `src/tokens.css`. Set page backgrounds in the light neutral, body copy in midnight and secondary copy in slate. Reserve royal violet for actions, selections and italic emphasis. Cards use thin borders, soft corner radii and layered shadows. The hero board uses lavender drafting paper, warm architectural illustrations and violet construction guides.

Instrument Serif sets the main display scale. Geist Sans carries navigation and body copy, Inter handles forms and prices, and monospace identifies editorial labels. EB Garamond provides complementary italic emphasis. Headers scale with the viewport and preserve intentional line breaks. The handwritten logo uses the supplied artwork.

## Layout and motion

Desktop layouts use a centered content width of up to 1320px. Service cards move from three columns to two and then one. Introductory split layouts collapse into a single reading order. Wide comparison tables scroll within their own labelled region.

The hero enters once. CSS handles hover and focus transitions, Motion rotates FAQ indicators, GSAP coordinates process-stage reveals and Lenis integrates wheel scrolling with ScrollTrigger. The marquee runs for 140 seconds per loop. Reduced-motion preferences suppress continuous motion and animated transitions.

## Components

Use solid violet for the leading action and an outlined pill for a secondary action. Each service illustration uses a miniature interface with simplified content and a distinct composition. Give text and controls priority over motion, register focus visibly and use real link destinations. Put sample data inside explicitly illustrative contexts.
