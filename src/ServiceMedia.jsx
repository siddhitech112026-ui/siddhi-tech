import { services } from "./catalogue";
const media = [
  "website",
  "branding",
  "social-media",
  "marketing",
  "seo",
  "maintenance",
];
export function ServiceMedia({ index = 0 }) {
  const base = "/beyond/service-real-" + media[index];
  const width = 1536;
  return (
    <img
      className="service-media"
      onLoad={event => event.currentTarget.classList.add("media-ready")}
      src={base + ".webp"}
      srcSet={base + "-640.webp 640w, " + base + ".webp " + width + "w"}
      sizes="(max-width:700px) 90vw, 45vw"
      width={width}
      height={(width * 2) / 3}
      loading="lazy"
      alt={
        "Illustrative " +
        services[index].short.toLowerCase() +
        " studio composition"
      }
    />
  );
}
