import { expect, test } from "@playwright/test";

const annualPath = "/saas-pricing/annual-discount-calculator/";
const output = (page: any, key: string) => page.locator(`[data-output="${key}"] [data-output-value]`);

test("annual calculator computes exact examples, discount boundaries, and invalid states", async ({ page }) => {
  await page.goto(annualPath);
  await expect(output(page, "annualPrice")).toHaveText("$499.80");
  await expect(output(page, "annualSavings")).toHaveText("$88.20");
  await page.locator('[name="annualDiscountPct"]').fill("100");
  await expect(output(page, "annualPrice")).toHaveText("$0.00");
  await page.locator('[name="annualDiscountPct"]').fill("0");
  await expect(output(page, "annualPrice")).toHaveText("$588.00");
  await page.locator('[name="monthlyPrice"]').fill("0");
  await expect(output(page, "annualSavings")).toHaveText("$0.00");
  await page.locator('[name="annualDiscountPct"]').fill("101");
  await expect(page.locator('[data-annual-error]')).toBeVisible();
  await expect(page.locator('[data-download-csv]')).toBeDisabled();
  await expect(output(page, "annualPrice")).toHaveText("—");
  await page.locator('[name="monthlyPrice"]').fill("");
  await expect(page.locator('[data-copy-link]')).toBeDisabled();
  await page.locator('[data-reset]').click();
  await expect(output(page, "annualPrice")).toHaveText("$499.80");
});

test("comparison applies a discount, currency changes, and share URL restores values", async ({ page }) => {
  await page.goto(annualPath);
  await page.getByRole("button", { name: "Use 20% annual discount" }).click();
  await expect(output(page, "annualPrice")).toHaveText("$470.40");
  await page.locator('[name="currency"]').selectOption("GBP");
  await expect(output(page, "annualPrice")).toHaveText("£470.40");
  const link = await page.locator('[data-share-link]').inputValue();
  await page.goto(link);
  await expect(page.locator('[name="annualDiscountPct"]')).toHaveValue("20");
  await expect(output(page, "annualPrice")).toHaveText("£470.40");
  await page.goto(annualPath + "?monthlyPrice=-5&annualDiscountPct=10&currency=INVALID");
  await expect(page.locator('[data-annual-error]')).toBeVisible();
  await expect(page.locator('[name="currency"]')).toHaveValue("USD");
});

test("CSV download contains the current scenario and copy shares only calculator inputs", async ({ page, context }) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.goto(annualPath + "?monthlyPrice=100&annualDiscountPct=20&utm_source=test");
  const downloadPromise = page.waitForEvent("download");
  await page.locator('[data-download-csv]').click();
  const download = await downloadPromise;
  const stream = await download.createReadStream();
  let csv = "";
  for await (const chunk of stream!) csv += chunk.toString();
  expect(csv).toContain("annualPrice,960,USD");
  expect(csv).toContain("annualSavings,240,USD");
  await page.locator('[data-copy-link]').click();
  await expect(page.locator('[data-action-status]')).toHaveText("Share link copied.");
  const copied = await page.evaluate(() => navigator.clipboard.readText());
  expect(copied).toContain("monthlyPrice=100");
  expect(copied).not.toContain("utm_source");
});

test("mobile menu, consent settings, and primary fields remain usable", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(annualPath);
  await page.getByRole("button", { name: "Reject", exact: true }).click();
  await page.locator('.mobile-navigation summary').click();
  await expect(page.getByRole("navigation", { name: "Mobile navigation" })).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("navigation", { name: "Mobile navigation" })).not.toBeVisible();
  const input = await page.locator('[name="monthlyPrice"]').boundingBox();
  expect(input!.y).toBeLessThan(600);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  await page.getByRole("link", { name: "Cookie settings", exact: true }).click();
  await expect(page.getByRole("button", { name: "Accept", exact: true })).toBeInViewport();
});

test("sample pages provide real examples and navigable headings without overflow", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  for (const path of ["/", "/guides/minimum-commitment-model/"]) {
    await page.goto(path);
    await expect(page.locator("main h1")).toHaveCount(1);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  }
  await expect(page.locator("article")).toContainText("70%");
  await expect(page.locator("article")).toContainText("hypothetical");
  const toc = page.getByRole("navigation", { name: "On this page" });
  const href = await toc.getByRole("link").first().getAttribute("href");
  await expect(page.locator(href!)).toBeVisible();
});

test("annual tool works without JavaScript using its default worked example", async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  await page.goto("http://127.0.0.1:4322" + annualPath);
  await expect(output(page, "annualPrice")).toHaveText("$499.80");
  await expect(page.getByRole("heading", { name: "How the calculation works" })).toBeVisible();
  await context.close();
});