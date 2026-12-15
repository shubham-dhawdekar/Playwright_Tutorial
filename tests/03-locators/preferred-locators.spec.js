/**
 * CONCEPT: Preferred locators (user-facing first)
 * -----------------------------------------------
 * WHY this order?
 * Playwright recommends (most stable → least stable for UI tests):
 * 1) getByRole
 * 2) getByLabel / getByPlaceholder / getByText
 * 3) getByTestId
 * 4) CSS / XPath only when you must
 *
 * WHY not CSS-first like old Selenium habits?
 * - Class names and deep CSS break when designers refactor.
 * - Role/name locators match how users and accessibility tools see the UI.
 *
 * WHEN to use getByTestId?
 * - Icon-only buttons, or when many elements share the same role (example: many listitems).
 * - TodoMVC footer also has listitems (All/Active/Completed), so todo rows use data-testid="todo-item".
 *
 * STRICT MODE tip:
 * - If a locator matches more than one element, Playwright fails on purpose — narrow with filter() or test id.
 *
 * AVOID:
 * - Long brittle XPath as your default strategy.
 *
 * REAL-LIFE: Login button keeps changing Bootstrap classes but stays role=button name="Log in".
 */

// Load Playwright Test helpers into this file.
 // test   = create tests / groups / hooks
 // expect = make pass/fail checks
const { test, expect } = require('@playwright/test');

// Group all preferred-locator examples under one report section
test.describe('Preferred locators on TodoMVC', () => {
  // beforeEach runs BEFORE every test() inside this describe.
  // Why? So each test starts from a fresh loaded page without repeating goto in every test.
  test.beforeEach(async ({ page }) => {
    // Open TodoMVC before each example below
    await page.goto('/todomvc');
  });

  // Example 1: find an input using the grey hint text inside the box (placeholder)
  test('getByPlaceholder finds the new todo box', async ({ page }) => {
    // Build a locator for the input whose placeholder is "What needs to be done?"
    // This does not type yet — it only points to the element
    const input = page.getByPlaceholder('What needs to be done?');

    // Prove that locator actually found a visible element
    await expect(input).toBeVisible();
  });

  // Example 2: getByRole = find controls the way screen readers / accessibility tree see them
  test('getByRole finds interactive controls by accessibility role', async ({ page }) => {
    // Type text into the new-todo box using placeholder locator + fill()
    await page.getByPlaceholder('What needs to be done?').fill('Buy milk');

    // Press Enter key to submit the todo (TodoMVC creates the item on Enter)
    await page.getByPlaceholder('What needs to be done?').press('Enter');

    // Prefer getByTestId('todo-item') for todo rows.
    // Reason: the page also has other listitem roles in the footer (All / Active / Completed),
    // so a bare getByRole('listitem') would match too many elements (strict mode error).
    await expect(page.getByTestId('todo-item')).toContainText('Buy milk');

    // getByRole('textbox', { name: '...' }) finds the input by role + accessible name
    await expect(page.getByRole('textbox', { name: 'What needs to be done?' })).toBeVisible();
  });

  // Example 3: getByText finds elements by the text a human can read on screen
  test('getByText finds visible text the user can read', async ({ page }) => {
    // Type a todo title
    await page.getByPlaceholder('What needs to be done?').fill('Walk dog');

    // Submit with Enter
    await page.getByPlaceholder('What needs to be done?').press('Enter');

    // Now search the page for the visible text "Walk dog" and assert it is shown
    await expect(page.getByText('Walk dog')).toBeVisible();
  });

  // Example 4: filter() narrows many matches down to the one you care about
  test('locator.filter narrows a list to one matching item', async ({ page }) => {
    // Keep the input locator in a variable so we can reuse it (cleaner than repeating)
    const input = page.getByPlaceholder('What needs to be done?');

    // Create first todo
    await input.fill('Alpha task');
    await input.press('Enter');

    // Create second todo
    await input.fill('Beta task');
    await input.press('Enter');

    // Start from ALL todo items, then keep only the one whose text includes "Beta task"
    // filter({ hasText: '...' }) is the common "find this row in a table/list" pattern
    const betaItem = page.getByTestId('todo-item').filter({ hasText: 'Beta task' });

    // Exactly one row should match
    await expect(betaItem).toHaveCount(1);

    // And that row should contain the expected text
    await expect(betaItem).toContainText('Beta task');
  });
});
