import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { importTypeScriptModule } from "./helpers/import-typescript-module.mjs";
const { TOOLS } = await importTypeScriptModule(fileURLToPath(new URL("../src/lib/tools.ts", import.meta.url)));
const governance = await import("../src/lib/content-governance-data.mjs");
const read = name => readFileSync(new URL("../dist/" + name, import.meta.url), "utf8");
const toolkit = read("saas-pricing/index.html");
for (const tool of TOOLS) {
  const href = 'href="/saas-pricing/' + tool.slug + '/"';
  assert.ok(toolkit.includes(href), tool.slug + ": available in directory");
}
const guides = read("guides/index.html");
for (const [slug, robots] of Object.entries(governance.GUIDE_GOVERNANCE)) {
  if (robots.startsWith("noindex")) assert.ok(!guides.includes('href="/guides/' + slug + '/"'), slug + ": noindex article not promoted");
}
for (const html of [toolkit, guides]) {
  assert.equal((html.match(/<h1(?:\s|>)/g) ?? []).length, 1);
  assert.doesNotMatch(html, /retained path|retained support|indexed surface/i);
}
assert.ok(guides.includes('href="/guides/annual-prepay-discount/"'));
assert.ok(guides.includes('href="/guides/minimum-commitment-model/"'));
console.log("hub-curation.test.mjs: OK");
