const [web, brand, social, print, seo, care, combined] = [
  "website-development",
  "branding-graphic-design",
  "social-media-digital-design",
  "marketing-promotional-design",
  "seo-digital-visibility",
  "website-maintenance",
  "combination-packages",
];

function entry(service, slug, name, features = [], options = {}) {
  return { service, slug, name, features, billingType: "one-time", ...options };
}
function line(service, slug, name, options = {}) {
  return entry(service, slug, name, [], { kind: "individual", ...options });
}
function scopeLines(service, items) {
  return items.map(([slug, name]) => line(service, slug, name));
}

export const packages = [
  entry(
    web,
    "landing-page",
    "Landing Page",
    [
      "Single-page responsive website",
      "Business introduction",
      "Services and contact information",
      "WhatsApp integration",
      "Contact form",
      "Basic on-page SEO",
      "Deployment assistance",
    ],
    {
      tier: "Starter",
      idealFor: "Individual professionals and new businesses.",
    },
  ),
  entry(
    web,
    "business-website",
    "Business Website",
    [
      "Up to 5 pages",
      "Custom professional design",
      "Mobile and tablet responsive",
      "About, Services, Gallery and Contact",
      "WhatsApp integration",
      "Contact or enquiry form",
      "Basic SEO setup",
      "Google Maps integration",
      "Analytics integration",
      "30-day bug-fix support",
    ],
    {
      tier: "Best Seller",
      idealFor:
        "Construction companies, clinics, restaurants and local businesses.",
    },
  ),
  entry(
    web,
    "professional-website",
    "Professional Website",
    [
      "Up to 8–10 pages",
      "Custom UI/UX design",
      "Advanced responsive design",
      "Animations and interactions",
      "Dynamic gallery or portfolio",
      "Enquiry and lead forms",
      "SEO-friendly structure",
      "Analytics integration",
      "Performance optimization",
      "45-day bug-fix support",
    ],
    { tier: "Growth", idealFor: "Growing businesses and established firms." },
  ),
  entry(
    web,
    "premium-website",
    "Premium Website",
    [
      "Up to 15 pages",
      "Premium custom UI/UX",
      "Advanced animations",
      "Dynamic content management",
      "Advanced galleries",
      "Advanced enquiry workflows",
      "Technical SEO",
      "Performance optimization",
      "60-day bug-fix support",
    ],
    {
      tier: "Advanced",
      idealFor: "Larger businesses with complex website requirements.",
    },
  ),

  line(brand, "logo-design", "Logo Design", { }),
  line(brand, "business-card-design", "Business Card Design", {
  }),
  line(brand, "brochure-flyer-design", "Brochure / Flyer Design", {
  }),
  line(brand, "branding-packages", "Branding Packages", {
  }),
  ...scopeLines(brand, [
    ["brand-identity", "Brand Identity"],
    ["stationery-design", "Business Stationery"],
    ["packaging-design", "Packaging Design"],
    ["label-design", "Label Design"],
    ["merchandise-design", "Merchandise & T-shirt Designs"],
    ["tag-design", "Tag Design"],
    ["email-signature", "Email Signature"],
    ["web-ad-creatives", "Website & Advertising Creatives"],
    ["brand-assets", "Brand Assets"],
  ]),

  line(social, "social-media-post", "Social Media Post Design", {
    billingType: "post",
  }),
  line(social, "story-design", "Story Design", { billingType: "story" }),
  line(social, "cover-banner-design", "Cover / Banner Design", {
  }),
  line(social, "carousel-promo-design", "Carousel / Promo Design", {
  }),
  line(
    social,
    "monthly-social-media-handling",
    "Monthly Social Media Handling",
    { billingType: "monthly" },
  ),

  entry(
    social,
    "starter-boost",
    "Starter Boost",
    [
      "12 branded post designs",
      "Posting and basic scheduling on 2 platforms",
      "Profile optimization",
      "Basic hashtag and caption support",
      "Monthly performance summary",
    ],
    { billingType: "monthly" },
  ),
  entry(
    social,
    "growth-pro",
    "Growth Pro",
    [
      "20–24 posts and 4 stories per month",
      "Social media handling on 3 platforms",
      "Meta (Facebook and Instagram) ads setup and management (ad budget extra)",
      "Festival and campaign creatives",
      "2 revisions per design",
      "Monthly report with insights",
    ],
    { billingType: "monthly", tier: "Most Popular", featured: true },
  ),
  entry(
    social,
    "brand-authority",
    "Brand Authority",
    [
      "30 posts, 8 stories and 4 reels per month",
      "Full social media handling on all platforms",
      "Meta and Google Ads management (ad budget extra)",
      "Basic SEO and Google Business Profile optimization",
      "Lead generation campaigns",
      "Priority delivery and a dedicated account manager",
      "Detailed monthly strategy and performance review",
    ],
    { billingType: "monthly" },
  ),

  line(print, "flyer", "Flyer", { }),
  line(print, "poster", "Poster", { }),
  line(print, "bifold-brochure", "Bifold Brochure"),
  line(print, "trifold-brochure", "Trifold Brochure"),
  line(print, "product-catalogue", "Product Catalogue", {
  }),
  line(print, "banner-standee", "Banner / Standee", {
  }),
  ...scopeLines(print, [
    ["pamphlets", "Pamphlets"],
    ["menu-cards", "Menu Cards"],
    ["price-lists", "Price Lists"],
    ["hoardings", "Hoardings"],
    ["event-invitations", "Event Invitations"],
    ["business-invitations", "Business Invitations"],
    ["campaign-assets", "Promotional Campaign Assets"],
  ]),

  entry(
    seo,
    "basic-seo",
    "Basic SEO",
    [
      "Keyword research",
      "On-page SEO",
      "Search Console setup",
      "Monthly reporting",
    ],
    { billingType: "monthly" },
  ),
  entry(
    seo,
    "local-seo",
    "Local SEO",
    [
      "All Basic SEO features",
      "Google Business Profile",
      "Local keyword targeting",
      "Local SEO optimization",
      "Monthly reporting",
    ],
    { billingType: "monthly" },
  ),
  entry(
    seo,
    "growth-seo",
    "Growth SEO",
    [
      "All Local SEO features",
      "Content optimization",
      "Competitor analysis",
      "Advanced reporting",
      "Strategy recommendations",
    ],
    { billingType: "monthly" },
  ),

  entry(
    care,
    "basic-maintenance",
    "Basic",
    [
      "Uptime monitoring",
      "Security checks",
      "Monthly backups",
      "Minor bug fixes",
      "Basic support",
    ],
    { billingType: "monthly" },
  ),
  entry(
    care,
    "standard-maintenance",
    "Standard",
    [
      "All Basic features",
      "Weekly backups",
      "2 content updates per month",
      "Performance checks",
      "Standard support",
    ],
    { billingType: "monthly", tier: "Recommended" },
  ),
  entry(
    care,
    "premium-maintenance",
    "Premium",
    [
      "All Standard features",
      "Priority bug fixes",
      "5 content updates per month",
      "Advanced monitoring",
      "Priority support",
    ],
    { billingType: "monthly" },
  ),

  entry(combined, "business-starter-kit", "Business Starter Kit"),
  entry(
    combined,
    "professional-business-kit",
    "Professional Business Kit",
    [],
    { tier: "Flagship" },
  ),
  entry(combined, "business-growth-kit", "Business Growth Kit"),
  entry(combined, "premium-launch-kit", "Premium Launch Kit", [], {
  }),
];

