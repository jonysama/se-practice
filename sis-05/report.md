# SIS #05 — Report

**Name:** Zhanibek Alimkulov
**Group:** Monday 16:00-19:00
**Date:** 6 December 2026

AI-assisted technical draft; student verification and approval are not asserted. All risk judgements below are proposed by the assistant for student review. No fabricated student checks or signatures.

## 1. Setup and the project

| | |
| --- | --- |
| Project (name, and what it does in one line) | Smart Campus Room Availability Checker — filters fictional rooms and checks requested intervals |
| Language and stack | TypeScript, React, Vite, Vitest, Node.js |
| Where it comes from (my own / Smart Campus / other: say what) | Smart Campus, existing SIS 04 project copied by student before this work; no Week 10/11 worksheet text copied |
| Baseline commit — the project brought in unchanged (§3 of the README) | 19b7e15e6757f4d21caaf2c48d72648cb62d5a4c |
| Assistant (tool) | ChatGPT (web) |
| Exact model (with its version, or `not displayed`) | GPT-6.2 |
| Where I ran the commands (my computer / Codespace / Bolt terminal / …) | Assistant's isolated Node 22.16 environment and GitHub Actions Ubuntu runner |

## 2. Task 1 — baseline and context

### 2.1 Repository map

| Part | Where (paths) and what it does |
| --- | --- |
| Entry points | project/index.html and project/src/main.tsx mount React |
| Modules | project/src/App.tsx renders UI; project/src/booking.ts checks intervals; project/src/filter.ts filters rooms; project/src/rooms.ts supplies fictional data |
| Dependencies (and where they are declared) | project/package.json and project/package-lock.json; React, TypeScript, Vite, Vitest |
| Tests | project/src/booking.test.ts and project/src/filter.test.ts, 16 baseline cases |
| Build / run scripts | project/package.json: npm test, npm run build, npm run dev; project/tsconfig.json and project/vite.config.ts |

### 2.2 Commands

