import { test, expect } from "@playwright/test";
import { readFileSync } from "node:fs";

const records = JSON.parse(
  readFileSync(new URL("../src/unstop.json", import.meta.url), "utf8"),
);
test.use({ reducedMotion: "reduce" });
test("every Unstop entry has its own image and verification link", async ({
  page,
}) => {
  await page.goto("/#certificates");
  const cards = page.locator(".certificate");
  await expect(cards).toHaveCount(5);
  await expect(cards.first()).toContainText("Featured certificate");
  await expect(cards.first()).toContainText("CSS with AI");
  await expect(cards.first()).toBeInViewport();
  await cards.first().click();
  const viewer = page.getByRole("dialog");
  expect(new Set(records.map((record) => record.id)).size).toBe(records.length);
  for (const { id, title } of records) {
    await expect(viewer.getByRole("heading")).toHaveText(title);
    await expect(
      viewer.getByRole("link", { name: "Open on Unstop" }),
    ).toHaveAttribute("href", "https://unstop.com/certificate-preview/" + id);
    const source = "./certificates/" + id + ".png";
    await expect(
      viewer.getByRole("link", { name: "View full size" }),
    ).toHaveAttribute("href", source);
    const image = viewer.getByRole("img");
    await expect(image).toHaveAttribute("src", source);
    await image.evaluate((el) => el.decode());
    await page.keyboard.press("ArrowRight");
  }
  await expect(viewer.getByRole("heading")).toHaveText(records[0].title);
  await page.keyboard.press("Escape");
  await expect(cards.first()).toBeFocused();
});
test("five highlights wrap in both directions on phones", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 568 });
  await page.goto("/#certificates");
  await page.locator(".certificate").first().click();
  const viewer = page.getByRole("dialog");
  await viewer.getByRole("button", { name: "Previous certificate" }).click();
  await expect(viewer).toHaveAccessibleName(records[4].title);
  await viewer.getByRole("button", { name: "Next certificate" }).click();
  await expect(viewer).toHaveAccessibleName("CSS with AI");
  await viewer.getByRole("button", { name: "Close certificate" }).click();
  await expect(
    page.getByRole("link", { name: "View all on Unstop" }),
  ).toHaveAttribute("href", "https://unstop.com/u/habeec96039");
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth,
    ),
  ).toBe(true);
});

test("certificate links remain usable when the site script fails", async ({
  page,
}) => {
  await page.route("**/*.js", (route) => route.abort());
  await page.goto("/#certificates");
  await page.getByText("View Unstop certificates", { exact: true }).click();
  const links = page.locator(".basic-portfolio ol a");
  await expect(links).toHaveCount(records.length);
  expect(await links.evaluateAll((nodes) => nodes.map((a) => a.href))).toEqual(
    records.map((r) => "https://unstop.com/certificate-preview/" + r.id),
  );
});

test("a missing preview offers the original certificate", async ({ page }) => {
  await page.route("**/certificates/" + records[0].id + ".png", (route) =>
    route.abort(),
  );
  await page.goto("/#certificates");
  await page.locator(".certificate").first().click();
  const dialog = page.getByRole("dialog");
  await expect(dialog.getByRole("status")).toContainText("Open the original");
  await expect(
    dialog.getByRole("link", { name: "Open on Unstop" }),
  ).toHaveAttribute(
    "href",
    "https://unstop.com/certificate-preview/" + records[0].id,
  );
  await expect(
    dialog.getByRole("link", { name: "View full size" }),
  ).toHaveCount(0);
  await dialog.getByRole("button", { name: "Next certificate" }).click();
  await expect(dialog.getByRole("img")).toHaveAttribute(
    "src",
    "./certificates/" + records[1].id + ".png",
  );
});
