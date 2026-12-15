/**
 * CONCEPT: Assertions with expect — Playwright waits for you
 * ----------------------------------------------------------
 * WHY special?
 * - Web assertions auto-retry until timeout (element appears late? expect keeps checking).
 * - This removes most "element not found yet" flakes from manual waits.
 *
 * Common families:
 * - Visibility: toBeVisible / toBeHidden
 * - Text/value: toHaveText / toContainText / toHaveValue
 * - State: toBeChecked / toBeEnabled / toHaveClass / toHaveCount
 * - Page: toHaveURL / toHaveTitle
 *
 * WHEN soft assertions?
 * - Collect multiple failures in one test without stopping at the first (rare; use carefully).
 *
 * AVOID:
 * - Asserting implementation details (random generated CSS class hashes) unless needed.
 *
 * REAL-LIFE: After submit, assert success message + URL + form cleared.
 */

 // Import Playwright's test function and expect assertions
const { test, expect } = require('@playwright/test');

 // Group assertion examples under one describe title in the report
test.describe('Expect assertions on TodoMVC', () => {
  // Prepare a clean page before each assertion example
  test.beforeEach(async ({ page }) => {
    // Navigate to TodoMVC (uses baseURL from config)
    await page.goto('/todomvc');
  });

  // ASSERT: toHaveCount + toBeVisible
  test('toBeVisible and toHaveCount for empty then filled list', async ({ page }) => {
    // At start there should be ZERO todo rows.
    // We use getByTestId('todo-item') on purpose because footer links are also listitems.
    await expect(page.getByTestId('todo-item')).toHaveCount(0);

    // Locate the new todo input
    const input = page.getByPlaceholder('What needs to be done?');

    // Type a todo
    await input.fill('Assert me');

    // Submit it
    await input.press('Enter');

    // Now exactly ONE todo row should exist
    await expect(page.getByTestId('todo-item')).toHaveCount(1);

    // And the text we created should be visible to the user
    await expect(page.getByText('Assert me')).toBeVisible();
  });

  // ASSERT: toHaveText = exact full text match (stricter than toContainText)
  test('toHaveText checks exact text on the todo title', async ({ page }) => {
    // Locate input
    const input = page.getByPlaceholder('What needs to be done?');

    // Create a todo with a known exact title
    await input.fill('Exact title');
    await input.press('Enter');

    // toHaveText('Exact title') fails if there is extra/missing text
    await expect(page.getByTestId('todo-title')).toHaveText('Exact title');
  });

  // ASSERT: toBeChecked / not.toBeChecked for checkbox state
  test('toBeChecked verifies checkbox state', async ({ page }) => {
    // Locate input
    const input = page.getByPlaceholder('What needs to be done?');

    // Create a todo
    await input.fill('Check state');
    await input.press('Enter');

    // From the matching todo row, get its checkbox control
    const checkbox = page.getByTestId('todo-item').filter({ hasText: 'Check state' }).getByRole('checkbox');

    // Fresh todos start unchecked — .not flips the assertion to the opposite
    await expect(checkbox).not.toBeChecked();

    // Tick the checkbox
    await checkbox.check();

    // Now it must be checked
    await expect(checkbox).toBeChecked();
  });

  // ASSERT: page-level checks (URL and document title)
  test('toHaveURL and toHaveTitle assert page-level outcomes', async ({ page }) => {
    // Address bar should contain "todomvc" (regex, case-insensitive)
    await expect(page).toHaveURL(/todomvc/i);

    // Browser tab title should contain "TodoMVC"
    await expect(page).toHaveTitle(/TodoMVC/i);
  });

  // ASSERT: expect.soft keeps going after a soft failure (collect multiple issues)
  test('soft assertions collect more than one failure before ending', async ({ page }) => {
    // Locate input
    const input = page.getByPlaceholder('What needs to be done?');

    // Create a todo for soft checks
    await input.fill('Soft assert item');
    await input.press('Enter');

    // Soft check #1: text visible
    // If this failed, the test would CONTINUE to the next soft/hard checks
    await expect.soft(page.getByText('Soft assert item')).toBeVisible();

    // Soft check #2: exactly one todo item exists
    await expect.soft(page.getByTestId('todo-item')).toHaveCount(1);

    // Hard check (normal expect): input should be empty after submit
    // A failing hard expect stops the test at this line
    await expect(page.getByPlaceholder('What needs to be done?')).toBeEmpty();
  });
});
