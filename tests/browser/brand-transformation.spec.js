import { test, expect } from "@playwright/test";

test("scrolling selects each brand chapter in either direction", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/");
  const chapters = page.locator(".story-chapter");
  await expect(chapters).toHaveCount(6);
  for (const i of [0, 2, 5, 3, 1]) {
    await chapters
      .nth(i)
      .evaluate((el) =>
        el.scrollIntoView({ block: "center", behavior: "instant" }),
      );
    await expect(page.locator(".story-stage .active img")).toHaveAttribute(
      "src",
      "/beyond/stage-" + (i + 1) + ".webp",
    );
  }
});

test("mobile chapters show their illustrations and reduced motion leaves the film paused", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await expect(
    page.getByRole("button", { name: "Play showreel" }),
  ).toBeVisible();
  expect(await page.locator(".cinema video").evaluate((el) => el.paused)).toBe(
    true,
  );
  const images = page.locator(".story-mobile");
  await expect(images).toHaveCount(6);
  for (const img of await images.all()) {
    await img.scrollIntoViewIfNeeded();
    await expect
      .poll(() => img.evaluate((el) => el.naturalWidth))
      .toBeGreaterThan(0);
  }
});

test("showreel pauses on command and offscreen", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/");
  const pause = page.getByRole("button", { name: "Pause showreel" });
  const play = page.getByRole("button", { name: "Play showreel" });
  await pause.click();
  await expect(play).toBeVisible();
  await play.click();
  await expect(pause).toBeVisible();
  await page.locator("footer").scrollIntoViewIfNeeded();
  await expect
    .poll(() => page.locator(".cinema video").evaluate((el) => el.paused))
    .toBe(true);
});

test("hero keeps its studio poster and enquiry link if the reel cannot load", async ({
  page,
}) => {
  await page.route("**/hero-showreel*", (route) => route.abort());
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/");
  const poster = page.locator(".cinema-poster img");
  await expect
    .poll(() => poster.evaluate((img) => img.complete && img.naturalWidth > 0))
    .toBe(true);
  await expect(page.locator(".cinema video")).not.toHaveClass(/ready/);
  await page
    .locator(".cinema")
    .getByRole("link", { name: "Start Your Project" })
    .click();
  await expect(page).toHaveURL(/contact\/?$/);
});
