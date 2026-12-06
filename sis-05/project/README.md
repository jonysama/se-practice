# Smart Campus Room Availability Checker

Local React and TypeScript prototype with five fictional rooms. It checks availability but does not reserve rooms or store personal data.

## Setup
Use Node.js 22.16+ and npm. From this directory run `npm ci` to install the locked packages.

## Run and checks
```sh
npm run dev -- --host 127.0.0.1
npm test
npx --no-install tsc --noEmit
npm run build
```
Open the local URL printed by Vite; stop the server with Ctrl+C. The build writes dist/ locally and does not deploy. No external service or environment variables are needed.

Independent domain checks (no npm packages required):
```sh
node --disable-warning=ExperimentalWarning --experimental-strip-types --test --test-reporter=spec test/domain.test.mjs
```

## Modules
- src/rooms.ts: fictional catalog.
- src/booking.ts: interval and selected-room rules.
- src/filter.ts: capacity and all-equipment filters.
- src/App.tsx: filters, room list, form and result.
- src/*.test.ts: original Vitest suite.
- test/domain.test.mjs: independent acceptance and regression tests.

See AGENTS.md for coding agent boundaries.
