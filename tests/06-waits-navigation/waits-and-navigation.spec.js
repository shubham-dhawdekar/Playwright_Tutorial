/**
 * CONCEPT: Waits and navigation — let Playwright wait; avoid sleep()
 * -----------------------------------------------------------------
 * WHY?
 * - Modern apps load slowly / change DOM after clicks.
 * - Playwright auto-waits for actions + web assertions.
 * - Manual waitForTimeout is a last resort (makes tests slow and flaky).
 *
 * WHEN use explicit waits?
 * - Waiting for a URL change, a response, a download, or a specific load state.
 *
 * AVOID: await page.waitForTimeout(5000) as your default strategy.
 */

// Import Playwright Test helpers: test (declare cases) and expect (assertions)
const { test, expect } = require('@playwright/test');

// Group related wait/navigation examples together in the report
test.describe('Waits and navigation', () => {
  // Prove that expect() itself waits/retries until the element appears or timeout
  test('expect auto-waits until element is ready', async ({ page }) => {
    // Open TodoMVC (joins with baseURL from playwright.config.js)
    await page.goto('/todomvc');

    // This assertion keeps retrying until the input is visible (or expect timeout)
    await expect(page.getByPlaceholder('What needs to be done?')).toBeVisible();
  });

  // waitForURL is useful after clicks that change the route/hash
  test('waitForURL after filter navigation', async ({ page }) => {
    // Start on TodoMVC
    await page.goto('/todomvc');

    // Create one todo so the filter links appear in the footer
    await page.getByPlaceholder('What needs to be done?').fill('Wait for URL');
    await page.getByPlaceholder('What needs to be done?').press('Enter');

    // Click the "Active" filter link (changes the URL hash to #/active)
    await page.getByRole('link', { name: 'Active' }).click();

    // Pause the test until the address bar matches this pattern
    await page.waitForURL(/#\/active/);

    // Final confirmation using expect on the page URL
    await expect(page).toHaveURL(/#\/active/);
  });

  // reload() refreshes the current page like pressing F5
  test('reload keeps localStorage todos on TodoMVC', async ({ page }) => {
    // Open app
    await page.goto('/todomvc');

    // Create a todo that TodoMVC stores in browser localStorage
    await page.getByPlaceholder('What needs to be done?').fill('Survive reload');
    await page.getByPlaceholder('What needs to be done?').press('Enter');

    // Refresh the page
    await page.reload();

    // Todo should still be there after reload (proves storage + navigation settled)
    await expect(page.getByText('Survive reload')).toBeVisible();
  });

  // goto options: waitUntil controls when navigation is considered "done"
  test('goto with waitUntil load finishes basic document load', async ({ page }) => {
    // waitUntil: 'load' waits for the load event (DOM + most resources)
    // Other options you will see: 'domcontentloaded', 'networkidle' (use carefully)
    await page.goto('/todomvc', { waitUntil: 'load' });

    // Simple proof that page is usable after that wait
    await expect(page.getByPlaceholder('What needs to be done?')).toBeEditable();
  });
});
