import { defineConfig } from "@playwright/test";

// Superheads previews and tests must use only this origin; port 3000 is reserved for Orphism.
const origin = "http://localhost:3001";

export default defineConfig({
  testDir: "./tests/browser",
  use: { baseURL: origin, browserName: "chromium" },
  webServer: { command: "npm run serve", url: origin, reuseExistingServer: !process.env.CI },
});