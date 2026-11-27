import assert from "node:assert/strict";
import { fileURLToPath } from "node:url";
import { importTypeScriptModule } from "./helpers/import-typescript-module.mjs";
import { assertToolPageContract } from "./helpers/tool-page-contract.mjs";
const { getToolBySlug } = await importTypeScriptModule(fileURLToPath(new URL("../src/lib/tools.ts", import.meta.url)));
const tool = getToolBySlug("usage-based-pricing-calculator");
assert.ok(tool);
assert.match(tool.metaTitle, /price.*floor|floor.*price/i);
for (const input of ["monthlyUnits","unitCost","monthlyFixedCost","targetGrossMarginPct"]) assert.ok(tool.inputs.some(item => item.name === input), "Missing model input: " + input);
assert.ok(tool.outputs.some(item => item.name === "requiredUnitPrice"));
const html = assertToolPageContract(tool.slug);
for (const href of ["/guides/value-metric-selection/","/guides/minimum-commitment-model/"]) assert.ok(html.includes('href="' + href + '"'), "Missing relevant follow-up: " + href);
assert.match(html, /How the calculation works/);

console.log("usage-based-content.test.mjs: OK");
