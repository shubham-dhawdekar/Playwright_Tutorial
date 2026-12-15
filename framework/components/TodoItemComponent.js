/**
 * CONCEPT: Component Object — reusable piece inside a page
 * --------------------------------------------------------
 * WHY?
 * - Big pages have repeated widgets (table row, nav bar, modal).
 * - Component objects wrap ONE widget so page objects stay smaller.
 *
 * WHEN?
 * - Same control appears many times (each todo row is a component).
 */

class TodoItemComponent {
  // root = locator for THIS one row (already filtered)
  constructor(root) {
    this.root = root;
    this.checkbox = root.getByRole('checkbox');
    this.title = root.getByTestId('todo-title');
    this.deleteButton = root.getByRole('button', { name: 'Delete' });
  }

  // Mark this row completed
  async complete() {
    await this.checkbox.check();
  }

  // Delete this row (hover first because button appears on hover)
  async remove() {
    await this.root.hover();
    await this.deleteButton.click();
  }
}

module.exports = { TodoItemComponent };
