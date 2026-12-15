/**
 * Deep Playwright Word textbook generator.
 * Every topic chapter follows:
 *   1) Introduction   2) When to use   3) How to use
 *   4) Code + line explanation   5) Mistakes to avoid
 *   6) Practice in this repo
 *
 * Run: npm run textbook
 * Output: docs/Playwright_Complete_Textbook.docx
 */

const fs = require('fs');
const path = require('path');
const {
  Document, Packer, Paragraph, TextRun, HeadingLevel,
  Table, TableRow, TableCell, WidthType, BorderStyle, ShadingType, PageBreak,
} = require('docx');

const OUT_PRIMARY = path.join(__dirname, '..', 'docs', 'Playwright_Complete_Textbook.docx');
const OUT_FALLBACK = path.join(__dirname, '..', 'docs', 'Playwright_Complete_Textbook_DEEP.docx');

const H1 = (t) => new Paragraph({ text: t, heading: HeadingLevel.HEADING_1, spacing: { before: 360, after: 180 } });
const H2 = (t) => new Paragraph({ text: t, heading: HeadingLevel.HEADING_2, spacing: { before: 260, after: 120 } });
const H3 = (t) => new Paragraph({ text: t, heading: HeadingLevel.HEADING_3, spacing: { before: 180, after: 90 } });
const p = (t) => new Paragraph({ spacing: { after: 120, line: 276 }, children: [new TextRun({ text: t, size: 22 })] });
const b = (t) => new Paragraph({ spacing: { after: 80 }, bullet: { level: 0 }, children: [new TextRun({ text: t, size: 22 })] });
const code = (t) => new Paragraph({
  spacing: { after: 50 },
  shading: { type: ShadingType.CLEAR, fill: 'F1F5F9' },
  children: [new TextRun({ text: t, font: 'Consolas', size: 17 })],
});
const pb = () => new Paragraph({ children: [new PageBreak()] });

function box(fill, color, title, body) {
  return [
    new Paragraph({
      spacing: { before: 140, after: 40 },
      shading: { type: ShadingType.CLEAR, fill },
      children: [new TextRun({ text: title, bold: true, size: 21, color })],
    }),
    new Paragraph({
      spacing: { after: 140 },
      shading: { type: ShadingType.CLEAR, fill },
      children: [new TextRun({ text: body, size: 20 })],
    }),
  ];
}
const tip = (t, body) => box('DCFCE7', '166534', '✓ ' + t, body);
const warn = (t, body) => box('FEF3C7', '92400E', '⚠ ' + t, body);
const note = (t, body) => box('E0E7FF', '3730A3', '▶ ' + t, body);

function table(headers, rows) {
  const w = Math.floor(9000 / headers.length);
  const border = { style: BorderStyle.SINGLE, size: 4, color: 'CBD5E1' };
  const borders = { top: border, bottom: border, left: border, right: border };
  const header = new TableRow({
    children: headers.map((h) => new TableCell({
      width: { size: w, type: WidthType.DXA },
      shading: { type: ShadingType.CLEAR, fill: '0F172A' },
      borders,
      children: [new Paragraph({ children: [new TextRun({ text: h, bold: true, size: 17, color: 'FFFFFF' })] })],
    })),
  });
  const body = rows.map((r, i) => new TableRow({
    children: r.map((c) => new TableCell({
      width: { size: w, type: WidthType.DXA },
      shading: { type: ShadingType.CLEAR, fill: i % 2 ? 'F8FAFC' : 'FFFFFF' },
      borders,
      children: [new Paragraph({ children: [new TextRun({ text: String(c), size: 17 })] })],
    })),
  }));
  return new Table({ width: { size: 9000, type: WidthType.DXA }, rows: [header, ...body] });
}

/** Standard deep chapter builder */
function chapter({ title, intro, when, howSteps, codeLines, lineExplain, mistakes, practice, tryIt }) {
  const out = [H1(title), H2('1. Introduction'), ...intro.map(p)];
  out.push(H2('2. When to use'));
  when.forEach((x) => out.push(b(x)));
  out.push(H2('3. How to use (step by step)'));
  howSteps.forEach((x, i) => out.push(b(`${i + 1}. ${x}`)));
  out.push(H2('4. Code example'));
  codeLines.forEach((line) => out.push(code(line)));
  out.push(H2('5. Detailed code explanation (line by line)'));
  lineExplain.forEach((x) => out.push(b(x)));
  out.push(H2('6. Mistakes to avoid'));
  mistakes.forEach((x) => out.push(b(x)));
  out.push(H2('7. Practice in this repo'));
  out.push(p(practice));
  if (tryIt) {
    out.push(H2('8. Try it yourself'));
    out.push(p(tryIt));
  }
  out.push(pb());
  return out;
}

const children = [];

// ===================== COVER =====================
children.push(
  new Paragraph({
    spacing: { after: 200 },
    children: [new TextRun({ text: 'Playwright + JavaScript', bold: true, size: 48, color: '0F172A' })],
  }),
  new Paragraph({
    spacing: { after: 200 },
    children: [new TextRun({ text: 'Complete Deep Textbook (Beginner → Industry)', size: 28, color: '334155' })],
  }),
  p('This book is written for someone who may be new to automation. Every chapter uses the same learning pattern: Introduction → When to use → How to use → Code → Line-by-line explanation → Mistakes to avoid → Practice file in this folder.'),
  p('Companion materials: SETUP_GUIDE.md | docs/PLAYWRIGHT_MCP_GUIDE.md | docs/Playwright_Complete_Textbook.html | tests/**/*.spec.js (comments above every code line).'),
  p('Demo apps: https://demo.playwright.dev/todomvc and https://the-internet.herokuapp.com'),
  ...tip('How to study', 'Read one chapter, open the practice file, run it headed, then break one assertion on purpose and read the error message.'),
  pb(),
);

children.push(
  H1('Study map — what each chapter teaches'),
  table(
    ['Ch', 'Topic', 'Practice folder'],
    [
      ['1', 'What is Playwright', 'README / SETUP_GUIDE'],
      ['2', 'First-time setup', 'SETUP_GUIDE.md'],
      ['3', 'Test anatomy', 'tests/01-setup'],
      ['4', 'Browser / Context / Page', 'tests/02-browsers-context-page'],
      ['5', 'Locators', 'tests/03-locators'],
      ['6', 'Actions', 'tests/04-actions'],
      ['7', 'Assertions', 'tests/05-assertions'],
      ['8', 'Waits & navigation', 'tests/06-waits-navigation'],
      ['9', 'Frames / iframes', 'tests/07-frames-iframes'],
      ['10', 'Windows & tabs', 'tests/08-windows-tabs'],
      ['11', 'Dialogs', 'tests/09-dialogs'],
      ['12', 'Keyboard & mouse', 'tests/10-keyboard-mouse'],
      ['13', 'Upload & download', 'tests/11-files'],
      ['14', 'Screenshots / trace', 'tests/12-screenshots-videos'],
      ['15', 'Network mocking', 'tests/13-network'],
      ['16', 'API testing', 'tests/14-api-testing'],
      ['17', 'Auth / storageState', 'tests/15-auth-storage'],
      ['18', 'Fixtures', 'tests/16-fixtures'],
      ['19', 'Hooks', 'tests/17-hooks'],
      ['20', 'Tags / skip / fixme', 'tests/18-test-organization'],
      ['21', 'Mobile emulation', 'tests/22-mobile-emulation'],
      ['22', 'Page Object Model', 'framework/ + tests/framework-pom'],
      ['23', 'Data-driven CSV/Excel style', 'tests/19-data-driven-excel'],
      ['24', 'Industry scenarios', 'tests/20-industry-scenarios'],
      ['25', 'CI/CD', '.github/ + azure-pipelines.yml'],
      ['26', 'Playwright MCP', 'docs/PLAYWRIGHT_MCP_GUIDE.md'],
      ['27', 'Advanced appendix', 'tests/21-advanced-appendix'],
    ],
  ),
  pb(),
);

