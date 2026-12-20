import { defineConfig } from "@playwright/test";

const local = "http://127.0.0.1:4181";
export default defineConfig({
  testDir: "./tests",
  use: {
    baseURL: process.env.PORTFOLIO_URL || local,
    launchOptions: { executablePath: process.env.CHROMIUM_PATH },
  },
  webServer: process.env.PORTFOLIO_URL
    ? undefined
    : {
        command:
          "npm run build && npm run preview -- --host 127.0.0.1 --port 4181 --strictPort",
        url: local,
      },
});