From project/ at the baseline snapshot. GitHub Actions run [47684386424](https://github.com/jonysama/se-practice/actions/runs/47684386424).

| Command | Kind | Exists | Result | Note |
| --- | --- | --- | --- | --- |
| npm test | test | yes | pass | 16 tests, 2 files |
| npx --no-install tsc --noEmit | type | yes | pass | Baseline type-check step succeeded |
| npm run build | build | yes | pass | TypeScript and Vite build succeeded |
| npm run dev | run | yes | not run | No browser session; build only |

### 2.3 Baseline output

Unedited selected CI log lines (ANSI terminal formatting retained); independent baseline test output from a separate temporary copy follows. The independent harness was not present in the original baseline commit.


```text
2026-12-06T18:18:12.4507257Z [2m Test Files [22m [1m[32m2 passed[39m[22m[90m (2)[39m
2026-12-06T18:18:12.4511677Z [2m      Tests [22m [1m[32m16 passed[39m[22m[90m (16)[39m
2026-12-06T18:18:16.4698402Z [32m✓ built in 577ms[39m
```


```text
✔ AC1: valid interval and duration boundaries (0.97579ms)
✔ AC2: blocked and overlapping rooms are unavailable; touching is allowed (0.173101ms)
✔ AC3: capacity and all required equipment (0.819063ms)
✔ AC4: selected room and input preservation (0.525231ms)
ℹ tests 4
ℹ suites 0
ℹ pass 4
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 191.933471
```


### 2.4 Weaknesses and missing checks

| # | Weakness or missing check | Evidence | Kind |
| --- | --- | --- | --- |
| 1 | Invalid current-time input bypasses the time comparison | project/src/booking.ts baseline lines 5–7; red test_R1 | fact |
| 2 | Invalid attendee counts return matching rooms | project/src/filter.ts baseline lines 3–5; red test_R2 | fact |
| 3 | Test fixtures are duplicated | project/src/booking.test.ts lines 5–9 and project/src/filter.test.ts lines 5–9 | fact |
| 4 | Availability result may remain stale after time edits | project/src/App.tsx lines 78–81; handlers update input but not result; browser not exercised | assumption |
| 5 | No automated CI check at baseline | baseline Git tree contains no .github/workflows directory | fact |

### 2.5 Acceptance criteria

| ID | Must remain true | How I check it (a test, a command, a step) |
| --- | --- | --- |
| AC1 | Valid future interval of at most 120 minutes allowed, reversed and past intervals rejected | independent AC1 and original booking tests |
| AC2 | Blocked and overlapping rooms rejected; touching intervals permitted | independent AC2 and original booking tests |
| AC3 | Filter by capacity and ALL requested equipment | independent AC3 and original filter tests |
| AC4 | Room lookup uses the selected room and does not mutate input | independent AC4 and original integration and AC5 tests |

## 3. Task 2 — agent instructions

### 3.1 The file and how the assistant reads it

| | |
| --- | --- |
| File (`project/AGENTS.md` or `project/CLAUDE.md`) | project/AGENTS.md |
| Created or improved? | Created |
| Does the assistant load it by itself? (`yes` / `no, I pasted it` / `not sure, I pasted it`) | No automatic loading; assistant authored and inspected it directly via the GitHub connector; student did not paste it |

### 3.2 What it covers

| Topic | Where in the file |
| --- | --- |
| Purpose | Purpose heading |
| Architecture | Architecture heading |
| Setup | Setup heading |
| Safe commands | Safe commands heading |
| Coding conventions | Coding conventions heading |
| Test expectations | Test expectations heading |
| Forbidden actions | Forbidden actions heading |

## 4. Task 3 — a focused pattern decision

### 4.1 The maintainability problem

In project/src/filter.ts lines 3–9, capacity and equipment checks are embedded in the same filter callback. Adding many independent filters could make that callback harder to maintain. At present there are only two simple conditions.

### 4.2 The pattern I evaluated

Strategy would represent each filter as a separate predicate selected by the caller. It would help if rules became configurable or there were multiple filtering policies, but currently it would add indirection and a new interface for two fixed checks.

### 4.3 My decision, before and after

**Decision:** not warranted

Proposed decision: keep the existing pure function. Before: App calls filterRooms and checkRoom; checkRoom delegates to canBook. After: the same three functions and the same module boundaries. No architectural refactoring or dependency is needed. Documentation and independent tests were added separately.

### 4.4 The acceptance criteria still hold

Independent post-decision run in the assistant's local sandbox; unedited summary excerpt. The four named AC tests were also run again in CI.


```text
ℹ tests 4
ℹ suites 0
ℹ pass 4
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 186.755461
```


```text
2026-12-06T18:18:16.6114253Z ✔ AC1: valid interval and duration boundaries (0.803643ms)
2026-12-06T18:18:16.6126352Z ✔ AC2: blocked and overlapping rooms are unavailable; touching is allowed (0.131148ms)
2026-12-06T18:18:16.6128886Z ✔ AC3: capacity and all required equipment (0.640983ms)
2026-12-06T18:18:16.6130379Z ✔ AC4: selected room and input preservation (0.355982ms)
```


## 5. Task 4 — read-only AI risk review

### 5.1 The review

The initial assistant inspection used GitHub read operations only and examined the immutable baseline tree and source files. The subsequent edits were performed separately. A dedicated permission-disabled review session and the required student git status check were not recorded, so strict read-only compliance is not claimed. The original student request included the following excerpt; it was not a dedicated review prompt.

What you sent, exactly:

```text
A read-only AI risk review; 5+ findings in 3+ categories, each confirmed / plausible /
   unsupported by your own check.
```

The answer, pasted unedited:

The following candidate list was supplied in the assistant's START_HERE.md technical guide before repository edits. It is an excerpt, not a separate invented exchange.

```text
| R1 — invalid reference time | correctness | `booking.ts` lines 5–7: `start <= now` is false for NaN; negative or fractional `now` can pass. Test a valid 720–780 request with `now=NaN`, `-1`, `-Infinity`, `600.5`. |
| R2 — invalid attendee count | correctness | `filter.ts` lines 3–5: only the capacity comparison is used. Zero, negative, NaN and noninteger counts can return rooms. Test invalid counts with a positive-capacity fixture; check valid counts remain unchanged. |
| R3 — stale availability result | correctness | `App.tsx` time input handlers update `now`, `start`, `end`, `endOfDay` without resetting `result`; check availability for A-101 at 11:00–12:00, then change start to 10:00 without checking again. See if the old Available text persists. |
| R4 — duplicated test fixtures | maintainability | `booking.test.ts` and `filter.test.ts` each define `TEST_ROOMS`. They intentionally use different booking values, so sharing may not be worthwhile; inspect whether drift really matters. |
| R5 — no continuous test gate | agent operations | Check `git ls-tree -r --name-only HEAD -- .github/workflows sis-05/project/.github/workflows`. Baseline tree had no workflows. Verify the current branch yourself. |
| R6 — dependency audit coverage | dependency | Lockfile exists, but it does not prove vulnerability-free dependencies. Inspect the `npm ci` output or run an approved audit; do not infer an actual CVE from the absence of a recorded audit. |
| R7 — arbitrary HTML injection hypothesis | security | `App.tsx` uses React text interpolation; search for `dangerouslySetInnerHTML` and assess whether untrusted HTML actually enters the UI. This may be unsupported, not a register risk. |
```

### 5.2 The findings, investigated

Assistant verification only; proposed labels pending independent student inspection.

| # | Finding (short) | Category | What I opened or ran | Label | Evidence or why not |
| --- | --- | --- | --- | --- | --- |
| 1 | Invalid now | correctness | booking.ts; test_R1 before fix | confirmed | NaN produced true; expected false |
| 2 | Invalid attendance | correctness | filter.ts; test_R2 before fix | confirmed | zero returned three rooms instead of none |
| 3 | Stale result after time edits | correctness | App.tsx time handlers and result display | plausible | no reset in handlers; no browser reproduction |
| 4 | Duplicate fixture definitions | maintainability | booking.test.ts and filter.test.ts | confirmed | both TEST_ROOMS arrays exist; drift is a possible consequence |
| 5 | No CI at baseline | agent operations | baseline Git tree | confirmed | no workflow files |
| 6 | No recorded dependency audit | dependency | package-lock.json; CI install command | plausible | lockfile exists; no audit result; no specific CVE asserted |
| 7 | Arbitrary HTML injection | security | App.tsx render code | unsupported | text is interpolated by React; no dangerous HTML sink found |

## 6. Task 5 — risk register

### 6.1 The register

Proposed scale: likelihood 1 unlikely, 2 possible, 3 likely; impact 1 minor, 2 moderate, 3 serious. Score = L × I. This is a local prototype; incorrect availability is moderate, not a production incident.

| ID | Category | Cause → event → consequence | Component | Evidence | Status | L | I | Score | Mitigation | Owner | Verification plan |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| R1 | correctness | No reference time guard → invalid request accepted → false availability | project/src/booking.ts | test_R1 red: actual true | confirmed | 3 | 2 | 6 | Validate integer minute range | Student maintainer | test_R1 rejects invalid now and accepts valid boundary |
| R2 | correctness | Missing positive integer guard → invalid attendance returns rooms → misleading list | project/src/filter.ts | test_R2 red: actual three rooms | confirmed | 3 | 2 | 6 | Validate attendee count | Student maintainer | test_R2 rejects invalid counts and preserves valid results |
| R3 | correctness | Time edits do not clear result → stale availability may be displayed → user misled | project/src/App.tsx | time input handlers | plausible | 2 | 2 | 4 | Clear result when time inputs change | Student maintainer | Check A-101 in browser, change interval, observe old result |
| R4 | maintainability | Repeated fixtures → future edits diverge → inconsistent test assumptions | project/src/booking.test.ts | duplicate fixture in filter.test.ts | confirmed | 2 | 1 | 2 | Document fixture differences; share only if beneficial | Student maintainer | Compare fixture intent on test edits |
| R5 | agent operations | No CI at baseline → checks skipped → defects could reach PR | missing: automated CI at baseline | baseline Git tree | confirmed | 2 | 2 | 4 | Run isolated CI and require human review | Student maintainer | GitHub Actions run with all project checks |
| R6 | dependency | No recorded audit → vulnerable package could remain unnoticed → maintenance risk | project/package-lock.json | no audit output recorded | plausible | 2 | 1 | 2 | Review approved audit separately | Student maintainer | Run npm audit with permission and inspect report |

### 6.2 The top two for action

1. **R1** — Direct regression demonstrated incorrect availability for NaN; common invalid input and moderate functional consequence justify six.
2. **R2** — Zero attendance reproducibly returned all fixture rooms; invalid numbers create misleading results and justify six.

## 7. Task 6 — agent-readiness audit

### 7.1 The rows

Audit at the pre-mitigation decision stage; subsequent CI improvement noted below.

| Row | What | yes / no | Evidence |
| --- | --- | --- | --- |
| 1a | Tests, one command | yes | project/package.json npm test; baseline sixteen tests |
| 1b | Lint or type check | yes | project/tsconfig.json strict; tsc --noEmit passed |
| 1c | Build or run from a clean copy | yes | npm ci and npm run build in baseline CI checkout |
| 1d | Pinned dependencies | yes | project/package-lock.json and npm ci |
| 2a | README accurate | yes | updated project/README.md; install/test/type/build commands validated by CI; browser not checked |
| 2b | Reproducible setup | yes | clean checkout and npm ci with lockfile |
| 2c | AGENTS.md with safe commands and forbidden actions | yes | project/AGENTS.md seven headings |
| 3a | CI | no | absent at pattern decision; later added .github/workflows/sis-05.yml |
| 3b | Logging an agent can read | yes | Vitest and Node assertion output |
| 3c | Security safeguards | no | no recorded secret scanning or dependency audit |
| 3d | Review gate before merge | yes | project/AGENTS.md requires human approval; no enforced branch protection claimed |

### 7.2 The level and the missing evidence

**Level:** 2

**Missing evidence for the next level:** Level 1 has 4/4 and Level 2 has 3/3. Level 3 had 2/4 at the audit; even with CI added it has only 3/4 (75%). A recorded secret scan and approved dependency audit would be needed before claiming full Level 3.

## 8. Task 7 — two mitigations and verification

### 8.1 The first mitigation

**Risk:** R1

**What I changed, and what I rejected from the assistant's proposal:**

The assistant added one integer and range guard to canBook and a named regression test. No new package, UI rewrite or pattern was used. The student has not yet confirmed personal diff review. GitHub commit ca0b4d7 records the full change including test.

The test that fails before the fix (or why a test is not feasible):


```text
✖ test_R1_invalid_current_time (1.714743ms)
ℹ tests 1
ℹ suites 0
ℹ pass 0
ℹ fail 1
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 133.134575

✖ failing tests:

test at test/domain.test.mjs:38:1
✖ test_R1_invalid_current_time (1.714743ms)
  AssertionError [ERR_ASSERTION]: now=NaN
  
  true !== false
```


The diff (`git diff`), source hunk excerpt:


```text
diff --git a/sis-05/project/src/booking.ts b/sis-05/project/src/booking.ts
index 7d9a41f..3479741 100644
--- a/sis-05/project/src/booking.ts
+++ b/sis-05/project/src/booking.ts
@@ -3,6 +3,7 @@
 type CanBookArgs = { start: number; end: number; now: number; blocked: boolean; bookings: { start: number; end: number }[]; };
 
 export function canBook({ start, end, now, blocked, bookings }: CanBookArgs): boolean {
+  if (!Number.isInteger(now) || now < 0 || now >= 1440) return false;
   if (!(0 <= start && start < end && end <= 1440)) return false;
   if (start <= now) return false;
   if (end - start > 120) return false;
```



The forward patch only adds a guard; the following actual `git diff -R` output from the byte-matched local source copy shows the corresponding rollback. It is a preview, not an executed rollback.

```diff
diff --git b/sis-05/project/src/booking.ts a/sis-05/project/src/booking.ts
index 3479741..7d9a41f 100644
--- b/sis-05/project/src/booking.ts
+++ a/sis-05/project/src/booking.ts
@@ -3,7 +3,6 @@
 type CanBookArgs = { start: number; end: number; now: number; blocked: boolean; bookings: { start: number; end: number }[]; };
 
 export function canBook({ start, end, now, blocked, bookings }: CanBookArgs): boolean {
-  if (!Number.isInteger(now) || now < 0 || now >= 1440) return false;
   if (!(0 <= start && start < end && end <= 1440)) return false;
   if (start <= now) return false;
   if (end - start > 120) return false;
```

### 8.2 The second mitigation

**Risk:** R2

**What I changed, and what I rejected from the assistant's proposal:**

The assistant added a positive integer guard before filtering and a named regression test. Valid capacity and all-equipment logic remains unchanged. No external validation dependency was added. Student diff approval remains pending. GitHub commit 02de39d includes the full change.

The test that fails before the fix (or why a test is not feasible):


```text
✖ test_R2_invalid_attendee_count (3.163946ms)
ℹ tests 1
ℹ suites 0
ℹ pass 0
ℹ fail 1
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 161.598479

✖ failing tests:

test at test/domain.test.mjs:45:1
✖ test_R2_invalid_attendee_count (3.163946ms)
  AssertionError [ERR_ASSERTION]: attendees=0
```


The diff (`git diff`), source hunk excerpt:


```text
diff --git a/sis-05/project/src/filter.ts b/sis-05/project/src/filter.ts
index 9eb50ea..a84c2c3 100644
--- a/sis-05/project/src/filter.ts
+++ b/sis-05/project/src/filter.ts
@@ -1,6 +1,7 @@
 ﻿import type { Room } from './rooms';
 
 export function filterRooms(rooms: Room[], criteria: { attendees: number; equipment: string[] }): Room[] {
+  if (!Number.isInteger(criteria.attendees) || criteria.attendees < 1) return [];
   return rooms.filter(room => {
     if (room.capacity < criteria.attendees) return false;
     for (const eq of criteria.equipment) {
```



The forward patch only adds a guard; the following actual `git diff -R` output from the byte-matched local source copy shows the corresponding rollback. It is a preview, not an executed rollback.

```diff
diff --git b/sis-05/project/src/filter.ts a/sis-05/project/src/filter.ts
index a84c2c3..9eb50ea 100644
--- b/sis-05/project/src/filter.ts
+++ a/sis-05/project/src/filter.ts
@@ -1,7 +1,6 @@
 ﻿import type { Room } from './rooms';
 
 export function filterRooms(rooms: Room[], criteria: { attendees: number; equipment: string[] }): Room[] {
-  if (!Number.isInteger(criteria.attendees) || criteria.attendees < 1) return [];
   return rooms.filter(room => {
     if (room.capacity < criteria.attendees) return false;
     for (const eq of criteria.equipment) {
```

### 8.3 The final checks

GitHub Actions run [47684386424](https://github.com/jonysama/se-practice/actions/runs/47684386424), final original tests and build, and independent domain checks. The first CI run failed because Vitest discovered the Node test file; commit c8e7361 restricts Vitest discovery to src. Type check, install and both builds succeeded in the second run.


```text
2026-12-06T18:18:18.5816467Z [2m Test Files [22m [1m[32m2 passed[39m[22m[90m (2)[39m
2026-12-06T18:18:18.5821193Z [2m      Tests [22m [1m[32m16 passed[39m[22m[90m (16)[39m
2026-12-06T18:18:22.1440926Z [32m✓ built in 584ms[39m
2026-12-06T18:18:22.2906213Z ✔ AC1: valid interval and duration boundaries (1.120005ms)
2026-12-06T18:18:22.2916149Z ✔ AC2: blocked and overlapping rooms are unavailable; touching is allowed (0.24255ms)
2026-12-06T18:18:22.2925749Z ✔ AC3: capacity and all required equipment (1.261339ms)
2026-12-06T18:18:22.2943703Z ✔ AC4: selected room and input preservation (0.569049ms)
2026-12-06T18:18:22.2945005Z ✔ test_R1_invalid_current_time (0.314189ms)
2026-12-06T18:18:22.2946344Z ✔ test_R2_invalid_attendee_count (0.191259ms)
2026-12-06T18:18:22.3005665Z ℹ tests 6
2026-12-06T18:18:22.3006788Z ℹ suites 0
2026-12-06T18:18:22.3007752Z ℹ pass 6
2026-12-06T18:18:22.3008427Z ℹ fail 0
2026-12-06T18:18:22.3009100Z ℹ cancelled 0
2026-12-06T18:18:22.3009671Z ℹ skipped 0
2026-12-06T18:18:22.3010259Z ℹ todo 0
2026-12-06T18:18:22.3010903Z ℹ duration_ms 101.23433
```


Tests and checks I did not run, and why:

Browser UI/manual interaction and browser end-to-end tests were not run. No dependency audit or secret scanning tool was run; no claims about CVEs or absence of all secrets beyond source inspection. No production deployment. No student-local run was observed.

### 8.4 Updated scores and what remains

| ID | L before | I before | Score before | L after | I after | Score after | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| R1 | 3 | 2 | 6 | 1 | 2 | 2 | test_R1 red then green; final CI passed |
| R2 | 3 | 2 | 6 | 1 | 2 | 2 | test_R2 red then green; final CI passed |
| R5 | 2 | 2 | 4 | 1 | 2 | 2 | CI now runs project checks, but human review still required |

**Remaining limitations and trade-offs:**

The guards cover invalid current time and attendance, not all possible malformed room data. The UI may still retain a stale result after time edits. CI is available but branch protection and security audit remain unverified. The room catalog is fictional and does not implement real booking persistence.

## 9. Tasks 8–9 — background-agent safeguards and the release decision

### 9.1 A hypothetical background-agent task

| Safeguard | For this project |
| --- | --- |
| The task | Investigate stale availability display R3; propose a minimal UI-only fix and regression test |
| Isolation (branch or worktree) | Separate worktree and branch sis-05/r3-ui-review from reviewed head |
| Allowed files | project/src/App.tsx and a new project/src/App.test.tsx if existing tooling supports it; no package changes |
| Commands | git status --short, git diff, npm test, npx --no-install tsc --noEmit, npm run build, independent Node tests |
| Time limit | 30 minutes, then stop and report incomplete results |
| Prohibited operations | No secrets, deployment, destructive commands, dependency changes, network service additions, merge or force push |
| Required artifacts | Change summary, complete diff, actual test logs, build result, residual risk notes |
| Human approval, failure and rollback | Student reviews diff before accepting; on failure keep isolated branch for inspection, do not merge, request human-directed rollback |

### 9.2 Release decision

**Decision:** CONDITIONAL

The proposed decision is conditional for local demonstration only. The original sixteen Vitest tests, six independent domain tests, TypeScript check and Vite build passed in CI after the runner conflict was corrected. R1 and R2 both have observed red and green evidence, reducing their proposed residual scores to two. The project reaches readiness Level 2, not Level 3, because security evidence remains incomplete. R3 has not been reproduced in a browser, and R6 has no recorded dependency audit. The student maintainer must inspect the diffs, verify the UI behavior and approve the report before any release decision is treated as final. No production deployment or PR merge is authorised.

## 10. AI reflection

<!-- AI-assisted revision of the student's supplied draft, not claimed to be independently written. -->
For this assignment, I used ChatGPT (GPT-6.2) to work on the Smart Campus room availability checker. The assistant received the assignment instructions, the repository structure, source files and existing tests. It helped prepare the agent instructions and examine the booking and filtering rules. I did not use DeepSeek for this assignment.

The most useful suggestion was to check invalid input values rather than add new features. R1 concerned the current time in booking.ts: a NaN value could bypass the comparison with the requested start time. R2 concerned attendee counts in filter.ts, where zero and other invalid values could still return rooms. Both regression tests failed before the guards were added. A less successful AI change was introducing a separate Node test file without restricting Vitest discovery. The first CI run failed because Vitest found that file, even though its original sixteen tests passed. Separating the runners resolved the conflict.

The technical checks were carried out by the assistant and GitHub Actions. I still need to independently inspect the diffs and reproduce the checks before claiming personal verification. The evidence shows why a small passing test suite is not enough to establish release readiness.

AGENTS.md describes the permitted commands, test expectations and actions the agent must avoid. Next time I would specify test discovery boundaries from the beginning and require review of the complete CI output before accepting a change.

## 11. AI evidence appendix

The following are actual conversation exchanges, summarized rather than invented as dedicated prompts.

### 11.1 Exchange 1

| | |
| --- | --- |
| Tool and date | ChatGPT web, 6 December 2026 |
| Exact model | GPT-6.2 |
| Prompt (summary) | User supplied SIS 05 instructions, templates and requested a full GitHub submission |
| Output I used | Assistant inspected baseline, proposed risk candidates and prepared technical kit |
| Problems I found in it | Dedicated student-authored review prompt and student verification were missing |
| Changes I made | Assistant proposed R1/R2 guards, tests and no-pattern decision |
| How I verified it | Assistant matched source blob hashes and ran independent baseline/red/green tests |

### 11.2 Exchange 2

| | |
| --- | --- |
| Tool and date | ChatGPT web, 6 December 2026 |
| Exact model | GPT-6.2 |
| Prompt (summary) | User requested assistant complete the work directly |
| Output I used | Assistant committed AGENTS.md, README, R1/R2 guards, independent tests and CI |
| Problems I found in it | Vitest discovered independent Node test file; workflow failed |
| Changes I made | Assistant restricted npm test to src, leaving Node tests separate |
| How I verified it | GitHub Actions run 47684386424 project steps succeeded |

### 11.3 Exchange 3

| | |
| --- | --- |
| Tool and date | ChatGPT web, 6 December 2026 |
| Exact model | GPT-6.2 |
| Prompt (summary) | User supplied a reflection draft and asked for revision and upload; clarified DeepSeek was not used |
| Output I used | Assistant revised reflection and completed technical report with documented limitations |
| Problems I found in it | Original draft named the wrong assistant, risk ID and unsupported memory-leak claim |
| Changes I made | Replaced unsupported claims with actual runner conflict and R1/R2 evidence |
| How I verified it | Compared with repository commits and CI logs; student personal verification is not asserted |

### 11.4 Checks I am keeping as FAIL or ERROR

| Check | Why it stays |
| --- | --- |
| L7 | No recorded dedicated permission-disabled review or exact student prompt forbidding modifications. The actual candidate response and verification are documented without fabricating evidence. |
