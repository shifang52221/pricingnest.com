import { expect, test } from "@playwright/test";

test("analytics stays off without consent and grants analytics only after acceptance", async ({ page, context }) => {
  const requests: string[] = [];
  await context.route("**/*googletagmanager.com/**", route => { requests.push(route.request().url()); return route.fulfill({ status: 200, contentType: "application/javascript", body: "" }); });
  await page.goto("/saas-pricing/annual-discount-calculator/?monthlyPrice=123&annualDiscountPct=15");
  expect(await page.locator('script[src*="googletagmanager.com"]').count()).toBe(0);
  expect(requests).toEqual([]);
  await page.getByRole("button", { name: "Reject", exact: true }).click();
  await expect(page.locator("[data-cookie-banner]")).toBeHidden();
  expect(await page.locator('script[src*="googletagmanager.com"]').count()).toBe(0);
  await page.locator("footer [data-cookie-open]").click();
  await page.getByRole("button", { name: "Accept", exact: true }).click();
  await expect(page.locator('script[src*="googletagmanager.com"]')).toHaveCount(1);
  const events = await page.evaluate(() => (window as any).dataLayer.map((args: any) => Array.from(args)));
  const consent = events.find((event: any) => event[0] === "consent");
  expect(consent[2].analytics_storage).toBe("granted");
  expect(consent[2].ad_storage).toBe("denied");
  const pageView = events.find((event: any) => event[0] === "event" && event[1] === "page_view");
  expect(pageView[2].page_location).not.toContain("monthlyPrice");
  await context.addCookies([{ name: "_ga", value: "test", url: "http://127.0.0.1:4322" }]);
  await page.locator("footer [data-cookie-open]").click();
  await page.getByRole("button", { name: "Reject", exact: true }).click();
  await expect(page.locator("[data-cookie-banner]")).toBeHidden();
  expect(await page.locator('script[src*="googletagmanager.com"]').count()).toBe(0);
  expect((await context.cookies()).some(cookie => cookie.name === "_ga")).toBe(false);
});

test("editorial pages show worked examples, working TOC targets and readable mobile tables", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  for (const path of ["/guides/api-cost-estimation/", "/guides/storage-costs-and-pricing/", "/guides/usage-based-pricing-examples/", "/glossary/cogs/", "/glossary/storage-costs/", "/privacy-policy/", "/cookie-policy/", "/glossary/"]) {
    await page.goto(path);
    await expect(page.locator("main h1")).toHaveCount(1);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    const targets = await page.locator('nav[aria-label="On this page"] a').evaluateAll(links => links.map(link => link.getAttribute("href")));
    for (const href of targets) await expect(page.locator(href!)).toHaveCount(1);
  }
  await page.goto("/guides/api-cost-estimation/");
  await expect(page.locator("[data-editorial-body]")).toContainText("$1,200");
  await expect(page.locator("[data-editorial-body]")).toContainText("hypothetical");
  await expect(page.locator("[data-editorial-body]")).toContainText("no included-usage");
});