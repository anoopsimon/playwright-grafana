# Playwright Minimal Framework

Lean Playwright + TypeScript starter that mirrors best practices from Microsoft (deterministic infra, page objects, retries + traces) and Meta (strong fixtures, hermetic UI hooks).

## What you get
- Playwright Test with typed fixtures and page objects
- Sensible defaults: parallel runs, retries in CI, trace/screenshot/video on failure, HTML reports
- Local static SPA to exercise navigation, form flows, and live DOM updates
- Zero external servers: lightweight Node static host

## Scripts
- `npm install` — install dev deps (Playwright + TypeScript)
- `npm run dev` — start static server at http://localhost:4173
- `npm test` — run Playwright tests (uses `webServer` to auto-start dev server)
- `npm run test:ui` — Playwright UI mode for debugging

## Structure
- `app/` — single-page dashboard used for tests
- `server/dev-server.js` — tiny static host for CI/local
- `tests/fixtures.ts` — shared fixtures + base test
- `tests/pages/HomePage.ts` — page object with stable test ids
- `tests/home.spec.ts` — smoke scenarios
- `playwright.config.ts` — config tuned for CI: retries, tracing, multi-browser projects

## Running locally
```bash
npm install
npm run dev  # in one terminal
npm test     # in another (or rely on webServer in config)
```

## Extending
- Add more page objects and fixtures per surface area
- Use data-test-id hooks for stability
- Keep tests idempotent and prefer `expect.poll` for live data
- If running in CI, set `CI=1` for retries and stricter settings
