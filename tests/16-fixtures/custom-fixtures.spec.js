/**
 * CONCEPT: Custom fixtures — reusable ready-made objects for tests
 * ----------------------------------------------------------------
 * WHY?
 * - Built-in fixtures: page, context, browser, request, etc.
 * - Custom fixtures let YOU inject helpers (logged-in page, API client, test data).
 *
 * PATTERN:
 * - const base = require('@playwright/test')
 * - const test = base.test.extend({ myFixture: async ({}, use) => { ... await use(value) } })
 *
 * REAL-LIFE: todoPage fixture, adminPage fixture, dbClient fixture.
 */

 // Import the base test object so we can extend it
const base = require('@playwright/test');

 // Create a customized test that adds a fixture named todoInput
 // extend({ ... }) = "add extra things Playwright can inject into my tests"
const test = base.test.extend({
  // Fixture name: todoInput
  // It depends on built-in { page }
  // use(value) hands that value to the test function
  todoInput: async ({ page }, use) => {
    // Open the app as part of fixture setup (runs before the test body)
    await page.goto('/todomvc');

    // Build the locator we want to inject
    const input = page.getByPlaceholder('What needs to be done?');

    // Give the test access to `todoInput`
    await use(input);

    // Code after use() is teardown (runs after the test) — optional cleanup can go here
  },
});

 // Use expect from the same package (via base)
const { expect } = base;

 // This test asks for { todoInput } — Playwright runs our fixture first, then this body
test('custom fixture provides a ready new-todo input', async ({ todoInput }) => {
  // todoInput is already on /todomvc because the fixture navigated for us
  await expect(todoInput).toBeVisible();

  // Use the injected locator normally
  await todoInput.fill('Created with custom fixture');
  await todoInput.press('Enter');

  // Assert through page from... wait, we only asked for todoInput.
  // We can also ask for page together:
});

 // Same fixture + page together
test('custom fixture plus page fixture together', async ({ page, todoInput }) => {
  await todoInput.fill('Fixture + page together');
  await todoInput.press('Enter');
  await expect(page.getByText('Fixture + page together')).toBeVisible();
});
