import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

for (const [collection, slug] of [["guides", "api-cost-estimation"], ["guides", "minimum-commitment-model"], ["glossary", "storage-costs"], ["glossary", "gross-margin"]]) {
  const html = readFileSync(new URL(`../dist/${collection}/${slug}/index.html`, import.meta.url), "utf8");
  assert.equal((html.match(/<h1(?:\s|>)/g) ?? []).length, 1);
  assert.match(html, /data-editorial-body/);
  assert.match(html, /aria-label="On this page"/);
  assert.match(html, /href="\/contact\//);
  assert.match(html, /Model inputs and checks/);
  assert.doesNotMatch(html, /Sources and references|Retained guide paths|for how retained pages/);
  assert.doesNotMatch(html, /External references/, "internal navigation is not external evidence");
}
const privacy = readFileSync(new URL("../dist/privacy-policy/index.html", import.meta.url), "utf8");
for (const phrase of ["share link", "Cloudflare", "does not grant advertising consent", "does not load AdSense ad units"]) assert.ok(privacy.includes(phrase), phrase);
const sitemap = readFileSync(new URL("../dist/sitemap-0.xml", import.meta.url), "utf8");
assert.doesNotMatch(sitemap, /<lastmod>/, "omit unverified site-wide modification dates");
console.log("editorial-rendering.test.mjs: OK");