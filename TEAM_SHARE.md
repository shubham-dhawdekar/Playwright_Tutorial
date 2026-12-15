# Playwright Tutorial — Team Share Pack

## What’s inside
- Commented Playwright + JavaScript learning tests (`tests/`)
- Mini industry framework (`framework/`)
- Setup guide, MCP guide, CI samples
- Deep Word textbook: `docs/Playwright_Complete_Textbook.docx`
- Visual HTML textbook: `docs/Playwright_Complete_Textbook.html`

## First-time setup on your machine (3–5 minutes)
1. Install **Node.js LTS** from https://nodejs.org/
2. Unzip this folder anywhere
3. Open terminal in the unzipped folder and run:

```bash
npm install
npx playwright install
npm run test:chunk1
```

4. Read `SETUP_GUIDE.md` then open `docs/Playwright_Complete_Textbook.docx`

## Useful commands
```bash
npm run test:chunk1
npm run test:chunk2
npm run test:chunk3
npm run test:ui
npm run report
```

## MCP (optional)
See `docs/PLAYWRIGHT_MCP_GUIDE.md` and `.cursor/mcp.json`

## Notes
- `node_modules` is intentionally not shared — everyone runs `npm install`
- Demo sites need internet: demo.playwright.dev + the-internet.herokuapp.com
