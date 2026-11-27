import { spawnSync } from "node:child_process";
import { writeFileSync } from "node:fs";
import { cloudflareRedirects } from "../src/lib/content-migrations.mjs";

writeFileSync(new URL("../public/_redirects", import.meta.url), cloudflareRedirects());
const result = spawnSync("astro", ["build", "--force"], { stdio: "inherit", shell: true, env: process.env });
process.exit(result.status ?? 1);
