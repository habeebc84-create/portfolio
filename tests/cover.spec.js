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
    ["Concepts", "AI Invoice"],
    ["Source available", "CodeSentinel AI"],
    ["All", "CodeSentinel AI"],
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

test("selected work shows five projects with their available links", async ({
  page,
}) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto("/#projects");
  const cards = page.locator("#projects .card");
  const projects = [
    [
      "CodeSentinel AI",
      "ai-powerd-check",
      "https://ai-powerd-check.vercel.app",
    ],
    ["AI Invoice", null, null],
    [
      "Karnataka Yatra AI",
      "tripplanner",
      "https://tripplanner-ten-silk.vercel.app/",
    ],
    [
      "HSN Cement & Steel",
      "2027",
      "https://hsncementandsteel-sigma.vercel.app/",
    ],
    ["ReturnRoute", "return-route", null],
  ];
  await expect(cards).toHaveCount(5);
  await cards
    .first()
    .locator(".product-shot")
    .evaluate((img) => img.decode());
  for (const [index, [title, repo, demo]] of projects.entries()) {
    const card = cards.nth(index);
    await expect(card.locator("h3")).toContainText(title);
    await card.click();
    const viewer = page.getByRole("dialog");
    await expect(viewer.locator("h3")).toContainText(title);
    const source = viewer.getByRole("link", { name: "View source" });
    const live = viewer.getByRole("link", { name: "Live demo" });
    if (repo)
      await expect(source).toHaveAttribute(
        "href",
        "https://github.com/habeebc84-create/" + repo,
      );
    else await expect(source).toHaveCount(0);
    if (demo) await expect(live).toHaveAttribute("href", demo);
    else await expect(live).toHaveCount(0);
    await viewer.getByRole("button", { name: "Close project" }).click();
  }
});
