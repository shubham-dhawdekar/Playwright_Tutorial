/**
 * CONCEPT: Mobile emulation with devices
 * --------------------------------------
 * WHY?
 * - Catch layout/responsive bugs without a physical phone farm first.
 * - Playwright ships device descriptors (iPhone, Pixel, etc.).
 *
 * HOW:
 * - test.use({ ...devices['iPhone 12'] }) at FILE top-level (not inside nested describe)
 * - or add a mobile project in playwright.config.js
 *
 * NOTE: This emulates viewport + user agent + touch — not a real iOS WebKit device lab.
 */

 // Import test, expect, and devices catalog
const { test, expect, devices } = require('@playwright/test');

 // MUST be top-level in the file (Playwright cannot put defaultBrowserType changes inside a nested describe)
 // Spreading devices['iPhone 12'] sets viewport, userAgent, isMobile, hasTouch, etc.
test.use({ ...devices['iPhone 12'] });

 // Basic usability under emulated iPhone settings
test('TodoMVC usable on emulated iPhone viewport', async ({ page }) => {
  // Open app under mobile viewport/user-agent
  await page.goto('/todomvc');

  // Basic usability check on small screen
  await expect(page.getByPlaceholder('What needs to be done?')).toBeVisible();

  // Create a todo on mobile emulation
  await page.getByPlaceholder('What needs to be done?').fill('Mobile todo');
  await page.getByPlaceholder('What needs to be done?').press('Enter');
  await expect(page.getByText('Mobile todo')).toBeVisible();
});
