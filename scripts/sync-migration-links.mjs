import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { CONTENT_MIGRATIONS, cloudflareRedirects, isPublishedArticle } from "../src/lib/content-migrations.mjs";

const root = fileURLToPath(new URL("../", import.meta.url));
const changed = [];
const sources = new Set(CONTENT_MIGRATIONS.map(row => row.from));
if (sources.size !== CONTENT_MIGRATIONS.length) throw new Error("Duplicate migration source");
for (const row of CONTENT_MIGRATIONS) {
  if (sources.has(row.to) || row.to === "/") throw new Error(`Invalid migration destination: ${row.to}`);
}
function rewriteArticleAssociations(text, relative) {
  const frontmatter = text.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!frontmatter) throw new Error(`Missing frontmatter: ${relative}`);
  let front = frontmatter[1];
  const original = { guides: [], glossary: [] };
  const destination = { guides: [], glossary: [] };
  for (const field of Object.keys(original)) {
    const values = front.match(new RegExp(`^${field}:\\s*\\[([^\\]]*)\\]`, "m"))?.[1] ?? "";
    original[field] = [...values.matchAll(/"([^"]+)"/g)].map(match => match[1]);
  }
  for (const field of Object.keys(original)) for (const slug of original[field]) {
    const migration = CONTENT_MIGRATIONS.find(row => row.from === `/${field}/${slug}/`);
    const target = migration?.to.match(/^\/(guides|glossary)\/([^/]+)\/$/);
    const collection = target?.[1] ?? field;
    const targetSlug = target?.[2] ?? slug;
    if (relative !== `src/content/${collection}/${targetSlug}.md`) destination[collection].push(targetSlug);
  }
  for (const field of Object.keys(original)) {
    if (!original[field].length && !destination[field].length) continue;
    const value = `${field}: ${JSON.stringify([...new Set(destination[field])])}`;
    const pattern = new RegExp(`^${field}:\\s*\\[[^\\]]*\\]`, "m");
    front = pattern.test(front) ? front.replace(pattern, value) : `${front}\n${value}`;
  }
  text = text.replace(frontmatter[1], front);
  const ownPath = "/" + relative.replace(/^src\/content\//, "").replace(/\.md$/, "/");
  return text.replace(/\[([^\]]+)\]\((\/[^)]+)\)/g, (all, label, href) => href === ownPath ? label : all);
}
function walk(relative) {
  for (const entry of fs.readdirSync(path.join(root, relative), { withFileTypes: true })) {
    const filename = path.posix.join(relative, entry.name);
    if (entry.isDirectory()) { walk(filename); continue; }
    if (!/\.(md|astro|ts|js|mjs)$/.test(filename) || filename.includes("content-governance") || filename.endsWith("content-migrations.mjs")) continue;
    const article = filename.match(/^src\/content\/(guides|glossary)\/([^/]+)\.md$/);
    if (article && !isPublishedArticle(article[1], article[2])) continue;
    const original = fs.readFileSync(path.join(root, filename), "utf8");
    let next = original;
    for (const migration of CONTENT_MIGRATIONS) next = next.split(migration.from).join(migration.to);
    if (article) next = rewriteArticleAssociations(next, filename);
    if (next !== original) { fs.writeFileSync(path.join(root, filename), next); changed.push(filename); }
  }
}
walk("src");
fs.writeFileSync(path.join(root, "public/_redirects"), cloudflareRedirects());
console.log(JSON.stringify({ migrations: CONTENT_MIGRATIONS.length, changedFiles: changed }, null, 2));