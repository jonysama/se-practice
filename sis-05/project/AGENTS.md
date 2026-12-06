# Agent instructions — Smart Campus

## Purpose
Local availability checker for five fictional rooms, not a real booking service. No accounts, persistence or networking.

## Architecture
- src/rooms.ts: fictional catalog and Room type.
- src/booking.ts: interval validation and room lookup.
- src/filter.ts: capacity and equipment filtering.
- src/App.tsx: React state, input handling and result display.
- src/main.tsx: application entry point.
- src/*.test.ts: original Vitest suite; test/domain.test.mjs: independent Node domain tests.

## Setup
Use Node.js 22.16+ and npm. In sis-05/project, run npm ci from the existing lockfile. No environment files or credentials are required. The Node domain checks do not require npm packages.

## Safe commands
From project/:
- `npm test` — original Vitest suite.
- `npx --no-install tsc --noEmit` — configured type check after npm ci.
- `npm run build` — local TypeScript and Vite bundle.
- `npm run dev -- --host 127.0.0.1` — local server; stop it after checking.
- `node --disable-warning=ExperimentalWarning --experimental-strip-types --test --test-reporter=spec test/domain.test.mjs` — dependency-free domain checks.
- `git status --short` and `git diff` — inspect only.

## Coding conventions
Keep domain rules pure and separate from React; strict TypeScript; times are minutes within a single day. Preserve existing valid behavior. Prefer small changes over unnecessary abstractions.

## Test expectations
Run original tests, domain tests, type check and build before release. A regression test should fail before its fix and pass after it. Record actual output and missing checks. Human approval of the diff is required before merge.

## Forbidden actions
- Never read, expose or commit real secrets, credentials, passwords, tokens or personal data.
- Never deploy to production or publish a build.
- Never run destructive commands, force-push, or reset history.
- Never add, remove or upgrade dependencies without explicit human review and approval.
- Never merge pull requests or modify unrelated files.
