/**
 * CONCEPT: Using Page Object Model from tests
 * -------------------------------------------
 * WHY tests look thinner?
 * - Business steps call page methods: todoPage.addTodo('...')
 * - Locators stay hidden inside framework/pages
 *
 * This is the industry style most UI automation teams aim for.
 */

 // Import Playwright Test helpers
const { test, expect } = require('@playwright/test');

 // Import our page object from the framework layer
const { TodoPage } = require('../../framework/pages/TodoPage');

 // Import component object for a single row
const { TodoItemComponent } = require('../../framework/components/TodoItemComponent');

test.describe('POM framework style', () => {
  test('add and complete todo via page object', async ({ page }) => {
    // Create page object bound to this test's tab
    const todoPage = new TodoPage(page);

    // Navigate using page object method
    await todoPage.open();

    // Perform user action through page object (not raw locators in the test)
    await todoPage.addTodo('POM created item');

    // Assert using page object helper locator
    await expect(todoPage.todoItem('POM created item')).toBeVisible();

    // Complete via page object
    await todoPage.completeTodo('POM created item');

    // Completed rows get class "completed"
    await expect(todoPage.todoItem('POM created item')).toHaveClass(/completed/);
  });

  test('delete todo via component object', async ({ page }) => {
    const todoPage = new TodoPage(page);
    await todoPage.open();
    await todoPage.addTodo('Component delete me');

    // Wrap the row locator in a component object
    const row = new TodoItemComponent(todoPage.todoItem('Component delete me'));

    // Component encapsulates hover+delete behavior
    await row.remove();

    // Row should be gone
    await expect(page.getByText('Component delete me')).toHaveCount(0);
  });
});
