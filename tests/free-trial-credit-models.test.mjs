import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { importTypeScriptModule } from "./helpers/import-typescript-module.mjs";
import { migrationForPath } from "../src/lib/content-migrations.mjs";
import { GUIDE_GOVERNANCE } from "../src/lib/content-governance-data.mjs";

const { compute } = await importTypeScriptModule(fileURLToPath(new URL("../src/scripts/calculators.ts", import.meta.url)));
const close = (actual, expected) => assert.ok(Math.abs(actual - expected) < 1e-9, `${actual} differs from ${expected}`);
const attemptCost = 13000 / 1000 * 0.4;
const successCost = 10000 / 1000 * 0.2;
close(attemptCost, 5.2); close(successCost, 2);
close(attemptCost + successCost + 1, 8.2);
close((attemptCost + successCost + 1) * 100, 820);
const api = compute("api-cost-estimator", { callsPerMonth: "13000", infraCostPer1kCalls: "0.4", vendorCostPer1kCalls: "0", monthlyFixedCost: "3" });
close(api.monthlyTotalCost, 8.2);
const portfolio = active => active * 2000 * 0.001 + 1000 * 0.5 + 100;
assert.equal(portfolio(200), 1000);
assert.equal(portfolio(400), 1400);
assert.equal(portfolio(200) / 1000, 1);
assert.equal(portfolio(200) / 200, 5);
assert.equal(portfolio(200) / 25, 40);
assert.equal(portfolio(400) / 25, 56);
const trialStart = Date.parse("2026-07-01T09:00:00Z");
assert.equal(new Date(trialStart + 14 * 24 * 60 * 60 * 1000).toISOString(), "2026-07-15T09:00:00.000Z");
assert.equal(24 + 50 + 6, 80);
assert.equal(80 + 20, 100);
assert.equal(24 / 80 * 100, 30);
assert.equal(24 / 100 * 100, 24);
close(24 / 74 * 100, 32.432432432432435);
assert.equal(compute("mrr-calculator", { startingMrr: "0", newMrr: "2400", expansionMrr: "0", contractionMrr: "0", churnedMrr: "0" }).endingMrr, 2400);
// Explicit lots keep expiration separate from consumption and correction.
let purchased = 1000;
let promotional = 200;
promotional -= 150;
assert.equal(purchased + promotional, 1050);
const expired = promotional;
promotional = 0;
purchased -= 300;
assert.equal(purchased, 700);
purchased += 20;
assert.equal(purchased + promotional, 720);
assert.equal(1200 - 450 - expired + 20, 720);
assert.equal(720 * (100 / 1000), 72);
const expiry = Date.parse("2026-04-01T00:00:00Z");
const eligible = timestamp => Date.parse(timestamp) < expiry;
assert.equal(eligible("2026-03-31T23:59:59.999Z"), true);
assert.equal(eligible("2026-04-01T00:00:00Z"), false);

for (const [slug, details] of [
  ["api-free-tier-guardrails", ["$8.20", "$820", "all 13,000 attempts", "neither discovers abuse nor predicts conversion"]],
  ["free-tier-modeling", ["$1,400", "40 paying account-equivalents", "not predicted upgrades"]],
  ["trial-to-paid-pricing", ["24 / 80 = 30%", "$2,400 MRR", "payment is confirmed", "does not"]],
  ["usage-credit-expiration-policy", ["720 credits", "$72", "exclusive expiry boundary", "not promise a cash refund"]]
]) {
  assert.equal(GUIDE_GOVERNANCE[slug], "noindex,follow");
  assert.equal(migrationForPath(`/guides/${slug}/`), undefined);
  const text = readFileSync(new URL(`../src/content/guides/${slug}.md`, import.meta.url), "utf8");
  assert.match(text, /updated: "2026-11-23"/);
  const html = readFileSync(new URL(`../dist/guides/${slug}/index.html`, import.meta.url), "utf8");
  assert.match(html, /name="robots" content="noindex,follow"/);
  assert.match(html, /data-editorial-body/);
  assert.equal((html.match(/<h1(?:\s|>)/g) ?? []).length, 1);
  for (const detail of details) assert.ok(html.includes(detail), `${slug}: missing modeled detail ${detail}`);
}
console.log("free-trial-credit-models.test.mjs: OK (free API, portfolio, paid transition and credit lots)");