import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { importTypeScriptModule } from "./helpers/import-typescript-module.mjs";
import { GLOSSARY_GOVERNANCE } from "../src/lib/content-governance-data.mjs";
import { migrationForPath } from "../src/lib/content-migrations.mjs";

const { compute } = await importTypeScriptModule(fileURLToPath(new URL("../src/scripts/calculators.ts", import.meta.url)));
const close = (actual, expected) => assert.ok(Math.abs(actual - expected) < 1e-9);
// Independent arithmetic for the stated sample conventions, not a new site feature.
function median(values) {
  if (!values.length) return undefined;
  const sorted = [...values].sort((a, b) => a - b);
  const middle = Math.floor(sorted.length / 2);
  return sorted.length % 2 ? sorted[middle] : (sorted[middle - 1] + sorted[middle]) / 2;
}
function nearestRank(values, p) {
  if (!values.length) return undefined;
  const sorted = [...values].sort((a, b) => a - b);
  return sorted[Math.ceil(p * sorted.length) - 1];
}
function interpolatedR7(values, p) {
  if (!values.length) return undefined;
  const sorted = [...values].sort((a, b) => a - b);
  const position = (sorted.length - 1) * p;
  const lower = Math.floor(position);
  const upper = Math.ceil(position);
  return sorted[lower] + (position - lower) * (sorted[upper] - sorted[lower]);
}
const repeated = [0, 10, 10, 10, 100];
assert.equal(median(repeated), 10);
assert.equal(repeated.filter(value => value < 10).length, 1);
assert.equal(repeated.filter(value => value > 10).length, 1);
assert.equal(repeated.reduce((sum, value) => sum + value, 0) / repeated.length, 26);
assert.equal(median([0, 10, 20, 100]), 15);
const tail = [0, 10, 10, 20, 30, 40, 50, 60, 90, 200];
assert.equal(nearestRank(tail, 0.9), 90);
close(interpolatedR7(tail, 0.9), 101);
assert.equal(tail.filter(value => value < 90).length, 8);
assert.equal(nearestRank(Array(10).fill(10), 0.9), 10);
assert.equal(interpolatedR7(Array(10).fill(10), 0.9), 10);
assert.equal(median([]), undefined);
assert.equal(nearestRank([], 0.9), undefined);
assert.equal(interpolatedR7([], 0.9), undefined);
assert.equal(nearestRank([42], 0.9), 42);
assert.deepEqual(tail, [0, 10, 10, 20, 30, 40, 50, 60, 90, 200], "Do not alter observations");

for (const [units, unitCost, expectedBill, expectedExpense, margin] of [
  [10000, 0.002, 100, 40, 60],
  [20000, 0.002, 200, 60, 70],
  [10000, 0.006, 100, 80, 20],
  [20000, 0.006, 200, 140, 30]
]) {
  const bill = compute("tiered-usage-pricing-calculator", { monthlyUnits: String(units), baseFee: "100", includedUnits: "10000", tier1Units: "100000", tier1PricePerUnit: "0.01", tier2Units: "0", tier2PricePerUnit: "0.01", tier3PricePerUnit: "0.01" }).monthlyBill;
  assert.equal(bill, expectedBill);
  assert.equal(units * unitCost + 20, expectedExpense);
  close((bill - expectedExpense) / bill * 100, margin);
}
for (const [units, required] of [[10000, 200], [20000, 300]]) {
  const result = compute("usage-based-pricing-calculator", { monthlyUnits: String(units), unitCost: "0.002", monthlyFixedCost: "20", targetGrossMarginPct: "80" });
  close(result.monthlyRevenue, required);
}

for (const [slug, fragments] of [
  ["p50", ["median is", "10", "26", "15", "not a zero", "External references"]],
  ["p90", ["nearest-rank", "101", "90% strictly below", "undefined, not zero", "External references"]],
  ["unit-test-scenario", ["Joint stress", "30%", "unchanged tariff", "not automatically a measured or predicted percentile"]]
]) {
  assert.equal(GLOSSARY_GOVERNANCE[slug], "noindex,follow");
  assert.equal(migrationForPath(`/glossary/${slug}/`), undefined);
  const html = readFileSync(new URL(`../dist/glossary/${slug}/index.html`, import.meta.url), "utf8");
  assert.match(html, /name="robots" content="noindex,follow"/);
  assert.match(html, /data-editorial-body/);
  assert.equal((html.match(/<h1(?:\s|>)/g) ?? []).length, 1);
  for (const fragment of fragments) assert.ok(html.includes(fragment), `${slug}: ${fragment}`);
  if (slug !== "unit-test-scenario") assert.ok(html.includes('href="https://www.itl.nist.gov/div898/handbook/prc/section2/prc262.htm"'));
}
console.log("percentile-scenario-models.test.mjs: OK (quantile conventions, ties and unchanged-tariff stress)");