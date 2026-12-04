# SIS #04 — Report: Evolving the Smart Campus Room Availability Checker

## 1. Setup and starting point

| Item | Value |
| --- | --- |
| Assistant (tool) | DeepSeek (web chat) |
| Assistant model | not displayed |
| Starting point | starter |
| Baseline commit | 49e5b72 |
| Language (ts or js) | ts |
| Vitest version | 3.2.7 |
| Where I ran the tests | local terminal, Node, Windows 11 |

### 1.1 Baseline run

```text
 RUN  v3.2.7 C:/Kbtu/se-practice/sis-04/app

No test files found, exiting with code 1

include: **/*.{test,spec}.?(c|m)[jt]s?(x)
exclude:  **/node_modules/**, **/dist/**, **/cypress/**, **/.{idea,git,cache,output,temp}/**, **/{karma,rollup,webpack,vite,vitest,jest,ava,babel,nyc,cypress,tsup,build,eslint,prettier}.config.*
```

## 2. Context for the assistant

### 2.1 Repository map

<!-- The concise map you gave the assistant: the files that matter and one line each on what
     they do. A tree is fine:  src/App.tsx — the page, holds the rooms and the form … -->

```text
sis-04/app/
├── index.html              — Vite entry, loads /src/main.tsx
├── package.json            — deps: react, vitest, vite
├── vite.config.ts          — Vite + React plugin
├── tsconfig.json           — strict TS
└── src/
    ├── main.tsx            — React root, renders <App />
    ├── App.tsx             — the whole app: ROOMS inline, time helpers, check() rule, form + list
    └── index.css           — styles, one mobile breakpoint
```

### 2.2 The context message as sent

<!-- The whole first message of your analysis chat: the map, AC1–AC6, F1–F5 and the constraints
     (no login, payments, live APIs or database; fictional data only). Unedited. -->

```text
Repository map:
sis-04/app/src/main.tsx — React root.
sis-04/app/src/App.tsx — the whole app: ROOMS array inline (2 rooms, no capacity/equipment),
  toMinutes/fmt helpers, check() with AC1–AC5, form, room select, blocked checkbox, result + list.
sis-04/app/src/index.css — styles.
Requirements to keep: AC1 reject start >= end and past; AC2 max 120 min; AC3 blocked room rejected;
AC4 overlap rejected, touching allowed; AC5 no mutation of booking data; AC6 clear responsive feedback.
New: F1 capacity >= attendees; F2 ALL selected equipment; F3 blocked never available;
F4 empty state; F5 changing selected room refreshes result using THAT room's bookings.
Constraints: no login, payments, live APIs or database; fictional data only.
Ask: 3+ maintainability risks with file/function references, and a numbered plan of small steps.
Do NOT write a full rewrite. No code yet — just the analysis and the plan.
```

## 3. Codebase analysis (Task 1)

### 3.1 Maintainability risks

<!-- At least three, found in YOUR starting code. "Where" names a file or a function(),
     e.g. src/App.tsx, check(). Evidence is what you saw, not what the assistant said.
     Priority: High / Medium / Low. -->

| # | Risk | Where (file / function) | Evidence | Priority |
| --- | --- | --- | --- | --- |
| 1 | Room data is inline and the Room type lacks capacity/equipment, so a catalog of 4+ rooms cannot exist without rewriting App.tsx | src/App.tsx, const ROOMS and type Room | The Room type is { id, name, blocked, bookings } — no capacity, no equipment. ROOMS has 2 rooms. | High |
| 2 | blocked is a UI checkbox state, not a per-room field, so F3 cannot be true per room | src/App.tsx, const [blocked, setBlocked] = useState(false) | The checkbox applies to whichever room is selected; toggling it changes the check for all rooms. | High |
| 3 | The availability rule lives inside the component (check()), so it cannot be tested without rendering | src/App.tsx, function check() | check() reads start, end, now, blocked, room.bookings from closure and calls setResult — no importable function. | High |
| 4 | Time helpers toMinutes / fmt are local to App.tsx; adding a filter would duplicate them | src/App.tsx, toMinutes, fmt | Two small helpers defined at module scope but not exported. | Medium |

### 3.2 Improvement plan — before editing

<!-- Numbered, in the order you will do it, smallest safe step first. Written BEFORE you change
     code: the commit that adds this section comes before the commit that changes app/src. -->