// ===================== CH 1 =====================
children.push(...chapter({
  title: 'Chapter 1 — What is Playwright?',
  intro: [
    'Playwright is a browser automation library and test runner created by Microsoft. In simple words: you write JavaScript instructions, and Playwright opens a real browser (Chromium, Firefox, or WebKit), performs clicks and typing like a human user, then checks whether the website behaved correctly.',
    'Companies use it to catch bugs automatically before customers see them. Instead of a person manually testing login every day, a Playwright test can do it in seconds and produce a clear PASS/FAIL report.',
    'Playwright Test (the package @playwright/test) gives you three big gifts: a test runner, smart locators/actions with auto-waiting, and debugging tools like HTML report and Trace Viewer.',
  ],
  when: [
    'You need reliable UI end-to-end tests for a web application.',
    'You want one tool for Chromium + Firefox + WebKit.',
    'You also want API checks in the same project (request fixture).',
    'Your team needs good failure evidence (screenshot/video/trace) for CI.',
  ],
  howSteps: [
    'Install Node.js and the Playwright Test package in a project folder.',
    'Write *.spec.js files under a tests folder.',
    'Configure browsers/baseURL in playwright.config.js.',
    'Run with npx playwright test and inspect the HTML report.',
  ],
  codeLines: [
    "const { test, expect } = require('@playwright/test');",
    "test('smoke: open app', async ({ page }) => {",
    "  await page.goto('/todomvc');",
    "  await expect(page.getByPlaceholder('What needs to be done?')).toBeVisible();",
    '});',
  ],
  lineExplain: [
    'Line 1: Import test (to declare cases) and expect (to assert results) from Playwright Test.',
    'Line 2: Start a test with a human-readable title. async allows await. { page } is a ready browser tab fixture.',
    'Line 3: Navigate to TodoMVC. /todomvc is joined with baseURL from config.',
    'Line 4: Assert the main textbox is visible. expect retries until timeout — this is auto-waiting.',
    'Line 5: End of the test function.',
  ],
  mistakes: [
    'Thinking Playwright replaces unit tests — it is mainly for end-to-end / UI flows (and API helpers).',
    'Copying Selenium habits (manual sleeps, driver = new ChromeDriver) instead of fixtures + auto-wait.',
    'Writing giant tests that do 20 features — hard to debug when one step fails.',
  ],
  practice: 'Read SETUP_GUIDE.md and run: npx playwright test tests/01-setup --headed',
  tryIt: 'Change the expected placeholder text to a wrong string, run the test, and read the failure message carefully.',
}));

// ===================== CH 2 =====================
children.push(...chapter({
  title: 'Chapter 2 — First-time setup (Node, packages, browsers)',
  intro: [
    'Before any test can run, your computer needs a JavaScript runtime (Node.js), project metadata (package.json), the Playwright library (inside node_modules), and browser binaries that Playwright controls.',
    'Think of npm install as filling a toolbox, and npx playwright install as bringing the actual cars (browsers) the toolbox will drive.',
  ],
  when: [
    'You are creating a new machine setup or cloning this folder on another PC.',
    'node_modules is missing or browsers fail to launch.',
    'You join a team project and need a clean install from package-lock.json.',
  ],
  howSteps: [
    'Install Node.js LTS from https://nodejs.org/ and open a NEW terminal.',
    'Verify with node -v and npm -v.',
    'cd into Playwright_Tutorial.',
    'Run npm install (creates/updates node_modules from package.json).',
    'Run npx playwright install (downloads Chromium/Firefox/WebKit builds used by Playwright).',
    'Run a small test to confirm everything works.',
  ],
  codeLines: [
    'cd C:\\Users\\SDhawdekar\\Desktop\\Playwright_Tutorial',
    'npm install',
    'npx playwright install',
    'npx playwright test tests/01-setup --headed',
    'npx playwright show-report',
  ],
  lineExplain: [
    'Line 1: Move terminal into this project folder.',
    'Line 2: Download dependencies listed in package.json into node_modules.',
    'Line 3: Download browser engines Playwright will automate.',
    'Line 4: Run first learning tests and show the browser window (--headed).',
    'Line 5: Open the HTML report from the last run.',
  ],
  mistakes: [
    'Editing files inside node_modules — never do this; reinstall instead.',
    'Forgetting to reopen terminal after installing Node (PATH not updated).',
    'Assuming your personal Chrome install is what Playwright uses — it uses its own browser builds.',
    'Committing node_modules to Git — it is huge and machine-specific; package-lock.json is enough.',
  ],
  practice: 'Follow SETUP_GUIDE.md top to bottom once. Bookmark the Daily commands table.',
  tryIt: 'Rename node_modules temporarily, run a test (it should fail), then npm install again and re-run.',
}));

// ===================== CH 3 =====================
children.push(...chapter({
  title: 'Chapter 3 — Anatomy of a Playwright test',
  intro: [
    'Every Playwright Test file follows a predictable shape. Once you understand that shape, reading any test in industry becomes easier.',
    'The shape is: import tools → (optional describe group) → test(title, async ({ fixtures }) => { steps + assertions }).',
  ],
  when: [
    'You write any new UI or API test.',
    'You review a teammate’s PR and need to understand structure quickly.',
    'You organize related scenarios under one describe block.',
  ],
  howSteps: [
    'Import { test, expect } from @playwright/test.',
    'Optionally wrap related tests in test.describe("feature name").',
    'Write one test per behavior with a clear title.',
    'Use fixtures like page (and later request, context, browser).',
    'End with expect assertions that prove the behavior.',
  ],
  codeLines: [
    "const { test, expect } = require('@playwright/test');",
    "test.describe('TodoMVC — basic page anatomy', () => {",
    "  test('new-todo input is ready for typing', async ({ page }) => {",
    "    await page.goto('/todomvc');",
    "    const newTodo = page.getByPlaceholder('What needs to be done?');",
    '    await expect(newTodo).toBeEditable();',
    '    await expect(newTodo).toBeEmpty();',
    '  });',
    '});',
  ],
  lineExplain: [
    'Import line: bring test runner helpers into this file.',
    'describe: creates a report group title (like a chapter for related tests).',
    'test(...): one behavior — “input is ready”.',
    'goto: open the app page (baseURL + path).',
    'const newTodo = ...: store a locator recipe (does not click yet).',
    'toBeEditable: assert user can type.',
    'toBeEmpty: assert field has no text yet.',
  ],
  mistakes: [
    'One giant test covering login + search + checkout + logout — split them.',
    'Vague titles like test1 / final2 — titles are documentation.',
    'Forgetting await on Playwright calls.',
    'Leaving test.only in committed code (CI forbidOnly will fail).',
  ],
  practice: 'tests/01-setup/hello-playwright.spec.js and test-anatomy.spec.js',
  tryIt: 'Add a third test in test-anatomy that asserts the page URL contains todomvc using a different wording.',
}));

