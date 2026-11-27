import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { CONTENT_MIGRATIONS } from "../src/lib/content-migrations.mjs";
const hub = readFileSync(new URL("../dist/saas-pricing/use-cases/index.html", import.meta.url), "utf8");
for (const migration of CONTENT_MIGRATIONS.filter(row => row.from.startsWith("/saas-pricing/use-cases/"))) {
  assert.ok(hub.includes('href="' + migration.to + '"'), "Workflow hub links directly to full guide");
  assert.ok(!hub.includes('href="' + migration.from + '"'));
  const slug = migration.from.split("/").filter(Boolean).at(-1);
  assert.ok(existsSync(new URL("../docs/archive/use-cases/" + slug + ".astro", import.meta.url)), "Original route preserved as archive");
}
assert.doesNotMatch(hub, /retained guide|import AdSlot|adsbygoogle/);
console.log("use-case-governance.test.mjs: OK");
