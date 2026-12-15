/**
 * CONCEPT: New windows / tabs / popups
 * ------------------------------------
 * WHY a special pattern?
 * - Clicking a link can open a NEW page object (new tab).
 * - You must listen for the popup BEFORE or while clicking, or you may miss it.
 *
 * PATTERN:
 * - const popupPromise = context.waitForEvent('page');
 * - await click...
 * - const popup = await popupPromise;
 *
 * REAL-LIFE: "Open in new tab", OAuth popup, print preview windows.
 */

 // Import Playwright Test helpers
const { test, expect } = require('@playwright/test');

 // Classic demo: clicking a link opens a second browser window/tab
test('capture a new tab opened by a link click', async ({ page, context }) => {
  // Open the windows demo page (full URL because it is not under our baseURL demo host)
  await page.goto('https://the-internet.herokuapp.com/windows');

  // Start waiting for a new page/tab BEFORE clicking the link
  // Important: create the promise first, then click, then await the promise
  const popupPromise = context.waitForEvent('page');

  // Click the link that opens a new window (target=_blank style behavior on this site)
  await page.getByRole('link', { name: 'Click Here' }).click();

  // Now resolve the promise → this is the new Page object for the opened tab
  const newTab = await popupPromise;

  // Wait until the new tab finishes loading enough to interact
  await newTab.waitForLoadState();

  // Assert something unique on the new tab
  await expect(newTab.getByRole('heading', { name: 'New Window' })).toBeVisible();

  // Original tab should still be on the windows page
  await expect(page.getByRole('heading', { name: 'Opening a new window' })).toBeVisible();
});

 // Creating tabs yourself (same as Chunk 1 context demo, reinforced here)
test('open a second tab manually in the same context', async ({ context }) => {
  // First tab
  const tab1 = await context.newPage();
  await tab1.goto('/todomvc');

  // Second tab in the SAME user profile (shared cookies/storage)
  const tab2 = await context.newPage();
  await tab2.goto('/todomvc');

  // Both tabs loaded TodoMVC
  await expect(tab1.getByPlaceholder('What needs to be done?')).toBeVisible();
  await expect(tab2.getByPlaceholder('What needs to be done?')).toBeVisible();

  // Close tabs when done
  await tab1.close();
  await tab2.close();
});
