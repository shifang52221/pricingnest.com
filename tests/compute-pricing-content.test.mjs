import assert from "node:assert/strict";
import { fileURLToPath } from "node:url";
import { importTypeScriptModule } from "./helpers/import-typescript-module.mjs";
import { assertToolPageContract } from "./helpers/tool-page-contract.mjs";
const { getToolBySlug } = await importTypeScriptModule(fileURLToPath(new URL("../src/lib/tools.ts", import.meta.url)));
const tool = getToolBySlug("compute-cost-estimator");
assert.ok(tool);
assert.match(tool.metaTitle, /compute/i);
for (const input of ["vcpuHours","memoryGbHours","costPerVcpuHour","costPerGbHour"]) assert.ok(tool.inputs.some(item => item.name === input), "Missing model input: " + input);
assert.ok(tool.outputs.some(item => item.name === "effectivePricePerVcpuHour"));
const html = assertToolPageContract(tool.slug);
for (const href of ["/guides/compute-cost-modeling/","/guides/saas-gross-margin-targets/"]) assert.ok(html.includes('href="' + href + '"'), "Missing relevant follow-up: " + href);
assert.match(html, /How the calculation works/);

console.log("compute-pricing-content.test.mjs: OK");
