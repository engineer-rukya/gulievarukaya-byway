import { defineConfig } from "@playwright/test";

export default defineConfig({
  testDir: "./e2e",

  fullyParallel: true,
  retries: 1,

  timeout: 30_000,
  expect: {
    timeout: 5_000,
  },

  use: {
    baseURL: "http://localhost:5173",

    headless: true,
    screenshot: "only-on-failure",
    video: "retain-on-failure",

    trace: "on-first-retry",
  },

  webServer: {
    command: "npm run dev",
    url: "http://localhost:5173",
    reuseExistingServer: !process.env.CI,
  },

  projects: [
    {
      name: "chromium",
      use: { browserName: "chromium" },
    },
  ],
});
