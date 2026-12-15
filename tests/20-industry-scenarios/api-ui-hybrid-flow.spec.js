/**
 * CONCEPT: Industry scenario — API setup + UI verification
 * --------------------------------------------------------
 * WHY?
 * - UI login + UI data setup for every test is slow.
 * - Teams create data through API, then validate only the UI path that matters.
 *
 * Here: call a public API for precondition data, then run a UI flow on TodoMVC.
 */

 // Import Playwright Test helpers
const { test, expect } = require('@playwright/test');

 // Import POM
const { TodoPage } = require('../../framework/pages/TodoPage');

test('hybrid: fetch title from API then create matching UI todo', async ({ request, page }) => {
  // API precondition — get a post title from public fake API
  const response = await request.get('https://jsonplaceholder.typicode.com/posts/1');
  expect(response.ok()).toBeTruthy();
  const post = await response.json();

  // Keep title short enough for a clean todo label
  const uiTitle = `API:${post.id}`;

  // UI path under test
  const todoPage = new TodoPage(page);
  await todoPage.open();
  await todoPage.addTodo(uiTitle);

  // Verify UI shows the data we prepared from API
  await expect(todoPage.todoItem(uiTitle)).toBeVisible();
});
