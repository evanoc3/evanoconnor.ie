import { defineConfig, devices } from "@playwright/test";

// See https://playwright.dev/docs/test-configuration
export default defineConfig({
  testDir: "./tests/e2e",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: "html",
  use: {
    baseURL: "http://localhost:4321",
    trace: "on-first-retry",
  },

  projects: [
    {
      name: "evanoconnor.ie (chromium)",
      use: { ...devices["Desktop Chrome"] },
    }
  ],

  webServer: {
    command: "npx astro preview",
    url: "http://localhost:4321",
    reuseExistingServer: !process.env.CI,
  },
});
