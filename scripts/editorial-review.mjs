import fs from "node:fs";
import { reviewSourceHash } from "./review-source-hash.mjs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { GUIDE_GOVERNANCE, GLOSSARY_GOVERNANCE } from "../src/lib/content-governance-data.mjs";
import { CONTENT_MIGRATIONS } from "../src/lib/content-migrations.mjs";

const root = fileURLToPath(new URL("../", import.meta.url));
const upgraded = new Set([
  "guides/minimum-commitment-model", "guides/annual-prepay-discount", "guides/api-cost-estimation",
  "guides/api-pricing-model", "guides/storage-costs-and-pricing", "guides/usage-based-pricing-examples",
  "guides/compute-cost-modeling", "glossary/cogs", "glossary/storage-costs", "glossary/support-costs"
]);
const reviewed = new Map();
for (const row of JSON.parse(fs.readFileSync(path.join(root, "docs/plans/2026-11-27-core-page-review.json"), "utf8"))) {
  const key = `${row.collection}/${row.slug}`;
  const text = fs.readFileSync(path.join(root, "src/content", `${key}.md`), "utf8");
  if (reviewSourceHash(text) !== row.sourceSha256) throw new Error(`Refresh core review for ${key} before generating the ledger`);
  reviewed.set(key, { status: "edited-and-validated", disposition: "retain-index", nextAction: "Verify deployed URL, canonical and robots after release" });
}
const retentionFile = path.join(root, "docs/plans/2026-11-22-noindex-retention-decisions.json");
const retained = new Map(fs.existsSync(retentionFile) ? JSON.parse(fs.readFileSync(retentionFile, "utf8")).map(row => [`${row.collection}/${row.slug}`, row]) : []);
for (const [kind, collection] of [["guide", "guides"], ["glossary", "glossary"]]) {
  const report = path.join(root, `docs/plans/2026-11-22-${kind}-page-review.json`);
  if (!fs.existsSync(report)) continue;
  for (const row of JSON.parse(fs.readFileSync(report, "utf8"))) reviewed.set(`${collection}/${row.slug}`, row);
}
const rows = [];
for (const [collection, governance] of [["guides", GUIDE_GOVERNANCE], ["glossary", GLOSSARY_GOVERNANCE]]) {
  for (const file of fs.readdirSync(path.join(root, "src/content", collection)).filter(file => file.endsWith(".md"))) {
    const slug = file.slice(0, -3);
    const text = fs.readFileSync(path.join(root, "src/content", collection, file), "utf8");
    const body = text.replace(/^\uFEFF?---[\s\S]*?---\s*/, "");
    const key = `${collection}/${slug}`;
    const migration = CONTENT_MIGRATIONS.find(row => row.from === `/${key}/`);
    const indexable = governance[slug] !== "noindex,follow";
    const numbers = (body.match(/\$\d|\d+(?:\.\d+)?%/g) ?? []).length;
    const external = [...text.matchAll(/https?:\/\/[^\s)"<>]+/g)].length;
    const internalCopy = /retained place|earns its retained|indexed surface|approval-critical/i.test(body);
    const review = reviewed.get(key);
    const retention = retained.get(key);
    const status = migration ? "merged-redirect" : retention ? retention.status : review ? review.status : upgraded.has(key) ? "worked-example-reviewed" : indexable ? "needs-substantive-review" : "needs-retain-merge-or-retire-review";
    const next = internalCopy ? "Remove internal editorial copy; verify unique task and evidence" : !indexable ? "Inspect actual utility, overlap and backlink evidence before final URL action" : upgraded.has(key) ? "Keep reviewed example; verify remaining claims and adjacent tool links" : numbers === 0 ? "Add topic-specific evidence or a reproducible example; inspect overlap" : "Verify claims, examples, tool capabilities and sources";
    rows.push({ collection, slug, url: `https://pricingnest.com/${key}/`, robots: indexable ? "index,follow" : "noindex,follow", words: body.split(/\s+/).filter(Boolean).length, numeric_examples_signal: numbers, external_url_count: external, internal_copy_flag: internalCopy, review_status: status, user_task: retention?.userTask ?? review?.userTask ?? "", overlap_proposal: review?.disposition ?? "", next_action: migration ? "Verify production redirect after deployment; retained source is not published" : retention ? retention.reason : review?.nextAction ?? (review ? "Verify edited claims and worked examples; review overlap proposal before any URL migration" : next), final_url_action: migration ? "merge-301" : retention?.finalAction ?? (review?.disposition === "retain-index" ? "retain-index" : "pending"), merge_target: migration?.to ?? "", backlinks: "not-provided" });
  }
}
rows.sort((a, b) => a.url.localeCompare(b.url));
const quote = value => `"${String(value).replaceAll('"', '""')}"`;
const columns = Object.keys(rows[0]);
const output = [columns, ...rows.map(row => columns.map(column => row[column]))].map(row => row.map(quote).join(",")).join("\n") + "\n";
fs.writeFileSync(path.join(root, "docs/plans/2026-11-21-editorial-review-ledger.csv"), "\uFEFF" + output);
console.log(JSON.stringify({ entries: rows.length, indexed: rows.filter(row => row.robots === "index,follow").length, exampleReviewed: rows.filter(row => row.review_status === "worked-example-reviewed").length, detailedReviews: reviewed.size, statuses: rows.reduce((counts, row) => ({...counts, [row.review_status]: (counts[row.review_status] ?? 0) + 1}), {}), internalCopyCandidates: rows.filter(row => row.internal_copy_flag).map(row => `${row.collection}/${row.slug}`), note: "Signals support review; they are not an automated content-quality score or deletion decision." }, null, 2));