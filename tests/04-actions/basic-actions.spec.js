/**
 * CONCEPT: Basic user actions (fill, press, click, check)
 * -------------------------------------------------------
 * WHY Playwright actions look simple?
 * - Behind one `click()` Playwright auto-waits: visible, stable, enabled, receiving events.
 * - You rarely need manual sleep(2000) like old frameworks.
 *
 * fill vs pressSequentially:
 * - `fill` clears + sets value quickly (best for forms).
 * - `pressSequentially` types key-by-key (use when app listens to each keystroke).
 *
 * WHEN?
 * - Everyday UI flows: type todo, submit with Enter, mark complete, clear.
 *
 * AVOID:
 * - `page.waitForTimeout(5000)` as a habit — prefer assertions/auto-wait.
 *
 * REAL-LIFE: Create record → edit → mark done → verify list state.
 */

 // Import test + expect from Playwright Test package
const { test, expect } = require('@playwright/test');

 // Group all action examples together in the report
test.describe('TodoMVC actions', () => {
  // Run this setup before EVERY test in this describe block
  test.beforeEach(async ({ page }) => {
    // Always start from a freshly loaded TodoMVC page
    await page.goto('/todomvc');
  });

  // ACTION: fill() + press('Enter') to create data
  test('fill + Enter creates a todo', async ({ page }) => {
    // Locate the new-todo text box by its placeholder text
    const input = page.getByPlaceholder('What needs to be done?');

    // fill('...') clears the field and puts this text in one shot (fast form typing)
    await input.fill('Learn Playwright actions');

    // press('Enter') sends a keyboard Enter key to that element (submits the todo)
    await input.press('Enter');

    // Assert the created todo title text is exactly what we typed
    // getByTestId('todo-title') uses data-testid attribute that TodoMVC exposes for testing
    await expect(page.getByTestId('todo-title')).toHaveText('Learn Playwright actions');
  });

  // ACTION: check() on a checkbox to change state
  test('click toggle marks todo completed', async ({ page }) => {
    // Locate input again for this test
    const input = page.getByPlaceholder('What needs to be done?');

    // Create a todo we will complete
    await input.fill('Complete me');
    await input.press('Enter');

    // Find the todo ROW that contains text "Complete me"
    // filter({ hasText }) narrows many todo-item rows down to one
    const item = page.getByTestId('todo-item').filter({ hasText: 'Complete me' });

    // Inside that row, find the checkbox by role and tick it
    // check() is clearer than click() when the control is a checkbox
    await item.getByRole('checkbox').check();

    // Completed todos get a CSS class that includes "completed"
    // /completed/ is a regex meaning "class list contains the word completed"
    await expect(item).toHaveClass(/completed/);
  });

  // ACTION: dblclick() to enter edit mode, then fill + Enter to save
  test('double-click starts edit mode then save with Enter', async ({ page }) => {
    // Locate new-todo input
    const input = page.getByPlaceholder('What needs to be done?');

    // Create a todo with the old name
    await input.fill('Old name');
    await input.press('Enter');

    // Find that todo row
    const item = page.getByTestId('todo-item').filter({ hasText: 'Old name' });

    // Double-click the row — TodoMVC switches that item into edit mode
    await item.dblclick();

    // In edit mode, the row shows a textbox — locate it by role
    const editBox = item.getByRole('textbox');

    // Replace the old text with the new name
    await editBox.fill('New name');

    // Press Enter to save the edit
    await editBox.press('Enter');

    // New name should now be visible on the page
    await expect(page.getByText('New name')).toBeVisible();

    // Old name should be gone (zero matches)
    await expect(page.getByText('Old name')).toHaveCount(0);
  });

  // ACTION: hover() to reveal a control that only appears on mouse-over, then click it
  test('hover can reveal controls that appear on mouse over', async ({ page }) => {
    // Locate input
    const input = page.getByPlaceholder('What needs to be done?');

    // Create a todo we will delete
    await input.fill('Hover then delete');
    await input.press('Enter');

    // Find that todo row
    const item = page.getByTestId('todo-item').filter({ hasText: 'Hover then delete' });

    // Move mouse over the row so the Delete (X) button becomes interactable
    await item.hover();

    // Click the Delete button by its accessible name
    await item.getByRole('button', { name: 'Delete' }).click();

    // After delete, that text should no longer exist on the page
    await expect(page.getByText('Hover then delete')).toHaveCount(0);
  });
});