// ===================== CH 4 =====================
children.push(...chapter({
  title: 'Chapter 4 — Browser, BrowserContext, and Page',
  intro: [
    'Playwright models the browser in three layers. Browser is the whole program. BrowserContext is like one clean Windows user profile (cookies and storage isolated). Page is one tab inside that profile.',
    'By default, each test gets a fresh isolated page. That prevents Test A’s login cookies from accidentally making Test B pass.',
  ],
  when: [
    'Default single-user UI tests (just use { page }).',
    'Multi-user scenarios (Admin + Customer) — create two contexts.',
    'Multi-tab flows for the same user — multiple pages in one context.',
  ],
  howSteps: [
    'For normal tests, request { page } and start testing.',
    'For two users, request { browser }, call browser.newContext() twice, then newPage() on each.',
    'Always close contexts you create manually.',
    'Never share one page object across parallel tests via a global variable.',
  ],
  codeLines: [
    "test('two contexts = two users', async ({ browser }) => {",
    '  const adminContext = await browser.newContext();',
    '  const customerContext = await browser.newContext();',
    '  const adminPage = await adminContext.newPage();',
    '  const customerPage = await customerContext.newPage();',
    "  await adminPage.goto('/todomvc');",
    "  await customerPage.goto('/todomvc');",
    '  // ... interact separately ...',
    '  await adminContext.close();',
    '  await customerContext.close();',
    '});',
  ],
  lineExplain: [
    '{ browser }: ask Playwright for the browser process fixture.',
    'newContext(): create an isolated profile (no shared cookies).',
    'newPage(): open a tab inside that profile.',
    'Separate goto calls: each user opens the app independently.',
    'close(): free memory and drop that profile’s session.',
  ],
  mistakes: [
    'Assuming two pages in the SAME context are different users — they share cookies.',
    'Forgetting to close manually created contexts in long suites.',
    'Storing page in a global and reusing it with workers > 1 (flaky collisions).',
  ],
  practice: 'tests/02-browsers-context-page/browser-context-page.spec.js',
  tryIt: 'Create a todo in adminPage and assert customerPage does not see it (already demonstrated — re-read the comments).',
}));

// ===================== CH 5 =====================
children.push(...chapter({
  title: 'Chapter 5 — Locators (finding elements the right way)',
  intro: [
    'A locator is a recipe for finding element(s). It is lazy: Playwright resolves it when you act or assert, and can retry. Good locators are the #1 skill that separates flaky suites from stable industry suites.',
    'Playwright’s recommended order prefers user-facing and accessibility-friendly queries over brittle CSS/XPath.',
  ],
  when: [
    'Always — every UI interaction starts with a locator.',
    'Prefer getByRole/getByLabel/getByPlaceholder/getByText first.',
    'Use getByTestId when roles/names are weak (icon buttons, complex CRM DOM).',
    'Use CSS/XPath only as temporary escape hatches.',
  ],
  howSteps: [
    'Identify how a human describes the control (“Save button”, “Email field”).',
    'Try getByRole or getByLabel/Placeholder first.',
    'If many matches exist, narrow with filter({ hasText }) or getByTestId.',
    'Assert with expect on that locator.',
    'If strict mode fails, do not blindly use .first() — improve the locator.',
  ],
  codeLines: [
    "const input = page.getByPlaceholder('What needs to be done?');",
    "await input.fill('Buy milk');",
    "await input.press('Enter');",
    "const row = page.getByTestId('todo-item').filter({ hasText: 'Buy milk' });",
    "await expect(row).toBeVisible();",
    "await expect(page.getByRole('textbox', { name: 'What needs to be done?' })).toBeVisible();",
  ],
  lineExplain: [
    'getByPlaceholder: find input by grey hint text users see.',
    'fill: type the todo title into that input.',
    'press Enter: submit in TodoMVC.',
    'getByTestId + filter: find the specific todo row (avoids footer listitems).',
    'expect visible: prove the row appeared.',
    'getByRole textbox: alternative role-based way to find the same input.',
  ],
  mistakes: [
    'Defaulting to absolute XPath (/html/body/div[3]/...).',
    'Using getByRole("listitem") on TodoMVC without scoping — matches footer filters too.',
    'Ignoring strict mode errors and forcing .first() everywhere.',
    'Coupling tests to random CSS module hashes that change every build.',
  ],
  practice: 'tests/03-locators/preferred-locators.spec.js and css-and-xpath.spec.js',
  tryIt: 'Rewrite one CSS locator test to use getByPlaceholder instead and confirm it still passes.',
}));

// ===================== CH 6 =====================
children.push(...chapter({
  title: 'Chapter 6 — Actions (click, fill, check, hover, dblclick)',
  intro: [
    'Actions are how your test behaves like a user: typing, clicking, checking boxes, hovering, double-clicking. Playwright actions auto-wait for the element to be ready (visible, stable, enabled, receiving events).',
    'That auto-wait is why you rarely need sleep(3000) in modern Playwright suites.',
  ],
  when: [
    'Any user interaction in a UI flow.',
    'fill for normal form fields; keyboard typing when the app listens key-by-key.',
    'check/uncheck for checkboxes instead of click when possible.',
    'hover when controls appear only on mouse-over.',
  ],
  howSteps: [
    'Locate the element with a stable locator.',
    'Call the action with await.',
    'Assert the outcome (do not assume the click worked).',
    'For hover menus: hover first, then click the revealed control.',
  ],
  codeLines: [
    "const input = page.getByPlaceholder('What needs to be done?');",
    "await input.fill('Complete me');",
    "await input.press('Enter');",
    "const item = page.getByTestId('todo-item').filter({ hasText: 'Complete me' });",
    "await item.getByRole('checkbox').check();",
    'await expect(item).toHaveClass(/completed/);',
    'await item.hover();',
    "await item.getByRole('button', { name: 'Delete' }).click();",
  ],
  lineExplain: [
    'Locate the new-todo box.',
    'fill sets the value quickly (clears then types).',
    'press Enter creates the todo.',
    'Find the row for that todo text.',
    'check ticks the row checkbox.',
    'Assert CSS class includes completed.',
    'hover reveals the Delete control.',
    'click Delete by accessible name.',
  ],
  mistakes: [
    'Using waitForTimeout instead of asserting outcomes.',
    'clicking checkboxes when check() is clearer and safer.',
    'Forgetting hover before clicking hover-only controls.',
    'Not asserting after an action (silent failures).',
  ],
  practice: 'tests/04-actions/basic-actions.spec.js',
  tryIt: 'Add a test that edits a todo with dblclick → fill → Enter and asserts old text is gone.',
}));

// ===================== CH 7 =====================
children.push(...chapter({
  title: 'Chapter 7 — Assertions with expect',
  intro: [
    'Assertions decide PASS or FAIL. Playwright’s web-first assertions retry automatically until the condition becomes true or the timeout expires. This is one of the biggest stability advantages over older tools.',
    'Soft assertions (expect.soft) continue after failure; hard assertions stop immediately. Prefer hard assertions for most tests.',
  ],
  when: [
    'After every important user action.',
    'To verify text, visibility, counts, checkbox state, URL, title, CSS class.',
    'Use soft asserts only when collecting multiple independent UI defects in one exploratory test.',
  ],
  howSteps: [
    'Perform the action.',
    'Choose the assertion that matches the business outcome.',
    'Keep assertion messages clear via good locators and titles.',
    'If it times out, fix the locator/app wait — do not instantly increase timeout forever.',
  ],
  codeLines: [
    "await expect(page.getByTestId('todo-item')).toHaveCount(0);",
    "await page.getByPlaceholder('What needs to be done?').fill('Assert me');",
    "await page.getByPlaceholder('What needs to be done?').press('Enter');",
    "await expect(page.getByTestId('todo-item')).toHaveCount(1);",
    "await expect(page.getByText('Assert me')).toBeVisible();",
    "await expect(page).toHaveURL(/todomvc/i);",
  ],
  lineExplain: [
    'Assert list empty at start (scoped to todo-item test ids).',
    'Type a todo.',
    'Submit with Enter.',
    'Assert exactly one todo row exists.',
    'Assert the text is visible to the user.',
    'Assert URL still matches todomvc (case-insensitive regex).',
  ],
  mistakes: [
    'Asserting implementation details (random generated class names) without need.',
    'Using toHaveText when you only meant toContainText (or vice versa).',
    'Overusing soft assertions and ignoring failures at the end.',
    'Counting wrong role (listitem vs todo-item) leading to confusing failures.',
  ],
  practice: 'tests/05-assertions/expect-basics.spec.js',
  tryIt: 'Change toHaveCount(1) to toHaveCount(2) and explain the failure log in your own words.',
}));

