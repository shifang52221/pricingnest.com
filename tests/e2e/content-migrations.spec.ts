import { expect, test } from "@playwright/test";
import { CONTENT_MIGRATIONS } from "../../src/lib/content-migrations.mjs";

test("all merged routes return one permanent redirect and a published destination", async ({ request }) => {
  test.setTimeout(120000);
  for (const { from, to } of CONTENT_MIGRATIONS) {
    for (const variant of [from, from.slice(0, -1), from + "index.html"]) {
      const response = await request.get(variant + "?ref=migration-check", { maxRedirects: 0 });
      expect(response.status()).toBe(301);
      // Static Astro can strip query parameters before middleware. Assert the
      // content destination; Cloudflare query behavior needs deployment checks.
      expect(new URL(response.headers().location, "http://127.0.0.1:4322").pathname).toBe(to);
    }
    const destination = await request.get(to, { maxRedirects: 0 });
    expect(destination.status()).toBe(200);
    expect(await destination.text()).toContain('data-editorial-body');
  }
});

test("browser follows a merged URL and reaches the correct topic on mobile", async ({ page }) => {
  test.setTimeout(120000);
  await page.setViewportSize({ width: 390, height: 844 });
  for (const { from, to } of CONTENT_MIGRATIONS) {
    await page.goto(from);
    expect(new URL(page.url()).pathname).toBe(to);
    await expect(page.locator("main h1")).toHaveCount(1);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  }
  await page.goto("/saas-pricing/use-cases/");
  await expect(page.locator("main")).toContainText("Pricing workflows");
  await expect(page.locator("main .directory-grid a")).toHaveCount(5);
});