import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { importTypeScriptModule } from "./helpers/import-typescript-module.mjs";
import { GUIDE_GOVERNANCE } from "../src/lib/content-governance-data.mjs";
import { migrationForPath } from "../src/lib/content-migrations.mjs";

const { compute } = await importTypeScriptModule(fileURLToPath(new URL("../src/scripts/calculators.ts", import.meta.url)));
const close = (actual, expected) => assert.ok(Math.abs(actual - expected) < 1e-9);
const outcomes = { truePositive: 12, falsePositive: 18, falseNegative: 8, trueNegative: 62 };
assert.equal(Object.values(outcomes).reduce((sum, count) => sum + count, 0), 100);
assert.equal(outcomes.truePositive + outcomes.falseNegative, 20);
assert.equal(12 / 30 * 100, 40);
assert.equal(12 / 20 * 100, 60);
assert.equal(18 / 80 * 100, 22.5);
assert.equal((12 + 62) / 100 * 100, 74);
assert.equal(80 / 100 * 100, 80);
assert.equal(100 * 0.4, 40);
assert.equal(100 + 20000 * 0.01, 300);
assert.equal(100 + (20000 - 2000) * 0.01, 280);
assert.equal(300 - 30, 270);
assert.equal(280 - 30, 250);
assert.equal(250 - 200, 50);
assert.equal(270 - 200, 70);
assert.equal(2000 * 0.01, 20);
assert.equal(20 + 50, 70);
assert.equal(250 + 20 - 200, 70);
assert.equal(270 - 200 - 70, 0);
assert.equal(compute("mrr-calculator", { startingMrr: "100", newMrr: "0", expansionMrr: "0", contractionMrr: "20", churnedMrr: "0" }).endingMrr, 80);

// Independent conceptual fixture: duplicate/older failure must not add cash or
// regress settlement. This is not production provider-integration code.
const events = [
  { id: "E1", state: "failed", occurred: Date.parse("2026-06-01T09:00:00Z"), amount: 0 },
  { id: "E1", state: "failed", occurred: Date.parse("2026-06-01T09:00:00Z"), amount: 0 },
  { id: "E2", state: "failed", occurred: Date.parse("2026-06-02T09:00:00Z"), amount: 0 },
  { id: "E3", state: "paid", occurred: Date.parse("2026-06-03T08:00:00Z"), amount: 100 },
  { id: "E2", state: "failed", occurred: Date.parse("2026-06-02T09:00:00Z"), amount: 0 }
];
const seen = new Set();
let appliedCash = 0;
let latest = { state: "unpaid", occurred: -Infinity };
for (const event of events) {
  if (seen.has(event.id)) continue;
  seen.add(event.id);
  appliedCash += event.amount;
  if (event.occurred > latest.occurred) latest = event;
}
assert.equal(seen.size, 3);
assert.equal(appliedCash, 100);
assert.equal(latest.state, "paid");
const deadline = Date.parse("2026-06-01T09:00:00Z") + 72 * 3600000;
assert.equal(new Date(deadline).toISOString(), "2026-06-04T09:00:00.000Z");
assert.ok(latest.occurred < deadline);
assert.equal(6 * 100 + 40, 640);
assert.equal(6 + 1 + 2 + 1, 10);
assert.equal(6 / 10 * 100, 60);
close(7 / 10 * 100, 70);
assert.equal(640 / 1000 * 100, 64);
assert.equal(1000 - 640 - 100, 260);

for (const [slug, details] of [
  ["churn-risk-scoring", ["12/30 = 40%", "12/20 = 60%", "22.5%", "Accuracy is", "80% accuracy", "not automatically a probability"]],
  ["revenue-leakage-audit", ["$20 billing shortfall", "$50 unpaid balance", "$30 credit", "one-time $30 service credit", "does not itself mean"]],
  ["billing-dunning-strategy", ["Duplicate delivery of E1", "Do not regress the settled invoice", "$640", "6/10 = 60%", "$260", "not a recovered payment"]]
]) {
  assert.equal(GUIDE_GOVERNANCE[slug], "noindex,follow");
  assert.equal(migrationForPath(`/guides/${slug}/`), undefined);
  const source = readFileSync(new URL(`../src/content/guides/${slug}.md`, import.meta.url), "utf8");
  assert.match(source, /updated: "2026-11-23"/);
  assert.match(source, /hypothetical/i);
  assert.doesNotMatch(source, /\uFFFD/);
  const html = readFileSync(new URL(`../dist/guides/${slug}/index.html`, import.meta.url), "utf8");
  assert.match(html, /name="robots" content="noindex,follow"/);
  assert.match(html, /data-editorial-body/);
  assert.equal((html.match(/<h1(?:\s|>)/g) ?? []).length, 1);
  for (const detail of details) assert.ok(html.includes(detail), `${slug}: ${detail}`);
}
console.log("risk-audit-dunning-models.test.mjs: OK (classification, ledger and payment-event boundaries)");