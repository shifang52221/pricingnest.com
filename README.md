# SaaS Pricing Toolkit (Astro + Cloudflare Pages)

## Local dev

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

Build output: `dist/`

## Redesign preview checks

The redesign covers the homepage, all 21 calculator interfaces, calculator and
guide directories, the minimum commitment sample guide, and shared navigation.
Guide and glossary pages use the editorial reading layout. Priority guides and
selected definitions now contain worked examples; the remaining content still
awaits substantive review recorded in the editorial ledger.

Run `npx playwright test --config playwright.redesign.config.ts --workers 1`
to start a local Astro server and run the dedicated browser checks. This
configuration uses installed Google Chrome and does not test the production site.
It includes the original calculator behavior suite and the new redesign checks.
The default Playwright configuration can still run the original suite separately.

After `npm run build`, run `node --test tests/*.test.mjs` and
`node scripts/audit.mjs` for formula, metadata, visible-page, link-governance,
and content-collection checks. Tests reading `dist/` need a fresh build.

Use `npm run dev -- --host 127.0.0.1 --port 4323` for a manual local preview.
The wider URL review and migration remain tracked in
`docs/plans/2026-11-21-site-value-redesign-master-plan.md`.

Run `node scripts/editorial-review.mjs` to regenerate the 230-entry editorial
ledger under `docs/plans/`. Its signals identify review work, not an automated
quality score or a decision to delete a page. `scripts/generate-content.mjs`
preserves existing Markdown files instead of overwriting edited content.

The detailed 2026-11-22 guide and glossary reviews cover 53 additional indexed
articles and include page-specific findings, edits and validation hashes. Their
edited-and-validated status does not decide merges or claim AdSense readiness.
The noindex overlap candidate file is a lexical aid and still requires manual
editorial and migration review.

Thirty-one noindex reference/planning pages have been individually rewritten and
validated, including account/user denominators, renewal forecasting, staged
pricing, adoption ramp and grace policies. The three indexed overlap proposals
now record distinct-task retention decisions; see the batch-10 report for scope.
The batch-12 report adds free API exposure, portfolio budgets, trial payment
authorization and credit-lot expiration ledgers; these pages remain noindex.
The batch-14 report adds expansion opportunities, seat-utilization scenarios and
alternative reseller/referral settlement ledgers. Their existing noindex remains.
The batch-17 report adds percentile-method and fixed-tariff scenario definitions.
The batch-18 report adds forecast errors, capacity steps, operation-credit and
token-category cost ledgers. Rates are illustrative, not live vendor prices.
The [batch-19 report](docs/reports/2026-11-23-redesign-batch-19.md) distinguishes
contract value, bookings, invoicing and collections. The [batch-20 report](docs/reports/2026-11-23-redesign-batch-20.md)
covers churn risk, billing discrepancies and payment recovery.
The [batch-21 report](docs/reports/2026-11-27-redesign-batch-21.md) closes the
retained noindex rewrite list with two IFRS 15 illustrations. The [batch-22 report](docs/reports/2026-11-27-redesign-batch-22.md)
records the full review of the ten originally checked only for worked examples.

## Consolidated content routes

`src/lib/content-migrations.mjs` records 141 reviewed merges. One hundred thirty-six Markdown
sources remain in the repository for traceability but are excluded from article
generation. Five former use-case route files are stored under
`docs/archive/use-cases/` and no longer publish standalone pages.

`npm run build` regenerates `public/_redirects` for Cloudflare Pages. Each
source has exact 301 rules for slash, no-slash and index.html variants.
`src/middleware.ts` provides local Astro redirects; production static delivery
uses `_redirects`. Verify redirects and query handling on Cloudflare after deploy.
Do not infer production behavior from local middleware alone. There are no
blanket redirects to the homepage or redirect chains in this batch.

After adding a manually reviewed migration, run
`node scripts/sync-migration-links.mjs` to update published-source links and
cross-collection associations, then rebuild and run the migration checks.
Archived source articles are left unchanged. The sync command does not decide
whether content should be merged.

## Site diagnosis and monitoring

The project includes a lightweight audit workflow for search performance,
site health, and trust review.

### What we check

- Search Console exports for clicks, impressions, CTR, and ranking trends
- Core page experience on the main calculator and methodology pages
- Broken links, duplicate metadata, thin pages, and redirect issues
- Trust signals such as About, Contact, review dates, and source references

### Recommended cadence

- Weekly: check the core pages and link health
- Monthly: run the full crawl and compare against the previous review
- After each meaningful content batch: review GSC again after 2 to 4 weeks

### Current repo scripts

- `node scripts/seo-crawl.mjs`
  - crawls the site and writes baseline crawl artifacts into `audits/`
- `node scripts/seo-audit.mjs`
  - reads the crawl artifacts and generates page-level diagnostics
- `node scripts/audit.mjs`
  - checks build logic and content collection hygiene

### Working folders

- `audits/`
  - crawl exports, diagnostics, and dated review evidence
- `docs/reports/`
  - human-readable summary reports and appendix files for archiving

### Suggested report names

- `docs/reports/pricingnest-summary-YYYY-MM-DD.md`
- `docs/reports/pricingnest-audit-appendix-YYYY-MM-DD.md`

### Suggested monthly flow

1. Export the latest Google Search Console data and save the CSVs in a dated
   audit folder.
2. Run `node scripts/seo-crawl.mjs` to refresh crawl artifacts.
3. Run `node scripts/seo-audit.mjs` to generate issue tables and page metrics.
4. Run `node scripts/audit.mjs` to catch build or content-collection regressions.
5. Write a short summary report and store it under `docs/reports/`.

### Team checklist

Use this shorter checklist when the team needs a repeatable review routine.

- Keep the focus on user value, not on producing more pages.
- Check whether the page answers a real buying or pricing decision.
- Remove or merge low-value pages before adding new ones.
- Make sure About, Contact, review dates, and sources stay visible.
- Watch for signs that a page feels modular, repeated, or template-driven.
- Review titles and descriptions first when a strong page gets impressions but no clicks.
- Let GSC trends guide the next content batch instead of expanding blindly.
- Recheck the site 2 to 4 weeks after each meaningful update.

## Cloudflare Pages

- Framework preset: `Astro`
- Build command: `npm run build`
- Build output directory: `dist`
- Environment variables (optional):
  - `SITE_URL` (used for sitemap canonical URLs, e.g. `https://pricingnest.com`)
  - `PUBLIC_SITE_NAME`
  - `PUBLIC_SITE_URL`
  - `PUBLIC_ADSENSE_CLIENT` (e.g. `ca-pub-...`)
  - Ad slots (set to split units by placement; requires a new build/deploy to take effect):
    - `PUBLIC_ADSENSE_SLOT_HOME`
    - `PUBLIC_ADSENSE_SLOT_TOOLKIT`
    - `PUBLIC_ADSENSE_SLOT_TOOL`
    - `PUBLIC_ADSENSE_SLOT_USE_CASE`
    - `PUBLIC_ADSENSE_SLOT_DEFAULT` (fallback)
  - `PUBLIC_GA4_ID`
  - `PUBLIC_CONTACT_EMAIL` (e.g. `admin@pricingnest.com`)

## Before submitting to AdSense

- Update `public/ads.txt` with your real publisher line after approval.

### Deploy with Wrangler (optional)

```bash
npx wrangler pages deploy dist
```
