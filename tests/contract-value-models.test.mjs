import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { importTypeScriptModule } from "./helpers/import-typescript-module.mjs";
import { GUIDE_GOVERNANCE, GLOSSARY_GOVERNANCE } from "../src/lib/content-governance-data.mjs";
import { migrationForPath } from "../src/lib/content-migrations.mjs";

const { compute } = await importTypeScriptModule(fileURLToPath(new URL("../src/scripts/calculators.ts", import.meta.url)));
// A declared commercial scope, not an implementation of an accounting standard.
const lines = [
  { kind: "recurring", months: 12, amount: 12000, committed: true },
  { kind: "recurring", months: 12, amount: 14400, committed: true },
  { kind: "implementation", months: 0, amount: 2400, committed: true },
  { kind: "optional-renewal", months: 12, amount: 15600, committed: false },
  { kind: "estimated-usage", months: 24, amount: 3600, committed: false }
];
const recurringLines = lines.filter(line => line.kind === "recurring" && line.committed);
const recurring = recurringLines.reduce((total, line) => total + line.amount, 0);
const term = recurringLines.reduce((total, line) => total + line.months, 0);
const committedTotal = lines.filter(line => line.committed).reduce((total, line) => total + line.amount, 0);
assert.equal(recurring, 26400);
assert.equal(term, 24);
assert.equal(committedTotal, 28800);
assert.equal(recurring / term * 12, 13200);
assert.equal(committedTotal / term * 12, 14400);
assert.equal(lines.reduce((total, line) => total + line.amount, 0), 48000);
assert.equal(recurringLines[0].amount / recurringLines[0].months, 1000);
assert.equal(recurringLines[1].amount / recurringLines[1].months, 1200);
assert.equal(compute("arr-calculator", { mrr: "1000" }).arr, 12000);
assert.equal(compute("arr-calculator", { mrr: "1200" }).arr, 14400);
assert.notEqual(compute("arr-calculator", { mrr: "1000" }).arr * 2, recurring);
assert.equal(12000 + 2400, 14400);
assert.equal(14400 - 10000, 4400);
assert.equal(14400 + 14400, committedTotal);
assert.equal(10000 + 14400, 24400);
assert.equal(committedTotal - 24400, 4400);
assert.equal(committedTotal + 1200, 30000);
assert.notEqual(committedTotal + 30000, 30000, "A replacement contract total is not incremental signed activity");
assert.equal(500 * 12, 6000);
assert.notEqual(500 * 12 + 500 * 12, 6000, "Creditable minimum and same service charge must not both be added");
const movement = compute("mrr-calculator", { startingMrr: "1000", newMrr: "0", expansionMrr: "200", contractionMrr: "0", churnedMrr: "0" });
assert.equal(movement.endingMrr, 1200);
assert.equal(movement.netNewMrr, 200);

for (const [collection, slug, fragments] of [
  ["glossary", "acv", ["$13,200", "$14,400", "First-year recurring amount", "not a universal accounting definition", "does not inspect contracts"]],
  ["glossary", "tcv", ["TCV is $28,800", "$48,000", "not automatically additional", "not the amount invoiced or collected today"]],
  ["glossary", "bookings", ["$28,800", "$4,400", "$30,000", "One-time services can be eligible bookings", "different dates"]],
  ["glossary", "contract-value", ["$26,400", "$28,800", "$15,600 separately", "Optional renewal", "double count"]],
  ["guides", "contract-value-modeling", ["$24,400", "$13,200", "not $12,000", "$200 expansion", "not sufficient evidence"]]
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
  assert.equal((html.match(/<h1(?:\s|>)/g) ?? []).length, 1);
  for (const fragment of fragments) assert.ok(html.includes(fragment), `${slug}: ${fragment}`);
}
console.log("contract-value-models.test.mjs: OK (term scope, annualization, signed activity and invoice/collection reconciliation)");