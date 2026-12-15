/**
 * CONCEPT: Frames / iframes — a page inside a page
 * -----------------------------------------------
 * WHY special handling?
 * - Normal page.getByRole(...) does NOT see inside an iframe automatically.
 * - You must enter the frame first with frameLocator() (recommended) or frame().
 *
 * WHEN?
 * - Payment widgets, rich text editors, embedded forms, Salesforce-like embeds.
 *
 * AVOID:
 * - Using page.locator on iframe content without switching into the frame.
 */

 // Import test + expect from Playwright Test
const { test, expect } = require('@playwright/test');

 // Demo site: the-internet has a TinyMCE editor inside an iframe
test('frameLocator reaches elements inside an iframe', async ({ page }) => {
  // Open a page that contains an iframe (override baseURL by using full URL)
  await page.goto('https://the-internet.herokuapp.com/iframe');

  // frameLocator('#mce_0_ifr') = "treat this iframe as a mini-page I can search inside"
  // #mce_0_ifr is the iframe's id on this demo site
  const editorFrame = page.frameLocator('#mce_0_ifr');

  // Inside the iframe, find the editable body of the rich text editor
  const editorBody = editorFrame.locator('body');

  // Click inside the editor so it is focused
  await editorBody.click();

  // Select all existing text (Ctrl+A) then type new text
  await page.keyboard.press('Control+A');
  await page.keyboard.type('Typed inside iframe via frameLocator');

  // Assert the iframe body now contains our text
  await expect(editorBody).toContainText('Typed inside iframe via frameLocator');
});

 // Same idea: locate iframe first, then interact only within that scope
test('nested search stays scoped to the frame', async ({ page }) => {
  // Open iframe demo again
  await page.goto('https://the-internet.herokuapp.com/iframe');

  // Chain: page → frame → element inside frame
  const bodyInFrame = page.frameLocator('iframe').locator('#tinymce');

  // Clear and type using fill on the contenteditable area when possible
  await bodyInFrame.click();
  await page.keyboard.press('Control+A');
  await page.keyboard.type('Scoped frame text');

  // Verify text inside the frame only
  await expect(bodyInFrame).toContainText('Scoped frame text');
});
