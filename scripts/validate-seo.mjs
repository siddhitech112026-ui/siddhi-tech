import { readFile, access } from "node:fs/promises";
import { metadata, paths } from "../.prerender/render.js";

const indexable = paths.filter((path) => !metadata(path).missing);
const sitemap = await readFile("dist/sitemap.xml", "utf8");
const failures = [];
const titles = new Set();
for (const path of indexable) {
  const html = await readFile("dist" + (path === "/" ? "" : path) + "/index.html", "utf8");
  const title = html.match(/<title>(.*?)<\/title>/)?.[1];
  const canonical = [...html.matchAll(/<link rel="canonical" href="([^"]+)"/g)];
  const expected = new URL(path, "https://siddhitech.store").href;
  if (!title || titles.has(title)) failures.push(path + " has a missing or duplicate title");
  titles.add(title);
  if (!/<meta name="description" content="[^"]+"/.test(html)) failures.push(path + " has no description");
  if (canonical.length !== 1 || canonical[0][1] !== expected) failures.push(path + " has an incorrect canonical");
  if (!/<h1[ >]/.test(html) || !html.includes('property="og:title"') || !html.includes('property="og:description"')) failures.push(path + " lacks heading or social metadata");
  if (!sitemap.includes("<loc>" + expected + "</loc>")) failures.push(path + " is missing from sitemap");
  for (const match of html.matchAll(/href="(\/[^"#?]*)/g)) {
    const target = match[1];
    if (target.startsWith("//")) continue;
    const normalized = target.replace(/\/$/, "") || "/";
    if (paths.includes(normalized)) continue;
    try { await access("dist" + target); } catch { failures.push(path + " links to missing " + target); }
  }
  try { JSON.parse(html.match(/<script type="application\/ld\+json" id="business-schema">(.*?)<\/script>/)?.[1]); } catch { failures.push(path + " has invalid structured data"); }
}
const urls = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1]);
if (urls.length !== indexable.length || new Set(urls).size !== urls.length || urls.some((url) => !url.startsWith("https://siddhitech.store/"))) failures.push("Sitemap contains unexpected URLs");
if (failures.length) { console.error(failures.join("\n")); process.exitCode = 1; }
else console.log("Validated " + indexable.length + " prerendered indexable routes.");
