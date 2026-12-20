import { test, expect } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  // A successful hash change alone doesn't prove the transition ran.
  await page.addInitScript(() => {
    window.effects = [];
    document.addEventListener("animationstart", (event) => {
      if (event.target.closest(".passage, #home"))
        window.effects.push(event.animationName);
    });
  });
});

for (const action of ["click", "keyboard", "touch"]) {
  test.describe(action, () => {
    if (action === "touch")
      test.use({
        hasTouch: true,
        isMobile: true,
        viewport: { width: 390, height: 844 },
      });
    test(`Enter Portfolio with ${action}`, async ({ page }) => {
      await page.goto("/");
      const link = page.getByRole("link", { name: "Enter Portfolio" });
      await expect(link).toBeVisible();
      if (action === "keyboard") await page.keyboard.press("Enter");
      else if (action === "touch") await link.tap();
      else await link.click();

      await expect(page).toHaveURL(/#home$/);
      await expect(page.locator("#home")).toBeFocused();
      await expect
        .poll(() => page.evaluate(() => window.effects))
        .toEqual(expect.arrayContaining(["flight", "galaxy-in", "line-in"]));
      await expect(page.locator(".passage")).toHaveCount(0);
      const work = page.getByRole("link", { name: "Explore work" });
      await expect(work).toBeInViewport();
      await work.click();
      await expect(page.locator("#projects h2")).toBeInViewport();
    });
  });
}

test("reduced motion skips both the transition and autoplay", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await page.locator(".enter").click();
  await expect(page.locator("#home")).toBeFocused();
  await expect(page.getByRole("button", { name: "Play galaxy" })).toBeVisible();
  await expect(page.locator(".passage")).toHaveCount(0);
  expect(await page.evaluate(() => window.effects)).toEqual([]);
});

test("section URLs bypass the entrance", async ({ page }) => {
  await page.goto("/#projects");
  await expect(page.locator("#projects h2")).toBeInViewport();
  await expect(page.locator(".passage")).toHaveCount(0);
  await expect(page.locator("#welcome")).not.toBeInViewport();
});
