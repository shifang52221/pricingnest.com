import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { importTypeScriptModule } from "./helpers/import-typescript-module.mjs";
import { GUIDE_GOVERNANCE } from "../src/lib/content-governance-data.mjs";
import { migrationForPath } from "../src/lib/content-migrations.mjs";

const { compute } = await importTypeScriptModule(fileURLToPath(new URL("../src/scripts/calculators.ts", import.meta.url)));
const close = (actual, expected) => assert.ok(Math.abs(actual - expected) < 1e-8, `${actual} differs from ${expected}`);
const expectedExpansion = 200 * 0.75 + 300 * 0.5 + 500 * 0.4;
assert.equal(expectedExpansion, 500);
const alternativeC = 500 * 0.4 + 800 * 0.2;
assert.equal(alternativeC, 360);
const revisedExpansion = 200 * 0.75 + 300 * 0.5 + alternativeC;
assert.equal(revisedExpansion, 660);
for (const [expansion, expectedMrr, expectedNrr] of [[500, 10200, 102], [660, 10360, 103.6]]) {
  const inputs = { startingMrr: "10000", expansionMrr: String(expansion), contractionMrr: "100", churnedMrr: "200" };
  const result = compute("nrr-calculator", inputs);
  close(result.endingMrr, expectedMrr); close(result.nrrPct, expectedNrr);
  assert.equal(compute("mrr-calculator", { ...inputs, newMrr: "0" }).endingMrr, expectedMrr);
}
assert.equal(200 - expectedExpansion, -300);

const seatScenarios = [[50, 30, 60, 1000, 800], [50, 35, 70, 1000, 800], [50, 45, 90, 1000, 900], [60, 54, 90, 1200, 1080]];
for (const [purchased, active, utilization, seatBill, activeBill] of seatScenarios) {
  close(active / purchased * 100, utilization);
  assert.equal(purchased * 20, seatBill);
  assert.equal(Math.max(active, 40) * 20, activeBill);
}
assert.equal(60 * 20 - 50 * 20, 200);
assert.equal(42 / 60 * 100, 70);
assert.equal(54 - 42, 12);
close((54 - 42) / 42 * 100, 28.57142857142857);
const seatResult = compute("seat-vs-usage-pricing-comparison", { seats: "60", seatPrice: "20", monthlyUnits: "54", unitPrice: "20" });
assert.equal(seatResult.seatModelCost, 1200);
assert.equal(seatResult.usageModelCost, 1080);

const supplierInvoice = 100 * 10 * (1 - 0.2);
const partnerInvoice = 100 * 10;
const deliveryExpense = 100 * 3;
assert.equal(supplierInvoice, 800);
assert.equal(partnerInvoice - supplierInvoice, 200);
close((supplierInvoice - deliveryExpense) / supplierInvoice * 100, 62.5);
close((partnerInvoice - supplierInvoice) / partnerInvoice * 100, 20);
close((partnerInvoice - supplierInvoice) / supplierInvoice * 100, 25);
const netSupplier = supplierInvoice - 10 * 8;
const netResale = partnerInvoice - 10 * 10;
assert.equal(netSupplier, 720); assert.equal(netResale, 900);
assert.equal(netSupplier - deliveryExpense, 420);
close((netSupplier - deliveryExpense) / netSupplier * 100, 58.333333333333336);
assert.equal(netResale - netSupplier, 180);
assert.equal(netSupplier - (deliveryExpense - 30), 450);
close((netSupplier - (deliveryExpense - 30)) / netSupplier * 100, 62.5);
assert.equal(1000 * 0.15, 150);
assert.equal(1000 - 300 - 150, 550);
assert.equal(900 * 0.15, 135);
assert.equal(900 - 300 - 135, 465);
assert.equal(150 - 135, 15);

for (const [slug, details] of [
  ["expansion-forecasting", ["$660", "103.6%", "mutually exclusive", "not observed retention rates or confidence bounds"]],
  ["seat-utilization-forecast", ["$1,080", "$200 MRR", "28.57%", "does not predict active users"]],
  ["partner-reseller-pricing", ["$420", "58.33%", "$465", "$135", "not automatically reported gross profit"]]
]) {
  assert.equal(GUIDE_GOVERNANCE[slug], "noindex,follow");
  assert.equal(migrationForPath(`/guides/${slug}/`), undefined);
  const text = readFileSync(new URL(`../src/content/guides/${slug}.md`, import.meta.url), "utf8");
  assert.match(text, /updated: "2026-11-23"/);
  assert.match(text, /hypothetical/i);
  const html = readFileSync(new URL(`../dist/guides/${slug}/index.html`, import.meta.url), "utf8");
  assert.match(html, /name="robots" content="noindex,follow"/);
  assert.match(html, /data-editorial-body/);
  assert.equal((html.match(/<h1(?:\s|>)/g) ?? []).length, 1);
  for (const detail of details) assert.ok(html.includes(detail), `${slug}: ${detail}`);
}
console.log("expansion-seat-channel-models.test.mjs: OK (opportunities, seat populations and alternative channel settlements)");