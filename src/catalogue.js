const [web, brand, social, print, seo, care, combined] = [
  "website-development",
  "branding-graphic-design",
  "social-media-digital-design",
  "marketing-promotional-design",
  "seo-digital-visibility",
  "website-maintenance",
  "combination-packages",
];

const money = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});
const priceSuffix = { monthly: "/month", post: "/post", story: "/story" };

function entry(service, slug, name, amount, features = [], options = {}) {
  const {
    billingType = "one-time",
    priceType = amount === null ? "quote" : "fixed",
  } = options;
  const base = amount === null ? "" : money.format(amount);
  const qualifier = { starting: " onwards", minimum: "+" }[priceType] || "";
  const unit = priceSuffix[billingType] || "";
  const price = base
    ? base + unit + qualifier
    : priceType === "pending"
      ? "Request pricing"
      : "Request a quote";
  return {
    service,
    slug,
    name,
    amount,
    price,
    features,
    billingType,
    priceType,
    currency: "INR",
    verificationStatus:
      priceType === "pending"
        ? "pending-verification"
        : "verified-from-brochure",
    ...options,
  };
}

function line(service, slug, name, amount, options = {}) {
  return entry(service, slug, name, amount, [], {
    kind: "individual",
    ...options,
  });
}
function scopeLines(service, items) {
  return items.map(([slug, name]) => line(service, slug, name, null));
}

export const packages = [
  entry(
    web,
    "landing-page",
    "Landing Page",
    8999,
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
    19999,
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
    29999,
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
    39999,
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

  line(brand, "logo-design", "Logo Design", 999, { priceType: "starting" }),
  line(brand, "business-card-design", "Business Card Design", 499, {
    priceType: "starting",
  }),
  line(brand, "brochure-flyer-design", "Brochure / Flyer Design", 1499, {
    priceType: "starting",
  }),
  line(brand, "branding-packages", "Branding Packages", 1999, {
    priceType: "starting",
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

  line(social, "social-media-post", "Social Media Post Design", 299, {
    billingType: "post",
  }),
  line(social, "story-design", "Story Design", 199, { billingType: "story" }),
  line(social, "cover-banner-design", "Cover / Banner Design", 499, {
    priceType: "starting",
  }),
  line(social, "carousel-promo-design", "Carousel / Promo Design", 799, {
    priceType: "starting",
  }),
  line(
    social,
    "monthly-social-media-handling",
    "Monthly Social Media Handling",
    9999,
    { priceType: "starting", billingType: "monthly" },
  ),

  entry(
    social,
    "starter-boost",
    "Starter Boost",
    9999,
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
    17999,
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
    29999,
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

  line(print, "flyer", "Flyer", 499, { priceType: "starting" }),
  line(print, "poster", "Poster", 599, { priceType: "starting" }),
  line(print, "bifold-brochure", "Bifold Brochure", 1499),
  line(print, "trifold-brochure", "Trifold Brochure", 1999),
  line(print, "product-catalogue", "Product Catalogue", 2499, {
    priceType: "starting",
  }),
  line(print, "banner-standee", "Banner / Standee", 799, {
    priceType: "starting",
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
    2499,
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
    3999,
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
    5999,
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
    999,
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
    1999,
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
    2999,
    [
      "All Standard features",
      "Priority bug fixes",
      "5 content updates per month",
      "Advanced monitoring",
      "Priority support",
    ],
    { billingType: "monthly" },
  ),

  entry(combined, "business-starter-kit", "Business Starter Kit", 6499),
  entry(
    combined,
    "professional-business-kit",
    "Professional Business Kit",
    16999,
    [],
    { tier: "Flagship" },
  ),
  entry(combined, "business-growth-kit", "Business Growth Kit", 28999),
  entry(combined, "premium-launch-kit", "Premium Launch Kit", 44999, [], {
    priceType: "minimum",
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
  const entry = packages.find((item) => item.slug === first);
  const startingPrice =
    "From " +
    money.format(entry.amount) +
    (priceSuffix[entry.billingType] || "");
  return {
    slug,
    title,
    short,
    description,
    headline,
    capabilities,
    startingPrice:
      slug === social
        ? "Design services from " +
          packages.find((p) => p.slug === "story-design").price +
          " · Monthly management from " +
          packages.find((p) => p.slug === "starter-boost").price
        : startingPrice,
  };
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

export function enquiryUrl(item) {
  const query = new URLSearchParams({
    service: item.service,
    package: item.slug,
  });
  return "/contact?" + query;
}

export const offers = [
  {
    slug: "launch-offer",
    name: "Launch Offer",
    headline: "15% OFF",
    description: "Get 15% off your first month on any monthly package.",
  },
  {
    slug: "3-month-commitment",
    name: "3-Month Commitment",
    headline: "1 Week Extra",
    description: "Pay for 3 months and get 1 week of extra services free.",
  },
  {
    slug: "6-month-plan",
    name: "6-Month Plan",
    headline: "Save 10%",
    description: "Save 10% and get a free logo refresh or brand kit.",
  },
  {
    slug: "referral-reward",
    name: "Referral Reward",
    headline: "₹1,000 OFF",
    description:
      "Refer a business and both of you get ₹1,000 off your next invoice.",
  },
  {
    slug: "add-on-combo",
    name: "Add-On Combo",
    headline: "20% OFF",
    description:
      "Add a website or landing page to any Growth Pro or Brand Authority plan at 20% off.",
  },
];
export const addons = [
  {
    slug: "extra-reel",
    name: "Extra reel (video editing)",
    amount: 999,
    billingType: "each",
    price: money.format(999) + " each",
  },
  {
    slug: "landing-page-design",
    name: "Landing page design (design only)",
    amount: 4999,
    billingType: "one-time",
    price: money.format(4999),
  },
  {
    slug: "google-business-profile",
    name: "Google Business Profile setup",
    amount: 1999,
    billingType: "one-time",
    price: money.format(1999),
  },
  {
    slug: "content-calendar",
    name: "Monthly content calendar",
    amount: 1499,
    billingType: "monthly",
    price: money.format(1499) + "/month",
  },
];
