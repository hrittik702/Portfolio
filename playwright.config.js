import { defineConfig } from "@playwright/test";
export default defineConfig({
  testDir: "./tests/browser",
  use: {
    baseURL: "http://127.0.0.1:4177",
    reducedMotion: "reduce",
    launchOptions: { executablePath: process.env.PORTFOLIO_CHROME },
  },
  webServer: {
    command:
      "npm run preview -- --host 127.0.0.1 --port 4177 --strictPort --bypass-lock",
    url: "http://127.0.0.1:4177",
    reuseExistingServer: !process.env.CI,
  },
});
