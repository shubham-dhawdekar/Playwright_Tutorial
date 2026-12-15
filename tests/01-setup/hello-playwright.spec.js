/**
 * CONCEPT: Your first Playwright test — the shape every test follows
 * ------------------------------------------------------------------
 * WHY written like this?
 * - `test('name', async ({ page }) => { ... })` is the Playwright Test unit.
 * - `{ page }` is a ready-made browser tab fixture — you do NOT open Chrome yourself.
 * - `async/await` is required because browser work is asynchronous (takes time).
 *
 * WHEN to use this pattern?
 * - Every UI test starts this way. Learn this shape once; reuse forever.
 *
 * AVOID:
 * - Writing Selenium-style "driver = new ChromeDriver()" — Playwright gives you `page`.
 * - Forgetting `await` before Playwright calls (then timing bugs appear).
 *
 * REAL-LIFE: Smoke test — "can we open the app home page?"
 */

// Pull two tools from the Playwright Test package into this file:
// - test   → function used to DECLARE a test case
 // - expect → function used to CHECK / ASSERT that something is true
// require('@playwright/test') means: "load the Playwright Test library from node_modules"
// The curly braces { test, expect } means: "take only these two named exports from that library"
const { test, expect } = require('@playwright/test');

// Start a new test case.
// First argument = human-readable title (shows in reports / UI Mode).
// Second argument = async function that contains the real steps.
// { page } = Playwright injects a fresh browser tab for THIS test only (called a fixture).
// async = this function can pause and wait for browser work to finish using await.
test('opens TodoMVC demo and shows the main heading area', async ({ page }) => {
  // Tell the browser tab to open a URL.
  // '/todomvc' is relative — Playwright joins it with baseURL from playwright.config.js
  // so the full address becomes https://demo.playwright.dev/todomvc
  // await = wait until navigation finishes before going to the next line
  await page.goto('/todomvc');

  // Assertion chain broken into plain English:
  // 1) page.getByRole('textbox', { name: '...' }) → find the text box by its accessibility role + name
  // 2) expect(...) → start a check on that element
  // 3) .toBeVisible() → pass only if that text box is visible on screen
  // Playwright will retry this check automatically for a short time (auto-wait)
  await expect(page.getByRole('textbox', { name: 'What needs to be done?' })).toBeVisible();

  // Check the browser tab title (the text shown on the browser tab itself).
  // /TodoMVC/i is a regular expression: "contains TodoMVC", and the i means ignore uppercase/lowercase
  await expect(page).toHaveTitle(/TodoMVC/i);
});
