/**
 * CONCEPT: JavaScript dialogs (alert / confirm / prompt)
 * ------------------------------------------------------
 * WHY listen first?
 * - Browser dialogs block the page until accepted/dismissed.
 * - You must register page.on('dialog') OR page.waitForEvent('dialog') before the action that opens it.
 *
 * TYPES:
 * - alert   → message + OK
 * - confirm → message + OK/Cancel
 * - prompt  → message + text input + OK/Cancel
 *
 * REAL-LIFE: "Are you sure you want to delete?" confirm boxes (older apps).
 */

 // Import test + expect
const { test, expect } = require('@playwright/test');

 // Handle a simple alert (OK only)
test('accept an alert dialog', async ({ page }) => {
  // Open JS alerts practice page
  await page.goto('https://the-internet.herokuapp.com/javascript_alerts');

  // Prepare to catch the next dialog event BEFORE clicking
  page.once('dialog', async (dialog) => {
    // dialog.type() should be 'alert' here
    expect(dialog.type()).toBe('alert');

    // dialog.message() is the text shown in the popup
    expect(dialog.message()).toBe('I am a JS Alert');

    // accept() clicks OK
    await dialog.accept();
  });

  // This click opens the alert
  await page.getByRole('button', { name: 'Click for JS Alert' }).click();

  // Page shows a result line after handling the alert
  await expect(page.locator('#result')).toHaveText('You successfully clicked an alert');
});

 // Handle confirm: accept = OK, dismiss = Cancel
test('dismiss a confirm dialog (click Cancel)', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/javascript_alerts');

  // Catch confirm and click Cancel via dismiss()
  page.once('dialog', async (dialog) => {
    expect(dialog.type()).toBe('confirm');
    await dialog.dismiss();
  });

  await page.getByRole('button', { name: 'Click for JS Confirm' }).click();

  // Site reports that Cancel was chosen
  await expect(page.locator('#result')).toHaveText('You clicked: Cancel');
});

 // Handle prompt: accept('text') sends the typed value
test('accept a prompt dialog with typed text', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/javascript_alerts');

  page.once('dialog', async (dialog) => {
    expect(dialog.type()).toBe('prompt');
    // accept('hello') = type hello into the prompt and press OK
    await dialog.accept('Playwright rocks');
  });

  await page.getByRole('button', { name: 'Click for JS Prompt' }).click();

  // Result should include the text we accepted into the prompt
  await expect(page.locator('#result')).toHaveText('You entered: Playwright rocks');
});