// ===================== CH 8 =====================
children.push(...chapter({
  title: 'Chapter 8 — Waits and navigation',
  intro: [
    'Waiting is where flaky tests are born or prevented. Playwright already waits for many things. Your job is to wait for the RIGHT signal (URL change, response, visible element) — not a random number of seconds.',
  ],
  when: [
    'After clicks that change routes/hashes — waitForURL.',
    'When you need a specific network response — waitForResponse.',
    'When opening pages — goto with an appropriate waitUntil.',
    'Almost never — fixed sleep timeouts as your primary strategy.',
  ],
  howSteps: [
    'Prefer expect(...) auto-retry first.',
    'If navigation matters, assert/wait for URL.',
    'Use reload when testing persistence across refresh.',
    'Reserve waitForTimeout for rare stubborn animations after asking “what exact condition am I waiting for?”',
  ],
  codeLines: [
    "await page.goto('/todomvc');",
    "await page.getByPlaceholder('What needs to be done?').fill('Wait for URL');",
    "await page.getByPlaceholder('What needs to be done?').press('Enter');",
    "await page.getByRole('link', { name: 'Active' }).click();",
    'await page.waitForURL(/#\\/active/);',
    'await expect(page).toHaveURL(/#\\/active/);',
  ],
  lineExplain: [
    'Open app.',
    'Create a todo so filters appear.',
    'Submit todo.',
    'Click Active filter (hash route change).',
    'Explicitly wait until URL matches #/active.',
    'Also assert URL with expect for clear failure messages.',
  ],
  mistakes: [
    'Sprinkling sleep(5000) “to be safe”.',
    'Using networkidle on apps with constant polling (may never idle).',
    'Waiting for an element that is not the real business signal.',
  ],
  practice: 'tests/06-waits-navigation/waits-and-navigation.spec.js',
  tryIt: 'After creating a todo, reload the page and assert the todo still exists (localStorage persistence).',
}));

// ===================== CH 9 =====================
children.push(...chapter({
  title: 'Chapter 9 — Frames and iframes',
  intro: [
    'An iframe is a document embedded inside another page. Locators on page do not automatically search inside iframes. You must enter the frame first using frameLocator (recommended) or frame APIs.',
    'This is extremely common in payment widgets, rich text editors, and some enterprise CRM embeds.',
  ],
  when: [
    'Content is inside <iframe>.',
    'DevTools shows a nested document boundary.',
    'Your locator works in the iframe HTML but “not found” from page.',
  ],
  howSteps: [
    'Locate the iframe (id/name/url/role).',
    'Create frameLocator(...).',
    'Search and act only inside that frame locator.',
    'Assert inside the same frame scope.',
  ],
  codeLines: [
    "await page.goto('https://the-internet.herokuapp.com/iframe');",
    "const editorFrame = page.frameLocator('#mce_0_ifr');",
    "const editorBody = editorFrame.locator('body');",
    'await editorBody.click();',
    "await page.keyboard.press('Control+A');",
    "await page.keyboard.type('Typed inside iframe via frameLocator');",
    "await expect(editorBody).toContainText('Typed inside iframe via frameLocator');",
  ],
  lineExplain: [
    'Open a page known to contain an editor iframe.',
    'frameLocator points Playwright at that iframe as a mini-page.',
    'Locate the editable body inside the frame.',
    'Click to focus.',
    'Select existing text.',
    'Type new content via keyboard.',
    'Assert the frame body contains the typed text.',
  ],
  mistakes: [
    'Using page.getByRole directly for iframe content without frameLocator.',
    'Switching frames manually the Selenium way and losing track of context.',
    'Asserting on the parent page for text that only exists inside the iframe.',
  ],
  practice: 'tests/07-frames-iframes/frames.spec.js and tests/20-industry-scenarios/iframe-heavy.spec.js',
  tryIt: 'Change the typed string and update the assertion — confirm failure when they mismatch.',
}));

// ===================== CH 10 =====================
children.push(...chapter({
  title: 'Chapter 10 — Windows and tabs (popups)',
  intro: [
    'Some links open a new tab/window. That new tab is a different Page object. If you do not catch it correctly, your test keeps talking to the old tab and becomes confusing or stuck.',
  ],
  when: [
    'target=_blank links, OAuth popups, “open in new window” help pages.',
    'Any click that creates an extra tab.',
  ],
  howSteps: [
    'Create a promise with context.waitForEvent("page") BEFORE clicking.',
    'Click the control that opens the tab.',
    'Await the promise to get the new Page.',
    'waitForLoadState on the new page if needed, then assert there.',
  ],
  codeLines: [
    "await page.goto('https://the-internet.herokuapp.com/windows');",
    "const popupPromise = context.waitForEvent('page');",
    "await page.getByRole('link', { name: 'Click Here' }).click();",
    'const newTab = await popupPromise;',
    'await newTab.waitForLoadState();',
    "await expect(newTab.getByRole('heading', { name: 'New Window' })).toBeVisible();",
  ],
  lineExplain: [
    'Open the demo page on the original tab.',
    'Start listening for a new page/tab event (IMPORTANT: before click).',
    'Click the link that opens a new window.',
    'Resolve the new Page object.',
    'Ensure the new tab finished loading enough to interact.',
    'Assert a heading unique to the new tab.',
  ],
  mistakes: [
    'Clicking first, then waiting — you can miss the event and hang until timeout.',
    'Asserting on the original page for content that appeared in the popup.',
    'Forgetting that popup and opener may both stay open.',
  ],
  practice: 'tests/08-windows-tabs/windows-and-tabs.spec.js',
  tryIt: 'After opening the new tab, assert the original tab heading is still visible.',
}));

// ===================== CH 11 =====================
children.push(...chapter({
  title: 'Chapter 11 — JavaScript dialogs (alert / confirm / prompt)',
  intro: [
    'Native browser dialogs pause the page until handled. Playwright can accept or dismiss them, and can read the message text. You must register the handler before the action that opens the dialog.',
  ],
  when: [
    'Older apps using alert/confirm/prompt.',
    'Delete confirmations implemented as native dialogs (less common in modern SPA UI, but still seen).',
  ],
  howSteps: [
    'Navigate to the page.',
    'Register page.once("dialog", handler) or waitForEvent("dialog").',
    'Inside handler: assert message/type, then accept/dismiss.',
    'Click the button that opens the dialog.',
    'Assert the page result after handling.',
  ],
  codeLines: [
    "await page.goto('https://the-internet.herokuapp.com/javascript_alerts');",
    "page.once('dialog', async (dialog) => {",
    "  expect(dialog.type()).toBe('prompt');",
    "  await dialog.accept('Playwright rocks');",
    '});',
    "await page.getByRole('button', { name: 'Click for JS Prompt' }).click();",
    "await expect(page.locator('#result')).toHaveText('You entered: Playwright rocks');",
  ],
  lineExplain: [
    'Open dialogs practice page.',
    'Listen for the next dialog once.',
    'Confirm it is a prompt type.',
    'Accept and send input text into the prompt.',
    'Click the button that opens the prompt.',
    'Assert the page shows the entered value.',
  ],
  mistakes: [
    'Registering the dialog handler after the click.',
    'Forgetting to accept/dismiss — test hangs.',
    'Mixing dismiss/accept on confirm and asserting the wrong result text.',
  ],
  practice: 'tests/09-dialogs/js-dialogs.spec.js',
  tryIt: 'Write a confirm test that dismisses (Cancel) and asserts the Cancel result text.',
}));

