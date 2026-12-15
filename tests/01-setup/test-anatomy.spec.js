/**
 * CONCEPT: Anatomy of a Playwright test file
 * ------------------------------------------
 * WHY written like this?
 * - `test.describe` groups related examples (like a chapter in a book).
 * - Multiple `test(...)` blocks in one file keep related ideas together.
 * - Clear test titles become your living documentation in the HTML report.
 *
 * WHEN?
 * - Use describe for one concept area (example: "adding todos").
 *
 * AVOID:
 * - One giant test that does 20 unrelated things — hard to debug when it fails.
 *
 * REAL-LIFE: One describe = one feature area; each test = one behavior.
 */

// Import Playwright's test runner helpers:
 // test   → create tests and groups (describe)
 // expect → make assertions (checks)
const { test, expect } = require('@playwright/test');

// Create a GROUP of related tests.
 // Think of describe as a folder title in the report: all tests inside belong to one topic.
 // The callback function () => { ... } holds the individual test() blocks for this group.
test.describe('TodoMVC — basic page anatomy', () => {
  // First test inside the group.
  // Title explains the behavior we are proving: the new-todo box is ready to type into.
  // { page } gives this test its own clean browser tab.
  test('new-todo input is ready for typing', async ({ page }) => {
    // Open the TodoMVC demo page (baseURL + '/todomvc')
    await page.goto('/todomvc');

    // Store a locator in a variable named newTodo.
    // getByPlaceholder finds an input whose placeholder text matches the string.
    // IMPORTANT: this line does NOT click or type yet — it only remembers HOW to find the element.
    const newTodo = page.getByPlaceholder('What needs to be done?');

    // Check that the user can type into this field (not disabled / not read-only)
    await expect(newTodo).toBeEditable();

    // Check that the field currently has no text inside it
    await expect(newTodo).toBeEmpty();
  });

  // Second test inside the same describe group.
  // Separate test = if this fails, the first test can still pass (easier debugging).
  test('page URL contains todomvc path', async ({ page }) => {
    // Navigate to the demo app again for this independent test
    await page.goto('/todomvc');

    // Verify the address bar URL contains "todomvc" (case-insensitive because of /i)
    await expect(page).toHaveURL(/todomvc/i);
  });
});
