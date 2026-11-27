import assert from "node:assert/strict";
import { reviewSourceHash } from "../scripts/review-source-hash.mjs";
import { existsSync, readFileSync } from "node:fs";

const file = path => new URL(`../${path}`, import.meta.url);
const read = path => readFileSync(file(path), "utf8");
const reviews = JSON.parse(read("docs/plans/2026-11-27-core-page-review.json"));
const sitemap = read("dist/sitemap-0.xml");
const money = n => `$${n.toLocaleString("en-US")}`;
const samples = {
  cogs: money(10000 - 1200 - 300 - 500),
  "storage-costs": money(1000 * 0.02 + 2000000 / 10000 * 0.005 + 9 + 10),
  "support-costs": money((40 - 20) * 50 / 90).slice(0, 6),
  "annual-prepay-discount": (49 * 12 * 0.15).toFixed(2),
  "minimum-commitment-model": `${(200 / 0.02).toLocaleString("en-US")} calls`,
  "api-cost-estimation": money((1000 * (0.4 + 0.6) + 200) / 0.2),
  "api-pricing-model": `${(1 - (200 + 50000 * 0.001) / 500) * 100}%`,
  "compute-cost-modeling": `${(1 - (30 + 16 + 12) / 200) * 100}%`,
  "storage-costs-and-pricing": `${((1 - 66 / 204) * 100).toFixed(2)}%`,
  "usage-based-pricing-examples": `${(80 * 40 + 20 * 70) / 100}%`,
};
assert.deepEqual(reviews.map(r => r.slug).sort(), Object.keys(samples).sort());
for (const {collection, slug, sourceSha256} of reviews) {
  const path = `${collection}/${slug}`;
  const source = read(`src/content/${path}.md`);
  const lf = source.replaceAll("\r\n", "\n");
  assert.equal(reviewSourceHash(lf), sourceSha256, path);
  assert.equal(reviewSourceHash(lf.replaceAll("\n", "\r\n")), sourceSha256, path);
  assert.notEqual(reviewSourceHash(lf + " Revised assumption."), sourceSha256, path);
  assert.ok(sitemap.includes(`<loc>https://pricingnest.com/${path}/</loc>`), path);
  const html = read(`dist/${path}/index.html`);
  assert.ok(html.includes(samples[slug]), `${path}: ${samples[slug]}`);
  for (const [, target] of html.matchAll(/href="(\/(?!\/)[^"?#]*)\/?(?:[?#][^"]*)?"/g)) {
    assert.ok(existsSync(file(`dist${target}${target.endsWith("/") ? "index.html" : ""}`)), `${path}: ${target}`);
  }
}