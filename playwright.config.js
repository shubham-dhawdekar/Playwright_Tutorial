/**
 * CONCEPT: playwright.config.js — the control room of your test project
 * ---------------------------------------------------------------------
 * WHY this file exists?
 * - One place to decide: which browsers, base URL, timeouts, reporters, folders.
 * - Every test inherits these settings unless a test overrides them.
 *
 * WHEN to change it?
 * - New environment (QA/UAT), parallel workers, CI vs local, screenshots/video policy.
 *
 * INDUSTRY tip:
 * - Keep secrets out of this file. Use env vars (.env) for passwords/tokens.
 */

// Import two helpers from Playwright Test:
// - defineConfig → wraps your settings object (gives better editor autocomplete)
 // - devices      → ready-made screen sizes / browser fingerprints (Desktop Chrome, iPhone, etc.)
const { defineConfig, devices } = require('@playwright/test');

 // Export the config object so the Playwright CLI can read it when you run tests
module.exports = defineConfig({
  // Folder where Playwright searches for *.spec.js / *.test.js files
  testDir: './tests',

  // If true, fail the run when someone left test.only in the code
  // !!process.env.CI means: true when running in CI (GitHub Actions / Azure), false on your laptop
  forbidOnly: !!process.env.CI,

  // How many times to re-run a failed test
  // On CI retry once (helps with rare flakes). Locally 0 so you see the real failure immediately
  retries: process.env.CI ? 1 : 0,

  // How many tests run in parallel (worker processes)
  // undefined locally = Playwright chooses based on CPU. On CI we force 1 for more stable logs
  workers: process.env.CI ? 1 : undefined,

  // What reports to generate after a run
  // 'list' = print results in the terminal
  // 'html' = create playwright-report/ you can open in a browser (open: 'never' = do not auto-open)
  reporter: [
    ['list'],
    ['html', { open: 'never' }],
  ],

  // Default options applied to every test unless overridden
  use: {
    // Base website address. page.goto('/todomvc') becomes https://demo.playwright.dev/todomvc
    baseURL: 'https://demo.playwright.dev',

    // Save a detailed trace only when a test fails on retry (best debug tool, not too heavy)
    trace: 'on-first-retry',

    // Take a screenshot only if the test fails
    screenshot: 'only-on-failure',

    // Keep video recording only for failed tests
    video: 'retain-on-failure',
  },

  // projects = list of browser/device setups.
  // Same tests can later run in Chromium + Firefox + WebKit by adding more entries
  projects: [
    {
      // Friendly name shown in reports
      name: 'chromium',
      // Use Desktop Chrome device profile (viewport + user agent, etc.)
      use: { ...devices['Desktop Chrome'] },
    },
    // Uncomment later when you want cross-browser practice:
    // { name: 'firefox', use: { ...devices['Desktop Firefox'] } },
    // { name: 'webkit', use: { ...devices['Desktop Safari'] } },
  ],

  // Max time one test is allowed to run (60_000 ms = 60 seconds)
  timeout: 60_000,

  // Settings for expect(...) assertions
  expect: {
    // Max time one assertion will keep retrying before failing (10 seconds)
    timeout: 10_000,
  },
});
