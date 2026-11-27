import { defineConfig } from "@playwright/test";

const baseURL = process.env.BASE_URL || "https://pricingnest.com";

export default defineConfig({
  testDir: "tests/e2e",
  testIgnore: ["**/redesign.spec.ts", "**/tool-migration.spec.ts", "**/editorial-consent.spec.ts", "**/editorial-review.spec.ts", "**/content-migrations.spec.ts"],
  timeout: 30000,
  expect: { timeout: 10000 },
  use: {
    baseURL,
    headless: true,
    viewport: { width: 1280, height: 720 }
  }
});
