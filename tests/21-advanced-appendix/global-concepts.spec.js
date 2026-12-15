/**
 * CONCEPT (Advanced): test.step and richer failure readability
 * ------------------------------------------------------------
 * WHY test.step?
 * - Groups actions in the report/trace as labeled steps (easier debugging).
 * - Reads like a mini business process inside one test.
 */

 // Import Playwright Test helpers
const { test, expect } = require('@playwright/test');

test('test.step creates labeled sections in the report', async ({ page }) => {
  // Step 1 label appears in HTML report / trace
  await test.step('Open TodoMVC', async () => {
    await page.goto('/todomvc');
    await expect(page.getByPlaceholder('What needs to be done?')).toBeVisible();
  });

  // Step 2
  await test.step('Create a todo', async () => {
    await page.getByPlaceholder('What needs to be done?').fill('Step demo');
    await page.getByPlaceholder('What needs to be done?').press('Enter');
  });

  // Step 3
  await test.step('Verify todo is visible', async () => {
    await expect(page.getByText('Step demo')).toBeVisible();
  });
});
