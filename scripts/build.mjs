import fs from "node:fs/promises";
import path from "node:path";
import { loadEnv } from "vite";
import { render, metadata, paths } from "../.prerender/render.js";
const env = loadEnv("production", process.cwd(), "VITE_");
const template = await fs.readFile("dist/index.html", "utf8");
const assets = await fs.readdir("dist/assets");
const fontPreloads = assets
  .filter((name) =>
    /^outfit-latin-700-normal-.*\.woff2$/.test(name),
  )
  .map(
    (name) =>
      '<link rel="preload" href="/assets/' +
      name +
      '" as="font" type="font/woff2" crossorigin>',
  )
  .join("");
const escape = (value) =>
  String(value)
    .replaceAll("&", "&amp;")
    .replaceAll('"', "&quot;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
for (const route of paths) {
  const m = metadata(route);
  let html = template
    .replace(
      "<title>Siddhi Tech Solution</title>",
      "<title>" + escape(m.title) + "</title>",
    )
    .replace(
      '<div id="root"></div>',
      () =>
        '<div id="root" data-route="' + route + '">' + render(route) + "</div>",
    );
  for (const [key, value] of Object.entries({
    description: m.desc,
    robots: m.missing ? "noindex,follow" : "index,follow",
    "og:title": m.title,
    "og:description": m.desc,
    "og:url": m.url,
    "twitter:title": m.title,
    "twitter:description": m.desc,
  })) {
    html = html.replace(
      new RegExp('((?:property|name)="' + key + '" content=")[^"]*'),
      (_, prefix) => prefix + escape(value),
    );
  }
  const extra = [
    fontPreloads,
    env.VITE_GOOGLE_SITE_VERIFICATION && '<meta name="google-site-verification" content="' + escape(env.VITE_GOOGLE_SITE_VERIFICATION) + '">',
    env.VITE_BING_SITE_VERIFICATION && '<meta name="msvalidate.01" content="' + escape(env.VITE_BING_SITE_VERIFICATION) + '">',
    m.url && '<link rel="canonical" href="' + escape(m.url) + '">',
    m.url &&
      '<meta property="og:image" content="' +
        escape(new URL("/beyond/hero-poster.webp", m.url).href) +
        '">',
  ]
    .filter(Boolean)
    .join("");
  html = html
    .replace("</head>", extra + "</head>")
    .replace(
      'id="business-schema">{}',
      'id="business-schema">' +
        JSON.stringify(m.schema).replaceAll("<", "\\u003c"),
    );
  const dir = path.join("dist", route);
  await fs.mkdir(dir, { recursive: true });
  await fs.writeFile(path.join(dir, "index.html"), html);
  if (route === "/404") await fs.writeFile("dist/404.html", html);
}
const urls = paths
  .filter((p) => !metadata(p).missing)
  .map((p) => metadata(p).url)
  .filter(Boolean);
if (urls.length)
  await fs.writeFile(
    "dist/sitemap.xml",
    '<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
      urls.map((url) => "<url><loc>" + escape(url) + "</loc></url>").join("") +
      "</urlset>",
  );
await fs.writeFile(
  "dist/robots.txt",
  "User-agent: *\nAllow: /\n" +
    (urls.length
      ? "Sitemap: " + new URL("/sitemap.xml", urls[0]).href + "\n"
      : ""),
);
console.log(
  "Rendered " +
    paths.length +
    " routes." +
    (urls.length
      ? " Sitemap generated."
      : " Set VITE_SITE_URL to generate the production sitemap and canonicals."),
);
