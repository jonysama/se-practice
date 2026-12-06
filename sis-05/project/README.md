# Smart Campus Room Availability Checker - SIS #04

## Setup

`ash
npm install
``n
## Run

`ash
npm run dev
``n
Open the URL printed by Vite (usually http://localhost:5173).

## Test

`ash
npx vitest run
``n
## Modules

- src/rooms.ts - Room type and ROOMS catalog (5 fictional rooms)
- src/booking.ts - canBook (AC1-AC5) and checkRoom (F3, F5)
- src/filter.ts - ilterRooms (F1, F2)
- src/App.tsx - page: filter UI, room list, time form, result; imports rules only
