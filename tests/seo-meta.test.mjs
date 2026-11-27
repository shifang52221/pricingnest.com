import assert from "node:assert/strict";
import { fileURLToPath } from "node:url";
import { importTypeScriptModule } from "./helpers/import-typescript-module.mjs";
import { assertToolPageContract } from "./helpers/tool-page-contract.mjs";
const { TOOLS, getToolMetaTitle, getToolMetaDescription, getToolName } = await importTypeScriptModule(fileURLToPath(new URL("../src/lib/tools.ts", import.meta.url)));
const titles = new Set();
for (const tool of TOOLS) {
  const title = getToolMetaTitle(tool);
  const description = getToolMetaDescription(tool);
  assert.ok(title.trim() && description.trim() && getToolName(tool).trim());
  assert.ok(!titles.has(title), tool.slug + ": distinct title"); titles.add(title);
  const html = assertToolPageContract(tool.slug);
  const normalizedTitle = title.endsWith("| PricingNest") ? title : title + " | PricingNest";
  assert.ok(html.includes("<title>" + normalizedTitle.replaceAll("&", "&amp;") + "</title>"), tool.slug + ": metadata rendered");
  assert.doesNotMatch(html, /FAQPage/, tool.slug + ": no hidden FAQ structured data");
}
console.log("seo-meta.test.mjs: OK");
