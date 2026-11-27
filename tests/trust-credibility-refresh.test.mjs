import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { assertToolPageContract } from "./helpers/tool-page-contract.mjs";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const aboutPagePath = join(__dirname, "..", "src", "pages", "about.astro");
const contactPagePath = join(__dirname, "..", "src", "pages", "contact.astro");
const toolPagePath = join(__dirname, "..", "src", "pages", "saas-pricing", "[slug].astro");

const aboutPageText = readFileSync(aboutPagePath, "utf-8");
const contactPageText = readFileSync(contactPagePath, "utf-8");
const toolPageText = readFileSync(toolPagePath, "utf-8");

const assertIncludes = (text, label, expected) => {
  if (!text.includes(expected)) {
    throw new Error(`${label}: missing ${expected}`);
  }
};

for (const expected of [
  "Why this site exists",
  "Who maintains the site",
  "Who should use PricingNest",
  "What this site does not replace",
  "What counts as a reviewed update",
  "What changed when a review date is refreshed"
]) {
  assertIncludes(aboutPageText, "about page", expected);
}

for (const expected of [
  "Editorial contact",
  "Correction requests",
  "What to include",
  "What we can review",
  "What we cannot verify for you"
]) {
  assertIncludes(contactPageText, "contact page", expected);
}

for (const expected of [
  "ToolCalculator",
  "AnnualDiscountCalculator"
]) {
  assertIncludes(toolPageText, "tool page", expected);
}
const html = assertToolPageContract("storage-cost-calculator");
if (!html.includes("illustrative inputs") || !html.includes("Limits and checks")) {
  throw new Error("tool page must distinguish examples from recommendations and expose limitations");
}

console.log("trust-credibility-refresh.test.mjs: OK");
