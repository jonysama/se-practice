# Smart Campus — Week 13 team workflow

Node 22, TypeScript, React, Vite and Vitest. From this directory run:

```sh
npm ci
npm test
npm run build
npm run dev -- --host 127.0.0.1
```

Open the local URL. Start and current time use HH:MM; duration is a whole number of minutes. The displayed decision includes isAvailable, reasonCode and a message. Bookings B1 and B2 are fixed. No login, persistence, external API or deployment.

- src/validation.ts: input conversion and validation.
- src/booking.ts: original ordered availability rules, unchanged from Week 11.
- src/availability.ts: contract adapter and immutable booking fixtures.
- src/App.tsx and src/index.css: responsive form and result.
- src/availability.test.ts: T1–T8, invalid inputs and rule precedence.
- Original booking and explanation tests remain; the optional Week 11 explanation is not displayed in this lab.