// ===================== CH 12 =====================
children.push(...chapter({
  title: 'Chapter 12 — Keyboard and mouse',
  intro: [
    'Most days you use locator.fill/click. Keyboard and mouse APIs help with shortcuts, hover menus, and special interactions that need raw key events or pointer movement.',
  ],
  when: [
    'Shortcuts like Control+A, Enter, Escape.',
    'Hover-only UI controls.',
    'Apps that listen to individual keypress events (use type/pressSequentially).',
  ],
  howSteps: [
    'Focus the target element (click it) if needed.',
    'Use page.keyboard.type/press or locator.press.',
    'For hover menus: locator.hover() then click revealed control.',
  ],
  codeLines: [
    "await page.goto('/todomvc');",
    "await page.getByPlaceholder('What needs to be done?').click();",
    "await page.keyboard.type('Keyboard created todo');",
    "await page.keyboard.press('Enter');",
    "await expect(page.getByText('Keyboard created todo')).toBeVisible();",
  ],
  lineExplain: [
    'Open TodoMVC.',
    'Focus the input by clicking.',
    'Type characters through the keyboard API (key events).',
    'Press Enter to submit.',
    'Assert the todo text appears.',
  ],
  mistakes: [
    'Using low-level keyboard for every form field when fill() is simpler and faster.',
    'Forgetting to focus the element before keyboard.type.',
    'Assuming hover is unnecessary when Delete only appears on hover.',
  ],
  practice: 'tests/10-keyboard-mouse/keyboard-mouse.spec.js',
  tryIt: 'Use Control+A in edit mode to replace a todo title entirely.',
}));

// ===================== CH 13 =====================
children.push(...chapter({
  title: 'Chapter 13 — File upload and download',
  intro: [
    'Uploads and downloads are common business flows (KYC docs, invoices, CSV import). Playwright can attach files directly to <input type="file"> without opening the OS file picker, and can catch download events to save files.',
  ],
  when: [
    'Any form with Choose File.',
    'Links that download PDF/CSV/TXT.',
    'Assertions that a file was generated by the server.',
  ],
  howSteps: [
    'For upload: locate the file input and setInputFiles(path).',
    'Submit the form and assert success UI.',
    'For download: waitForEvent("download") before clicking the link.',
    'saveAs a path under test-results for inspection.',
  ],
  codeLines: [
    "const sampleFile = path.join(__dirname, 'fixtures', 'sample-upload.txt');",
    "await page.goto('https://the-internet.herokuapp.com/upload');",
    "await page.locator('#file-upload').setInputFiles(sampleFile);",
    "await page.locator('#file-submit').click();",
    "await expect(page.getByRole('heading', { name: 'File Uploaded!' })).toBeVisible();",
  ],
  lineExplain: [
    'Build an absolute path to a local sample file in the repo.',
    'Open the upload demo.',
    'Attach the file to the hidden/standard file input.',
    'Click Upload.',
    'Assert success heading appears.',
  ],
  mistakes: [
    'Trying to automate the native OS file dialog instead of setInputFiles.',
    'Clicking a download link without waiting for the download event first.',
    'Committing large downloaded binaries into Git — keep them in test-results.',
  ],
  practice: 'tests/11-files/upload-download.spec.js',
  tryIt: 'Upload a different text file name and assert the uploaded filename text changes.',
}));

// ===================== CH 14 =====================
children.push(...chapter({
  title: 'Chapter 14 — Screenshots, video, and traces',
  intro: [
    'When a test fails in CI, you were not watching the browser. Screenshots, videos, and especially traces recreate what happened. Trace Viewer is often the fastest path to root cause.',
  ],
  when: [
    'Debugging local failures.',
    'CI failed and you need evidence artifacts.',
    'Teaching teammates what the UI looked like at failure time.',
  ],
  howSteps: [
    'Configure screenshot/video/trace in playwright.config.js (already done in this lab).',
    'Optionally take manual screenshots in a test for documentation.',
    'Open HTML report attachments or run show-trace on a trace.zip.',
  ],
  codeLines: [
    "await page.goto('/todomvc');",
    "await page.getByPlaceholder('What needs to be done?').fill('Screenshot demo');",
    "await page.getByPlaceholder('What needs to be done?').press('Enter');",
    "await page.screenshot({ path: 'test-results/screenshots/todomvc-full.png', fullPage: true });",
  ],
  lineExplain: [
    'Open app.',
    'Create a todo so the screenshot has content.',
    'Submit.',
    'Save a full-page PNG under test-results.',
  ],
  mistakes: [
    'Turning video/trace on for every passing test in huge suites without need (disk + time cost).',
    'Ignoring trace viewer and only staring at a single screenshot.',
    'Forgetting artifacts are usually under test-results/ and playwright-report/.',
  ],
  practice: 'tests/12-screenshots-videos/screenshots-and-trace.spec.js + playwright.config.js use.trace/screenshot/video',
  tryIt: 'Force a failure and open the screenshot/video from the HTML report.',
}));

// ===================== CH 15 =====================
children.push(...chapter({
  title: 'Chapter 15 — Network intercept and mocking',
  intro: [
    'page.route lets your test intercept browser network calls. You can return fake JSON, abort requests, or let them continue. This makes UI tests stable when backends are slow and lets you force error paths.',
  ],
  when: [
    'Backend is unavailable but UI must still be tested.',
    'You need to force 500/401 responses to verify error banners.',
    'You want to block analytics/images for speed.',
    'You need to assert a specific API was called (spy pattern).',
  ],
  howSteps: [
    'Register page.route(pattern, handler) before the request happens.',
    'In handler, fulfill / abort / continue.',
    'Trigger the UI or fetch that causes the request.',
    'Assert UI or returned data.',
  ],
  codeLines: [
    "await page.route('**/fake-api/todos', async (route) => {",
    '  await route.fulfill({',
    '    status: 200,',
    "    contentType: 'application/json',",
    "    body: JSON.stringify([{ id: 1, title: 'Mocked todo from route' }]),",
    '  });',
    '});',
    "await page.goto('https://example.com');",
    'const data = await page.evaluate(async () => {',
    "  const response = await fetch('https://example.com/fake-api/todos');",
    '  return response.json();',
    '});',
  ],
  lineExplain: [
    'Intercept URLs matching the fake API path.',
    'fulfill means: do not hit a real server; return this response.',
    'status 200 OK.',
    'JSON content type.',
    'Body is fake data your UI/test will consume.',
    'Close fulfill options.',
    'Close route handler.',
    'Navigate to a real http(s) origin so fetch can use absolute URLs.',
    'Evaluate runs JS inside the browser.',
    'Browser fetch hits the mocked URL.',
    'Parse JSON and return to the test.',
  ],
  mistakes: [
    'Registering route AFTER the request already fired.',
    'Using relative fetch on about:blank (URL parse errors).',
    'Mocking too much and no longer testing real integration where you needed it.',
  ],
  practice: 'tests/13-network/network-mocking.spec.js',
  tryIt: 'Change fulfill status to 500 and assert your handling logic (or observe the failed fetch).',
}));

