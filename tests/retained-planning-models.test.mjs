import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const close = (actual, expected) => assert.ok(Math.abs(actual - expected) < 1e-9, `${actual} differs from ${expected}`);
// Renewal probabilities and conditional amounts are assumptions, not observed revenue.
const accounts = [
  { current: 1000, probability: 0.9, renewed: 1100 },
  { current: 500, probability: 0.8, renewed: 400 },
  { current: 1500, probability: 0.6, renewed: 1500 }
];
const weighted = accounts.reduce((sum, row) => sum + row.probability * row.renewed, 0);
assert.equal(weighted, 2210);
close(accounts.reduce((sum, row) => sum + row.probability, 0), 2.3);
const lostOriginal = accounts.reduce((sum, row) => sum + (1 - row.probability) * row.current, 0);
const expansion = accounts.reduce((sum, row) => sum + row.probability * Math.max(0, row.renewed - row.current), 0);
const contraction = accounts.reduce((sum, row) => sum + row.probability * Math.max(0, row.current - row.renewed), 0);
close(lostOriginal, 800); close(expansion, 90); close(contraction, 80);
close(3000 + expansion - contraction - lostOriginal, weighted);
assert.equal(1100 + 400 - weighted, -710);

const rampPrices = [50, 75, 100, 100];
const profits = rampPrices.map(price => price - 40);
assert.deepEqual(profits, [10, 35, 60, 60]);
assert.equal(profits.slice(0, 3).reduce((sum, value) => sum + value, 0), 105);
close(105 / 225 * 100, 46.666666666666664);
assert.equal(profits.reduce((sum, value) => sum + value, 0), 165);
const adoptionProfits = [500, 1000, 2000].map(units => units * 0.1 - (units * 0.02 + 20));
assert.deepEqual(adoptionProfits, [20, 60, 140]);
assert.equal(adoptionProfits.reduce((sum, value) => sum + value, 0), 220);
close(200 / 140, 1.4285714285714286);
const started = Date.parse("2026-06-01T09:00:00Z");
assert.equal(new Date(started + 72 * 60 * 60 * 1000).toISOString(), "2026-06-04T09:00:00.000Z");
assert.equal(8 * 3, 24);
assert.equal(7 / 10 * 100, 70);

const pages = [
  ["guides/renewal-forecasting", ["$2,210", "2.3", "$710", "not a prediction interval", "neither imports the ledger"]],
  ["guides/ramp-pricing", ["$105", "46.67%", "month 4", "does not schedule stages"]],
  ["glossary/ramp", ["$220", "1.43 months", "does not accept a month-by-month path"]],
  ["glossary/grace-period", ["09:00 UTC on June 4", "$24", "70%", "not a deletion policy"]]
];
for (const [pathname, details] of pages) {
  const html = readFileSync(new URL(`../dist/${pathname}/index.html`, import.meta.url), "utf8");
  assert.match(html, /name="robots" content="noindex,follow"/);
  assert.match(html, /data-editorial-body/);
  for (const detail of details) assert.ok(html.includes(detail), `${pathname}: ${detail}`);
  assert.equal((html.match(/<h1(?:\s|>)/g) ?? []).length, 1);
}
// Keep three distinct indexed tasks, instead of restoring old overlapping positioning.
for (const [slug, details] of [
  ["bandwidth-pricing-guardrails", ["operating rule sheet", "does not prove that a cap protects margin"]],
  ["platform-fee-strategy", ["invoice presentation", "Fixed cost alone does not"]],
  ["usage-tier-breakpoints", ["Record why each candidate boundary exists", "acceptance matrix", "$170.005"]]
]) {
  const html = readFileSync(new URL(`../dist/guides/${slug}/index.html`, import.meta.url), "utf8");
  assert.match(html, /name="robots" content="index,follow"/);
  for (const detail of details) assert.ok(html.includes(detail), `${slug}: ${detail}`);
}
console.log("retained-planning-models.test.mjs: OK (four planning models and three distinct indexed tasks)");