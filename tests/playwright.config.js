// playwright.config.js
// This file configures how Playwright runs your tests

const { defineConfig } = require('@playwright/test');

module.exports = defineConfig({
  // Folder where your test files are located
  testDir: './tests',

  // Run tests one at a time (easier for beginners to follow)
  workers: 1,

  // Retry a failed test once before marking it as failed
  retries: 1,

  // How long to wait for each test to finish (30 seconds)
  timeout: 30000,

  // Generate an HTML report after tests run
  reporter: 'html',

  use: {
    // The base URL of the site we are testing
    baseURL: 'https://opensource-demo.orangehrmlive.com',

    // Open the browser window so you can watch tests run
    headless: false,

    // Take a screenshot automatically when a test fails
    screenshot: 'only-on-failure',

    // Record a video when a test fails
    video: 'retain-on-failure',

    // Wait up to 10 seconds for elements to appear on screen
    actionTimeout: 10000,
  },
});
