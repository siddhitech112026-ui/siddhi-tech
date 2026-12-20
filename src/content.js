export const industries = [
  [
    "Local Businesses",
    "Help nearby customers find your opening hours, services and enquiry details.",
    "seo-digital-visibility",
  ],
  [
    "Construction & Interiors",
    "Present completed spaces with project galleries, capability brochures and a portfolio website.",
    "website-development",
  ],
  [
    "Photography & Events",
    "Bring image galleries, event invitations and booking enquiries together.",
    "website-development",
  ],
  [
    "Clinics & Healthcare",
    "Make practice information, directions and general enquiries easy to find.",
    "seo-digital-visibility",
  ],
  [
    "Educational Institutes",
    "Organize programmes and admissions information in a clear, responsive website.",
    "website-development",
  ],
  [
    "Restaurants & Cafes",
    "Connect menus, seasonal promotions and local search with a consistent identity.",
    "marketing-promotional-design",
  ],
  [
    "Consultants & Service Providers",
    "Explain your expertise and give prospective clients a direct enquiry route.",
    "website-development",
  ],
  [
    "Manufacturers & Suppliers",
    "Give buyers clear product catalogues, specification layouts and company brochures.",
    "marketing-promotional-design",
  ],
  [
    "Retail Businesses",
    "Coordinate packaging, in-store materials and digital promotions.",
    "branding-graphic-design",
  ],
  [
    "Startups & Entrepreneurs",
    "Launch with a distinctive identity, website and reusable social assets.",
    "branding-graphic-design",
  ],
];
export const steps = {
  Discuss:
    "Tell us about your business, your customers and the problem you want to solve.",
  Plan: "Agree on the scope, deliverables, budget and timeline before work begins.",
  Design:
    "Review concepts shaped around your business and the people you want to reach.",
  Develop:
    "Build the approved design, connect integrations and test across devices.",
  Launch:
    "Publish the website, hand over the agreed assets and begin the support period.",
  Review:
    "Share consolidated feedback and refine the creative within the agreed revisions.",
  Deliver:
    "Receive the approved digital and print-ready files in the agreed formats.",
};
export const benefits = [
  [
    "Clear project proposals",
    "Confirm your project scope and deliverables in a personalised proposal.",
  ],
  [
    "Built around your business",
    "Choose the pages, formats and design work your customers need.",
  ],
  [
    "Direct communication",
    "Discuss decisions with the people working on your project.",
  ],
  [
    "Technology meets design",
    "Bring development, branding and creative production into one brief.",
  ],
  [
    "One consistent identity",
    "Carry your colours, typography and voice from your website into print.",
  ],
  [
    "Support after delivery",
    "Arrange updates and ongoing maintenance as your business evolves.",
  ],
];
export const faq = [
  ["Do you manage paid advertisements?", "Meta Ads management is included in Growth Pro and Brand Authority. Google Ads management is included in Brand Authority. Advertising budgets are extra."],
  ["Are advertising budgets included?", "Advertising spend is separate from management fees and confirmed according to campaign requirements."],
  ["Can you guarantee leads and sales?", "We support visibility, engagement and lead generation. Specific leads, sales, advertising results and rankings cannot be guaranteed."],
  ["Do you provide reels?", "Brand Authority includes four reels per month. Additional reel editing is available as an add-on."],
  ["How do I request a quotation?", "Select the services you require and complete our quotation request form. Our team will review your requirements and contact you to discuss your project."],
  ["Can I request multiple services together?", "Yes. You can select multiple services within a single quotation request, allowing us to understand your overall requirements and prepare a coordinated proposal."],
  ["What is the difference between landing page design and development?", "Landing page design is a design-only add-on. The development package includes the development deliverables listed in our catalogue."],

  ['What benefit will a website provide to my business?', 'A clear website helps interested customers discover your services, understand your offer and contact you. It gives your business a consistent place to present information.'],
  ['Why should I invest in branding and digital marketing?', 'A recognizable identity and consistent creative materials help people remember your business across websites, social media and printed communications.'],
  ['I already have Instagram and WhatsApp. Do I still need a website?', 'A website brings your services, business information and enquiry options together. It can complement your social profiles and give customers a useful destination from search.'],
  ['How can I trust Siddhi Tech with my project?', 'Your proposal explains the scope, deliverables, pricing, revisions and timeline. Design approvals and direct communication keep decisions clear throughout the work.'],
  ['Can you guarantee Google rankings or new customers?', 'SEO and creative marketing can support discoverability and engagement. Specific rankings, enquiries and sales depend on many factors and cannot be guaranteed.'],
  [
    "What services does Siddhi Tech provide?",
    "Website development, branding, graphic design, social media design and handling, promotional design, SEO and website maintenance.",
  ],
  [
    "How much does a website cost?",
    "Website quotations depend on the number of pages, design requirements, functionality, integrations and ongoing support. Share your requirements through our quotation form for a personalised proposal.",
  ],
  [
    "How is the project quotation determined?",
    "Your quotation is based on the selected services, project scope, required features, deliverables and any third-party integrations. We review your requirements before preparing a personalised proposal.",
  ],
  [
    "How long will my project take?",
    "We agree on milestones after reviewing the scope, required inputs and approval schedule.",
  ],
  [
    "What is included in a website package?",
    "Every website package includes responsive development. Page limits, integrations and post-launch support vary by tier.",
  ],
  [
    "Are domain and hosting included?",
    "Your proposal identifies domain, hosting and other third-party charges separately where applicable.",
  ],
  [
    "Can you redesign my existing website?",
    "Yes. Share your current website and priorities so we can scope the redesign.",
  ],
  [
    "Do you offer branding and graphic design?",
    "Yes. We design logos, identity systems, stationery, packaging and promotional materials.",
  ],
  [
    "Can you handle my social media accounts?",
    "Starter Boost, Growth Pro and Brand Authority offer content, scheduling, account handling and reporting according to the selected plan.",
  ],
  [
    "Do you provide website maintenance?",
    "Yes. Basic, Standard and Premium monthly plans cover monitoring, backups, fixes and updates according to the selected tier.",
  ],
  [
    "How many revisions are included?",
    "Some design packs specify revisions per design. Your proposal confirms the allowance for the work you select.",
  ],
  [
    "What files will I receive?",
    "Depending on the project, delivery can include PNG, JPG, print-ready PDF and agreed editable source files.",
  ],
  [
    "Who owns the final deliverables?",
    "Rights, source files and permitted usage are defined in the agreed proposal.",
  ],
  [
    "How do I start a project?",
    "Choose a service or package and share your requirements through the contact page.",
  ],
];
export const mission =
  "To empower businesses with accessible technology and creative design solutions that enhance their brand and drive growth.";
export const vision =
  "To be a trusted digital and branding partner for small and medium businesses, helping them build strong, recognizable and future-ready brands.";
export const env = import.meta.env;
export const phone = env.VITE_BUSINESS_PHONE || "+918088251928";
export const email = env.VITE_BUSINESS_EMAIL || "siddhitech112026@gmail.com";
export function safeUrl(raw) {
  try {
    const url = new URL(raw);
    return url.protocol === "https:" ? url.href : "";
  } catch {
    return "";
  }
}
export const socialProfile = safeUrl(env.VITE_SOCIAL_URL || "https://www.instagram.com/tech.siddhi/");
export const socialProfiles = [
  { name: "X", url: "https://x.com/siddhi_tech" },
  { name: "Reddit", url: "https://www.reddit.com/user/Siddhi_Tech/" },
  { name: "Instagram", url: socialProfile },
].filter((profile) => profile.url);


export function whatsapp(
  number,
  message = "Hello Siddhi Tech Solution, I would like to discuss a project.",
) {
  const digits = (number || "").replace(/[\s()+-]/g, "");
  return /^[1-9]\d{7,14}$/.test(digits)
    ? "https://wa.me/" + digits + "?text=" + encodeURIComponent(message)
    : "";
}
