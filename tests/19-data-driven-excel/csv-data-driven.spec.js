/**
 * CONCEPT: Data-driven tests (Excel/CSV rows drive many cases)
 * -----------------------------------------------------------
 * WHY?
 * - Business gives a spreadsheet of examples; automation reads rows.
 * - One test logic × many inputs = less duplicated code.
 *
 * PATTERN:
 * - Read rows from CSV/Excel
 * - for each row → test(`... ${row.title}`, async () => { ... })
 *
 * Salesforce/ERP teams use this heavily for form field matrices.
 */

 // Import Playwright Test helpers
const { test, expect } = require('@playwright/test');

 // Import CSV reader helper (same idea as Excel readers at work)
const { readTodoCsv } = require('../../framework/helpers/excelData');

 // Import POM so the test stays clean
const { TodoPage } = require('../../framework/pages/TodoPage');

 // Load all rows once when the file is loaded
const rows = readTodoCsv('todos.csv');

 // Create one Playwright test per CSV row
for (const row of rows) {
  // Title includes the data so reports show which row failed
  test(`data-driven todo: ${row.title}`, async ({ page }) => {
    const todoPage = new TodoPage(page);
    await todoPage.open();

    // Use title column from spreadsheet/CSV
    await todoPage.addTodo(row.title);
    await expect(todoPage.todoItem(row.title)).toBeVisible();

    // Optional column: shouldComplete = yes/no
    if (row.shouldComplete.toLowerCase() === 'yes') {
      await todoPage.completeTodo(row.title);
      await expect(todoPage.todoItem(row.title)).toHaveClass(/completed/);
    } else {
      await expect(todoPage.todoItem(row.title)).not.toHaveClass(/completed/);
    }
  });
}