// ===================== CH 16 =====================
children.push(...chapter({
  title: 'Chapter 16 — API testing with the request fixture',
  intro: [
    'Playwright is not only UI. The request fixture is an HTTP client built into the test runner. You can assert APIs directly, or use APIs to set up data before a UI check (hybrid pattern used heavily in industry).',
  ],
  when: [
    'Pure backend contract checks.',
    'Fast test data setup/teardown.',
    'Hybrid: API creates entity, UI verifies user-visible outcome.',
  ],
  howSteps: [
    'Request { request } fixture in the test.',
    'call request.get/post/put/delete with a URL and optional data/headers.',
    'Assert status and JSON body.',
    'Optionally continue with page for UI assertions.',
  ],
  codeLines: [
    "const response = await request.get('https://jsonplaceholder.typicode.com/posts/1');",
    'expect(response.status()).toBe(200);',
    'const body = await response.json();',
    'expect(body.id).toBe(1);',
    "expect(body).toHaveProperty('title');",
  ],
  lineExplain: [
    'Send HTTP GET without opening a browser UI.',
    'Assert status code is 200.',
    'Parse JSON body.',
    'Assert id field.',
    'Assert title field exists.',
  ],
  mistakes: [
    'Putting secrets in source code — use env vars.',
    'Using UI for data setup that API could do 10x faster.',
    'Not asserting response.ok/status before reading body.',
  ],
  practice: 'tests/14-api-testing/api-request.spec.js and tests/20-industry-scenarios/api-ui-hybrid-flow.spec.js',
  tryIt: 'POST a resource and assert the echoed title comes back.',
}));

// ===================== CH 17 =====================
children.push(...chapter({
  title: 'Chapter 17 — Authentication reuse with storageState',
  intro: [
    'Logging in through the UI before every test is slow and flaky. Industry standard: login once (or via API), save storage state (cookies/localStorage) to a file, then reuse it in other tests/projects.',
    'In this tutorial, TodoMVC has no real login, so we demonstrate the same mechanism by saving localStorage todos.',
  ],
  when: [
    'Any suite with authenticated pages.',
    'Role-based testing (admin.json vs user.json).',
    'CI pipelines where login UI would dominate runtime.',
  ],
  howSteps: [
    'Perform login / seed state once.',
    'await context.storageState({ path: "auth.json" }).',
    'Later: browser.newContext({ storageState: "auth.json" }) or configure project dependencies.',
    'Keep auth files out of Git if they contain real secrets.',
  ],
  codeLines: [
    "await page.goto('/todomvc');",
    "await page.getByPlaceholder('What needs to be done?').fill('Saved via storageState');",
    "await page.getByPlaceholder('What needs to be done?').press('Enter');",
    'await context.storageState({ path: statePath });',
    'const context2 = await browser.newContext({ storageState: statePath });',
    'const page2 = await context2.newPage();',
    "await page2.goto('/todomvc');",
  ],
  lineExplain: [
    'Open app in context #1.',
    'Create data that lives in localStorage.',
    'Submit.',
    'Write cookies/storage to JSON file.',
    'Create a new context preloaded with that file.',
    'Open a tab in the new context.',
    'Navigate — previously saved data should already be present.',
  ],
  mistakes: [
    'Committing real production auth JSON with session tokens.',
    'Reusing storageState across environments where cookies are invalid.',
    'Running dependent save/reuse tests in parallel without serial mode.',
  ],
  practice: 'tests/15-auth-storage/storage-state.spec.js (serial mode)',
  tryIt: 'Delete the state file, run only the reuse test, observe failure, then run the full serial file again.',
}));

// ===================== CH 18 =====================
children.push(...chapter({
  title: 'Chapter 18 — Custom fixtures',
  intro: [
    'Fixtures are Playwright’s dependency-injection system. Built-ins include page and request. Custom fixtures let you inject your own ready-made objects (logged-in page, TodoPage, API client) so tests stay short and consistent.',
  ],
  when: [
    'Many tests need the same setup (open app, accept cookies, login).',
    'You want a reusable todoInput or adminPage object.',
    'You are building an industry-grade framework.',
  ],
  howSteps: [
    'Import base test from @playwright/test.',
    'Call base.test.extend({ myFixture: async ({ deps }, use) => { ... await use(value); } }).',
    'Export/use the extended test in your specs.',
    'Put cleanup after use() if needed.',
  ],
  codeLines: [
    "const base = require('@playwright/test');",
    'const test = base.test.extend({',
    '  todoInput: async ({ page }, use) => {',
    "    await page.goto('/todomvc');",
    "    await use(page.getByPlaceholder('What needs to be done?'));",
    '  },',
    '});',
    "test('uses fixture', async ({ todoInput }) => {",
    "  await todoInput.fill('Created with custom fixture');",
    '});',
  ],
  lineExplain: [
    'Load base Playwright test object.',
    'extend creates a customized test with extra fixtures.',
    'todoInput fixture depends on page.',
    'Setup: navigate first.',
    'use(...): give the locator to the test body.',
    'Close extend config.',
    'Test requests todoInput instead of building it manually.',
    'Use the injected locator directly.',
  ],
  mistakes: [
    'Putting heavy unrelated logic in fixtures until tests become magical/hidden.',
    'Forgetting that code after use() is teardown.',
    'Creating fixtures that share mutable global state across parallel workers.',
  ],
  practice: 'tests/16-fixtures/custom-fixtures.spec.js',
  tryIt: 'Extend the fixture to also return page, and assert a todo using both.',
}));

// ===================== CH 19 =====================
children.push(...chapter({
  title: 'Chapter 19 — Hooks (before/after)',
  intro: [
    'Hooks run setup and cleanup around tests. beforeEach is the most common: open the app fresh for every test. beforeAll is for expensive one-time setup. after hooks clean up.',
  ],
  when: [
    'Every test needs the same starting page.',
    'One-time API user creation for a describe block.',
    'Cleanup of browser state or test data.',
  ],
  howSteps: [
    'Place hooks inside the describe that needs them.',
    'Use beforeEach for per-test navigation/login.',
    'Use beforeAll sparingly for costly shared setup.',
    'Keep assertions in tests, not only in hooks.',
  ],
  codeLines: [
    "test.describe('Hook order demo', () => {",
    '  test.beforeEach(async ({ page }) => {',
    "    await page.goto('/todomvc');",
    '  });',
    "  test('page ready', async ({ page }) => {",
    "    await expect(page.getByPlaceholder('What needs to be done?')).toBeVisible();",
    '  });',
    '});',
  ],
  lineExplain: [
    'Describe group for related tests.',
    'beforeEach runs before each test in this group.',
    'Navigate to a clean app state.',
    'Test body can assume page is already open.',
    'Assert main control is visible.',
  ],
  mistakes: [
    'Hiding critical business assertions only inside hooks.',
    'Using beforeAll with shared page across tests while workers > 1 carelessly.',
    'Extremely heavy beforeEach making the suite unnecessarily slow (consider storageState).',
  ],
  practice: 'tests/17-hooks/hooks-order.spec.js',
  tryIt: 'Add afterEach that logs a message and observe order in the terminal.',
}));

// ===================== CH 20 =====================
children.push(...chapter({
  title: 'Chapter 20 — Organizing tests (tags, skip, fixme)',
  intro: [
    'As suites grow, you need smoke vs regression packs, ways to temporarily disable tests, and markers for known broken work. Playwright supports title tags, skip, and fixme for this.',
  ],
  when: [
    'CI needs a fast @smoke job on every PR.',
    'A test is blocked by an open bug — skip/fixme with reason.',
    'You want grep-based suites without splitting files forever.',
  ],
  howSteps: [
    'Put @smoke / @regression in test titles (simple and grep-friendly).',
    'Use test.skip(condition, reason) for disabled cases.',
    'Use test.fixme("title", ...) for WIP tests (API name is fixme).',
    'Run with npx playwright test --grep @smoke.',
  ],
  codeLines: [
    "test('smoke: open todomvc @smoke', async ({ page }) => {",
    "  await page.goto('/todomvc');",
    "  await expect(page.getByPlaceholder('What needs to be done?')).toBeVisible();",
    '});',
    "test.fixme('example of test.fixme (known broken)', async ({ page }) => {",
    "  await page.goto('/todomvc');",
    '});',
  ],
  lineExplain: [
    'Smoke test title includes @smoke for grep.',
    'Open app.',
    'Basic visibility assert.',
    'fixme marks WIP/known-broken test definition.',
    'Body may still contain draft steps.',
  ],
  mistakes: [
    'Using test.fix (wrong) — correct API is test.fixme.',
    'Skipping without a reason — future you will not know why.',
    'Leaving test.only committed to main.',
  ],
  practice: 'tests/18-test-organization/tags-annotations.spec.js',
  tryIt: 'Run npx playwright test --grep @smoke and confirm only smoke tests execute.',
}));

