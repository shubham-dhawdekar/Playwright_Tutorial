/**
 * CONCEPT: Screenshots, video, and traces
 * ---------------------------------------
 * WHY?
 * - Screenshots = quick visual proof of failure or a step.
 * - Video (config) = replay the whole test.
 * - Trace = timeline of actions + DOM + network (best debugger).
 *
 * Config already sets: screenshot/video on failure, trace on-first-retry.
 * This file shows MANUAL screenshot capture in a passing test (for learning).
 */

 // Node path module for building file paths
const path = require('path');

 // Import Playwright Test helpers
const { test, expect } = require('@playwright/test');

 // Take a full-page screenshot on purpose
test('capture a full page screenshot', async ({ page }) => {
  // Open TodoMVC
  await page.goto('/todomvc');

  // Create a todo so the screenshot is not empty-looking
  await page.getByPlaceholder('What needs to be done?').fill('Screenshot demo');
  await page.getByPlaceholder('What needs to be done?').press('Enter');

  // Build a path under test-results/screenshots/
  const shotPath = path.join(__dirname, '..', '..', 'test-results', 'screenshots', 'todomvc-full.png');

  // page.screenshot saves an image of the page
  // fullPage: true means scrollable full document, not only the visible viewport
  await page.screenshot({ path: shotPath, fullPage: true });

  // Still assert something functional so this remains a real test
  await expect(page.getByText('Screenshot demo')).toBeVisible();
});

 // Screenshot a single element (locator.screenshot)
test('capture a screenshot of one element', async ({ page }) => {
  await page.goto('/todomvc');

  // Locate the new todo input
  const input = page.getByPlaceholder('What needs to be done?');

  // Save only that element's image
  const shotPath = path.join(__dirname, '..', '..', 'test-results', 'screenshots', 'new-todo-input.png');
  await input.screenshot({ path: shotPath });

  // Functional check
  await expect(input).toBeVisible();
});
