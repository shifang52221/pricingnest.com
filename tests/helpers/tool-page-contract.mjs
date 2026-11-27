import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

// These checks require a fresh build. Assert visible product behavior and
// evidence routes rather than requiring retired policy paragraphs on every tool.
export function assertToolPageContract(slug) {
  const filename = fileURLToPath(new URL(`../../dist/saas-pricing/${slug}/index.html`, import.meta.url));
  const html = readFileSync(filename, "utf8");
  assert.equal((html.match(/<h1(?:\s|>)/g) ?? []).length, 1, `${slug}: one page heading`);
  assert.match(html, /data-tool-form/, `${slug}: interactive form`);
  assert.match(html, /data-output-value/, `${slug}: readable default output`);
  assert.match(html, /href="\/methodology\//, `${slug}: methodology route`);
  assert.match(html, /href="\/contact\//, `${slug}: correction route`);
  assert.match(html, /data-download-csv/, `${slug}: export action`);
  assert.doesNotMatch(html, /data-sparkline|A money value based on your selected currency|Adjust to match your product assumptions/, `${slug}: no placeholder output explanations`);
  return html;
}