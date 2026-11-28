import { test, expect } from "@playwright/test";
test("complete brand board on desktop and mobile", async ({ page }) => {
  for (const width of [1440, 390]) {
    await page.setViewportSize({ width, height: width === 1440 ? 900 : 844 });
    await page.goto("/");
    await page.evaluate(() => document.fonts.ready);
    const board = page.getByRole("region", {
      name: "Interactive Brand Transformation Engine",
    });
    await board.scrollIntoViewIfNeeded();
    await expect(board.getByRole("heading")).toHaveText(
      "Complete digital brand",
    );
    await board.screenshot({
      path: "docs/brand-transformation/board-" + width + ".png",
    });
    await page.evaluate(() => window.scrollTo(0, 0));
    await page
      .locator(".hero")
      .screenshot({ path: "docs/brand-transformation/hero-" + width + ".png" });
  }
});
const region = (page) =>
  page.getByRole("region", { name: "Interactive Brand Transformation Engine" });
test("all six stages can be inspected in either direction, with stable geometry", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");
  const board = region(page);
  await expect(board).toHaveAttribute("data-ready", "true");
  const initial = await board.boundingBox();
  for (const i of [2, 0, 1, 3, 4, 5]) {
    const button = board.getByRole("group").getByRole("button").nth(i);
    await button.focus();
    await page.keyboard.press("Enter");
    await expect(button).toHaveAttribute("aria-pressed", "true");
    await expect(board).toHaveAttribute("data-playback", "paused");
    expect((await board.boundingBox()).height).toBe(initial.height);
    await board.screenshot({
      path: "docs/brand-transformation/phase-" + (i + 1) + ".png",
    });
  }
  for (const width of [320, 360, 390, 430, 768, 1024, 1280, 1440, 1920]) {
    await page.setViewportSize({ width, height: 900 });
    await board.scrollIntoViewIfNeeded();
    const bounds = await board.boundingBox();
    const selectors = board.getByRole("group").getByRole("button");
    for (const button of await selectors.all()) {
      const b = await button.boundingBox();
      expect(b.x).toBeGreaterThanOrEqual(bounds.x);
      expect(b.x + b.width).toBeLessThanOrEqual(bounds.x + bounds.width + 1);
    }
    expect(
      await page.evaluate(
        () =>
          document.documentElement.scrollWidth <=
          document.documentElement.clientWidth + 1,
      ),
      "viewport " + width,
    ).toBe(true);
  }
});
test("playback follows visibility and deliberate user actions", async ({
  page,
}) => {
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/");
  const board = region(page);
  await expect(board).toHaveAttribute("data-playback", "playing");
  await board.getByRole("button", { name: "Pause transformation" }).click();
  const saved = () =>
    board
      .locator(".bt-track i")
      .evaluateAll((nodes) => nodes.map((n) => n.style.transform));
  const values = await saved();
  await page.waitForTimeout(150);
  expect(await saved()).toEqual(values);
  await page.locator("footer").scrollIntoViewIfNeeded();
  await board.scrollIntoViewIfNeeded();
  await expect(board).toHaveAttribute("data-playback", "paused");
  await board.getByRole("button", { name: "Play transformation" }).click();
  await page.locator("footer").scrollIntoViewIfNeeded();
  await expect(board).toHaveAttribute("data-playback", "paused");
  await board.scrollIntoViewIfNeeded();
  await expect(board).toHaveAttribute("data-playback", "playing");
  await page.evaluate(() => {
    Object.defineProperty(document, "hidden", {
      configurable: true,
      value: true,
    });
    document.dispatchEvent(new Event("visibilitychange"));
  });
  await expect(board).toHaveAttribute("data-playback", "paused");
  await page.evaluate(() => {
    delete document.hidden;
    document.dispatchEvent(new Event("visibilitychange"));
  });
  await expect(board).toHaveAttribute("data-playback", "playing");
  await board.locator(".bt-stage").hover({ position: { x: 20, y: 20 } });
  await expect
    .poll(() => board.evaluate((el) => el.style.getPropertyValue("--bt-rx")))
    .not.toBe("");
  await page.mouse.move(0, 0);
  await expect
    .poll(() => board.evaluate((el) => el.style.getPropertyValue("--bt-rx")))
    .toBe("");
  await board.getByRole("button", { name: "Restart transformation" }).click();
  await expect(board.getByRole("heading")).toHaveText("The first idea");
  for (const title of [
    "Brand identity",
    "Digital experience",
    "Creative campaign",
    "Visibility & care",
    "Complete digital brand",
    "The first idea",
  ]) {
    await expect(board.getByRole("heading")).toHaveText(title, {
      timeout: 6500,
    });
  }
  await page
    .locator(".hero-copy")
    .getByRole("link", { name: "Explore Services" })
    .click();
  await expect(board).toHaveCount(0);
  await page.goBack();
  await expect(board).toHaveCount(1);
  await expect(board).toHaveAttribute("data-playback", "playing");
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(board.getByRole("heading")).toHaveText("Complete digital brand");
  await expect(board).toHaveAttribute("data-playback", "paused");
  expect(errors).toEqual([]);
});
