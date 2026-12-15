/**
 * CONCEPT: Industry scenario — Angular-like dynamic UI
 * ----------------------------------------------------
 * WHY?
 * - SPA frameworks (Angular/React/Vue) update the DOM after actions without full reload.
 * - Best practice: assert final UI state with expect (auto-retry), not fixed sleeps.
 *
 * WHAT we simulate on TodoMVC:
 * - Add items
 * - Filter Active/Completed (client-side route/hash change)
 * - Assert list counts after UI settles
 *
 * Salesforce Lightning and Angular apps need the same patience pattern.
 */

 // Import Playwright Test helpers
const { test, expect } = require('@playwright/test');

 // Import POM
const { TodoPage } = require('../../framework/pages/TodoPage');

test('angular-like: dynamic list + filter without hard sleeps', async ({ page }) => {
  const todoPage = new TodoPage(page);
  await todoPage.open();

  // Add two todos (DOM updates dynamically after each Enter)
  await todoPage.addTodo('Active task');
  await todoPage.addTodo('Done task');

  // Complete only one — UI re-renders classes/filters without page reload
  await todoPage.completeTodo('Done task');

  // Click Active filter (SPA-style hash navigation)
  await page.getByRole('link', { name: 'Active' }).click();

  // expect auto-waits until the dynamic list shows only active items
  await expect(todoPage.todoItems).toHaveCount(1);
  await expect(page.getByText('Active task')).toBeVisible();
  await expect(page.getByText('Done task')).toHaveCount(0);

  // Switch to Completed filter
  await page.getByRole('link', { name: 'Completed' }).click();
  await expect(todoPage.todoItems).toHaveCount(1);
  await expect(page.getByText('Done task')).toBeVisible();
});
