/**
 * CONCEPT: Network intercept / mock with page.route
 * -------------------------------------------------
 * WHY?
 * - Make UI tests stable when backend is slow/down.
 * - Force error responses to test UI error handling.
 * - Spy on requests (analytics, API calls) without a real server.
 *
 * KEY API:
 * - page.route(urlPattern, handler) → intercept matching requests
 * - route.fulfill(...) → return fake response
 * - route.continue() → let real request go through
 *
 * REAL-LIFE: Mock payment API, force 500 error banner, stub feature flags.
 */

 // Import Playwright Test helpers
const { test, expect } = require('@playwright/test');

 // Mock a network call and fulfill with fake JSON
test('mock a GET API and fulfill with fake data', async ({ page }) => {
  // Intercept any request whose URL contains this fake path
  await page.route('**/fake-api/todos', async (route) => {
    // Fulfill means: do NOT call the real server; return this response instead
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify([{ id: 1, title: 'Mocked todo from route' }]),
    });
  });

  // Need a real http(s) page origin so browser fetch() can use an absolute URL
  await page.goto('https://example.com');

  // page.evaluate runs JavaScript inside the browser tab
  // Use a full URL (relative '/fake-api/...' fails on some pages / about:blank)
  const data = await page.evaluate(async () => {
    const response = await fetch('https://example.com/fake-api/todos');
    return response.json();
  });

  // Our mock body should be what fetch received
  expect(data[0].title).toBe('Mocked todo from route');
});

 // Abort a request (simulate network failure)
test('abort a request to simulate network failure', async ({ page }) => {
  // Abort every image request (example of blocking a resource type)
  await page.route('**/*.{png,jpg,jpeg,gif,svg,webp}', (route) => route.abort());

  // Page can still load HTML even if images are aborted
  await page.goto('/todomvc');

  // App shell still works
  await expect(page.getByPlaceholder('What needs to be done?')).toBeVisible();
});

 // Listen to responses (spy) without mocking
test('wait for a response event while navigating', async ({ page }) => {
  // Start waiting for any response from the demo host before navigation
  const responsePromise = page.waitForResponse((response) =>
    response.url().includes('demo.playwright.dev') && response.status() === 200
  );

  // Trigger navigation that causes network traffic
  await page.goto('/todomvc');

  // Await the matched response
  const response = await responsePromise;

  // Prove we observed a successful response
  expect(response.ok()).toBeTruthy();
});
