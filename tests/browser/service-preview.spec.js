import { test, expect } from "@playwright/test";

test.use({ reducedMotion: "no-preference" });
test("website preview scales without a headline jump or a moving hover target", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto("/services");
  const card = page.locator(".service-card").first();
  await card.evaluate((el) => el.scrollIntoView({ block: "center" }));
  await page.evaluate(() => document.fonts.ready);
  const cardBox = await card.boundingBox();
  const preview = card.locator(".st-browser");
  const initialWidth = await preview.evaluate((el) => el.clientWidth);
  // The last pixel of the card used to move out from under this pointer on hover.
  await page.mouse.move(
    cardBox.x + cardBox.width / 2,
    cardBox.y + cardBox.height - 1,
  );
  const samples = await preview.evaluate(async (el) => {
    const headline = el.querySelector("strong");
    const frames = [];
    const start = performance.now();
    do {
      await new Promise(requestAnimationFrame);
      frames.push({
        width: el.clientWidth,
        lines:
          headline.offsetHeight /
          parseFloat(getComputedStyle(headline).lineHeight),
        hovered: el.closest(".service-card").matches(":hover"),
      });
    } while (performance.now() - start < 650);
    return frames;
  });
  expect(samples.every((frame) => frame.hovered)).toBe(true);
  expect(samples.every((frame) => Math.abs(frame.lines - 2) < 0.08)).toBe(true);
  expect(samples.at(-1).width).toBeLessThan(initialWidth * 0.8);
  expect(new Set(samples.map((f) => f.width)).size).toBeGreaterThan(2);
  await page.mouse.move(1, 1);
  await expect
    .poll(() => preview.evaluate((el) => el.clientWidth))
    .toBe(initialWidth);
  await card.getByRole("link").first().focus();
  await expect
    .poll(() => preview.evaluate((el) => el.clientWidth))
    .toBeLessThan(initialWidth * 0.8);
});
