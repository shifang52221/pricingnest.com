import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import { GLOSSARY_GOVERNANCE, GUIDE_GOVERNANCE, STATIC_PAGE_GOVERNANCE } from "./src/lib/content-governance-data.mjs";
import { CONTENT_MIGRATIONS } from "./src/lib/content-migrations.mjs";


const NOINDEX_SITEMAP_PATHS = new Set([
  "/404.html",
  ...CONTENT_MIGRATIONS.map(migration => migration.from),
  ...Object.entries(GUIDE_GOVERNANCE)
    .filter(([, robots]) => robots === "noindex,follow")
    .map(([slug]) => `/guides/${slug}/`),
  ...Object.entries(GLOSSARY_GOVERNANCE)
    .filter(([, robots]) => robots === "noindex,follow")
    .map(([slug]) => `/glossary/${slug}/`),
  ...Object.entries(STATIC_PAGE_GOVERNANCE)
    .filter(([, robots]) => robots === "noindex,follow")
    .map(([pathname]) => pathname),
]);

export default defineConfig({
  output: "static",
  site: process.env.SITE_URL || process.env.PUBLIC_SITE_URL || "https://pricingnest.com",
  integrations: [
    sitemap({
      changefreq: "weekly",
      // Omit lastmod until page-specific substantive update dates are resolved.
      // A new build must not claim that every page's content changed today.
      priority: 0.7,
      filter: (page) => {
        const pathname = page.startsWith("http") ? new URL(page).pathname : page;
        return !NOINDEX_SITEMAP_PATHS.has(pathname);
      },
      serialize: (item) => {
        // Slightly boost important landing pages.
        try {
          const pathname = new URL(item.url).pathname;
          if (pathname === "/") return { ...item, priority: 1.0 };
          if (pathname === "/saas-pricing/") return { ...item, priority: 0.9 };
        } catch {}
        return item;
      },
    }),
  ],
});
