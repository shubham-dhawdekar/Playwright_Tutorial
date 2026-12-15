/**
 * CONCEPT: CSS and XPath locators (escape hatches, not defaults)
 * --------------------------------------------------------------
 * WHY still learn them?
 * - Legacy apps, odd DOM, or third-party widgets may need them.
 * - `page.locator('css=...')` / `page.locator('xpath=...')` still work.
 *
 * WHY not default to them?
 * - They couple tests to HTML structure that changes often.
 * - Harder for teammates to read than getByRole("button", { name: "Save" }).
 *
 * WHEN?
 * - No accessible name, no test id, and product team cannot add data-testid yet.
 *
 * AVOID:
 * - Absolute XPath like /html/body/div[3]/div[1]/button[2]
 *
 * REAL-LIFE: Temporary bridge locators while developers add data-testid attributes.
 */

// Import Playwright Test API (test runner + assertions)
const { test, expect } = require('@playwright/test');

 // Demo: locate an element using a CSS selector string
test('CSS locator can target the new-todo input class used by TodoMVC', async ({ page }) => {
  // Open the demo app
  await page.goto('/todomvc');

  // page.locator('.new-todo') means: find element(s) with CSS class "new-todo"
  // The leading dot (.) in CSS means "class name"
  const input = page.locator('.new-todo');

  // Confirm the CSS locator found the visible input
  await expect(input).toBeVisible();

  // Type into that CSS-located input
  await input.fill('CSS located task');

  // Press Enter to create the todo item
  await input.press('Enter');

  // '.todo-list li' means: inside element with class todo-list, find <li> children
  // toContainText checks that at least one of those list items includes this text
  await expect(page.locator('.todo-list li')).toContainText('CSS located task');
});

 // Demo: locate an element using XPath (powerful, but easier to make brittle)
test('XPath locator works but keep it short and relative', async ({ page }) => {
  // Open the demo app
  await page.goto('/todomvc');

  // xpath= tells Playwright "this string is XPath, not CSS"
  // //input[@class="new-todo"] means: find an <input> anywhere whose class attribute is new-todo
  const input = page.locator('xpath=//input[@class="new-todo"]');

  // Confirm XPath found the input
  await expect(input).toBeVisible();

  // Type using the XPath-located input
  await input.fill('XPath located task');

  // Submit
  await input.press('Enter');

  // XPath for list items under the todo list <ul>
  // //ul[@class="todo-list"]//li = find ul with that class, then any li descendants under it
  await expect(page.locator('xpath=//ul[@class="todo-list"]//li')).toContainText('XPath located task');
});
