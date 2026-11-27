import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const access = 1200 * 1200 / 1500;
const training = 1200 - access;
for (const period of [2, 3]) {
  const schedule = [1, 2, 3].map(p => access / 3 + (p === period ? training : 0));
  assert.deepEqual(schedule, period === 2 ? [320, 560, 320] : [320, 320, 560]);
  assert.equal(schedule.reduce((a, b) => a + b), 1200);
}
const usd = n => `$${n.toLocaleString("en-US")}`;
let ar = 0, liability = 0;
const rows = [[1200, 700, 0], [0, 0, access / 3], [0, 500, access / 3 + training], [0, 0, access / 3]].map(([invoice, cash, earned]) => {
  ar += invoice - cash;
  liability += invoice - earned;
  return [invoice, cash, earned, ar, liability];
});
for (const [path, values] of [["guides/revenue-recognition-basics", rows], ["glossary/revenue-recognition", [900 / 3, 900].map(earned => [900, earned, 900 - earned])]]) {
  const html = readFileSync(new URL(`../dist/${path}/index.html`, import.meta.url), "utf8");
  const actual = [...html.matchAll(/<tr>([\s\S]*?)<\/tr>/g)].map(m => [...m[1].matchAll(/<td\b[^>]*>(\$[\d,]+)<\/td>/g)].map(c => c[1])).filter(row => row.length);
  assert.deepEqual(actual, values.map(row => row.map(usd)));
  assert.match(html, /name="robots" content="noindex,follow"/);
}