// ===================== CH 21 =====================
children.push(...chapter({
  title: 'Chapter 21 — Mobile emulation',
  intro: [
    'Playwright can emulate mobile viewports, user agents, and touch using device descriptors. This catches many responsive bugs early without a full device lab.',
  ],
  when: [
    'Responsive layout verification.',
    'Mobile nav / hamburger flows.',
    'When product analytics differ on mobile user agents.',
  ],
  howSteps: [
    'Import devices from @playwright/test.',
    'Call test.use({ ...devices["iPhone 12"] }) at file top level.',
    'Write normal tests — page now has mobile characteristics.',
    'Or add a mobile project in playwright.config.js for suite-wide runs.',
  ],
  codeLines: [
    "const { test, expect, devices } = require('@playwright/test');",
    "test.use({ ...devices['iPhone 12'] });",
    "test('TodoMVC on iPhone viewport', async ({ page }) => {",
    "  await page.goto('/todomvc');",
    "  await expect(page.getByPlaceholder('What needs to be done?')).toBeVisible();",
    '});',
  ],
  lineExplain: [
    'Import devices catalog.',
    'Apply iPhone 12 descriptor to this file’s tests (top-level required).',
    'Normal test declaration.',
    'Navigate under mobile viewport/UA.',
    'Assert usability on small screen.',
  ],
  mistakes: [
    'Putting test.use(device) inside nested describe when it changes defaultBrowserType — Playwright rejects this.',
    'Believing emulation equals a real iOS Safari device farm.',
  ],
  practice: 'tests/22-mobile-emulation/mobile-device.spec.js',
  tryIt: 'Switch device to Pixel 5 and re-run.',
}));

// ===================== CH 22 =====================
children.push(...chapter({
  title: 'Chapter 22 — Page Object Model (industry framework structure)',
  intro: [
    'Page Object Model (POM) puts locators and user actions in classes representing screens. Tests become short business stories. When UI text changes, you fix one page class instead of dozens of tests.',
    'This repo’s framework/ folder is a mini industry structure: pages, components, helpers, data, config.',
  ],
  when: [
    'More than a handful of tests share the same screens.',
    'Team maintenance matters more than quick one-off scripts.',
    'You are building a long-lived automation suite.',
  ],
  howSteps: [
    'Create framework/pages/TodoPage.js with locators + methods.',
    'Keep tests thin: new TodoPage(page) → open → addTodo → expect.',
    'Extract repeated widgets into components/.',
    'Put test data in data/ and env URLs in config/.',
  ],
  codeLines: [
    'class TodoPage {',
    '  constructor(page) {',
    '    this.page = page;',
    "    this.newTodoInput = page.getByPlaceholder('What needs to be done?');",
    "    this.todoItems = page.getByTestId('todo-item');",
    '  }',
    '  async open() { await this.page.goto("/todomvc"); }',
    '  async addTodo(title) {',
    '    await this.newTodoInput.fill(title);',
    "    await this.newTodoInput.press('Enter');",
    '  }',
    '}',
  ],
  lineExplain: [
    'Define a page class for the Todo screen.',
    'constructor receives the Playwright page.',
    'Store page reference.',
    'Central locator for the input.',
    'Central locator for all todo rows.',
    'open navigates using baseURL path.',
    'addTodo is a business action tests can call.',
    'fill title.',
    'press Enter to create.',
  ],
  mistakes: [
    'Putting every assertion inside page objects until pages become unreadable.',
    'Duplicating locators in both tests and page objects.',
    'Adding waitForTimeout inside page methods as a habit.',
    'Creating a “God” page class for the entire application.',
  ],
  practice: 'framework/pages/TodoPage.js and tests/framework-pom/todo-pom.spec.js',
  tryIt: 'Add a method countTodos() and use it in a new test.',
}));

// ===================== CH 23 =====================
children.push(...chapter({
  title: 'Chapter 23 — Data-driven tests (CSV / Excel style)',
  intro: [
    'Data-driven testing means one test logic runs many times with different inputs from a table. Business teams often provide Excel. This lab uses CSV for zero-dependency learning; the pattern is identical with Excel libraries at work.',
  ],
  when: [
    'Same flow, many input combinations.',
    'Validation matrices from BA/QA spreadsheets.',
    'Reducing duplicated test code.',
  ],
  howSteps: [
    'Store rows in framework/data/*.csv (or xlsx at work).',
    'Read rows into objects in a helper.',
    'Loop rows and create test(`... ${row.title}`, ...).',
    'Drive actions/assertions from row columns.',
  ],
  codeLines: [
    "const rows = readTodoCsv('todos.csv');",
    'for (const row of rows) {',
    '  test(`data-driven todo: ${row.title}`, async ({ page }) => {',
    '    const todoPage = new TodoPage(page);',
    '    await todoPage.open();',
    '    await todoPage.addTodo(row.title);',
    "    if (row.shouldComplete.toLowerCase() === 'yes') {",
    '      await todoPage.completeTodo(row.title);',
    '    }',
    '  });',
    '}',
  ],
  lineExplain: [
    'Load all CSV rows once.',
    'Loop each row.',
    'Create a uniquely titled test per row (great for reports).',
    'Use POM for clean actions.',
    'Open app.',
    'Add todo from CSV title column.',
    'Branch on shouldComplete column.',
    'Complete when spreadsheet says yes.',
  ],
  mistakes: [
    'One giant test looping rows internally — reports become unclear which row failed.',
    'Editing CSV without updating headers expected by the helper.',
    'Putting secrets in data files committed to Git.',
  ],
  practice: 'tests/19-data-driven-excel/csv-data-driven.spec.js + framework/data/todos.csv',
  tryIt: 'Add a fourth CSV row and watch a new test appear in the report.',
}));

// ===================== CH 24 =====================
children.push(...chapter({
  title: 'Chapter 24 — Industry scenarios (iframe / SPA / Salesforce-like / hybrid)',
  intro: [
    'Real products are messier than TodoMVC alone. This chapter connects skills into workplace-shaped scenarios: iframe embeds, Angular-like dynamic filtering, multi-step CRM wizards, and API+UI hybrids.',
  ],
  when: [
    'You are moving from tutorial syntax to product-shaped coverage.',
    'Stakeholders ask for journeys, not button-level demos.',
  ],
  howSteps: [
    'Break the journey into steps with clear asserts between steps.',
    'Choose locator strategy for the app style (testid for harsh DOM).',
    'Use API setup where UI setup is slow.',
    'Keep scenario tests readable with POM methods.',
  ],
  codeLines: [
    'await todoPage.open();',
    "await todoPage.addTodo('Opportunity draft');",
    "await todoPage.addTodo('Account follow-up');",
    "await todoPage.completeTodo('Opportunity draft');",
    "await todoPage.deleteTodo('Account follow-up');",
    "await page.getByRole('link', { name: 'Active' }).click();",
    'await expect(todoPage.todoItems).toHaveCount(0);',
  ],
  lineExplain: [
    'Start from known app state.',
    'Create first business record analog.',
    'Create second record.',
    'Advance state on first record (complete).',
    'Cleanup second record.',
    'Open Active filter list view.',
    'Final business assert: no active items remain.',
  ],
  mistakes: [
    'No asserts between wizard steps — failures become mysterious.',
    'Hard sleeps “until Salesforce loads” instead of expect on a known signal.',
    'Ignoring iframes in embedded editors.',
  ],
  practice: 'tests/20-industry-scenarios/*',
  tryIt: 'Extend the Salesforce-like flow with one more step and an extra assertion.',
}));

