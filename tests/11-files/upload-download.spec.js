/**
 * CONCEPT: File upload and download
 * ---------------------------------
 * UPLOAD:
 * - Use locator.setInputFiles('path/to/file') on <input type="file">.
 * - You usually do NOT click the OS file picker dialog.
 *
 * DOWNLOAD:
 * - Listen for download event, then save the file with download.saveAs().
 *
 * REAL-LIFE: Import CSV, upload resume, download invoice PDF.
 */

 // Node path helper so file paths work on Windows/Mac/Linux
const path = require('path');

 // Import Playwright Test helpers
const { test, expect } = require('@playwright/test');

 // Absolute path to our sample file sitting in this folder's fixtures/
const sampleFile = path.join(__dirname, 'fixtures', 'sample-upload.txt');

 // Upload a local file into an <input type="file">
test('upload a file with setInputFiles', async ({ page }) => {
  // Open upload demo page
  await page.goto('https://the-internet.herokuapp.com/upload');

  // Locate the file input and attach our sample file (no OS dialog needed)
  await page.locator('#file-upload').setInputFiles(sampleFile);

  // Click the Upload button
  await page.locator('#file-submit').click();

  // Page should show that upload finished
  await expect(page.getByRole('heading', { name: 'File Uploaded!' })).toBeVisible();

  // Uploaded file name should appear
  await expect(page.locator('#uploaded-files')).toContainText('sample-upload.txt');
});

 // Download a file and verify it was received
test('download a file and save it locally', async ({ page }) => {
  // Open a page that has a download link
  await page.goto('https://the-internet.herokuapp.com/download');

  // Prefer a concrete file link under the download list (avoid nav links)
  const fileLink = page.locator('.example a').first();
  await expect(fileLink).toBeVisible();

  // Start waiting for a download BEFORE clicking the link
  const downloadPromise = page.waitForEvent('download');

  // Click that file link to start the download
  await fileLink.click();

  // Resolve the download object
  const download = await downloadPromise;

  // Suggested filename from the server/browser
  const suggested = download.suggestedFilename();

  // Save into test-results so it stays out of source control noise
  const savePath = path.join(__dirname, '..', '..', 'test-results', 'downloads', suggested);
  await download.saveAs(savePath);

  // Basic proof: suggested name is a non-empty string
  expect(suggested.length).toBeGreaterThan(0);
});
