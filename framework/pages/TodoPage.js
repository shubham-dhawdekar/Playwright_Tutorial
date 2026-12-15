/**
 * CONCEPT: Page Object Model (POM) — one class per page/screen
 * -----------------------------------------------------------
 * WHY?
 * - Locators + actions live in ONE place (not copy-pasted into every test).
 * - When UI text/placeholder changes, you fix the page object, not 40 tests.
 *
 * RULES (industry):
 * - Page objects contain locators + user actions (click, fill, navigate).
 * - Assertions can live in tests OR small assertion helpers — keep page objects readable.
 * - Do NOT put waits like waitForTimeout inside page objects as a habit.
 */

 // Page object receives a Playwright page (the tab) in the constructor
class TodoPage {
  // constructor runs when you do: new TodoPage(page)
  constructor(page) {
    // Save the tab so other methods can use it
    this.page = page;

    // Central place for locators used on this screen
    this.newTodoInput = page.getByPlaceholder('What needs to be done?');
    this.todoItems = page.getByTestId('todo-item');
    this.clearCompletedButton = page.getByRole('button', { name: 'Clear completed' });
  }

  // Navigate to TodoMVC using relative path (baseURL from config)
  async open() {
    await this.page.goto('/todomvc');
  }

  // User action: type a todo title and press Enter
  async addTodo(title) {
    await this.newTodoInput.fill(title);
    await this.newTodoInput.press('Enter');
  }

  // Return a locator for one row filtered by its text (chainable for checks/clicks)
  todoItem(title) {
    return this.todoItems.filter({ hasText: title });
  }

  // User action: mark one todo completed via its checkbox
  async completeTodo(title) {
    await this.todoItem(title).getByRole('checkbox').check();
  }

  // User action: hover + delete
  async deleteTodo(title) {
    const item = this.todoItem(title);
    await item.hover();
    await item.getByRole('button', { name: 'Delete' }).click();
  }
}

 // CommonJS export so tests can: const { TodoPage } = require(...)
module.exports = { TodoPage };
