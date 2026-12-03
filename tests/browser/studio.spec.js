import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import {
  services,
  packages,
  categories,
  enquiryUrl,
} from "../../src/catalogue.js";
const routes = [
  "/",
  "/about",
  "/services",
  "/pricing",
  "/industries",
  "/process",
  "/contact",
  "/privacy-policy",
  "/terms-and-conditions",
  "/404",
  ...services.map((s) => "/services/" + s.slug),
];
test("all routes render without browser errors, overflow or serious accessibility violations", async ({
  page,
}) => {
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  for (const route of routes) {
    await page.goto(route);
    await expect(page.locator("h1")).toHaveCount(1);
    await expect(page.locator("h1")).toBeVisible();
    const audit = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
      .analyze();
    expect(
      audit.violations
        .filter((v) => ["serious", "critical"].includes(v.impact))
        .map((v) => ({ id: v.id, nodes: v.nodes.map((n) => n.target) })),
      route,
    ).toEqual([]);
  }
  expect(errors).toEqual([]);
});
test("responsive layout and screenshot evidence", async ({ page }) => {
  for (const width of [320, 360, 390, 430, 768, 1024, 1280, 1440, 1920]) {
    await page.setViewportSize({ width, height: width > 1000 ? 900 : 844 });
    for (const route of routes) {
      await page.goto(route);
      await page.evaluate(() => document.fonts.ready);
      expect(
        await page.evaluate(
          () =>
            document.documentElement.scrollWidth <=
            document.documentElement.clientWidth + 1,
        ),
        width + " " + route,
      ).toBe(true);
      if (route === "/")
        await page.screenshot({
          path: "docs/screenshots/home-" + width + ".png",
        });
    }
  }
});
test("keyboard menu, navigation, showcase and FAQ", async ({ page }) => {
  for (const width of [390, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/");
    const menu = page.getByRole("button", { name: "Menu", exact: true });
    await menu.click();
    await expect(page.getByRole("dialog")).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(menu).toBeFocused();
    await menu.click();
    await page
      .getByRole("dialog")
      .getByRole("link", { name: "About", exact: true })
      .click();
    await expect(page).toHaveURL(/about$/);
    await page.goto("/");
    const tab = page.getByRole("tab").first();
    await tab.focus();
    await page.keyboard.press(width < 700 ? "ArrowRight" : "ArrowDown");
    await expect(page.getByRole("tab").nth(1)).toHaveAttribute(
      "aria-selected",
      "true",
    );
    await tab.click();
    await expect(page.getByRole("tabpanel")).toContainText(
      "Website Development",
    );
    const faq = page.getByRole("button", {
      name: "How much does a website cost?",
    });
    await faq.click();
    await expect(faq).toHaveAttribute("aria-expanded", "true");
    await faq.click();
    await expect(faq).toHaveAttribute("aria-expanded", "false");
  }
});
test("every pricing entry maps to the correct contact selection", async ({
  page,
}) => {
  await page.goto("/pricing");
  for (const c of categories) {
    const nav = page.getByRole("navigation", { name: "Pricing categories" });
    await nav.locator('[href$="' + c.slug + '"]').click();
    const items = packages.filter((p) => p.service === c.slug);
    for (const item of items)
      await expect(
        page.locator('.pc-section a[href="' + enquiryUrl(item) + '"]'),
      ).toHaveCount(1);
    await page.locator(".pc-section a").first().click();
    await expect(page.locator("select[name=service]")).toHaveValue(c.slug);
    await page.goBack();
  }
  for (const p of packages) {
    await page.goto(enquiryUrl(p));
    await expect(page.locator("[name=package]")).toHaveValue(p.slug);
  }
  await page.goto("/contact?service=invalid&package=invalid");
  await expect(page.locator("[name=service]")).toHaveValue("");
  await expect(
    page.getByRole("button", { name: "Send enquiry" }),
  ).toBeDisabled();
  await page.goto("/unknown-route");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Page not found.",
  );
});
test("motion, static HTML and reduced motion", async ({ page, request }) => {
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  for (const route of routes) {
    const response = await request.get(route === "/" ? "/" : route + "/");
    const html = await response.text();
    expect(html).toContain("<h1");
    expect(html).toContain("application/ld+json");
  }
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/");
  await expect(page.locator("html")).toHaveClass(/lenis/);
  await page.getByRole("button", { name: "Menu", exact: true }).click();
  await page
    .getByRole("dialog")
    .getByRole("link", { name: "Pricing", exact: true })
    .click();
  await expect(page).toHaveURL(/pricing$/);
  await page.goto("/");
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(page.locator("html")).not.toHaveClass(/lenis/);
  expect(errors).toEqual([]);
});

test("both workflows, industry rows and desktop services navigation", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");
  const workflow = page.getByRole("group", { name: "Choose a workflow" });
  await workflow.getByRole("button", { name: "Branding & marketing" }).click();
  await expect(page.locator(".timeline h3")).toHaveText([
    "Discuss",
    "Plan",
    "Design",
    "Review",
    "Deliver",
  ]);
  await workflow.getByRole("button", { name: "Website development" }).click();
  await expect(page.locator(".timeline h3")).toHaveText([
    "Discuss",
    "Plan",
    "Design",
    "Develop",
    "Launch",
  ]);
  await page.locator(".services-disclosure summary").click();
  await page
    .locator(".services-disclosure")
    .getByRole("link", { name: "All services" })
    .click();
  await expect(page).toHaveURL(/\/services\/?$/);
  await page.goto("/industries");
  await expect(page.locator(".industry-grid article")).toHaveCount(10);
  await expect(page.locator(".industry-grid a")).toHaveCount(0);
});

test("updated catalogue, offer and add-on enquiries", async ({ page }) => {
  await page.goto("/pricing?category=social-media-digital-design");
  const section = page.locator(".pc-section").first();
  for (const text of ["Starter Boost", "₹9,999/month", "Growth Pro", "₹17,999/month", "Most Popular", "Brand Authority", "₹29,999/month"]) await expect(section.getByText(text, { exact: true }).first()).toBeVisible();
  await expect(page.locator("#offers .pc-card")).toHaveCount(5);
  await expect(page.locator("#add-ons .pc-card")).toHaveCount(4);
  await page.locator('#offers a[href="/contact?offer=6-month-plan"]').click();
  await expect(page.getByText(/Selected offer: 6-Month Plan/)).toBeVisible();
  await page.goto("/contact?service=social-media-digital-design&package=social-media-basic");
  await expect(page.locator("[name=service]")).toHaveValue("social-media-digital-design");
  await expect(page.locator("[name=package]")).toHaveValue("");
  await page.goto("/contact?addon=landing-page-design");
  await expect(page.getByText(/Selected add-on: Landing page design/)).toContainText("₹4,999");
});