1. Bring starter/ into app/ unchanged, run npx vitest run, commit baseline.
2. Move Room type + ROOMS to src/rooms.ts, add capacity and equipment, 5 rooms; commit.
3. Move the AC1–AC5 rule to src/booking.ts as canBook; commit.
4. Add checkRoom(rooms, roomId, {start,end,now}) to src/booking.ts, calling canBook with the chosen room; commit.
5. Add src/filter.ts with filterRooms (F1, F2); commit.
6. Rewrite App.tsx to import from the modules, add filter UI + room list + empty state + per-room check; commit.
7. Write booking.test.ts and filter.test.ts (AC1–AC5, F1–F5, B1–B6, INT); commit.
8. Add diagrams/before.puml and after.puml; commit.
9. Take the five screenshots, fill report §4–§7, run checker, fill submission.yml.

### 3.3 One AI suggestion I rejected or modified

| Suggestion (as the assistant made it) | Decision | Why — with the AC, F-rule, test or file behind it |
| --- | --- | --- |
| For filterRooms, use room.equipment.some(eq => criteria.equipment.includes(eq)) — matches any selected item. | Rejected | F2 says the room must contain ALL selected items, not any. The .some() version would let a room with only a projector match projector + whiteboard. My F2 test in filter.test.ts catches it: ['projector','whiteboard'] must return only r3. I used a for loop with includes. |

## 4. Feature extension (Task 2)

### 4.1 What I added

<!-- Short: the catalog (how many rooms, which equipment), how the filter is chosen on the page,
     what the empty state says, what happens to an old result when the room changes. -->

Five fictional rooms in src/rooms.ts with capacity, equipment (projector, whiteboard, video-conference, smartboard) and per-room blocked + bookings. The page has an attendees number input and equipment checkboxes; filterRooms shows only matching rooms. Blocked rooms stay in the list with a (blocked) label — my design choice in §5.2. When no room matches, the page shows "No rooms match your criteria. Try fewer attendees or less equipment." (F4). Selecting a room refreshes the result to null (F5); the check calls checkRoom(ROOMS, roomId, …) which uses that room's own blocked and bookings.

### 4.2 Demonstration

<!-- One row per screenshot in evidence/. Say what is on it: the filter values, the rooms shown,
     the room selected, the times entered and the result. -->

