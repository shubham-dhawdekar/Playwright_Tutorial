/**
 * CONCEPT: Industry scenario — iframe-heavy application
 * -----------------------------------------------------
 * WHY practice this?
 * - Banking widgets, CMS editors, some CRM embeds put critical UI in iframes.
 * - Locators must go through frameLocator first.
 *
 * LAYMAN FLOW:
 * 1) Find the iframe
 * 2) Search only inside that iframe
 * 3) Assert inside that iframe
 */

 // Import Playwright Test helpers
const { test, expect } = require('@playwright/test');

test('iframe-heavy: edit content inside nested editor frame', async ({ page }) => {
  // App page that hosts an editor iframe
  await page.goto('https://the-internet.herokuapp.com/iframe');

  // Enter the iframe (critical step teams forget)
  const frame = page.frameLocator('#mce_0_ifr');

  // Work only inside the frame
  const body = frame.locator('body');
  await body.click();
  await page.keyboard.press('Control+A');
  await page.keyboard.type('Industry iframe scenario text');

  // Assert inside the same frame scope
  await expect(body).toContainText('Industry iframe scenario text');
});
