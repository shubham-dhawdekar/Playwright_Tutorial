/**
 * CONCEPT: Browser vs BrowserContext vs Page (the 3 layers)
 * ---------------------------------------------------------
 * WHY know this?
 * - Browser  = the whole Chrome/Firefox/WebKit process.
 * - Context  = like one clean user profile (cookies, storage isolated).
 * - Page     = one tab/window inside that profile.
 *
 * WHY Playwright gives you `{ page }` by default?
 * - Framework auto-creates: browser → context → page for each test.
 * - Tests stay isolated: Test A cookies never leak into Test B.
 *
 * WHEN to create your own context?
 * - Multi-user scenarios (Admin + Customer in one test).
 * - Different permissions, geolocation, or storage per user.
 *
 * AVOID:
 * - Sharing one page across many tests — causes flaky cross-test pollution.
 *
 * REAL-LIFE: Banking app — User A and User B must never share the same session.
 */

 // Bring in test (to declare cases) and expect (to assert results) from Playwright Test
const { test, expect } = require('@playwright/test');

 // This test uses the default page fixture.
 // Playwright already created: browser → context → page for you behind the scenes.
test('default fixture page is an isolated tab ready to use', async ({ page }) => {
  // Open TodoMVC in that ready-made tab
  await page.goto('/todomvc');

  // Confirm the main input is visible — proves the page loaded correctly
  await expect(page.getByPlaceholder('What needs to be done?')).toBeVisible();
});

 // This test asks for { browser } instead of { page }.
 // browser = the whole browser process, so WE can create multiple isolated user profiles (contexts).
test('two contexts = two users who do not share cookies/storage', async ({ browser }) => {
  // Create Context #1 = like opening Chrome with a brand-new clean user profile named "Admin"
  const adminContext = await browser.newContext();

  // Create Context #2 = another completely separate clean profile named "Customer"
  // Cookies, localStorage, and session from Admin will NOT appear here
  const customerContext = await browser.newContext();

  // Open a new tab inside the Admin profile
  const adminPage = await adminContext.newPage();

  // Open a new tab inside the Customer profile
  const customerPage = await customerContext.newPage();

  // Admin goes to the app
  await adminPage.goto('/todomvc');

  // Customer goes to the SAME app URL, but in a different isolated session
  await customerPage.goto('/todomvc');

  // Admin types a todo that should exist ONLY in Admin's browser storage
  await adminPage.getByPlaceholder('What needs to be done?').fill('Admin secret task');

  // Admin presses Enter to save that todo into Admin's page only
  await adminPage.getByPlaceholder('What needs to be done?').press('Enter');

  // Prove Admin can see the secret task
  await expect(adminPage.getByText('Admin secret task')).toBeVisible();

  // Prove Customer does NOT see Admin's task (isolation works)
  // toHaveCount(0) means: find zero matching elements
  await expect(customerPage.getByText('Admin secret task')).toHaveCount(0);

  // Always close contexts you created manually to free memory
  await adminContext.close();
  await customerContext.close();
});

 // This test asks for { context } = the single user profile Playwright made for this test.
 // We will open two tabs that SHARE the same cookies/storage (same user, two tabs).
test('one context can open multiple pages (tabs)', async ({ context }) => {
  // Open tab number 1 inside this shared context
  const tab1 = await context.newPage();

  // Open tab number 2 inside the SAME context (same "user")
  const tab2 = await context.newPage();

  // Navigate first tab
  await tab1.goto('/todomvc');

  // Navigate second tab
  await tab2.goto('/todomvc');

  // Both tabs should be on TodoMVC
  await expect(tab1).toHaveURL(/todomvc/i);
  await expect(tab2).toHaveURL(/todomvc/i);

  // Close tabs when finished (good hygiene in longer suites)
  await tab1.close();
  await tab2.close();
});
