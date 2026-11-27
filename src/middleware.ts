import { defineMiddleware } from "astro:middleware";
import { migrationForPath } from "./lib/content-migrations.mjs";

// Astro dev/preview behavior. Cloudflare Pages uses the generated _redirects
// file for production HTTP redirects; static delivery does not run middleware.
export const onRequest = defineMiddleware((context, next) => {
  const migration = migrationForPath(context.url.pathname);
  if (migration) return context.redirect(migration.to + new URL(context.request.url).search, 301);
  return next();
});