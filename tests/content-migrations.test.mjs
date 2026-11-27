import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";
import { CONTENT_MIGRATIONS, cloudflareRedirects, isPublishedArticle, migrationForPath } from "../src/lib/content-migrations.mjs";

const root = fileURLToPath(new URL("../", import.meta.url));
const sitemap = readFileSync(path.join(root, "dist/sitemap-0.xml"), "utf8");
const sources = new Set(CONTENT_MIGRATIONS.map(migration => migration.from));
assert.equal(sources.size, CONTENT_MIGRATIONS.length, "Every source must be unique");
assert.equal(readFileSync(path.join(root, "public/_redirects"), "utf8"), cloudflareRedirects());
assert.equal(readFileSync(path.join(root, "dist/_redirects"), "utf8"), cloudflareRedirects());
for (const migration of CONTENT_MIGRATIONS) {
  assert.ok(!sources.has(migration.to), "No redirect chains");
  assert.notEqual(migration.to, "/", "Do not redirect unrelated content to homepage");
  assert.ok(!existsSync(path.join(root, "dist", migration.from, "index.html")), "Archived URL must not render its old article");
  assert.ok(existsSync(path.join(root, "dist", migration.to, "index.html")), "Target is published");
  assert.ok(!sitemap.includes(`<loc>https://pricingnest.com${migration.from}</loc>`));
  const target = readFileSync(path.join(root, "dist", migration.to, "index.html"), "utf8");
  assert.match(target, /name="robots" content="index,follow"/);
  for (const variant of [migration.from, migration.from.slice(0, -1), migration.from + "index.html"]) assert.equal(migrationForPath(variant)?.to, migration.to);
  const article = migration.from.match(/^\/(guides|glossary)\/([^/]+)\/$/);
  if (article) assert.equal(isPublishedArticle(article[1], article[2]), false);
}
assert.equal(migrationForPath("/guides/no-migration/"), undefined);
const files = [];
function walk(directory) {
  for (const entry of readdirSync(directory, { withFileTypes: true })) {
    const filename = path.join(directory, entry.name);
    if (entry.isDirectory()) walk(filename); else if (filename.endsWith(".html")) files.push(filename);
  }
}
walk(path.join(root, "dist"));
assert.equal(files.length, 268 - CONTENT_MIGRATIONS.length, "Each merged standalone article leaves publication");
for (const filename of files) {
  const html = readFileSync(filename, "utf8");
  for (const { from } of CONTENT_MIGRATIONS) assert.ok(!html.includes(`href="${from}`), `${filename}: internal link still targets archived URL ${from}`);
}
// Cross-collection merges must move associations to the correct frontmatter
// list, rather than creating a glossary URL from a guide destination slug.
for (const collection of ["guides", "glossary"]) {
  const directory = path.join(root, "src/content", collection);
  for (const file of readdirSync(directory).filter(file => file.endsWith(".md"))) {
    const slug = file.slice(0, -3);
    if (!isPublishedArticle(collection, slug)) continue;
    const frontmatter = readFileSync(path.join(directory, file), "utf8").match(/^---[\s\S]*?---/)?.[0] ?? "";
    for (const field of ["guides", "glossary"]) {
      const list = frontmatter.match(new RegExp(`^${field}:\\s*\\[([^\\]]*)\\]`, "m"))?.[1] ?? "";
      for (const [, reference] of list.matchAll(/"([^"]+)"/g)) {
        assert.ok(existsSync(path.join(root, "src/content", field, reference + ".md")), `${collection}/${slug}: invalid ${field} reference ${reference}`);
        assert.ok(isPublishedArticle(field, reference), `${collection}/${slug}: association points to archived ${reference}`);
        assert.ok(field !== collection || reference !== slug, `${collection}/${slug}: self association`);
      }
    }
  }
}
for (const [destination, retainedDetails] of [
  ["glossary/unit-cost", ["Fixed, variable and blended costs", "$0.40 per 1,000", "$0.0007"]],
  ["glossary/seat-based-pricing", ["Per-active-user billing", "40 × $20 = $800"]],
  ["guides/revenue-vs-logo-churn", ["Gross and net revenue churn need explicit labels", "customer cancellation probability"]],
  ["guides/retention-curve-analysis", ["internal cohort baseline", "unobserved", "not proof of a causal improvement"]],
  ["guides/discount-guardrails", ["quote approval record", "$918", "23.5%"]],
  ["guides/compute-cost-modeling", ["Establish a workload baseline", "$0.04 per job"]],
  ["guides/storage-costs-and-pricing", ["Combine request types", "$0.0081818"]],
  ["guides/saas-gross-margin-targets", ["contribution margin", "15 months"]]
]) {
  const target = readFileSync(path.join(root, "dist", destination, "index.html"), "utf8");
  for (const detail of retainedDetails) assert.ok(target.includes(detail), `${destination}: missing migrated detail ${detail}`);
}
for (const [destination, details] of [
  ["guides/grr-vs-nrr", ["MRR, net-new MRR and annualized run rate", "$1,500,000", "setup fee", "not annual bookings"]],
  ["guides/pricing-tier-design", ["A plan tier is not a graduated rate band", "entering a later band"]],
  ["guides/overage-policy-design", ["warning and cap messages operationally consistent", "notification", "cannot enforce caps"]],
  ["guides/pricing-metric-validation", ["Publish the same unit", "not the definition of every API request"]],
  ["guides/storage-retrieval-fees", ["restore latency", "does not waive"]],
  ["guides/pricing-experiments-playbook", ["What break-even churn does and does not mean", "not a profit threshold"]]
]) {
  const target = readFileSync(path.join(root, "dist", destination, "index.html"), "utf8");
  for (const detail of details) assert.ok(target.toLowerCase().includes(detail.toLowerCase()), `${destination}: missing migrated definition ${detail}`);
}
console.log(`content-migrations.test.mjs: OK (${CONTENT_MIGRATIONS.length} merges, ${CONTENT_MIGRATIONS.length * 3} exact redirect rules, no archived body or redirect chains)`);
for (const [destination, details] of [
  ["guides/pricing-page-trust-elements", ["Review the page, checkout and sample invoice", "no fixed number of rows", "Use proof and comparisons"]],
  ["glossary/support-costs", ["Allocate service effort and on-call coverage separately", "$1,080/$720", "not a resolution-time or uptime guarantee"]],
  ["glossary/unit-cost", ["Allocate a shared pool once", "$50.01", "not the average of existing costs"]],
  ["guides/storage-costs-and-pricing", ["provider-included redundancy", "Replication can reproduce deletions", "explain variance before repricing", "$44 difference"]]
]) {
  const html = readFileSync(path.join(root, "dist", destination, "index.html"), "utf8");
  for (const detail of details) assert.ok(html.includes(detail), `${destination}: lost retained detail ${detail}`);
}
for (const [slug, title, figures] of [
  ["arpa", "ARPA (Average Revenue per Account)", ["$120", "$80", "same account population"]],
  ["arpu", "ARPU (Average Revenue per User)", ["$20", "$12 per user", "$40 per active paying user"]]
]) {
  assert.ok(isPublishedArticle("glossary", slug));
  assert.equal(migrationForPath(`/glossary/${slug}/`), undefined);
  const html = readFileSync(path.join(root, "dist/glossary", slug, "index.html"), "utf8");
  assert.match(html, /name="robots" content="noindex,follow"/);
  assert.ok(html.includes(title));
  for (const figure of figures) assert.ok(html.includes(figure), `${slug}: denominator example ${figure}`);
}
for (const [destination, details] of [
  ["guides/pricing-experiments-playbook", ["Use a lifecycle framework as a measurement map", "60/100 = 60%", "10/20 = 50%", "Submission is not necessarily"]],
  ["guides/nrr-playbook", ["Treat churn mitigation as a tested response", "does not fit risk", "preserving agreed"]],
  ["guides/retention-curve-analysis", ["Exit surveys are one evidence source", "40% of respondents", "70 are unknown"]],
  ["guides/annual-prepay-discount", ["retention outreach calendar", "Separate a service or", "not just opens or replies"]],
  ["glossary/rate-limit", ["Burst traffic and throttling concern a different clock", "5,900 rejected", "higher plan or paid overage does not automatically waive"]],
  ["guides/overage-policy-design", ["Fair-use rules and automated overage", "not a legal copyright exception", "meter event identity"]],
  ["guides/minimum-commitment-model", ["Describe commit-and-consume as a ledger", "$1,150", "$150 beyond the pool"]],
  ["guides/bandwidth-pricing-guide", ["Keep an egress scenario tied to an actual route", "not automatically a measured P90"]],
  ["guides/ltv-cac-benchmarks", ["A unit-economics worksheet", "payback remains 12 months", "payback becomes 16 months"]],
  ["glossary/packaging", ["Optional add-ons and a defined attach-rate denominator", "25/100 = 25%", "$300", "not the same eligible-account attach rate"]],
  ["guides/nrr-playbook", ["Classify expansion and contraction", "$10,200", "NRR is 102%", "not another four points", "A new mix is not an NRR movement"]],
  ["guides/revenue-vs-logo-churn", ["A downgrade is not necessarily a lost customer", "$200-to-$150", "canceled logos are zero"]],
  ["glossary/seat-based-pricing", ["Reconcile seat expansion at the account level", "$130 increase", "66.67%"]],
  ["guides/pricing-tier-design", ["Customer segments are evidence groups", "no required two-to-three-segment scheme"]],
  ["guides/pricing-localization", ["Calculate the regional floor", "€72", "€70", "74.29%"]],
  ["guides/discount-guardrails", ["enterprise exceptions need a complete quote scope", "do not require a multi-year commitment"]],
  ["glossary/rate-card", ["reproducible quote or RFP response", "$7,000", "ARR is $6,000"]],
  ["glossary/time-to-value", ["Activation is a specifically defined", "does not authorize a charge", "Three complete workflows use 900", "modeled expense is $300"]],
  ["glossary/included-usage", ["Choose a candidate allowance", "not necessarily a hard limit", "I+1", "60,000 units above"]],
  ["guides/pricing-metric-validation", ["dimensioned estimate", "30,000", "$150, $300 and $600", "not confidence bounds"]],
  ["guides/overage-policy-design", ["Distinguish bill shock", "measurement timestamp", "not simply a large invoice"]],
  ["guides/retention-curve-analysis", ["8/100 = 8%", "8/80 = 10%", "Cumulative loss is 28%"]],
  ["guides/pricing-experiments-playbook", ["An executable price-change and migration record", "fixed 30/60/90-day schedule is not universally sufficient", "rollback or credit process"]],
  ["glossary/grandfathering", ["Price locks need an explicit scope", "$120 monthly", "$140", "Neither result estimates churn"]],
  ["guides/annual-prepay-discount", ["Operate renewals from an eligible account roster", "16/20 = 80%", "two unresolved"]],
  ["guides/pricing-tier-design", ["Name and compare the entitlement matrix", "Preserve stable plan IDs"]],
  ["glossary/packaging", ["Bundling does not automatically require more add-ons", "separate SKU"]],
  ["guides/overage-policy-design", ["Tier-limit grace is not the same as failed-payment handling", "payment retry"]],
  ["glossary/billing-cycle", ["Annual service term, billing and recognition are separate", "does not by itself determine accounting revenue recognition"]]
]) {
  const html = readFileSync(path.join(root, "dist", destination, "index.html"), "utf8");
  for (const detail of details) assert.ok(html.includes(detail), `${destination}: lost migration/renewal detail ${detail}`);
}