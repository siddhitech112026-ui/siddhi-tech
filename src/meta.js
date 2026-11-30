import { services } from "./catalogue";
import { env, safeUrl } from "./content";
export const navigation = [
  ["/", "Home"],
  ["/about", "About"],
  ["/services", "Services"],
  ["/pricing", "Pricing"],
  ["/industries", "Industries"],
  ["/process", "Our Process"],
  ["/contact", "Contact"],
];
const descriptions = {
  "/ui-demo": "Interactive UI component examples.",
  "/": "Siddhi Tech Solution is a Bengaluru studio for website development, brand identity, digital design, SEO and ongoing website support.",
  "/about":
    "Meet the Bengaluru design and technology studio helping businesses develop a consistent professional identity.",
  "/services":
    "Explore six studio services, from responsive websites and brand identities to local visibility and maintenance.",
  "/pricing":
    "Compare Siddhi Tech website packages, branding and promotional design rates, monthly SEO and maintenance plans in Indian rupees.",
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
      ? "Siddhi Tech Solution | Beyond Digital · Bengaluru Creative Studio"
      : name + " | Siddhi Tech Solution";
  const desc =
    service?.description || descriptions[path] || descriptions["/404"];
  const origin = safeUrl(env.VITE_SITE_URL);
  const url = origin ? new URL(path, origin).href : "";
  const business = {
    "@type": "ProfessionalService",
    name: "Siddhi Tech Solution",
    areaServed: "Bengaluru, Karnataka, India",
    ...(origin && { url: origin }),
  };
  return {
    title,
    desc,
    url,
    missing: !known || path === "/404" || path === "/ui-demo",
    schema: {
      "@context": "https://schema.org",
      ...(service
        ? {
            "@type": "Service",
            serviceType: service.title,
            description: desc,
            provider: business,
          }
        : business),
    },
  };
}
