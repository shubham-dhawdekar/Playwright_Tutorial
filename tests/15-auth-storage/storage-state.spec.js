/**
 * CONCEPT: Auth reuse with storageState
 * -------------------------------------
 * WHY?
 * - Logging in through the UI before EVERY test is slow.
 * - Industry pattern: login once → save cookies/localStorage → reuse in other tests.
 *
 * KEY IDEAS:
 * - context.storageState({ path }) writes auth file
 * - browser.newContext({ storageState: path }) reuses it
 *
 * TodoMVC has no real login, so we simulate "auth" by saving localStorage todos.
 * Same mechanism used for real cookies after a login page.
 */

 // Node path + fs helpers for the saved state file
const path = require('path');
const fs = require('fs');

 // Import Playwright Test helpers
const { test, expect } = require('@playwright/test');

 // Where we will save the fake "logged-in" browser storage
const statePath = path.join(__dirname, 'todomvc-state.json');

 // These two tests must run in order in the same worker (save first, reuse second)
test.describe.configure({ mode: 'serial' });

 // Step 1: create state (like a one-time login setup)
test('save storageState after preparing app data', async ({ page, context }) => {
  // Open app
  await page.goto('/todomvc');

  // Create a todo that lives in localStorage (stands in for "session data after login")
  await page.getByPlaceholder('What needs to be done?').fill('Saved via storageState');
  await page.getByPlaceholder('What needs to be done?').press('Enter');
  await expect(page.getByText('Saved via storageState')).toBeVisible();

  // Write cookies + localStorage for this context into a JSON file
  await context.storageState({ path: statePath });

  // Prove the file was created
  expect(fs.existsSync(statePath)).toBeTruthy();
});

 // Step 2: reuse state in a brand-new context (like already-logged-in tests)
test('reuse storageState in a new context', async ({ browser }) => {
  // Create a new isolated context BUT preload the saved storage file
  const context = await browser.newContext({ storageState: statePath });
  const page = await context.newPage();

  // Open app — previously saved todo should already be there from localStorage
  await page.goto('/todomvc');
  await expect(page.getByText('Saved via storageState')).toBeVisible();

  // Close the manually created context
  await context.close();
});
