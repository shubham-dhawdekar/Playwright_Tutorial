/**
 * CONCEPT (Advanced): retries, timeouts, and parallel thinking
 * ------------------------------------------------------------
 * WHY?
 * - Flaky networks happen; limited retries in CI can help.
 * - Slow pages need higher timeout — but fix root cause when possible.
 * - Parallel workers speed suites; shared state across tests is dangerous.
 *
 * KEY APIs shown:
 * - test.describe.configure({ retries, timeout })
 * - test.setTimeout(...)
 */

 // Import Playwright Test helpers
const { test, expect } = require('@playwright/test');

 // Configure this describe with its own timeout (does not replace good locators)
test.describe('Advanced timing controls', () => {
  // timeout for each test in this group (ms)
  test.describe.configure({ timeout: 45_000 });

  test('setTimeout can extend one long test', async ({ page }) => {
    // Override timeout for THIS test only (example: slow enterprise page)
    test.setTimeout(60_000);

    await page.goto('/todomvc');
    await expect(page.getByPlaceholder('What needs to be done?')).toBeVisible();
  });

  test('parallel-safe: each test uses its own page fixture', async ({ page }) => {
    // Reminder: never share a global page variable across tests when workers > 1
    await page.goto('/todomvc');
    await page.getByPlaceholder('What needs to be done?').fill('Parallel safe todo');
    await page.getByPlaceholder('What needs to be done?').press('Enter');
    await expect(page.getByText('Parallel safe todo')).toBeVisible();
  });
});
