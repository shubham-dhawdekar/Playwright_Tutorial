/**
 * CONCEPT: API testing with Playwright request fixture
 * ----------------------------------------------------
 * WHY use Playwright for API too?
 * - Same runner/reports as UI tests.
 * - Easy API+UI hybrid: create data via API, assert in UI (faster setup).
 *
 * KEY FIXTURE:
 * - request → APIRequestContext (HTTP client built into Playwright Test)
 *
 * NOTE: We use https://jsonplaceholder.typicode.com — a free public fake API for learning.
 */

 // Import Playwright Test helpers
const { test, expect } = require('@playwright/test');

 // GET request and assert status + JSON body shape
test('GET returns a post with expected fields', async ({ request }) => {
  // request.get sends an HTTP GET without opening a browser
  const response = await request.get('https://jsonplaceholder.typicode.com/posts/1');

  // status code should be 200 OK
  expect(response.status()).toBe(200);

  // Parse JSON body into a JavaScript object
  const body = await response.json();

  // Spot-check important fields exist
  expect(body.id).toBe(1);
  expect(body).toHaveProperty('title');
  expect(body).toHaveProperty('body');
});

 // POST request creates a resource (fake API echoes it back)
test('POST creates a resource and returns 201', async ({ request }) => {
  // request.post sends HTTP POST with a JSON body
  const response = await request.post('https://jsonplaceholder.typicode.com/posts', {
    data: {
      title: 'Playwright API lesson',
      body: 'Created from request fixture',
      userId: 1,
    },
  });

  // jsonplaceholder typically returns 201 Created
  expect(response.status()).toBe(201);

  // Read returned JSON
  const body = await response.json();

  // Echoed title should match what we sent
  expect(body.title).toBe('Playwright API lesson');
});

 // Hybrid idea: API call first, then a tiny UI check (pattern demo)
test('API+UI hybrid pattern (API assert then open UI)', async ({ request, page }) => {
  // Fast data/precondition via API
  const response = await request.get('https://jsonplaceholder.typicode.com/users/1');
  expect(response.ok()).toBeTruthy();
  const user = await response.json();

  // Then open a UI (here TodoMVC is unrelated — focus is the pattern: API then UI)
  await page.goto('/todomvc');
  await expect(page.getByPlaceholder('What needs to be done?')).toBeVisible();

  // Prove we actually got API data (username string length)
  expect(user.username.length).toBeGreaterThan(0);
});
