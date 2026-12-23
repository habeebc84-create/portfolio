import { test, expect } from "@playwright/test";

test.describe("mobile navigation", () => {
  test.use({
    viewport: { width: 390, height: 844 },
    isMobile: true,
    hasTouch: true,
    reducedMotion: "reduce",
  });

  test("a pending scroll event cannot dismiss a newly opened menu", async ({
    page,
  }) => {
    await page.goto("/#home");
    const menu = page.locator(".menu");
    await expect(page.locator(".intro .primary")).toBeInViewport();
    await menu.evaluate(
      (button) =>
        new Promise((resolve) => {
          window.addEventListener(
            "scroll",
            () => requestAnimationFrame(() => resolve()),
            { once: true },
          );
          window.scrollBy(0, 30);
          button.click();
        }),
    );
    await expect(menu).toHaveAttribute("aria-expanded", "true");
    await page.locator('nav [href="#projects"]').tap();
    await expect(page.locator("#projects h2")).toBeInViewport();
  });

  test("manual scrolling closes the menu and updates the active section", async ({
    page,
  }) => {
    await page.goto("/#home");
    const menu = page.locator(".menu");
    const active = page.locator('nav a[aria-current="location"]');
    await expect(active).toHaveAttribute("href", "#home");
    await menu.tap();
    await expect(menu).toHaveAttribute("aria-expanded", "true");
    await page.mouse.wheel(0, 110);
    await expect(menu).toHaveAttribute("aria-expanded", "false");
    await page.locator("#projects").evaluate((el) => el.scrollIntoView());
    await expect(active).toHaveAttribute("href", "#projects");
    await expect(page).toHaveURL(/#home$/);
    await page.evaluate(() =>
      window.scrollTo(0, document.documentElement.scrollHeight),
    );
    await expect(active).toHaveAttribute("href", "#contact");
  });

  for (const [section, card] of [
    ["projects", ".card"],
    ["certificates", ".certificate"],
  ]) {
    test(`Back from ${section} closes the viewer and releases scrolling`, async ({
      page,
    }) => {
      await page.goto("/#home");
      await page.locator(".menu").tap();
      await page.locator(`nav [href="#${section}"]`).tap();
      await expect(page.locator(`nav [href="#${section}"]`)).toHaveAttribute(
        "aria-current",
        "location",
      );
      await page.locator(card).first().tap();
      await expect(page.getByRole("dialog")).toBeVisible();
      await page.goBack();
      await expect(page).toHaveURL(/#home$/);
      await expect(page.locator("dialog[open]")).toHaveCount(0);
      await expect(page.locator(".intro .primary")).toBeInViewport();
      const before = await page.evaluate(() => scrollY);
      await page.mouse.wheel(0, 150);
      await expect
        .poll(() => page.evaluate(() => scrollY))
        .toBeGreaterThan(before);
    });
  }
});

for (const [width, height] of [
  [320, 568],
  [375, 667],
  [568, 320],
  [640, 360],
  [1024, 600],
]) {
  test(`entry and galaxy controls fit at ${width}×${height}`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height });
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/");
    await expect(page.locator(".enter")).toBeInViewport({ ratio: 1 });
    await page.locator(".enter").click();
    await expect(page.locator(".intro .primary")).toBeInViewport({ ratio: 1 });
    await expect(page.locator(".orbit")).toBeInViewport({ ratio: 1 });
    await expect(page.locator(".sky")).toBeInViewport({ ratio: 0.98 });
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
    ).toBeLessThanOrEqual(width);
  });
}

test("switching to reduced motion interrupts the flight and pauses the galaxy", async ({
  page,
}) => {
  await page.goto("/");
  await page.locator(".enter").click();
  await expect(page.locator(".passage")).toBeAttached();
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(page.locator(".passage")).toHaveCount(0);
  await expect(
    page.getByRole("button", { name: "Play galaxy" }),
  ).toBeInViewport();
  await page.locator(".intro .primary").click();
  await expect(page.locator("#projects h2")).toBeInViewport();
});

test("the galaxy rotates without redrawing the star field", async ({
  page,
}) => {
  await page.addInitScript(() => {
    window.draws = 0;
    const draw = CanvasRenderingContext2D.prototype.fillRect;
    CanvasRenderingContext2D.prototype.fillRect = function (...args) {
      window.draws++;
      return draw.apply(this, args);
    };
  });
  await page.goto("/#home");
  await expect.poll(() => page.evaluate(() => window.draws)).toBeGreaterThan(0);
  const disk = page.locator(".spiral canvas");
  const transform = () => disk.evaluate((el) => getComputedStyle(el).transform);
  const before = await page.evaluate(() => window.draws);
  const initial = await transform();
  await expect.poll(transform).not.toBe(initial);
  await page.getByRole("button", { name: "Pause galaxy" }).click();
  await expect(disk).toHaveCSS("animation-play-state", "paused");
  await page.getByRole("button", { name: "Play galaxy" }).click();
  await expect(disk).toHaveCSS("animation-play-state", "running");
  expect(await page.evaluate(() => window.draws)).toBe(before);
});

test("cancelling the entrance animation restores the cover and allows re-entry", async ({
  page,
}) => {
  await page.goto("/");
  await page.locator(".enter").click();
  await page
    .locator(".passage")
    .evaluate((el) =>
      el.getAnimations().forEach((animation) => animation.cancel()),
    );
  await expect(page.locator(".passage")).toHaveCount(0);
  await expect(page.locator("#welcome")).not.toHaveClass(/departing/);
  await page.goBack();
  await page.locator(".enter").click();
  await expect(page.locator("#home")).toBeFocused();
  await expect(page.locator(".passage")).toHaveCount(0);
});
test("certificate slides follow keyboard direction and respect reduced motion", async ({
  page,
}) => {
  await page.goto("/#certificates");
  await page.locator(".certificate").first().click();
  const viewer = page.getByRole("dialog");
  const slide = viewer.locator(".cert-slide");
  await expect(slide).toHaveCSS("animation-name", "none");
  for (const [key, dir] of [
    ["ArrowRight", "1"],
    ["ArrowLeft", "-1"],
  ]) {
    await page.keyboard.press(key);
    await expect(viewer).toHaveAttribute("data-direction", dir);
    await expect(slide).toHaveCSS("animation-name", "preview-in");
  }
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.keyboard.press("ArrowRight");
  await expect(slide).toHaveCSS("animation-name", "none");
  await page.keyboard.press("Escape");
  await expect(page.locator(".certificate").first()).toBeFocused();
});
