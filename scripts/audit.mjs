import { preview } from "vite";
import lighthouse from "lighthouse";
import { launch } from "chrome-launcher";
import { writeFile } from "node:fs/promises";
const server = await preview({
  preview: { host: "127.0.0.1", port: 0, open: false },
});
let chrome;
try {
  chrome = await launch({
    chromeFlags: ["--headless", "--disable-dev-shm-usage", "--no-sandbox"],
  });
  const { lhr } = await lighthouse(
    "http://127.0.0.1:" + server.httpServer.address().port,
    {
      port: chrome.port,
      logLevel: "error",
      onlyCategories: ["performance", "accessibility", "seo", "best-practices"],
    },
  );
  if (lhr.runtimeError) throw Error(lhr.runtimeError.message);
  const result = {
    version: lhr.lighthouseVersion,
    formFactor: lhr.configSettings.formFactor,
    categories: Object.fromEntries(
      Object.entries(lhr.categories).map(([name, c]) => [name, c.score * 100]),
    ),
    metrics: Object.fromEntries(
      [
        "first-contentful-paint",
        "largest-contentful-paint",
        "cumulative-layout-shift",
        "total-blocking-time",
      ].map((id) => [id, lhr.audits[id].displayValue]),
    ),
  };
  await writeFile(
    "docs/lighthouse.json",
    JSON.stringify(result, null, 2) + "\n",
  );
  console.log(result);
} finally {
  await chrome?.kill();
  await server.close();
}