// ===================== CH 25 =====================
children.push(...chapter({
  title: 'Chapter 25 — CI/CD with GitHub Actions and Azure DevOps',
  intro: [
    'CI runs your tests on a clean machine every push/PR. This catches “works on my laptop” problems. Both GitHub Actions and Azure DevOps follow the same idea: install Node → npm ci → install browsers → run tests → publish report artifacts.',
  ],
  when: [
    'Any serious team suite.',
    'Pull request quality gates.',
    'Nightly regression packs.',
  ],
  howSteps: [
    'Add workflow/pipeline YAML to the repo.',
    'Use npm ci for reproducible installs.',
    'Install Playwright browsers with dependencies on Linux agents.',
    'Set CI=true so config can tighten retries/workers/forbidOnly.',
    'Upload playwright-report even when tests fail.',
  ],
  codeLines: [
    '# GitHub Actions core idea',
    '- run: npm ci',
    '- run: npx playwright install --with-deps chromium',
    '- run: npx playwright test',
    '  env:',
    '    CI: true',
  ],
  lineExplain: [
    'Comment for humans.',
    'Clean install from lockfile.',
    'Browsers + OS deps on Ubuntu runner.',
    'Execute the suite.',
    'Environment section.',
    'CI flag enables CI-specific config behavior.',
  ],
  mistakes: [
    'Not publishing reports on failure — debugging becomes blind.',
    'Using npm install in CI when lockfile reproducibility matters (prefer npm ci).',
    'Too many workers on small CI runners causing flakes/OOM.',
  ],
  practice: '.github/workflows/playwright.yml and azure-pipelines.yml',
  tryIt: 'Read both YAML files side by side and list the 6 shared steps in your notes.',
}));

// ===================== CH 26 =====================
children.push(...chapter({
  title: 'Chapter 26 — Playwright MCP (AI browser assistant)',
  intro: [
    'Playwright MCP connects Cursor (or other MCP clients) to a real browser through tools and accessibility snapshots. It is excellent for exploring UI and drafting tests. It is NOT a replacement for committed Playwright Test suites in CI.',
    'This chapter is the structured summary. The full minute-by-minute manual with industry setups lives in docs/PLAYWRIGHT_MCP_GUIDE.md.',
  ],
  when: [
    'Discovering locators on an unfamiliar page.',
    'Drafting a new flow before polishing a *.spec.js.',
    'Exploring authenticated QA apps with persistent/isolated profiles.',
  ],
  howSteps: [
    'Ensure Node 20+ and Cursor MCP enabled.',
    'Use project .cursor/mcp.json or Cursor Settings → Add MCP server command: npx @playwright/mcp@latest.',
    'Reload MCP and start a new chat.',
    'Ask to navigate/snapshot/interact, then generate a Playwright JS test.',
    'Paste into tests/, review, run headed, then commit.',
  ],
  codeLines: [
    '{',
    '  "mcpServers": {',
    '    "playwright": {',
    '      "command": "npx",',
    '      "args": ["@playwright/mcp@latest", "--caps=testing,network,storage,devtools"]',
    '    }',
    '  }',
    '}',
  ],
  lineExplain: [
    'JSON config root.',
    'mcpServers dictionary.',
    'Server name playwright.',
    'Launch via npx command.',
    'Package + capability flags for authoring/network/storage/devtools.',
    'Close server object.',
    'Close mcpServers.',
    'Close root.',
  ],
  mistakes: [
    'Treating MCP exploration as CI proof without writing real tests.',
    'Pasting production secrets into chat.',
    'Using one persistent profile with multiple parallel MCP clients (conflicts) — use --isolated.',
    'Accepting CSS-heavy generated selectors without review.',
  ],
  practice: 'docs/PLAYWRIGHT_MCP_GUIDE.md + docs/mcp/industry-0*.mcp.json + .cursor/mcp.json',
  tryIt: 'Activate industry-01 config and ask Cursor to draft a TodoMVC smoke test, then reconcile it with POM style.',
}));

// ===================== CH 27 =====================
children.push(...chapter({
  title: 'Chapter 27 — Advanced appendix (timeouts, test.step, parallel safety)',
  intro: [
    'After the core, you will meet suite-scale concerns: longer timeouts for enterprise pages, labeled steps for readable reports, and parallel safety so workers do not corrupt each other.',
  ],
  when: [
    'Slow apps need temporary higher timeouts while performance is fixed.',
    'Long business flows need test.step sections in traces/reports.',
    'CI enables multiple workers.',
  ],
  howSteps: [
    'Use test.setTimeout / describe.configure({ timeout }) thoughtfully.',
    'Wrap logical sections in test.step("name", async () => { ... }).',
    'Keep each test self-contained with its own fixtures — no shared mutable globals.',
  ],
  codeLines: [
    'test.describe.configure({ timeout: 45_000 });',
    "test('labeled steps', async ({ page }) => {",
    "  await test.step('Open TodoMVC', async () => {",
    "    await page.goto('/todomvc');",
    '  });',
    "  await test.step('Create a todo', async () => {",
    "    await page.getByPlaceholder('What needs to be done?').fill('Step demo');",
    "    await page.getByPlaceholder('What needs to be done?').press('Enter');",
    '  });',
    '});',
  ],
  lineExplain: [
    'Raise timeout for tests in this describe.',
    'Start a test that will use steps.',
    'Step 1 label appears in report/trace.',
    'Navigate.',
    'Step 2 label.',
    'Type todo.',
    'Submit.',
  ],
  mistakes: [
    'Fixing flakes only by raising timeouts forever.',
    'Sharing a page/login state across parallel tests via globals.',
    'No steps in a 50-line business flow — failures are hard to narrate.',
  ],
  practice: 'tests/21-advanced-appendix/*',
  tryIt: 'Add a third test.step that asserts the todo is visible.',
}));

// ===================== FINALE =====================
children.push(
  H1('Closing — how this book connects to the folder'),
  p('The Word book teaches. The tests prove. The framework shows industry shape. CI keeps it honest. MCP speeds exploration.'),
  table(
    ['Goal', 'Go here'],
    [
      ['Install from zero', 'SETUP_GUIDE.md'],
      ['Line-by-line code teacher', 'tests/**/*.spec.js'],
      ['Visual browser reading', 'docs/Playwright_Complete_Textbook.html'],
      ['MCP deep manual', 'docs/PLAYWRIGHT_MCP_GUIDE.md'],
      ['POM structure', 'framework/'],
      ['Pipelines', '.github/workflows + azure-pipelines.yml'],
    ],
  ),
  ...tip('Final challenge', 'Pick a new TodoMVC flow + one the-internet page. Build POM methods, a @smoke test, and a short note explaining why each locator was chosen.'),
  p('End of textbook. Re-run npm run textbook after editing scripts/generate-textbook.js if you extend chapters further.'),
);

async function main() {
  const doc = new Document({
    creator: 'Playwright Tutorial Lab',
    title: 'Playwright JavaScript Complete Deep Textbook',
    sections: [{ children }],
  });
  const buf = await Packer.toBuffer(doc);
  fs.mkdirSync(path.dirname(OUT_PRIMARY), { recursive: true });
  try {
    fs.writeFileSync(OUT_PRIMARY, buf);
    console.log('Wrote', OUT_PRIMARY);
  } catch (err) {
    if (err && err.code === 'EBUSY') {
      fs.writeFileSync(OUT_FALLBACK, buf);
      console.log('Primary docx is locked (close Word). Wrote fallback:', OUT_FALLBACK);
    } else {
      throw err;
    }
  }
  console.log('Chapters:', 27);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
