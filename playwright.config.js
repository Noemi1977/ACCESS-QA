const { defineConfig } = require("@playwright/test");
const baseURL = "http://127.0.0.1:4173";
module.exports = defineConfig({
  testDir: "./tests",
  workers: 1,
  reporter: [["list"], ["html", { open: "never" }]],
  use: { baseURL, trace: "retain-on-failure", screenshot: "only-on-failure" },
  webServer: {
    command: "node server.cjs",
    url: baseURL,
    reuseExistingServer: true,
  },
});
