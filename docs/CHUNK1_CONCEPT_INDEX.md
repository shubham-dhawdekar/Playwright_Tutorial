# Chunk 1 — Concept Index

| # | Folder | Files | Core idea |
|---|--------|-------|-----------|
| 01 | `tests/01-setup` | `hello-playwright.spec.js`, `test-anatomy.spec.js` | Test shape, describe, first run |
| 02 | `tests/02-browsers-context-page` | `browser-context-page.spec.js` | Browser / Context / Page isolation |
| 03 | `tests/03-locators` | `preferred-locators.spec.js`, `css-and-xpath.spec.js` | How to find elements safely |
| 04 | `tests/04-actions` | `basic-actions.spec.js` | fill, click, check, hover, dblclick |
| 05 | `tests/05-assertions` | `expect-basics.spec.js` | Auto-retrying expect checks |

## How to study each file

1. Read the top **CONCEPT** comment (why / when / avoid).
2. Run only that file: `npx playwright test path/to/file.spec.js --headed`
3. Change one assertion on purpose → watch the failure message (best teacher).
4. Open UI Mode: `npm run test:ui`

## Run all of Chunk 1

```bash
npm run test:chunk1
```
