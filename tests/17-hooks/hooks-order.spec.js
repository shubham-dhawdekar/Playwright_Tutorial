/**
 * CONCEPT: Hooks — before/after setup and cleanup
 * ----------------------------------------------
 * ORDER (simplified):
 * - beforeAll → beforeEach → test → afterEach → afterAll
 *
 * WHEN?
 * - beforeEach: open page / seed data for every test
 * - afterEach: clean screenshots counters / logout
 * - beforeAll/afterAll: expensive one-time setup (create user via API once)
 *
 * AVOID: hiding critical assertions only inside hooks (keep checks in tests).
 */

 // Import Playwright Test helpers
const { test, expect } = require('@playwright/test');

 // Simple in-memory log so we can show hook order in assertions
 const events = [];

test.describe('Hook order demo', () => {
  // Runs ONCE before all tests in this describe
  test.beforeAll(async () => {
    events.push('beforeAll');
  });

  // Runs BEFORE each test in this describe
  test.beforeEach(async ({ page }) => {
    events.push('beforeEach');
    // Typical real use: open the app
    await page.goto('/todomvc');
  });

  // Runs AFTER each test in this describe
  test.afterEach(async () => {
    events.push('afterEach');
  });

  // Runs ONCE after all tests in this describe
  test.afterAll(async () => {
    events.push('afterAll');
  });

  // First test — will see beforeAll + beforeEach already executed
  test('first test sees page ready from beforeEach', async ({ page }) => {
    events.push('test1');
    await expect(page.getByPlaceholder('What needs to be done?')).toBeVisible();
  });

  // Second test — beforeEach runs again (fresh page navigation)
  test('second test also gets beforeEach navigation', async ({ page }) => {
    events.push('test2');
    await page.getByPlaceholder('What needs to be done?').fill('Hook demo');
    await page.getByPlaceholder('What needs to be done?').press('Enter');
    await expect(page.getByText('Hook demo')).toBeVisible();
  });
});