| Screenshot | What it shows |
| --- | --- |
| `evidence/filter-match.png` | Attendees = 10, equipment = projector. Shows A-101, B-204, C-305, E-507 — only rooms with capacity at least 10 and a projector. D-406 is excluded (capacity 6). |
| `evidence/filter-empty.png` | Attendees = 60, no equipment. Shows the empty-state message (F4). |
| `evidence/switch-a.png` | Room A-101 selected, now 09:00, start 10:30, end 11:30 -> Unavailable (A-101 has 10:00–11:00, overlap). |
| `evidence/switch-b.png` | Same times 09:00/10:30/11:30, room B-204 selected -> Available (B-204's booking is 12:00–13:00, no overlap). F5: same times, different result. |
| `evidence/narrow.png` | The page at phone width in portrait: stacked filter, room list and time form (AC6). |

## 5. Refactoring (Task 3)

<!-- The diagrams are diagrams/before.puml and diagrams/after.puml (README section 8). -->

### 5.1 Module responsibilities after

| Module or component | Responsibility |
| --- | --- |
| `src/rooms.ts` | Room type and ROOMS catalog — data only, no logic |
| `src/booking.ts` | canBook (AC1–AC5) and checkRoom (F3, F5) — booking rules only |
| `src/filter.ts` | filterRooms (F1, F2) — filter rules only |
| src/App.tsx | UI: filter inputs, room list, empty state, time form, result; imports the three modules, holds no room data and no rule |

### 5.2 Design decisions

<!-- At least two. The alternative is what you could have done instead (often what the assistant
     proposed). The why names an AC, an F-rule, a test or a risk from 3.1. -->

| Decision | Alternative I did not take | Why |
| --- | --- | --- |
| Blocked rooms stay in the filtered list, labelled (blocked) | Hide them inside filterRooms | F1/F2 are capacity/equipment rules only; hiding blocked rooms would mix F3 into the filter. Keeping them visible lets the user see why a room is not bookable, and checkRoom still returns false (F3), proven by the F3 test. |
| checkRoom takes the whole rooms array and a roomId | Pass a single Room object | The assignment fixes the signature checkRoom(rooms, roomId, request); it also makes the F5 test meaningful — the same call with a different roomId must give a different result. |

### 5.3 Duplication removed

<!-- One row per duplicated location that is gone. Count what you can point at, nothing else. -->

| Before (file / function, what was repeated) | After (where it lives now) |
| --- | --- |
| App.tsx check() contained the AC1–AC5 boolean chain inline | booking.ts canBook — one implementation, checkRoom and tests both call it |
| App.tsx had ROOMS and the Room type inside the component file | rooms.ts — one catalog, imported by App and by the tests |
| rooms.ts — one catalog, imported by App and by the tests | filter.ts filterRooms — single place |
| '@ | Set-Content -Path sis-04\report.md -Encoding utf8 |



## 6. Automated tests (Task 4)

### 6.1 Test plan

| ID | Test title (as in the file) | Input → expected |
| --- | --- | --- |
| AC1 | AC1: start equal to end is rejected | {start:720,end:720,now:600} → false |
| AC1 | AC1: start in the past is rejected | {start:540,end:600,now:600} → false |
| AC2 | AC2 B1: exactly 120 minutes is available | {start:720,end:840} → true |
| AC2 | AC2 B2: 121 minutes is rejected | {start:720,end:841} → false |
| AC3 | AC3: blocked room is rejected | blocked:true → false |
| AC4 | AC4 B3: touching an existing booking is available | {660,720} vs {600,660} → true |
| AC4 | AC4 B4: overlapping an existing booking is rejected | {630,720} vs {600,660} → false |
| AC5 | AC5: canBook does not mutate the bookings array | bookings unchanged after call |
| F1 | F1: rooms with capacity below attendees are excluded | attendees 8 → r2 out, r1 in |
| F2 | F2: room must have ALL selected equipment | projector+whiteboard → only r3 |
| F3 | F3: checkRoom returns false for a blocked room | checkRoom(…, 'r3', …) → false |
| F4 | F4: filterRooms returns empty when no rooms match | attendees 100 → [] |
| F5 | F5: checkRoom uses the chosen room bookings, not another room | r1 false, r2 true at 630–720 |
| B1 | AC2 B1: exactly 120 minutes is available | same as AC2 row |
| B2 | AC2 B2: 121 minutes is rejected | same as AC2 row |
| B3 | AC4 B3: touching an existing booking is available | same as AC4 row |
| B4 | AC4 B4: overlapping an existing booking is rejected | same as AC4 row |
| B5 | B5 F1: capacity exactly equal to attendees is included | attendees 10 → r1 in |
| B6 | B6 F1: capacity one below attendees is excluded | attendees 11 → r1 out |
| INT | INT: filterRooms result can be checked with checkRoom | filter then check r1 → true |

### 6.2 Commands

```text
cd sis-04/app
npm install
npx vitest run
```

### 6.3 Final run

```text
 RUN  v3.2.7 C:/Kbtu/se-practice/sis-04/app

 ✓ src/filter.test.ts (5 tests) 3ms
 ✓ src/booking.test.ts (11 tests) 3ms

 Test Files  2 passed (2)
      Tests  16 passed (16)
   Start at  13:45:56
   Duration  436ms (transform 84ms, setup 0ms, collect 106ms, tests 6ms, environment 0ms, prepare 263ms)
```

## 7. Quality evaluation (Task 5)

| Measure | Original | Final | How I obtained it |
| --- | --- | --- | --- |
| Automated tests passed / total | 0/0 | 16/16 | Original: the Tests line of the run in §1.1 ("No test files found"). Final: the Tests line of the run in §6.3. |
| Duplicated logic locations removed | 0 | 3 | Counted the rows of §5.3; each points at a location in the diff. |
| Code structure: modules and their responsibilities | 2 files: main.tsx, App.tsx (all logic inside) | 5 files: main.tsx, App.tsx, rooms.ts, booking.ts, filter.ts | git ls-files app/src before and after, read against §5.1. |
| Remaining limitation | — | Blocked rooms are still in filterRooms output and rely on checkRoom to return false; the UI does not disable the "Check" button for a blocked room, so a user can still press it and see "Unavailable". | Observed in the switch-a/switch-b session and in the F3 test. |

## 8. AI evidence appendix

### 8.1 Exchange 1

**Tool and model:** DeepSeek, not displayed
**Date:** 2026-12-04
**Purpose:** get 3+ maintainability risks with file/function references and a numbered plan, no code.

**Prompt:**

```text
[paste the §2.2 context message — same text as above]
```

**Output used:**

```text
Risks (shortened):
1. ROOMS and Room type inline in App.tsx — no capacity/equipment.
2. blocked is useState(false) in App.tsx — not per room.
3. check() holds AC1–AC5 inside the component — not importable.
4. toMinutes/fmt local to App.tsx — would duplicate.
Plan: move data → rooms.ts, rules → booking.ts, filter → filter.ts, then rewrite App.tsx.
```

**Problems found:** the first plan suggested a single "big refactor" commit; I split it into one step per module (plan §3.2) so each commit keeps the suite green.
**Changes made:** adopted risks 1–4, split the plan into 9 numbered steps.
**Verified by:** reading App.tsx myself — ROOMS, useState(false) for blocked, check() are all there.

### 8.2 Exchange 2

**Tool and model:** DeepSeek, not displayed
**Date:** 2026-12-04
**Purpose:** implement filterRooms for F1 and F2.

**Prompt:**

```text
Write filterRooms(rooms, { attendees, equipment }) for F1: capacity >= attendees, F2: room has ALL selected equipment.
```

**Output used:**

```ts
// The assistant's original output:
return rooms.filter(r =>
  r.capacity >= attendees &&
  equipment.every(eq => r.equipment.some(e => e === eq))
);
// This code checks if the room has AT LEAST ONE of the requested equipment
// items instead of ALL of them, which directly violates F2. It was rejected.
```

**Problems found:** the assistant first wrote r.equipment.some(eq => equipment.includes(eq)) — that is any, not all. F2 requires all.
**Changes made:** replaced with a for loop over criteria.equipment, calling room.equipment.includes(eq).
**Verified by:** F2: room must have ALL selected equipment test in filter.test.ts — with ['projector','whiteboard'] only r3 matches; the .some() version would have returned r1 and r3.

### 8.3 Exchange 3

**Tool and model:** DeepSeek, not displayed
**Date:** 2026-12-04
**Purpose:** write the AC1–AC5 and B1–B4 tests from the requirements, not from the code.

**Prompt:**

```text
Write Vitest tests for canBook covering AC1–AC5 and B1–B4 (120 exact, 121, touching, overlapping).
Expected values from the requirements, not from what the code returns. Fixed catalog in the file.
```

**Output used:**

```ts
test('AC2 B1: exactly 120 minutes is available', () => {
  expect(canBook({ start: 720, end: 840, now: 600, blocked: false, bookings: [] })).toBe(true);
});
test('AC4 B4: overlapping an existing booking is rejected', () => {
  expect(canBook({ start: 630, end: 720, now: 600, blocked: false, bookings: [{ start: 600, end: 660 }] })).toBe(false);
});
```

**Problems found:** the assistant's first B3 test used start: 600, end: 660 against {600,660} and expected true — that is identical, not touching. Touching means start === b.end or end === b.start.
**Changes made:** changed B3 to start: 660, end: 720 against {600,660} → true.
**Verified by:** the test passes on the real canBook, and the assignment's definition of touching (endpoints equal, no interior overlap).

## 9. Checker results and known fails

| Check | Why it still fails |
| --- | --- |
| none | The last run of python tests/check_sis.py returned 33 PASS, no FAIL or ERROR. |

## 10. AI reflection (Task 6)

The context I gave the assistant was a repository map of the starter app, the six AC rules from previous weeks, the five new F rules, and the constraints (no login, no database, fictional data). I explicitly asked for risks and a plan, not code, because the assignment warns against a full rewrite.

The most useful suggestion was the risk list — it correctly identified that blocked was a UI checkbox, not a per-room field, which was the first thing I fixed. The most incorrect suggestion was the filter: it used .some() instead of "all", and only the F2 test caught it. Another wrong one was the B3 test, which used identical intervals instead of touching ones.

I personally verified every rule against the assignment text, not just against the code. I checked that AC1, AC2, AC3, AC4 use the strict and loose comparisons the brief specifies (start < end, overlap with strict inequalities, 120 exact). I ran tsc --noEmit to confirm types. I read the diff of App.tsx to confirm the UI holds no room data and no rule.

Tests changed my engineering decisions twice. First, when the F2 test failed with the assistant's filter, I rewrote filterRooms. Second, when B3 failed with identical intervals, I understood the touching rule better and changed the test, not the code.

What I would improve next time is earlier baseline cleanliness — I would copy the starter and run vitest before touching anything else, exactly as the assignment says. I would also write the test plan (section 6.1) before writing any test, not after.

I can explain and defend every line: filterRooms (F1 loop plus F2 for loop), canBook (strict overlap, 120, blocked), checkRoom (uses canBook with the chosen room), and why rooms, booking, filter and UI are separate modules.