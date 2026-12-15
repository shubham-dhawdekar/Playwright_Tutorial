# Playwright Tutorial Lab (JavaScript)

Personal brush-up folder: Playwright from minute basics → industry framework → CI → MCP → textbook.

**Language:** JavaScript only  
**Demo:** https://demo.playwright.dev/todomvc (+ the-internet for frames/dialogs/files)  
**Setup:** [SETUP_GUIDE.md](./SETUP_GUIDE.md)  
**Master Word book (deep edition):** [docs/Playwright_Complete_Textbook_DEEP.docx](./docs/Playwright_Complete_Textbook_DEEP.docx)  
(Each chapter: Intro → When → How → Code → Line explanation → Mistakes → Practice)  
**Visual HTML book:** [docs/Playwright_Complete_Textbook.html](./docs/Playwright_Complete_Textbook.html)  
**Full MCP guide:** [docs/PLAYWRIGHT_MCP_GUIDE.md](./docs/PLAYWRIGHT_MCP_GUIDE.md)

---

## How code is written here

1. Top **CONCEPT** block (why / when / avoid / real-life)
2. **Detailed comment above each active line** (what that line does)
3. Code is always **runnable** (never commented-out dead samples)

---

## Chunk map

| Chunk | Content | Where |
|-------|---------|--------|
| 1 | Setup, browser/context/page, locators, actions, assertions | `tests/01` … `05` |
| 2 | Waits, frames, tabs, dialogs, keyboard, files, screenshots, network, API, auth, fixtures, hooks, tags, mobile | `tests/06` … `18`, `22` |
| 3 | POM framework + industry scenarios + CSV data-driven | `framework/`, `tests/framework-pom`, `19`, `20` |
| 4 | GitHub Actions + Azure DevOps + MCP guide | `.github/workflows/`, `azure-pipelines.yml`, `docs/PLAYWRIGHT_MCP_GUIDE.md` |
| 5 | Advanced appendix (timeouts, test.step) | `tests/21-advanced-appendix` |
| 6 | Master textbook `.docx` | `docs/Playwright_Complete_Textbook.docx` |

---

## Quick commands

```bash
npm install
npx playwright install
npm test
npm run test:chunk1
npm run test:chunk2
npm run test:ui
npm run report
npm run textbook
```

---

## Framework layout

```
framework/
  pages/         # Page Object Model
  components/    # Reusable widgets
  helpers/       # CSV/data helpers
  data/          # todos.csv etc.
  config/        # env.js
```
