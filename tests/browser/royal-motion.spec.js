import { test, expect } from "@playwright/test";

test("route history restores the service card and reacts to motion preferences", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/services");
  await expect(page.locator("html")).toHaveAttribute("data-motion", "full");
  const link = page.getByRole("link", { name: "Service details" }).last();
  await link.scrollIntoViewIfNeeded();
  await link.evaluate((el) => {
    el.addEventListener(
      "click",
      () => sessionStorage.setItem("departureY", String(scrollY)),
      { once: true },
    );
  });
  await link.click();
  await expect(page.locator(".detail-intro")).toBeVisible();
  const y = await page.evaluate(() =>
    Number(sessionStorage.getItem("departureY")),
  );
  expect(y).toBeGreaterThan(0);
  await page.goBack();
  await expect(page.locator(".service-directory")).toBeVisible();
  await expect.poll(() => page.evaluate(() => scrollY)).toBeCloseTo(y, -1);
  await page.goForward();
  await expect(page.locator(".detail-intro")).toBeVisible();
  await page.setViewportSize({ width: 768, height: 900 });
  await expect(page.locator("html")).toHaveAttribute("data-motion", "light");
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(page.locator("html")).toHaveAttribute("data-motion", "reduced");
  await expect(page.locator("html")).not.toHaveClass(/lenis/);
});

test("service navigation works without native transitions and hash links reach their target", async ({
  page,
}) => {
  await page.addInitScript(() =>
    Object.defineProperty(document, "startViewTransition", {
      value: undefined,
    }),
  );
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/");
  await page.getByRole("link", { name: "Explore Our Services" }).click();
  await expect(page).toHaveURL(/#services$/);
  await page.locator("a.service-card").first().click();
  await expect(page.locator(".detail-intro h1")).toBeVisible();
  await expect(page.locator("main")).toBeFocused();
});

test("touch navigation and orientation changes retain native scrolling", async ({
  browser,
}) => {
  const page = await browser.newPage({
    hasTouch: true,
    isMobile: true,
    viewport: { width: 390, height: 844 },
    reducedMotion: "no-preference",
  });
  try {
    await page.goto("http://127.0.0.1:4173/");
    await expect(page.locator("html")).toHaveAttribute("data-motion", "light");
    await expect(page.locator(".story-mobile").first()).toBeVisible();
    await page.setViewportSize({ width: 1024, height: 768 });
    await expect(page.locator("html")).toHaveAttribute("data-motion", "light");
    await expect(page.locator("html")).not.toHaveClass(/lenis/);
    await page.getByRole("button", { name: "Menu", exact: true }).tap();
    await expect(page.getByRole("dialog")).toBeVisible();
  } finally {
    await page.close();
  }
});

test("native transition captures the matching service hero", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.addInitScript(() => {
    const start = document.startViewTransition?.bind(document);
    if (!start) return;
    document.startViewTransition = (callback) => {
      const active = start(callback);
      active.ready.then(
        () => {
          document.documentElement.dataset.captured = getComputedStyle(
            document.querySelector(".detail-intro img"),
          ).viewTransitionName;
        },
        (error) => {
          document.documentElement.dataset.captured = error.name;
        },
      );
      return active;
    };
  });
  await page.goto("/");
  test.skip(
    !(await page.evaluate(() => !!document.startViewTransition)),
    "Browser lacks native View Transitions",
  );
  await page.locator("a.service-card").first().click();
  await expect(page.locator("html")).toHaveAttribute(
    "data-captured",
    "service-website-development",
  );
  await expect(page.locator("html")).not.toHaveClass(/sharing-service/);
  await page
    .locator(".detail-intro")
    .screenshot({ path: "docs/screenshots/motion-service-destination.png" });
});

test("gallery transition navigates without animating the persistent header", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/");
  await page.getByRole("navigation", { name: "Main navigation" }).getByRole("link", { name: "About" }).click();
  await expect(page).toHaveURL(/\/about$/);
  await expect(page.locator("main h1")).toBeVisible();
  await expect(page.locator("html")).not.toHaveClass(/gallery-transition/);
  await page.goBack();
  await expect(page).toHaveURL(/\/$/);
});
