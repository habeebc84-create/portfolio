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
    await expect(page.locator("canvas")).toBeInViewport({ ratio: 0.98 });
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
