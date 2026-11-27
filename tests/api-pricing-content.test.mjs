import assert from "node:assert/strict";
import { fileURLToPath } from "node:url";
import { importTypeScriptModule } from "./helpers/import-typescript-module.mjs";
import { assertToolPageContract } from "./helpers/tool-page-contract.mjs";
const { getToolBySlug } = await importTypeScriptModule(fileURLToPath(new URL("../src/lib/tools.ts", import.meta.url)));
const tool = getToolBySlug("api-pricing-calculator");
assert.ok(tool);
assert.match(tool.metaTitle, /price.*(?:1,000|1k)|1,000.*price/i);
for (const input of ["callsPerMonth","infraCostPer1kCalls","monthlyFixedCost","targetGrossMarginPct"]) assert.ok(tool.inputs.some(item => item.name === input), "Missing model input: " + input);
assert.ok(tool.outputs.some(item => item.name === "pricePer1kCalls"));
const html = assertToolPageContract(tool.slug);
for (const href of ["/guides/api-cost-estimation/","/guides/api-pricing-model/"]) assert.ok(html.includes('href="' + href + '"'), "Missing relevant follow-up: " + href);
assert.match(html, /How the calculation works/);

console.log("api-pricing-content.test.mjs: OK");
