/**
 * CONCEPT: Organize tests — titles, tags, annotations, skip/fix
 * -------------------------------------------------------------
 * WHY?
 * - Large suites need filters: smoke vs regression, @fast vs @slow.
 * - Annotations document known issues without deleting tests.
 *
 * USEFUL:
 * - test('title @smoke', ...) or test(..., { tag: '@smoke' })
 * - test.skip / test.fix / test.fail
 * - test.info().annotations
 *
 * Run smoke only (Playwright 1.42+ style): npx playwright test --grep @smoke
 */

 // Import Playwright Test helpers
const { test, expect } = require('@playwright/test');

 // Tag in the title makes grep easy for many teams
test('smoke: open todomvc @smoke', async ({ page }) => {
  await page.goto('/todomvc');
  await expect(page.getByPlaceholder('What needs to be done?')).toBeVisible();
});

 // Annotation: mark why something is skipped without deleting the code
test('example of test.skip with reason', async ({ page }) => {
  // skip(condition, reason) — true means skip this test
  test.skip(true, 'Demo only: showing how to skip with a clear reason');

  // Lines below will not run while skipped
  await page.goto('/todomvc');
  await expect(page.getByText('never runs while skipped')).toBeVisible();
});

 // fixme marks a test that is broken / under construction
 // API name is test.fixme (with "me") — Playwright still lists it, but treats it as not-ready
test.fixme('example of test.fixme (known broken, still listed)', async ({ page }) => {
  await page.goto('/todomvc');
  await expect(page.getByPlaceholder('What needs to be done?')).toBeVisible();
});

 // Describe with a tag-like name for suite structure
test.describe('regression pack examples', () => {
  test('create todo @regression', async ({ page }) => {
    await page.goto('/todomvc');
    await page.getByPlaceholder('What needs to be done?').fill('Regression item');
    await page.getByPlaceholder('What needs to be done?').press('Enter');
    await expect(page.getByText('Regression item')).toBeVisible();
  });
});
