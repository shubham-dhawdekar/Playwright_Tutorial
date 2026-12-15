/**
 * CONCEPT: Excel / spreadsheet-style data helper (lightweight CSV version)
 * ----------------------------------------------------------------------
 * WHY CSV here instead of real .xlsx?
 * - Zero extra packages, works everywhere, easy to read in Git.
 * - Same DATA-DRIVEN idea used with Excel in industry (rows → tests).
 *
 * INDUSTRY NOTE:
 * - Many teams use Excel via packages like xlsx / exceljs.
 * - Pattern is identical: read rows → each row becomes test input.
 */

 // Node fs = read files from disk
const fs = require('fs');
 // Node path = build safe file paths
const path = require('path');

 // Read a simple CSV with header row: title,shouldComplete
 // Returns an array of objects: [{ title: '...', shouldComplete: 'yes' }, ...]
function readTodoCsv(relativePathFromFrameworkData) {
  // Build absolute path to framework/data/...
  const fullPath = path.join(__dirname, '..', 'data', relativePathFromFrameworkData);

  // Read file as UTF-8 text
  const raw = fs.readFileSync(fullPath, 'utf8').trim();

  // Split into lines (Windows \r\n or Unix \n)
  const lines = raw.split(/\r?\n/);

  // First line = column names
  const headers = lines[0].split(',');

  // Remaining lines = data rows
  return lines.slice(1).map((line) => {
    const cols = line.split(',');
    const row = {};
    headers.forEach((header, index) => {
      row[header.trim()] = (cols[index] || '').trim();
    });
    return row;
  });
}

module.exports = { readTodoCsv };
