# First redesign batch — local implementation

## Delivered

- Homepage organized around three user tasks, with a concrete annual-pricing example calculated using the existing shared formula.
- Dedicated annual discount page with adjacent inputs/results on desktop, sequential controls on mobile, 10/15/20% comparison, CSV export and shareable scenario links.
- Explicit invalid-input feedback; exact 0% and 100% discount handling; example reset; currency selection; readable default example without JavaScript.
- Minimum commitment guide with a labeled hypothetical cost model, invoice and margin tables, crossover analysis, additive fee comparison, and explicit calculator limitations.
- Compact guide provenance and heading navigation for that sample guide. Other guides retain their current body layout.
- Shared desktop navigation, native mobile disclosure menu, Escape handling, skip link, and an in-flow cookie banner that does not cover calculator controls. Footer cookie settings scroll to the banner and focus an action.
- GA4 initial page_location excludes calculator query parameters. This is not a full audit of all automatically collected analytics events or infrastructure logs.

No deployment, AdSense resubmission, page deletion, redirect migration, or broad index-policy change was performed.

## Verification

- Production build: 268 pages generated successfully.
- Repository audit: 21 tools with both formula implementations accounted for; 134 guides and 96 glossary entries; no missing titles/descriptions or duplicate collection metadata.
- Final build link scan: no missing local href targets across 268 HTML pages; 173 noindex pages and 95 Sitemap URLs remain consistent with the baseline counts.
- Six dedicated Chrome browser tests passed: exact amounts and invalid inputs; comparison/currency/share restoration; CSV and clipboard; mobile menu and cookie settings; sample content and heading targets; default example without JavaScript.
- The six browser checks were rerun after the final mobile spacing changes and all passed again.
- Manual browser measurements covered widths 1440, 390 and 320 on the homepage, annual tool, minimum guide and an existing Usage tool. No document-level horizontal overflow or captured page script exceptions in these checks.
- Before the final compact currency-row adjustment, the annual mobile page measured about 4,301px versus about 15,749px in the baseline. These are environment-specific observations, not acceptance rules or Google requirements.
- Legacy Node test run: 28 files passed, 10 failed. The baseline had 27 passes and 11 failures. Assertions affected by the redesigned homepage and minimum guide were updated to reflect the new task structure. Existing unresolved failures remain listed below.

## Existing unresolved test files

- api-pricing-content.test.mjs
- compute-pricing-content.test.mjs
- core-intent-refresh.test.mjs
- decision-guide-depth.test.mjs
- hub-curation.test.mjs (an existing toolkit-link expectation after the updated homepage checks)
- recovery-retention-thresholds.test.mjs
- seo-meta.test.mjs
- sitemap-governance.test.mjs
- storage-pricing-content.test.mjs
- usage-based-content.test.mjs

These failures concern legacy copy, links and index-policy expectations and need a separate consistency decision during migration. A successful build does not resolve them.

## Next migration work

Review the remaining tools and content against the approved master plan, fix formula boundaries outside the annual tool, reconcile directory pages with the new navigation, make policy pages describe actual data flows, and complete the URL-by-URL decisions before treating the site as ready for another AdSense review.