import { test, expect } from "@playwright/test";

test("service preview keeps its geometry on hover and opens the correct detail page", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/services");
  await expect(page.locator(".service-directory")).toBeVisible();
  const card = page.locator(".service-card").first();
  await card.scrollIntoViewIfNeeded();
  await page.evaluate(() => document.fonts.ready);
  const image = card.locator(".service-media");
  await expect
    .poll(() => image.evaluate((el) => el.naturalWidth))
    .toBeGreaterThan(0);
  const height = await card.evaluate((el) => el.offsetHeight);
  await image.hover();
  await expect
    .poll(() => image.evaluate((el) => getComputedStyle(el).transform))
    .not.toBe("none");
  expect(await card.evaluate((el) => el.offsetHeight)).toBe(height);
  await card.getByRole("link", { name: "Service details" }).click();
  await expect(page).toHaveURL(/website-development\/?$/);
});
