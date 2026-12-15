# Playwright Tutorial — First-Time Setup (Minute Steps)

This guide is for absolute beginners. Follow top to bottom once. After that, you only re-run the “daily commands” section.

---

## What you are installing (simple meaning)

| Thing | What it is | Why you need it |
|-------|------------|-----------------|
| **Node.js** | JavaScript runtime on your PC | Playwright tests are JavaScript files; Node runs them |
| **npm** | Package manager (comes with Node) | Downloads Playwright library into `node_modules` |
| **@playwright/test** | The Playwright Test package | Gives you `test`, `expect`, CLI, fixtures |
| **Browsers** | Chromium / Firefox / WebKit builds | Playwright controls these browsers, not your normal Chrome install |
| **node_modules/** | Folder of downloaded packages | Created by `npm install` — do not edit by hand |
| **package.json** | Project “menu” of scripts + dependencies | Tells npm what this project needs |
| **package-lock.json** | Exact versions locked | Keeps every machine on the same package versions |
| **playwright.config.js** | Test project settings | Browsers, baseURL, reporters, timeouts |

---

## Step 1 — Install Node.js (one-time on your machine)

1. Open https://nodejs.org/
2. Download the **LTS** version (recommended).
3. Run the installer (Next → Next → Finish).
4. Open a **new** PowerShell / Terminal window.
5. Verify:

```bash
node -v
npm -v
```

You should see version numbers (example: `v24.x.x` and `11.x.x`).  
If command not found → close terminal, reopen, or restart PC, then try again.

---

## Step 2 — Open this project folder

```bash
cd C:\Users\SDhawdekar\Desktop\Playwright_Tutorial
```

---

## Step 3 — Install project packages

If `node_modules` is missing (new clone / new PC):

```bash
npm install
```

This reads `package.json` and downloads everything into `node_modules/`.

---

## Step 4 — Install Playwright browsers

```bash
npx playwright install
```

Optional (system deps on Linux only):

```bash
npx playwright install --with-deps
```

On Windows, `npx playwright install` is usually enough.

---

## Step 5 — Run your first test

```bash
npx playwright test
```

Or run one file:

```bash
npx playwright test tests/01-setup/hello-playwright.spec.js
```

Open HTML report:

```bash
npx playwright show-report
```

---

## Daily commands (bookmark this)

| Goal | Command |
|------|---------|
| Run all tests | `npx playwright test` |
| Run one folder | `npx playwright test tests/03-locators` |
| Run headed (see browser) | `npx playwright test --headed` |
| UI Mode (best for learning) | `npx playwright test --ui` |
| Debug one test | `npx playwright test path/to/file.spec.js --debug` |
| Codegen (record actions) | `npx playwright codegen https://demo.playwright.dev/todomvc` |
| Show last HTML report | `npx playwright show-report` |
| Trace viewer | `npx playwright show-trace path/to/trace.zip` |

npm script shortcuts (after `package.json` scripts are set):

```bash
npm test
npm run test:headed
npm run test:ui
```

---

## What each important file/folder means

```
Playwright_Tutorial/
  package.json              → project name, scripts, dependencies
  package-lock.json         → locked versions
  node_modules/             → installed packages (gitignored)
  playwright.config.js      → how tests run
  SETUP_GUIDE.md            → this file
  README.md                 → project map
  tests/
    01-setup/               → Chunk 1 concepts start here
    02-browsers-context-page/
    03-locators/
    04-actions/
    05-assertions/
  test-results/             → failure artifacts (auto)
  playwright-report/        → HTML report (auto)
```

---

## Common setup problems

1. **`npx` / `npm` not recognized**  
   Node not installed or terminal not restarted after install.

2. **Browser download fails / network error**  
   Retry `npx playwright install`. Corporate proxy may block CDN — ask IT or set proxy env vars.

3. **Tests fail with timeout opening site**  
   Check internet. Demo site: `https://demo.playwright.dev/todomvc`

4. **Changed code but old behavior**  
   Save files. Re-run. If weird, delete `test-results` and run again.

5. **`test.only` left in file**  
   On CI, `forbidOnly` will fail the run. Remove `.only` before commit.

---

## Reinstall from zero (clean machine)

```bash
cd C:\Users\SDhawdekar\Desktop\Playwright_Tutorial
npm install
npx playwright install
npx playwright test tests/01-setup
```

You are ready when that last command passes.
