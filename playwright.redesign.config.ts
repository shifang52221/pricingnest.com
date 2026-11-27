import { defineConfig } from "@playwright/test";

export default defineConfig({
  testDir: "tests/e2e",
  testMatch: ["redesign.spec.ts", "tool-migration.spec.ts", "calculators.spec.ts", "editorial-consent.spec.ts", "editorial-review.spec.ts", "content-migrations.spec.ts"],
  use: {
    baseURL: "http://127.0.0.1:4322",
    channel: "chrome",
    headless: true,
    viewport: { width: 1280, height: 900 }
  },
  webServer: {
    command: "npm run dev -- --host 127.0.0.1 --port 4322",
    url: "http://127.0.0.1:4322",
    reuseExistingServer: false,
    timeout: 60000
  }
});