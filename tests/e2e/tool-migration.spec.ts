import { expect, test } from "@playwright/test";
import { TOOLS } from "../../src/lib/tools";

test("all 21 tools initialize, update, export and preserve readable outputs", async ({ page }) => {
  test.setTimeout(120000);
  const errors: string[] = [];
  page.on("pageerror", error => errors.push(error.message));
  for (const tool of TOOLS) {
    await page.goto(`/saas-pricing/${tool.slug}/`);
    await expect(page.locator("main h1")).toHaveCount(1);
    const input = page.locator('form input[type="number"]').first();
    await input.fill(String(Number(await input.inputValue()) + 1));
    for (const output of tool.outputs) {
      await expect(page.locator(`[data-output="${output.name}"] [data-output-value]`)).not.toHaveText(/^(?:-|—|NaN|Infinity|)$/);
    }
    const downloaded = page.waitForEvent("download");
    await page.locator("[data-download-csv]").click();
    expect((await downloaded).suggestedFilename()).toBe(`${tool.slug}.csv`);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  }
  expect(errors).toEqual([]);
});

test("Usage baseline, sensitivity and invalid-input feedback share the same model", async ({ page }) => {
  await page.goto("/saas-pricing/usage-based-pricing-calculator/");
  await page.locator('[data-compare-save]').click();
  await page.locator('[name="monthlyUnits"]').fill("200000");
  await expect(page.locator('[data-compare-output="requiredUnitPrice"] [data-compare-delta]')).not.toHaveText("-");
  await page.locator('#sensitivity summary').click();
  await page.locator('[data-sensitivity-input]').selectOption("targetGrossMarginPct");
  await page.locator('[data-sensitivity-range]').selectOption("25");
  await expect(page.locator('[data-sensitivity-note]')).toContainText("99.9");
  await page.locator('[name="currency"]').selectOption("GBP");
  await expect(page.locator('[data-compare-note]')).toContainText("different currency");
  await page.locator('[name="monthlyUnits"]').fill("0");
  await expect(page.locator('[data-output="requiredUnitPrice"]')).toContainText("Not defined");
  await page.locator('[name="monthlyUnits"]').fill("");
  await expect(page.locator('[data-tool-error]')).toBeVisible();
  await expect(page.locator('[data-download-csv]')).toBeDisabled();
  await page.locator('[data-reset]').click();
  await expect(page.locator('[data-tool-error]')).not.toBeVisible();
});

test("zero churn and perfect retention are explained accurately in the browser", async ({ page }) => {
  await page.goto("/saas-pricing/ltv-calculator/");
  await page.locator('[name="monthlyChurnPct"]').fill("0");
  await expect(page.locator('[data-output="ltv"]')).toContainText("No finite estimate");
  await page.goto("/saas-pricing/cohort-retention-curve-calculator/");
  await page.locator('[name="cohortSize"]').fill("1000");
  await page.locator('[name="monthlyRetentionPct"]').fill("100");
  await expect(page.locator('[data-output="month6Users"] [data-output-value]')).toHaveText("1,000");
});

test("mobile tools and both directories have no overflow and no internal governance copy", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  for (const path of ["/saas-pricing/", "/guides/", "/saas-pricing/usage-based-pricing-calculator/", "/saas-pricing/storage-cost-calculator/"]) {
    await page.goto(path);
    await expect(page.locator("main")).not.toContainText(/retained path|retained support|P90 \(\+25%\)/i);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  }
  await page.goto("/saas-pricing/");
  const urls = await page.locator('.directory-grid a').evaluateAll(links => links.map(link => link.getAttribute("href")));
  expect(new Set(urls).size).toBe(21);
});