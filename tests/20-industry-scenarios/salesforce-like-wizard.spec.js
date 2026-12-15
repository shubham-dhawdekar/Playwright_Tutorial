/**
 * CONCEPT: Industry scenario — Salesforce-like multi-step wizard
 * -------------------------------------------------------------
 * WHY?
 * - CRM apps often use multi-step forms, modals, and dynamic labels.
 * - Strategy: prefer role/name/testid, complete one step, assert step outcome, continue.
 *
 * We simulate a "wizard" on TodoMVC as steps:
 * Step1 create → Step2 complete → Step3 delete leftovers → final assert empty active list
 *
 * In real Salesforce you would also handle:
 * - iframe consoles / lightning shadow boundaries (team adds test ids)
 * - longer expect timeouts for slow org pages
 */

 // Import Playwright Test helpers
const { test, expect } = require('@playwright/test');

 // Import POM
const { TodoPage } = require('../../framework/pages/TodoPage');

test('salesforce-like: multi-step create → complete → cleanup flow', async ({ page }) => {
  const todoPage = new TodoPage(page);

  // STEP 1 — open app (like opening a Lightning page)
  await todoPage.open();

  // STEP 2 — create records (like filling wizard fields + Save)
  await todoPage.addTodo('Opportunity draft');
  await todoPage.addTodo('Account follow-up');
  await expect(todoPage.todoItems).toHaveCount(2);

  // STEP 3 — advance state on one record (like marking stage Closed Won)
  await todoPage.completeTodo('Opportunity draft');
  await expect(todoPage.todoItem('Opportunity draft')).toHaveClass(/completed/);

  // STEP 4 — cleanup remaining active work item
  await todoPage.deleteTodo('Account follow-up');

  // STEP 5 — final verification on Active filter (like list view assert)
  await page.getByRole('link', { name: 'Active' }).click();
  await expect(todoPage.todoItems).toHaveCount(0);
});
