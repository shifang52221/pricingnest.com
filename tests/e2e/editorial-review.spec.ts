import { test, expect } from "@playwright/test";
import { readFileSync } from "node:fs";

const reports = ["guide", "glossary"].flatMap(kind => {
  const rows = JSON.parse(readFileSync(new URL(`../../docs/plans/2026-11-22-${kind}-page-review.json`, import.meta.url), "utf8"));
  return rows.map((row: any) => ({ collection: kind === "guide" ? "guides" : "glossary", slug: row.slug }));
});

test("recognition references preserve their distinct examples and official source on mobile", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  for (const [path, sample] of [["/glossary/revenue-recognition/", "$600"], ["/guides/revenue-recognition-basics/", "$880"]]) {
    expect((await page.goto(path))?.status()).toBe(200);
    expect(new URL(page.url()).pathname).toBe(path);
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", "noindex,follow");
    await expect(page.locator("main table")).toContainText(sample);
    await expect(page.locator('main a[href^="https://www.ifrs.org/"]').first()).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  }
});

test("risk, reconciliation and recovery guides retain separate noindex tasks on mobile", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  const errors: string[] = [];
  page.on("pageerror", error => errors.push(error.message));
  for (const [slug, sample] of [["churn-risk-scoring", "22.5%"], ["revenue-leakage-audit", "$20 billing shortfall"], ["billing-dunning-strategy", "$640"]]) {
    const response = await page.goto(`/guides/${slug}/`);
    expect(response?.status()).toBe(200);
    expect(new URL(page.url()).pathname).toBe(`/guides/${slug}/`);
    await expect(page.locator("main h1")).toHaveCount(1);
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", "noindex,follow");
    await expect(page.locator("[data-editorial-body]")).toContainText(sample);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    for (const target of await page.locator('nav[aria-label="On this page"] a').evaluateAll(links => links.map(link => link.getAttribute("href")))) await expect(page.locator(target!)).toHaveCount(1);
  }
  expect(errors).toEqual([]);
});

test("contract references retain separate commercial scopes and independent noindex routes", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  const errors: string[] = [];
  page.on("pageerror", error => errors.push(error.message));
  for (const [pathname, sample] of [
    ["glossary/acv", "$13,200"],
    ["glossary/tcv", "$28,800"],
    ["glossary/bookings", "$4,400"],
    ["glossary/contract-value", "$26,400"],
    ["guides/contract-value-modeling", "$24,400"]
  ]) {
    const response = await page.goto(`/${pathname}/`);
    expect(response?.status()).toBe(200);
    expect(new URL(page.url()).pathname).toBe(`/${pathname}/`);
    await expect(page.locator("main h1")).toHaveCount(1);
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", "noindex,follow");
    await expect(page.locator("[data-editorial-body]")).toContainText(sample);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    for (const target of await page.locator('nav[aria-label="On this page"] a').evaluateAll(links => links.map(link => link.getAttribute("href")))) await expect(page.locator(target!)).toHaveCount(1);
  }
  expect(errors).toEqual([]);
});

test("forecast, capacity and conversion references keep independent noindex tasks on mobile", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  const errors: string[] = [];
  page.on("pageerror", error => errors.push(error.message));
  for (const [pathname, sample] of [
    ["glossary/usage-forecast", "9.09%"],
    ["guides/usage-forecasting-pricing", "10.29%"],
    ["guides/capacity-planning-pricing", "$1,280"],
    ["guides/credit-based-pricing-model", "65%"],
    ["glossary/token-pricing", "19.61%"]
  ]) {
    const response = await page.goto(`/${pathname}/`);
    expect(response?.status()).toBe(200);
    expect(new URL(page.url()).pathname).toBe(`/${pathname}/`);
    await expect(page.locator("main h1")).toHaveCount(1);
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", "noindex,follow");
    await expect(page.locator("[data-editorial-body]")).toContainText(sample);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    for (const target of await page.locator('nav[aria-label="On this page"] a').evaluateAll(links => links.map(link => link.getAttribute("href")))) await expect(page.locator(target!)).toHaveCount(1);
  }
  expect(errors).toEqual([]);
});

test("percentile and scenario definitions keep measured statistics separate from hypothetical stress", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  for (const [slug, sample] of [["p50", "0, 10, 10, 10 and 100"], ["p90", "101"], ["unit-test-scenario", "Joint stress"]]) {
    const response = await page.goto(`/glossary/${slug}/`);
    expect(response?.status()).toBe(200);
    expect(new URL(page.url()).pathname).toBe(`/glossary/${slug}/`);
    await expect(page.locator("main h1")).toHaveCount(1);
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", "noindex,follow");
    await expect(page.locator("[data-editorial-body]")).toContainText(sample);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    if (slug !== "unit-test-scenario") await expect(page.getByRole("link", { name: "NIST/SEMATECH e-Handbook: Percentiles" })).toHaveCount(1);
    for (const target of await page.locator('nav[aria-label="On this page"] a').evaluateAll(links => links.map(link => link.getAttribute("href")))) await expect(page.locator(target!)).toHaveCount(1);
  }
});

