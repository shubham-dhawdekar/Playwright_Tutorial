/**
 * CONCEPT: Keyboard and mouse control
 * -----------------------------------
 * WHY learn low-level keyboard/mouse?
 * - Shortcuts (Ctrl+A, Enter), hover menus, force-click paths, drag interactions.
 * - Most days you use locator.fill/click — these are for special cases.
 *
 * USEFUL APIs:
 * - page.keyboard.press / type / down / up
 * - locator.hover / click({ button: 'right' }) / dragTo
 */

 // Import Playwright Test helpers
const { test, expect } = require('@playwright/test');

 // Keyboard: press Enter / use modifiers
test('keyboard Enter submits a todo', async ({ page }) => {
  // Open TodoMVC
  await page.goto('/todomvc');

  // Focus the input by clicking it
  await page.getByPlaceholder('What needs to be done?').click();

  // Type characters one-by-one through the keyboard API (fires key events)
  await page.keyboard.type('Keyboard created todo');

  // Press Enter to submit
  await page.keyboard.press('Enter');

  // Verify the todo appeared
  await expect(page.getByText('Keyboard created todo')).toBeVisible();
});

 // Mouse: hover then click a revealed control
test('mouse hover reveals delete then click removes todo', async ({ page }) => {
  await page.goto('/todomvc');

  // Create a todo
  await page.getByPlaceholder('What needs to be done?').fill('Hover delete me');
  await page.getByPlaceholder('What needs to be done?').press('Enter');

  // Find the row
  const item = page.getByTestId('todo-item').filter({ hasText: 'Hover delete me' });

  // Move mouse over the row (Delete button appears on hover in TodoMVC)
  await item.hover();

  // Click Delete
  await item.getByRole('button', { name: 'Delete' }).click();

  // Row should be gone
  await expect(page.getByText('Hover delete me')).toHaveCount(0);
});

 // Select-all + replace text using keyboard shortcuts while editing
test('Ctrl+A then type replaces text in edit mode', async ({ page }) => {
  await page.goto('/todomvc');

  // Create original todo
  await page.getByPlaceholder('What needs to be done?').fill('Replace me');
  await page.getByPlaceholder('What needs to be done?').press('Enter');

  // Enter edit mode via double click
  const item = page.getByTestId('todo-item').filter({ hasText: 'Replace me' });
  await item.dblclick();

  // Focus is in edit textbox — select all then type new value
  await page.keyboard.press('Control+A');
  await page.keyboard.type('Replaced by keyboard');
  await page.keyboard.press('Enter');

  // New text visible, old text gone
  await expect(page.getByText('Replaced by keyboard')).toBeVisible();
  await expect(page.getByText('Replace me')).toHaveCount(0);
});
