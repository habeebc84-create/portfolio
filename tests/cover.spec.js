import { test, expect } from "@playwright/test";

test.use({ reducedMotion: "reduce" });
test("sky choices change the cover without navigating away", async ({
  page,
}) => {
  await page.setViewportSize({ width: 375, height: 667 });
  await page.goto("/");
  const picker = page.getByRole("group", { name: "Choose sky" });
  for (const name of ["Aurora", "Starlight", "Eclipse"]) {
    const button = picker.getByRole("button", { name });
    await expect(button).toBeInViewport();
    await button.click();
    await expect(button).toHaveAttribute("aria-pressed", "true");
    await expect(page.locator("#welcome")).toHaveAttribute("data-scene", name);
    await expect(page.locator(".enter")).toBeInViewport({ ratio: 1 });
  }
  await page.locator(".enter").click();
  await expect(page.locator("#home")).toBeFocused();
});

test("the featured project follows the selected filter", async ({ page }) => {
  await page.goto("/#projects");
  for (const [filter, title] of [
    ["Concepts", "Smart Weather"],
    ["Source available", "Karnataka Yatra"],
    ["All", "Karnataka Yatra"],
  ]) {
    await page.getByRole("button", { name: filter, exact: true }).click();
    const feature = page.locator(".featured");
    await expect(feature.locator("h3")).toContainText(title);
    await feature.locator("button").click();
    await expect(page.getByRole("dialog")).toHaveAccessibleName(
      new RegExp(title),
    );
    await page.keyboard.press("Escape");
  }
});