test("expansion, seat and channel ledgers keep independent noindex routes on mobile", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  const errors: string[] = [];
  page.on("pageerror", error => errors.push(error.message));
  for (const [slug, example] of [
    ["expansion-forecasting", "$660"],
    ["seat-utilization-forecast", "28.57%"],
    ["partner-reseller-pricing", "$465"]
  ]) {
    const response = await page.goto(`/guides/${slug}/`);
    expect(response?.status()).toBe(200);
    expect(new URL(page.url()).pathname).toBe(`/guides/${slug}/`);
    await expect(page.locator("main h1")).toHaveCount(1);
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", "noindex,follow");
    await expect(page.locator("[data-editorial-body]")).toContainText(example);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    for (const target of await page.locator('nav[aria-label="On this page"] a').evaluateAll(links => links.map(link => link.getAttribute("href")))) {
      await expect(page.locator(target!)).toHaveCount(1);
    }
  }
  expect(errors).toEqual([]);
});

test("free, trial and credit guides remain independent noindex pages with readable ledgers", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  for (const [slug, sample] of [
    ["api-free-tier-guardrails", "$8.20"],
    ["free-tier-modeling", "$1,400"],
    ["trial-to-paid-pricing", "24 / 80 = 30%"],
    ["usage-credit-expiration-policy", "720 credits"]
  ]) {
    const response = await page.goto(`/guides/${slug}/`);
    expect(response?.status()).toBe(200);
    expect(new URL(page.url()).pathname).toBe(`/guides/${slug}/`);
    await expect(page.locator("main h1")).toHaveCount(1);
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", "noindex,follow");
    await expect(page.locator("[data-editorial-body]")).toContainText(sample);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    for (const target of await page.locator('nav[aria-label="On this page"] a').evaluateAll(links => links.map(link => link.getAttribute("href")))) {
      await expect(page.locator(target!)).toHaveCount(1);
    }
  }
});

test("retained planning pages keep their own task, noindex and usable mobile tables", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  for (const [pathname, sample] of [
    ["guides/renewal-forecasting", "$2,210"],
    ["guides/ramp-pricing", "$105"],
    ["glossary/ramp", "$220"],
    ["glossary/grace-period", "09:00 UTC on June 4"]
  ]) {
    const response = await page.goto(`/${pathname}/`);
    expect(response?.status()).toBe(200);
    expect(new URL(page.url()).pathname).toBe(`/${pathname}/`);
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", "noindex,follow");
    await expect(page.locator("[data-editorial-body]")).toContainText(sample);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    const targets = await page.locator('nav[aria-label="On this page"] a').evaluateAll(links => links.map(link => link.getAttribute("href")));
    for (const target of targets) await expect(page.locator(target!)).toHaveCount(1);
  }
});

test("account and user definitions retain distinct noindex pages and consistent examples", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  for (const [slug, title, expected] of [
    ["arpa", "ARPA (Average Revenue per Account)", "$120 per month"],
    ["arpu", "ARPU (Average Revenue per User)", "$12 per user"]
  ]) {
    const response = await page.goto(`/glossary/${slug}/`);
    expect(response?.status()).toBe(200);
    expect(new URL(page.url()).pathname).toBe(`/glossary/${slug}/`);
    await expect(page.locator("main h1")).toHaveText(title);
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", "noindex,follow");
    await expect(page.locator("[data-editorial-body]")).toContainText(expected);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  }
});

test("ten core articles keep their indexable mobile routes", async ({ page }) => {
  test.setTimeout(90000);
  const rows = JSON.parse(readFileSync(new URL("../../docs/plans/2026-11-27-core-page-review.json", import.meta.url), "utf8"));
  await page.setViewportSize({ width: 390, height: 844 });
  for (const {collection, slug} of rows) {
    const path = `/${collection}/${slug}/`;
    expect((await page.goto(path))?.status()).toBe(200);
    expect(new URL(page.url()).pathname).toBe(path);
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'index,follow');
    await expect(page.locator('main h1')).toHaveCount(1);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  }
});

test("all 53 edited articles render navigable content at mobile width", async ({ page }) => {
  test.setTimeout(120000);
  await page.setViewportSize({ width: 390, height: 844 });
  const errors: string[] = [];
  page.on("pageerror", error => errors.push(error.message));
  for (const row of reports) {
    const response = await page.goto(`/${row.collection}/${row.slug}/`);
    expect(response?.status()).toBe(200);
    await expect(page.locator("main h1")).toHaveCount(1);
    await expect(page.locator("[data-editorial-body]")).toContainText(/hypothetical/i);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    const targets = await page.locator('nav[aria-label="On this page"] a').evaluateAll(links => links.map(link => link.getAttribute("href")));
    for (const target of targets) await expect(page.locator(target!)).toHaveCount(1);
  }
  expect(errors).toEqual([]);
});