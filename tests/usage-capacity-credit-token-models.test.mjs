import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { importTypeScriptModule } from "./helpers/import-typescript-module.mjs";
import { GUIDE_GOVERNANCE, GLOSSARY_GOVERNANCE } from "../src/lib/content-governance-data.mjs";
import { migrationForPath } from "../src/lib/content-migrations.mjs";

const { compute } = await importTypeScriptModule(fileURLToPath(new URL("../src/scripts/calculators.ts", import.meta.url)));
const close = (actual, expected) => assert.ok(Math.abs(actual - expected) < 1e-8, `${actual} differs from ${expected}`);
assert.equal(20 * 1000, 20000);
assert.equal(20 * 800, 16000);
assert.equal(20 * 1300, 26000);
assert.equal(22000 - 20000, 2000);
close(2000 / 22000 * 100, 9.090909090909092);
const errors = [[20000, 22000], [24000, 21000], [23000, 25000]].map(([forecast, actual]) => actual - forecast);
assert.deepEqual(errors, [2000, -3000, 2000]);
const absolute = errors.reduce((sum, value) => sum + Math.abs(value), 0);
assert.equal(absolute, 7000);
close(absolute / errors.length, 2333.3333333333335);
close(errors.reduce((sum, value) => sum + value, 0) / errors.length, 333.3333333333333);
close(absolute / 68000 * 100, 10.294117647058822);
for (const [units, invoice, expense, margin] of [[10000, 100, 40, 60], [20000, 200, 60, 70], [40000, 400, 100, 75]]) {
  const result = compute("tiered-usage-pricing-calculator", { monthlyUnits: String(units), baseFee: "100", includedUnits: "10000", tier1Units: "100000", tier1PricePerUnit: "0.01", tier2Units: "0", tier2PricePerUnit: "0.01", tier3PricePerUnit: "0.01" });
  assert.equal(result.monthlyBill, invoice);
  assert.equal(units * 0.002 + 20, expense);
  close((invoice - expense) / invoice * 100, margin);
}
const capacityUnits = peak => Math.ceil(peak / (100 * 0.7));
assert.equal(capacityUnits(120), 2);
assert.equal(capacityUnits(180), 3);
assert.equal(capacityUnits(140), 2);
assert.equal(capacityUnits(141), 3);
for (const [peak, monthly, expense, revenue, margin] of [[120, 1000000, 260, 1000, 74], [180, 1000000, 320, 1000, 68], [120, 2000000, 360, 1500, 76]]) {
  assert.equal(capacityUnits(peak) * 60 + monthly * 0.0001 + 40, expense);
  assert.equal(500 + monthly * 0.0005, revenue);
  close((revenue - expense) / revenue * 100, margin);
}
assert.equal(260 / 0.25, 1040);
assert.equal(320 / 0.25, 1280);
assert.equal(compute("monthly-cloud-cost-estimator", { computeCost: "120", storageCost: "0", bandwidthCost: "0", otherCost: "100", monthlyFixedCost: "40" }).monthlyCloudCost, 260);
assert.equal(300 + 100 * 5, 800);
assert.equal(50 + 150 * 5, 800);
assert.equal(1000 - 800, 200);
assert.equal(300 * 0.02 + 100 * 0.1 + 9, 25);
assert.equal(50 * 0.02 + 150 * 0.12 + 9, 28);
close((80 - 25) / 80 * 100, 68.75);
close((80 - 28) / 80 * 100, 65);
assert.equal(300 + 100 * 6, 900);
const creditFloor = compute("usage-based-pricing-calculator", { monthlyUnits: "800", unitCost: "0.02", monthlyFixedCost: "9", targetGrossMarginPct: "75" });
assert.equal(creditFloor.monthlyRevenue, 100);
assert.equal(creditFloor.requiredUnitPrice, 0.125);
const tokenCharge = 1500 / 1000 * 0.002 + 500 / 1000 * 0.001 + 400 / 1000 * 0.004;
close(tokenCharge, 0.0051);
close(tokenCharge * 1000, 5.1);
assert.equal(Math.ceil(tokenCharge * 100) / 100 * 1000, 10);
const supplierCost = (1500 / 1000 * 0.0015 + 500 / 1000 * 0.0005 + 400 / 1000 * 0.003) * 1000;
close(supplierCost, 3.7);
close(supplierCost + 0.4, 4.1);
close((5.1 - 4.1) / 5.1 * 100, 19.607843137254903);

for (const [collection, slug, details] of [
  ["glossary", "usage-forecast", ["9.09%", "not a forecast", "percentage error", "undefined"]],
  ["guides", "usage-forecasting-pricing", ["2,333.33", "10.29%", "not the average of three percentage errors", "$400"]],
  ["guides", "capacity-planning-pricing", ["$1,280", "at 141 it needs three", "$320", "not an instruction to migrate"]],
  ["guides", "credit-based-pricing-model", ["$28", "65%", "200 credits", "$0.125", "900 credits"]],
  ["glossary", "token-pricing", ["$0.0051", "$4.10", "19.61%", "not current provider prices"]]
]) {
  const governance = collection === "guides" ? GUIDE_GOVERNANCE : GLOSSARY_GOVERNANCE;
  assert.equal(governance[slug], "noindex,follow");
  assert.equal(migrationForPath(`/${collection}/${slug}/`), undefined);
  const source = readFileSync(new URL(`../src/content/${collection}/${slug}.md`, import.meta.url), "utf8");
  assert.match(source, /updated: "2026-11-23"/);
  assert.match(source, /hypothetical/i);
  assert.doesNotMatch(source, /\uFFFD/);
  const html = readFileSync(new URL(`../dist/${collection}/${slug}/index.html`, import.meta.url), "utf8");
  assert.match(html, /name="robots" content="noindex,follow"/);
  assert.match(html, /data-editorial-body/);
  for (const detail of details) assert.ok(html.includes(detail), `${slug}: ${detail}`);
}
console.log("usage-capacity-credit-token-models.test.mjs: OK (forecast errors, capacity steps, conversions and token categories)");