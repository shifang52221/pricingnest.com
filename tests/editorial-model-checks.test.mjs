import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { runInNewContext } from "node:vm";
import { importTypeScriptModule } from "./helpers/import-typescript-module.mjs";
import { GUIDE_GOVERNANCE, GLOSSARY_GOVERNANCE } from "../src/lib/content-governance-data.mjs";

const { compute } = await importTypeScriptModule(fileURLToPath(new URL("../src/scripts/calculators.ts", import.meta.url)));
const guides = JSON.parse(readFileSync(new URL("../docs/plans/2026-11-22-guide-page-review.json", import.meta.url), "utf8"));
const terms = JSON.parse(readFileSync(new URL("../docs/plans/2026-11-22-glossary-page-review.json", import.meta.url), "utf8"));
assert.equal(guides.length, 26);
assert.equal(terms.length, 27);
const close = (actual, expected, label) => {
  if (typeof expected === "number") assert.ok(typeof actual === "number" && Math.abs(actual - expected) <= 1e-7 * Math.max(1, Math.abs(expected)), `${label}: expected ${expected}, got ${actual}`);
  else assert.equal(actual, expected, label);
};
let checks = 0;
// Independently exercise the billing and measurement examples added to terms.
const termScenarios = [
  ["annual-prepay-discount", "annual-discount-calculator", { monthlyPrice: "100", annualDiscountPct: "15" }, { annualPrice: 1020, effectiveMonthly: 85, annualSavings: 180 }],
  ["api-call", "api-pricing-calculator", { callsPerMonth: "80000", infraCostPer1kCalls: "0.5", monthlyFixedCost: "20", targetGrossMarginPct: "70" }, { monthlyCost: 60, recommendedMonthlyPrice: 200, pricePer1kCalls: 2.5 }],
  ["bandwidth", "bandwidth-cost-calculator", { gbPerMonth: "1000", costPerGb: "0.04", monthlyFixedCost: "20", targetGrossMarginPct: "70" }, { monthlyCost: 60, recommendedMonthlyPrice: 200, effectivePricePerGb: 0.2 }],
  ["billing-cycle", "mrr-calculator", { startingMrr: "0", newMrr: "200", expansionMrr: "0", contractionMrr: "0", churnedMrr: "0" }, { endingMrr: 200 }],
  ["cac-payback", "cac-payback-period-calculator", { cac: "1200", arpa: "200", grossMarginPct: "75" }, { grossProfitPerMonth: 150, paybackMonths: 8 }],
  ["cac-payback", "break-even-cac-calculator", { arpa: "200", grossMarginPct: "75", monthlyChurnPct: "2", targetPaybackMonths: "6" }, { breakEvenCac: 900 }],
  ["churn", "churn-impact-calculator", { mrr: "10000", monthlyChurnPct: "7" }, { monthlyChurnedRevenue: 700, annualChurnedRevenue: 8400 }],
  ["churn", "pricing-increase-impact-calculator", { currentPrice: "100", customers: "100", priceIncreasePct: "10", expectedChurnPct: "5" }, { revenueAfter: 10450 }],
  ["gross-margin", "usage-based-pricing-calculator", { monthlyUnits: "1000", unitCost: "0.2", monthlyFixedCost: "100", targetGrossMarginPct: "70" }, { monthlyRevenue: 1000, requiredUnitPrice: 1 }],
  ["ltv", "ltv-calculator", { arpa: "100", grossMarginPct: "80", monthlyChurnPct: "2" }, { ltv: 4000, avgLifetimeMonths: 50 }],
  ["overage", "tiered-usage-pricing-calculator", { monthlyUnits: "7000", baseFee: "50", includedUnits: "1000", tier1Units: "2000", tier1PricePerUnit: "0.02", tier2Units: "3000", tier2PricePerUnit: "0.015", tier3PricePerUnit: "0.01" }, { monthlyBill: 145, overageUnits: 6000 }],
  ["seat-based-pricing", "seat-vs-usage-pricing-comparison", { seats: "10", seatPrice: "20", monthlyUnits: "8000", unitPrice: "0.02" }, { seatModelCost: 200, usageModelCost: 160, difference: 40, cheaperModel: "Usage-based" }],
  ["time-to-value", "cohort-retention-curve-calculator", { cohortSize: "100", monthlyRetentionPct: "90" }, { month2RetentionPct: 81, month6Users: 53.1441 }],
  ["unit-cost", "api-cost-estimator", { callsPerMonth: "100000", infraCostPer1kCalls: "0.3", vendorCostPer1kCalls: "0.2", monthlyFixedCost: "50" }, { monthlyVariableCost: 50, monthlyTotalCost: 100, costPerCall: 0.001 }],
  ["unit-cost", "usage-based-pricing-calculator", { monthlyUnits: "100000", unitCost: "0.0005", monthlyFixedCost: "50", targetGrossMarginPct: "75" }, { monthlyRevenue: 400, requiredUnitPrice: 0.004 }],
  ["usage-based-pricing", "tiered-usage-pricing-calculator", { monthlyUnits: "100000", baseFee: "100", includedUnits: "10000", tier1Units: "100000", tier1PricePerUnit: "0.003", tier2Units: "0", tier2PricePerUnit: "0.003", tier3PricePerUnit: "0.003" }, { monthlyBill: 370 }]
];
for (const [term, slug, inputs, expected] of termScenarios) {
  const result = compute(slug, inputs);
  for (const [key, value] of Object.entries(expected)) { close(result[key], value, `${term}: ${key}`); checks++; }
}
for (const [label, actual, expected] of [
  ["ARPA per billable seat", 12000 / 12 / 80, 12.5],
  ["bandwidth Mbps to decimal GB", 10 * 100 / 8 / 1000, 0.125],
  ["CAC cost divided by customers", (30000 + 5000 + 15000) / 100, 500],
  ["minimum commitment low bill", Math.max(500, 30000 * 0.01), 500],
  ["minimum commitment high margin", (800 - (80000 * 0.002 + 100)) / 800 * 100, 67.5],
  ["value metric unchanged outcome", (60 - (2000 * 0.001 + 10)) / 60 * 100, 80],
  ["included allowance hybrid margin", (370 - 70) / 370 * 100, 81.08108108108108]
]) { close(actual, expected, label); checks++; }
for (const row of guides) {
  for (const scenario of row.example.toolChecks ?? []) {
    const result = compute(scenario.slug, scenario.inputs);
    for (const [key, value] of Object.entries(scenario.expected)) { close(result[key], value, `${row.slug}: ${key}`); checks++; }
  }
  for (const arithmetic of row.example.arithmeticChecks ?? []) {
    assert.match(arithmetic.expression.replaceAll("Math.max", "").replaceAll("Math.min", ""), /^[\d\s.,+\-*/()%]+$/, "Only arithmetic literals and min/max are allowed in reviewed checks");
    close(runInNewContext(arithmetic.expression, Object.create(null), { timeout: 100 }), arithmetic.expected, row.slug);
    checks++;
  }
}
for (const [collection, rows, governance] of [["guides", guides, GUIDE_GOVERNANCE], ["glossary", terms, GLOSSARY_GOVERNANCE]]) {
  const unique = new Set();
  for (const row of rows) {
    assert.ok(!unique.has(row.slug), "Duplicate review entry"); unique.add(row.slug);
    assert.notEqual(governance[row.slug], "noindex,follow");
    const text = readFileSync(new URL(`../src/content/${collection}/${row.slug}.md`, import.meta.url), "utf8");
    const body = text.replace(/^---[\s\S]*?---/, "");
    const updated = text.match(/^updated: "(\d{4}-\d{2}-\d{2})"/m)?.[1];
    assert.ok(updated && updated >= "2026-11-22", `${row.slug}: preserve or advance the substantive update date`);
    assert.match(body, /hypothetical/i, `${row.slug}: label simulated examples`);
    assert.match(body, /\d/, `${row.slug}: reproducible example`);
    assert.doesNotMatch(body, /\uFFFD|\d\s+\?\s+\d|\d\s+\?\s+\$/);
    const html = readFileSync(new URL(`../dist/${collection}/${row.slug}/index.html`, import.meta.url), "utf8");
    assert.match(html, /data-editorial-body/);
    assert.equal((html.match(/<h1(?:\s|>)/g) ?? []).length, 1);
  }
}
console.log(`editorial-model-checks.test.mjs: OK (${checks} numerical assertions, 53 reviewed pages)`);