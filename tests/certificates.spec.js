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
test("search and paging work on phones", async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 760 });
  await page.goto("/#certificates");
  await page.getByRole("button", { name: "Next", exact: true }).click();
  const input = page.getByRole("searchbox");
  await input.fill("css with ai");
  await expect(page.locator(".certificate")).toHaveCount(1);
  await page.locator(".certificate").click();
  await expect(page.getByRole("dialog")).toHaveAccessibleName("CSS with AI");
  for (const name of ["Previous certificate", "Next certificate"]) {
    await expect(page.getByRole("button", { name })).toBeDisabled();
  }
  await page.getByRole("button", { name: "Close certificate" }).click();
  await input.fill("unmatched certificate");
  await page.getByRole("button", { name: "Clear search" }).click();
  await expect(page.locator(".certificate").first()).toContainText(
    records[0].title,
  );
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
