import { services } from "./catalogue";
import { env, safeUrl, socialProfiles, phone, email } from "./content";
export const navigation = [
  ["/", "Home"],
  ["/about", "About"],
  ["/services", "Services"],
  ["/quotation", "Request a Quote"],
  ["/industries", "Industries"],
  ["/process", "Our Process"],
  ["/contact", "Contact"],
];
const descriptions = {
  "/ui-demo": "Interactive UI component examples.",
  "/": "Siddhi Tech Solution is a digital creative studio in Bengaluru. Explore website development, branding, social media management and SEO services for your business.",
  "/about":
    "Meet the Bengaluru design and technology studio helping businesses develop a consistent professional identity.",
  "/services":
    "Explore six studio services, from responsive websites and brand identities to local visibility and maintenance.",
  "/quotation":
    "Request a personalised quotation for website development, branding, graphic design, social media management, SEO and digital services from Siddhi Tech Solution in Bengaluru.",
  "/industries":
    "Find website, design and branding services for ten industries including construction, healthcare, restaurants and retail.",
  "/process":
    "Follow the stages of a website or creative project, from the first discussion through final delivery.",
  "/contact":
    "Discuss your business goals, select a service and prepare a project enquiry for Siddhi Tech Solution.",
  "/privacy-policy":
    "Read how the Siddhi Tech studio enquiry form handles information.",
  "/terms-and-conditions":
    "Review draft project terms covering scope, payment, revisions, rights, delivery and support.",
  "/404":
    "Find your way back to the Siddhi Tech Solution studio and its service catalogue.",
};
export const paths = [
  ...Object.keys(descriptions),
  ...services.map((s) => "/services/" + s.slug),
];
export function metadata(path) {
  path = path.replace(/\/+$/, "") || "/";
  const service = services.find((s) => "/services/" + s.slug === path);
  const known = paths.includes(path);
  const name =
    service?.title ||
    navigation.find(([url]) => url === path)?.[1] ||
    {
      "/privacy-policy": "Privacy Policy",
      "/terms-and-conditions": "Terms and Conditions",
    }[path] ||
    "Page not found";
  const title =
    path === "/"
      ? "Siddhi Tech Solution | Digital Marketing & Web Development"
      : name + " | Siddhi Tech Solution Bengaluru";
  const desc = service
    ? service.description.replace(/\.$/, "") + " Explore " + service.title.toLowerCase() + " services in Bengaluru."
    : descriptions[path] || descriptions["/404"];
  const origin = new URL(safeUrl(env.VITE_SITE_URL) || "https://siddhitech.store").origin;
  const url = new URL(path, origin).href;
  const business = {
    "@type": "Organization",
    "@id": origin + "/#organization",
    name: "Siddhi Tech Solution", alternateName: "Siddhi Tech",
    url: origin + "/",
    logo: new URL("/logo.png", origin).href,
    telephone: phone,
    email,
    ...(socialProfiles.length && { sameAs: socialProfiles.map((profile) => profile.url) }),
    areaServed: { "@type": "City", name: "Bengaluru" },
  };
  const graph = [
    business,
    { "@type": "WebSite", "@id": origin + "/#website", name: "Siddhi Tech Solution", alternateName: "Siddhi Tech", url: origin + "/", publisher: { "@id": business["@id"] } },
  ];
  if (service) {
    graph.push(
      { "@type": "Service", "@id": url + "#service", name: service.title, serviceType: service.title, description: desc, url, provider: { "@id": business["@id"] }, areaServed: { "@type": "City", name: "Bengaluru" } },
      { "@type": "BreadcrumbList", itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: origin + "/" },
        { "@type": "ListItem", position: 2, name: "Services", item: origin + "/services" },
        { "@type": "ListItem", position: 3, name: service.title, item: url },
      ] },
    );
  }
  return {
    title,
    desc,
    url,
    missing: !known || path === "/404" || path === "/ui-demo",
    schema: { "@context": "https://schema.org", "@graph": graph },
  };
}
