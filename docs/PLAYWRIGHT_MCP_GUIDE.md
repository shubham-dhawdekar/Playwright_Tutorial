# Playwright MCP — Full Thorough Guide (Cursor + Industry)

This is not a summary. It is a **complete setup + usage manual** so a new person can go from zero → working Playwright MCP → industry patterns.

Official references (keep bookmarked):
- https://playwright.dev/docs/getting-started-mcp
- https://github.com/microsoft/playwright-mcp
- https://playwright.dev/mcp/clients/cursor

---

## Table of contents

1. [What MCP is (layman + real meaning)](#1-what-mcp-is-layman--real-meaning)
2. [What Playwright MCP is](#2-what-playwright-mcp-is)
3. [MCP vs normal Playwright tests vs playwright-cli](#3-mcp-vs-normal-playwright-tests-vs-playwright-cli)
4. [How it “sees” a page (accessibility snapshots)](#4-how-it-sees-a-page-accessibility-snapshots)
5. [Prerequisites](#5-prerequisites)
6. [Setup in Cursor — minute-by-minute](#6-setup-in-cursor--minute-by-minute)
7. [Verify the server is working](#7-verify-the-server-is-working)
8. [Core tools you will use](#8-core-tools-you-will-use)
9. [Optional capabilities (--caps)](#9-optional-capabilities---caps)
10. [Configuration modes (headed, browser, profile)](#10-configuration-modes-headed-browser-profile)
11. [Industry standard usage #1 — AI test authoring](#11-industry-standard-usage-1--ai-test-authoring)
12. [Industry standard usage #2 — Authenticated exploration](#12-industry-standard-usage-2--authenticated-exploration)
13. [Industry standard usage #3 — Isolated + storageState (CI-like)](#13-industry-standard-usage-3--isolated--storagestate-ci-like)
14. [End-to-end workflow: MCP → real `.spec.js`](#14-end-to-end-workflow-mcp--real-specjs)
15. [Practice labs (copy-paste prompts)](#15-practice-labs-copy-paste-prompts)
16. [Security rules (non-negotiable)](#16-security-rules-non-negotiable)
17. [Troubleshooting](#17-troubleshooting)
18. [Cheat sheet](#18-cheat-sheet)

---

## 1. What MCP is (layman + real meaning)

### Layman picture

Imagine Cursor is a smart assistant.  
MCP is a **standard plug socket**.

- Without MCP: the assistant can only talk / edit files.
- With MCP: the assistant can plug into **tools** (browser, Jira, database…) using a common protocol.

```
┌─────────────┐         MCP protocol          ┌──────────────────┐
│   Cursor    │  ←──── tools/list, call ────→ │  MCP Server(s)   │
│  (AI chat)  │                               │  Playwright MCP  │
└─────────────┘                               └────────┬─────────┘
                                                       │
                                                       ▼
                                              ┌──────────────────┐
                                              │ Real browser tab │
                                              └──────────────────┘
```

### Real meaning

**Model Context Protocol (MCP)** = an open protocol so AI clients can discover and call tools with structured inputs/outputs.

You do **not** write MCP yourself for Playwright. Microsoft ships `@playwright/mcp` which **is** the server. Cursor is the **client**.

---

## 2. What Playwright MCP is

**Playwright MCP** = an MCP server that exposes browser automation tools powered by Playwright.

When connected, Cursor can:

1. Open a real browser
2. Navigate to a URL
3. Read a structured **accessibility snapshot** of the page (roles, names, refs)
4. Click / type / fill using those refs
5. Optionally mock network, save storage, generate locators, record traces (with caps)

Important: Playwright MCP is **not** your test suite.  
Your test suite is still `npx playwright test` on `*.spec.js` files.  
MCP is the **interactive browser brain** that helps you explore and draft those tests.

---

## 3. MCP vs normal Playwright tests vs playwright-cli

| Topic | Playwright Test (`*.spec.js`) | Playwright MCP | playwright-cli |
|------|--------------------------------|----------------|----------------|
| Purpose | Automated regression | Live AI-driven browser sessions | Token-efficient CLI skills for coding agents |
| Runs in CI | Yes (main path) | Rarely (interactive) | Sometimes as agent helper |
| Assertions | `expect(...)` | Human/AI verify, then code tests | Agent-driven |
| Best for | Nightly, PR checks, release gates | Explore UI, find locators, draft flows | Compact agent workflows |
| State | Fresh per test (usually) | Persistent or isolated browser session | Session depends on usage |

**Industry rule of thumb**

- **Write & keep** tests as Playwright Test in Git.
- **Use MCP** to discover steps/locators faster.
- **Do not** replace CI tests with “ask the AI to click around”.

---

## 4. How it “sees” a page (accessibility snapshots)

Playwright MCP prefers **accessibility tree snapshots**, not screenshots, for actions.

Example snapshot idea:

```text
- heading "todos" [level=1]
- textbox "What needs to be done?" [ref=e5]
- listitem:
  - checkbox "Toggle Todo" [ref=e10]
  - text: "Buy groceries"
```

What this means:

- The AI does **not** need to “look at pixels” to click.
- It uses `ref=e5` / `ref=e10` from the snapshot.
- That is why `getByRole`-style thinking maps so well from MCP → real Playwright tests.

**Screenshot** tools still exist for visual proof.  
**Snapshot** tools are better for deciding *what to click*.

---

## 5. Prerequisites

Before setup, confirm:

1. **Node.js 20+** (you already have Node in this project lab)
   ```bash
   node -v
   ```
2. **Cursor** installed and this folder opened as the workspace  
   `C:\Users\SDhawdekar\Desktop\Playwright_Tutorial`
3. Internet access the first time (`npx` downloads `@playwright/mcp`)
4. Ability to allow MCP servers in Cursor (company policy may block)

---

## 6. Setup in Cursor — minute-by-minute

You have **two valid setup paths**. Use Path A for personal machine speed, Path B for team-shared project config (recommended for this tutorial folder).

### Path A — Cursor Settings UI (manual)

1. Open Cursor.
2. Open **Cursor Settings**  
   - Windows: `Ctrl + ,` then find MCP, **or** Command Palette → “MCP”
3. Go to **MCP**
4. Click **Add new MCP Server**
5. Fill:
   - **Name:** `playwright`
   - **Type:** `command`
   - **Command:** `npx @playwright/mcp@latest`
6. Save.
7. Wait until the server shows as connected/green (first run may download packages).
8. Start a **new Agent/Chat** so tools are loaded.

### Path B — Project file (recommended for this repo)

This repo already includes:

` .cursor/mcp.json `

Content idea:

```json
{
  "mcpServers": {
    "playwright": {
      "command": "npx",
      "args": [
        "@playwright/mcp@latest",
        "--caps=testing,network,storage,devtools"
      ]
    }
  }
}
```

Steps:

1. Keep that file in the project root under `.cursor/`.
2. Restart Cursor **or** reload MCP servers from settings.
3. Confirm `playwright` appears in MCP server list.
4. Open a new chat in this workspace.

### Optional: one-click / docs install

Microsoft documents Cursor install here:  
https://playwright.dev/mcp/clients/cursor

If Cursor offers a Playwright MCP install button in docs, you can use it, then edit args to match industry configs below.

---

## 7. Verify the server is working

In Cursor chat, paste:

```text
Using Playwright MCP tools only:
1) Navigate to https://demo.playwright.dev/todomvc
2) Take an accessibility snapshot
3) Tell me the best locator strategy for the new todo textbox
4) Add a todo named "MCP setup works"
5) Snapshot again and confirm the todo is listed
```

**Pass criteria**

- A browser window opens (headed by default)
- The todo appears
- The assistant talks about role/placeholder/testid style locators (not only brittle CSS)

If tools are missing, see [Troubleshooting](#17-troubleshooting).

---

## 8. Core tools you will use

Exact tool names can evolve; these are the common Playwright MCP browser tools:

| Tool family | What it does | When you ask the AI to… |
|-------------|--------------|-------------------------|
| `browser_navigate` | Open a URL | “Go to …” |
| `browser_snapshot` | Accessibility tree | “Snapshot the page” |
| `browser_find` | Search snapshot | “Find the Delete button ref” |
| `browser_click` | Click by ref/selector | “Click Active filter” |
| `browser_type` / fill form tools | Type into fields | “Type Buy milk and press Enter” |
| `browser_take_screenshot` | Visual image | “Screenshot after submit” |
| `browser_tabs` | Multi-tab | “Open a new tab / switch tab” |
| `browser_handle_dialog` | alert/confirm/prompt | “Accept the confirm dialog” |
| `browser_file_upload` | Upload files | “Upload sample-upload.txt” |
| `browser_wait_for` | Wait for text | “Wait until Saved appears” |
| `browser_network_requests` | List network calls | “What APIs fired after save?” |
| `browser_run_code_unsafe` | Run Playwright JS in server | Advanced only; trusted clients |

**Learning tip:** after a successful MCP flow, ask:

```text
Convert the exact steps you just performed into a Playwright Test JavaScript file
using @playwright/test, with getByRole/getByPlaceholder preferred, and a CONCEPT comment at the top.
```

Then paste/adapt into `tests/`.

---

## 9. Optional capabilities (`--caps`)

By default you get core interaction tools. Extra groups are enabled with `--caps`:

| Cap | Why enable it |
|-----|----------------|
| `testing` | Generate/verify locators — **best for test authoring** |
| `network` | Mock/abort requests — great for error-path exploration |
| `storage` | Cookies/localStorage/storageState — auth workflows |
| `devtools` | Trace/video/highlight/codegen-like help |
| `vision` | Coordinate clicking when a11y tree is incomplete |
| `pdf` | Save page as PDF |

This tutorial’s default `.cursor/mcp.json` enables:

`testing,network,storage,devtools`

Example args:

```json
"args": ["@playwright/mcp@latest", "--caps=testing,network,storage,devtools"]
```

---

## 10. Configuration modes (headed, browser, profile)

### Headed (default) vs headless

- **Headed:** you watch the browser (best for learning)
- **Headless:** add `"--headless"` (good for unattended exploration)

### Browser choice

```json
"args": ["@playwright/mcp@latest", "--browser=firefox"]
```

Values: `chrome`, `firefox`, `webkit`, `msedge`

### Mobile-ish exploration

```json
"args": ["@playwright/mcp@latest", "--mobile"]
```

or `--device="iPhone 15"`

### Profile modes (critical industry concept)

| Mode | Flag | Behavior | Use when |
|------|------|----------|----------|
| Persistent (default) | none | Keeps cookies/login on disk for this workspace | Daily QA exploration after manual login once |
| Isolated | `--isolated` | Fresh memory profile; lost when browser closes | Clean demos, parallel clients, reproducible sessions |
| Extension | `--extension` | Control your real Chrome/Edge tabs | Debug “already logged-in” corporate apps carefully |

Windows persistent profile location pattern:

`%USERSCRIPT%\AppData\Local\ms-playwright\mcp-...`  
(Exact folder is under the Playwright cache; workspace-hash separates projects.)

**Conflict warning:** one persistent profile ≈ one active browser. For parallel MCP clients, use `--isolated` or different `--user-data-dir`.

---

## 11. Industry standard usage #1 — AI test authoring

### Goal

Use MCP as a **locator + flow discovery assistant**, then commit real Playwright tests.

### Who uses this

SDET / QA automation engineers writing new UI coverage faster.

### Setup (copy config)

File in this repo:

`docs/mcp/industry-01-test-authoring.mcp.json`

```json
{
  "mcpServers": {
    "playwright": {
      "command": "npx",
      "args": [
        "@playwright/mcp@latest",
        "--browser=chrome",
        "--caps=testing,devtools,network"
      ]
    }
  }
}
```

**How to activate**

1. Copy that JSON into `.cursor/mcp.json` (or merge the `playwright` server block).
2. Reload MCP in Cursor.
3. Open chat in this workspace.

### Standard operating procedure (SOP)

1. **Explore with MCP** on QA/demo URL.
2. Ask for snapshot + recommended Playwright locators.
3. Ask MCP to perform the business flow once.
4. Ask: “Generate Playwright JS test + page object methods”.
5. **You review** locators, waits, assertions.
6. Save under `tests/` + `framework/pages/` and run:
   ```bash
   npx playwright test path/to/new.spec.js --headed
   ```
7. Only then commit.

### Example prompt pack

```text
Open https://demo.playwright.dev/todomvc
Add todos A and B, complete B, filter Active.
Then:
- list stable Playwright locators (JS)
- generate a POM method set for TodoPage
- generate one @smoke test using those methods
Do not use XPath unless unavoidable.
```

### Done definition

- A passing `*.spec.js` exists
- Locators prefer role/placeholder/testid
- MCP was only the authoring assistant, not the CI runner

---

## 12. Industry standard usage #2 — Authenticated exploration

### Goal

Explore a **logged-in** QA application with MCP without logging in every message.

### Who uses this

Engineers validating complex authenticated journeys (CRM, banking UAT, admin portals).

### Setup

File:

`docs/mcp/industry-02-auth-persistent.mcp.json`

```json
{
  "mcpServers": {
    "playwright": {
      "command": "npx",
      "args": [
        "@playwright/mcp@latest",
        "--browser=chrome",
        "--caps=testing,storage,network"
      ]
    }
  }
}
```

Persistent profile is default (no `--isolated`), so after you log in once in the MCP browser, later chats in the same workspace can reuse that session.

### SOP

1. Activate config + reload MCP.
2. Ask: “Navigate to our QA login URL” (use QA, never production customer data).
3. **You** complete SSO/login/MFA in the headed browser if required.
4. Ask MCP to snapshot the home page and map main nav locators.
5. Explore flows (create record, search, logout).
6. Optionally ask to save storage state (with `storage` cap) for Playwright Test reuse.

### Alternative: use your real browser tabs (`--extension`)

When corporate login is painful in a fresh profile:

```json
"args": ["@playwright/mcp@latest", "--extension", "--caps=testing,storage"]
```

Then approve tab access in Chrome/Edge via Playwright’s extension flow.

### Done definition

- You can explore authenticated pages without re-login every time
- Secrets stay in the browser session / secret store — **not pasted into chat**
- Findings become normal Playwright tests with `storageState` for CI

---

## 13. Industry standard usage #3 — Isolated + storageState (CI-like)

### Goal

Make MCP sessions **reproducible** like CI: start already “logged in” from a saved state file, no leftover cookies from yesterday.

### Who uses this

Teams that already have `storageState` from Playwright global setup and want AI exploration to match CI auth.

### Setup

File:

`docs/mcp/industry-03-isolated-storage-state.mcp.json`

```json
{
  "mcpServers": {
    "playwright": {
      "command": "npx",
      "args": [
        "@playwright/mcp@latest",
        "--isolated",
        "--storage-state=tests/15-auth-storage/todomvc-state.json",
        "--caps=testing,storage,network",
        "--headless"
      ]
    }
  }
}
```

### How to create the state file first (in this tutorial)

```bash
npx playwright test tests/15-auth-storage/storage-state.spec.js
```

That creates `tests/15-auth-storage/todomvc-state.json` (localStorage demo stand-in for auth).

At work, replace with your real `auth.json` from a login setup project.

### SOP

1. Generate/refresh storage state via Playwright Test (trusted script).
2. Point MCP `--storage-state` at that file.
3. Use `--isolated` so MCP does not pollute a persistent profile.
4. Ask MCP to open the app and confirm it starts in the expected logged-in/data state.
5. Explore only the feature under test.
6. Convert to tests; keep storage state generation in Git-friendly setup code (not secrets in prompts).

### Done definition

- MCP opens already in known state
- Closing browser does not leave mystery persistent cookies
- Same state file strategy used by Playwright Test projects

---

## 14. End-to-end workflow: MCP → real `.spec.js`

```text
[1] Pick QA/demo URL
        ↓
[2] MCP navigate + snapshot
        ↓
[3] MCP perform user flow once
        ↓
[4] Ask for locators + generated test/POM
        ↓
[5] Paste into tests/ + framework/pages
        ↓
[6] Add CONCEPT comments + line comments (this repo style)
        ↓
[7] npx playwright test --headed
        ↓
[8] Fix flakes (assertions, not sleeps)
        ↓
[9] Commit + let CI run .github/workflows/playwright.yml
```

**Never skip step 7–8.** MCP success ≠ CI-stable test.

---

## 15. Practice labs (copy-paste prompts)

### Lab A — Basics

```text
Use Playwright MCP.
Open https://demo.playwright.dev/todomvc
Snapshot the page.
Explain each main control in layman terms.
Add todo "Lab A".
Screenshot the result.
```

### Lab B — Locators for industry quality

```text
On TodoMVC, create 2 todos and complete one.
Provide Playwright JavaScript locators using preferred strategies only.
Then generate a failing-safe assertion list (toHaveCount, toHaveClass, etc.).
```

### Lab C — Iframe industry pain

```text
Open https://the-internet.herokuapp.com/iframe
Snapshot and identify how to reach the editor body.
Type "iframe lab" inside the frame.
Explain why page.getByRole alone would fail without frameLocator.
Generate a Playwright Test for this.
```

### Lab D — Network mock (needs network cap)

```text
Enable reasoning with network tools.
Show me how you would mock an API error and what UI signal we should assert in a real test.
If the demo page has no API, explain the page.route pattern against a sample URL.
```

---

## 16. Security rules (non-negotiable)

Playwright MCP is **not** a security boundary.

1. Prefer **QA/demo** sites. Avoid production customer data.
2. Never paste passwords, tokens, OTP into chat if avoidable.
3. Treat `browser_run_code_unsafe` as powerful — only on trusted machines/clients.
4. Review any generated test before commit.
5. Do not grant MCP broad access to secret-filled browser profiles casually.
6. Company policy may require `--isolated` + approved URLs only.

---

## 17. Troubleshooting

| Symptom | Likely cause | Fix |
|---------|--------------|-----|
| No Playwright tools in chat | MCP not connected / old chat | Reload MCP; start new chat |
| `npx` fails | Node < 20 or network blocked | Upgrade Node; check proxy |
| Browser does not open | Headless/server issue | Remove `--headless`; retry |
| Login keeps disappearing | Isolated mode | Remove `--isolated` or pass `--storage-state` |
| Two agents fight for browser | Shared persistent profile | Use `--isolated` or separate `--user-data-dir` |
| Cannot click weird widget | Missing a11y roles | Try snapshot depth, `vision` cap, or ask for testid |
| Generated selectors are CSS-heavy | Weak prompt | Demand role/placeholder/testid first |
| Works in MCP, fails in test | Missing await/assert/frame | Re-run as `*.spec.js` and fix properly |

---

## 18. Cheat sheet

### Minimal Cursor config

```json
{
  "mcpServers": {
    "playwright": {
      "command": "npx",
      "args": ["@playwright/mcp@latest"]
    }
  }
}
```

### Tutorial recommended config

See `.cursor/mcp.json` in this repo.

### Industry configs in this folder

| File | Usage |
|------|--------|
| `docs/mcp/industry-01-test-authoring.mcp.json` | Draft tests + locators |
| `docs/mcp/industry-02-auth-persistent.mcp.json` | Stay logged in while exploring |
| `docs/mcp/industry-03-isolated-storage-state.mcp.json` | CI-like reproducible auth |

### First success prompt

```text
Navigate to https://demo.playwright.dev/todomvc, snapshot, add todo "MCP OK", snapshot again.
```

---

## Where this fits in *this* tutorial project

| Layer | Path | Role |
|-------|------|------|
| Learning tests | `tests/**/*.spec.js` | Source of truth for skills |
| Framework | `framework/` | Industry structure |
| CI | `.github/workflows/playwright.yml`, `azure-pipelines.yml` | Automated quality gate |
| MCP | `.cursor/mcp.json` + this guide | Interactive authoring/exploration assistant |
| Textbook | `docs/Playwright_Complete_Textbook.docx` (+ HTML visual edition) | Deep reading material |

MCP helps you **learn and draft**.  
Playwright Test + CI prove it **still works tomorrow**.
