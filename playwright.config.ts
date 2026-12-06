import { defineConfig, devices } from "@playwright/test";

const PORT = 3200;
// Set E2E_BASE_URL to run the suite against a deployed site instead of a local build.
const REMOTE = process.env.E2E_BASE_URL;

export default defineConfig({
  testDir: "./e2e",
  timeout: 30_000,
  use: { baseURL: REMOTE ?? `http://localhost:${PORT}`, channel: "chrome" },
  projects: [
    {
      name: "desktop",
      use: { ...devices["Desktop Chrome"], channel: "chrome" },
    },
    { name: "mobile", use: { ...devices["Pixel 7"], channel: "chrome" } },
  ],
  webServer: REMOTE
    ? undefined
    : {
        command: `npm run build && npx next start -p ${PORT}`,
        port: PORT,
        timeout: 180_000,
        reuseExistingServer: !process.env.CI,
        // Tests submit the form repeatedly from one IP; relax the per-IP limit for the test server only.
        env: { FORM_RATE_LIMIT: "1000" },
      },
});
