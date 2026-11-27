import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const toolsPath = join(__dirname, "..", "src", "lib", "tools.ts");
const toolPagePath = join(__dirname, "..", "src", "pages", "saas-pricing", "[slug].astro");
const usageGuidePath = join(__dirname, "..", "src", "content", "guides", "usage-based-pricing-examples.md");
const annualGuidePath = join(__dirname, "..", "src", "content", "guides", "annual-prepay-discount.md");
const annualGuardrailsPath = join(__dirname, "..", "src", "content", "guides", "discount-guardrails.md");
const storageGuidePath = join(__dirname, "..", "src", "content", "guides", "storage-costs-and-pricing.md");
const gbGuidePath = join(__dirname, "..", "src", "content", "guides", "price-per-gb-month-explained.md");
const retrievalGuidePath = join(__dirname, "..", "src", "content", "guides", "storage-retrieval-fees.md");
const usageFloorGuidePath = join(__dirname, "..", "src", "content", "guides", "usage-pricing-floor.md");
const tieredUsageGuidePath = join(__dirname, "..", "src", "content", "guides", "tiered-usage-pricing.md");
const overageGuidePath = join(__dirname, "..", "src", "content", "guides", "overage-policy-design.md");
const pricingTierGuidePath = join(__dirname, "..", "src", "content", "guides", "pricing-tier-design.md");

const toolsText = readFileSync(toolsPath, "utf-8");
const toolPageText = readFileSync(toolPagePath, "utf-8");
const usageGuideText = readFileSync(usageGuidePath, "utf-8");
const annualGuideText = readFileSync(annualGuidePath, "utf-8");
const annualGuardrailsText = readFileSync(annualGuardrailsPath, "utf-8");
const storageGuideText = readFileSync(storageGuidePath, "utf-8");
const gbGuideText = readFileSync(gbGuidePath, "utf-8");
const retrievalGuideText = readFileSync(retrievalGuidePath, "utf-8");
const usageFloorGuideText = readFileSync(usageFloorGuidePath, "utf-8");
const tieredUsageGuideText = readFileSync(tieredUsageGuidePath, "utf-8");
const overageGuideText = readFileSync(overageGuidePath, "utf-8");
const pricingTierGuideText = readFileSync(pricingTierGuidePath, "utf-8");

const assertIncludes = (text, label, expected) => {
  if (!text.includes(expected)) {
    throw new Error(`${label}: missing ${expected}`);
  }
};

const assertToolBlockIncludes = (slug, expectedValues) => {
  const start = toolsText.indexOf(`slug: "${slug}"`);
  if (start === -1) throw new Error(`tools data: missing block for ${slug}`);
  const block = toolsText.slice(start, start + 14000);
  for (const expected of expectedValues) {
    assertIncludes(block, slug, expected);
  }
};

assertToolBlockIncludes("usage-based-pricing-calculator", ["Set a price-per-unit floor from usage", "unitCost", "targetGrossMarginPct"]);
assertToolBlockIncludes("annual-discount-calculator", ["Convert a monthly price into an annual prepay price", "annualDiscountPct", "annualSavings"]);
assertToolBlockIncludes("storage-cost-calculator", ["Retrieval and egress need to be accounted for separately", "requestsPerMonth", "costPer10kRequests"]);
assertToolBlockIncludes("price-per-gb-month-calculator", ["avgGbStored", "recommendedPricePerGbMonth"]);

for (const expected of [
  'href: "/guides/usage-based-pricing-examples/", label: "Guide: when one unit price needs tiers, included usage, or overage"',
  'href: "/guides/annual-prepay-discount/", label: "Guide: when annual prepay helps and how deep the discount should go"',
  'href: "/guides/storage-costs-and-pricing/", label: "Guide: when one GB-month price stops being enough"',
  'href: "/guides/price-per-gb-month-explained/", label: "Guide: turn the cost model into a buyer-facing GB-month rate"',
]) {
  assertIncludes(toolPageText, "tool page", expected);
}

for (const expected of [
  "The calculator should answer one narrower question first: what price per unit clears margin before you layer in packaging structure.",
  "Use the calculator first when the unit is already chosen and the main question is whether one public price per unit still clears margin.",
]) {
  assertIncludes(usageGuideText, "usage guide", expected);
}

for (const expected of [
  "The calculator should handle the conversion first: monthly price to annual invoice, annual savings, and effective monthly rate.",
  "Use the calculator first when the monthly list price already exists and the main question is how the annual prepay offer changes the buyer-facing number.",
]) {
  assertIncludes(annualGuideText, "annual guide", expected);
}

for (const expected of ["Annual Discount Calculator", "70%", "hypothetical", "discount"]) {
  if (!annualGuardrailsText.toLowerCase().includes(expected.toLowerCase())) throw new Error("Annual discount policy is missing its example or model boundary");
}

for (const expected of [
  "This guide answers a different question from the calculators.",
  "Use the Storage Cost Calculator when you still need to model the underlying cost structure.",
  "Use the Price Per GB-Month Calculator when the cost structure is already understood and the next job is translating it into a buyer-facing benchmark.",
]) {
  assertIncludes(storageGuideText, "storage guide", expected);
}

for (const [label, text, phrases] of [
  ["GB-month", gbGuideText, ["GB-month", "hypothetical", "GiB"]],
  ["retrieval", retrievalGuideText, ["retrieval", "egress", "hypothetical"]],
  ["unit floor", usageFloorGuideText, ["unit", "margin", "hypothetical"]],
  ["tier billing", tieredUsageGuideText, ["graduated", "volume", "hypothetical"]],
  ["overage", overageGuideText, ["policy", "hypothetical", "bill"]],
  ["tier design", pricingTierGuideText, ["ARPA", "hypothetical", "conversion"]]
]) {
  for (const phrase of phrases) if (!text.toLowerCase().includes(phrase.toLowerCase())) throw new Error(label + ": missing scope or reproducible example: " + phrase);
}
console.log("core-intent-refresh.test.mjs: OK");
