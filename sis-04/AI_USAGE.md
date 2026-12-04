# AI Usage Disclosure — SIS #04

| Tool | Exact model / plan | Date | Used for | Which files it touched |
| --- | --- | --- | --- | --- |
| DeepSeek (web chat) | not displayed | 2026-12-04 | codebase analysis (Task 1) | report.md §2–§3 |
| DeepSeek (web chat) | not displayed | 2026-12-04 | improvement plan | report.md §3.2 |
| DeepSeek (web chat) | not displayed | 2026-12-04 | feature extension (Task 2) | app/src/rooms.ts, app/src/filter.ts, app/src/booking.ts, app/src/App.tsx |
| DeepSeek (web chat) | not displayed | 2026-12-04 | refactoring (Task 3) | app/src/App.tsx, diagrams/before.puml, diagrams/after.puml |
| DeepSeek (web chat) | not displayed | 2026-12-04 | tests (Task 4) | app/src/booking.test.ts, app/src/filter.test.ts |

**The assistant wrote, or helped write, tests in `app/`:** yes
<!-- The assistant proposed test bodies; I checked every expected value against AC1–AC5 and F1–F5, not against what the code returns. I corrected the B3 test (touching, not identical) and the F2 filter (.some() → all) myself. -->

**Every run pasted in report.md was produced by my code on my machine (or Codespace), unedited:** yes

**Every number in report.md section 7 was measured the way its row says:** yes

**I shared no credentials, keys or private data with any tool:** yes

**Everything I submitted, I can explain and defend in class — including filterRooms, checkRoom and why each module exists:** yes

**Anything I accepted from the AI without fully understanding it:**
none

Signed: Zhanibek Alimkulov
Date: 2026-12-04