function service(
  slug,
  title,
  short,
  description,
  headline,
  capabilities,
  first,
) {
  return { slug, title, short, description, headline, capabilities };

}

export const services = [
  service(
    web,
    "Website Development",
    "Websites",
    "Give visitors a clear path from discovering your business to making an enquiry.",
    "Websites designed to make your business stand out.",
    [
      "Responsive development",
      "Custom UI/UX design",
      "Enquiry and WhatsApp integration",
      "SEO-friendly structure",
      "Performance optimization",
      "Package-based support",
    ],
    "landing-page",
  ),
  service(
    brand,
    "Branding & Graphic Design",
    "Branding",
    "Build an identity your customers recognize across packaging, stationery and screens.",
    "Create a brand people remember.",
    [
      "Logo and brand identity",
      "Business cards and stationery",
      "Packaging and labels",
      "Merchandise and tags",
      "Email signatures and web creatives",
      "Brochures and flyers",
    ],
    "business-card-design",
  ),
  service(
    social,
    "Social Media Handling & Digital Design",
    "Social Media",
    "Bring a consistent voice and visual identity to your feed, stories and campaigns.",
    "Build a consistent presence. Make every post count.",
    [
      "Social posts and stories",
      "Covers and banners",
      "Festival and promotional creatives",
      "Profile setup and branding",
      "Monthly content design",
      "Scheduling, hashtags and captions by package",
      "Meta Ads and Google Ads management by package; ad budget extra",
      "Reels, lead generation, Google Business Profile and basic SEO where included",
      "Monthly reporting and dedicated account management where included",
    ],
    "story-design",
  ),
  service(
    print,
    "Marketing & Promotional Design",
    "Marketing Design",
    "Carry your message into the real world with print-ready campaign materials.",
    "Creative designs that make your message impossible to miss.",
    [
      "Brochures and pamphlets",
      "Flyers and posters",
      "Product catalogues",
      "Menu cards and price lists",
      "Banners, standees and hoardings",
      "Event and business invitations",
    ],
    "flyer",
  ),
  service(
    seo,
    "SEO & Digital Visibility",
    "SEO",
    "Help people find accurate information about your business when they search.",
    "Be discovered by the customers looking for you.",
    [
      "Keyword research",
      "On-page SEO",
      "Search Console setup",
      "Local business visibility",
      "Content optimization",
      "Monthly reporting",
    ],
    "basic-seo",
  ),
  service(
    care,
    "Website Maintenance & Support",
    "Maintenance",
    "Keep your website current with agreed updates, backups and ongoing support.",
    "Your website should keep working as hard as you do.",
    [
      "Uptime monitoring",
      "Security checks",
      "Backups",
      "Bug fixes",
      "Content updates by plan",
      "Performance checks by plan",
    ],
    "basic-maintenance",
  ),
];

export const categories = [
  ...services,
  {
    slug: combined,
    short: "Combination Packages",
    title: "Website + Branding",
    description:
      "Bring your website and brand identity into one project. Ask for the scope of each kit.",
  },
];

export function quotationUrl({ service, package: packageSlug, addon } = {}) {
  const query = new URLSearchParams();
  if (categories.some(c => c.slug === service)) {
    query.set("service", service);
    if (packages.some(p => p.service === service && p.slug === packageSlug)) query.set("package", packageSlug);
  }
  if (addons.some(a => a.slug === addon)) query.set("addon", addon);
  return "/quotation" + (query.size ? "?" + query : "");
}
export function enquiryUrl(item) { return quotationUrl({ service: item.service, package: item.slug }); }
export const addons = [
  { slug: "extra-reel", name: "Extra reel (video editing)" },
  { slug: "landing-page-design", name: "Landing page design (design only)" },
  { slug: "google-business-profile", name: "Google Business Profile setup" },
  { slug: "content-calendar", name: "Monthly content calendar" },
];
