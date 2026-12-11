# Week 13 — Lab report

**Name:** Zhanibek Alimkulov
**Group:** Monday 16:00–19:00
**Date:** 11 December 2026

Fill in every section. **Do not delete, rename or renumber the headings.** The checker and the
grader find your answers by them. You can add rows to any table, but never remove its header.
Write GitHub's real issue and pull request numbers (`#4`, not "Issue 1") wherever a number is asked.

---

## 1. Setup

| Item | Value |
| --- | --- |
| Starting point | week-12 |
| Baseline commit | 6d0e6b5 |
| Stack | TypeScript, React, Vite, Vitest 3.2.7 |
| Test command | npm test |
| My GitHub username | jonysama |
| My reviewer's GitHub username (reviews my PR) | — |
| The classmate whose PR I review (GitHub username) | — |
| AI chat for Parts 7–8 (tool) | OpenAI Codex |
| Its exact model | GPT-6; exact revision not displayed |

## 2. Task 1 — the repository baseline

### 2.1 README and .gitignore

| Item | Value |
| --- | --- |
| Setup command in app/README.md | npm ci |
| Test command in app/README.md | npm test |
| What app/.gitignore excludes | .env, .env.*, node_modules, dist, coverage |

```text
week-13/app/.gitignore:1:.env	week-13/app/.env
week-13/app/.gitignore:3:node_modules	week-13/app/node_modules
```

### 2.2 The baseline tests

```text
npm test

> smart-campus-availability@0.0.0 test
> vitest run


 RUN  v3.2.7 /workspace/scratch/ea5017ed39a6/w13/week-13/app

 ✓ src/booking.test.ts (2 tests) 5ms
stdout | src/availability.test.ts > Week 12 common contract > T1
T1 {"isAvailable":true,"reasonCode":"available","message":"Room A-101 is available for the requested interval."}

stdout | src/availability.test.ts > Week 12 common contract > T2
T2 {"isAvailable":false,"reasonCode":"overlap","message":"The requested interval overlaps an existing booking."}

stdout | src/availability.test.ts > Week 12 common contract > T3
T3 {"isAvailable":false,"reasonCode":"room_blocked","message":"Room A-101 is blocked."}

stdout | src/availability.test.ts > Week 12 common contract > T4
T4 {"isAvailable":false,"reasonCode":"invalid_time","message":"Enter valid HH:MM times and a positive whole-minute duration ending by 24:00."}

stdout | src/availability.test.ts > Week 12 common contract > T5
T5 {"isAvailable":false,"reasonCode":"too_long","message":"A booking can last at most 120 minutes."}

stdout | src/availability.test.ts > Week 12 common contract > T6
T6 {"isAvailable":false,"reasonCode":"past_time","message":"Choose a start time later than the current time."}

stdout | src/availability.test.ts > Week 12 common contract > T7
T7 {"isAvailable":true,"reasonCode":"available","message":"Room A-101 is available for the requested interval."}

stdout | src/availability.test.ts > Week 12 common contract > T8 preserves both bookings after the same seven checks
T8 unchanged [{"id":"B1","start":600,"end":660,"label":"10:00–11:00"},{"id":"B2","start":840,"end":900,"label":"14:00–15:00"}]

 ✓ src/availability.test.ts (15 tests) 18ms
 ✓ src/explain.test.ts (12 tests) 41ms

 Test Files  3 passed (3)
      Tests  29 passed (29)
   Start at  20:22:35
   Duration  664ms (transform 213ms, setup 0ms, collect 344ms, tests 64ms, environment 1ms, prepare 324ms)
```

## 3. Task 2 — the issues

### 3.1 Two issues

|  | Issue #1 — the message | Issue #2 — the regression test |
| --- | --- | --- |
| GitHub number | #18 | #19 |
| Title | Improve feedback for invalid duration > 120 | Add a regression test for 121 minutes |
| Current behaviour | Only the limit appears for a 121-minute request. | T5 checks the code and that the message has some text. |
| Expected behaviour | Show the value, limit and corrective action. | Fail if the feedback loses a required fact. |
| Acceptance criteria | AC2 duration is > 0 and <= 120 minutes. AC6 invalid inputs show understandable feedback. | C3 checks the full 121-minute message and code. C2 stays available at 120. |
| Owner (assignee) | jonysama | jonysama |
| Labels | enhancement | enhancement |
| Status | open | open |
| Linked to | Referenced by #19 | #18 in issue body |

### 3.2 The board

evidence/issues.png shows the two open issues in the GitHub issue list.

## 4. Task 3 — the branch and the change

### 4.1 The branch

| Item | Value |
| --- | --- |
| Branch name | fix/duration-feedback |
| Created from | week-13 at 6d0e6b5 |

### 4.2 Its commits

| Commit (short hash) | Message | Issue |
| --- | --- | --- |
| 7d6c35a | test: pin 121-minute feedback and the 120-minute boundary (#19) | #19 |
| 8af6b49 | fix: explain how to shorten an over-limit booking (#18) | #18 |

### 4.3 The changed files

| File in app/ | What changed | Issue |
| --- | --- | --- |
| src/availability.test.ts | Added an exact feedback assertion and tested the neighbouring boundary. | #19 |
| src/availability.ts | Formats the too_long message with the validated duration. | #18 |

### 4.4 The message, before and after

| Item | Value |
| --- | --- |
| Before (baseline) | A booking can last at most 120 minutes. |
| After (branch) | You requested 121 minutes. Choose 120 minutes or less. |

## 5. Task 4 — the tests

### 5.1 C1–C7, before and after

| ID | Input | Expected | Before: observed | After: observed | Verdict |
| --- | --- | --- | --- | --- | --- |
| C1 | 11:30, 0 min | invalid_time | invalid_time — Enter valid HH:MM times and a positive whole-minute duration ending by 24:00. | invalid_time — Enter valid HH:MM times and a positive whole-minute duration ending by 24:00. | PASS |
| C2 | 11:30, 120 min | available | available — Room A-101 is available for the requested interval. | available — Room A-101 is available for the requested interval. | PASS |
| C3 | 11:30, 121 min | too_long | too_long — A booking can last at most 120 minutes. | too_long — You requested 121 minutes. Choose 120 minutes or less. | PASS |
| C4 | 10:30, 60 min | overlap | overlap — The requested interval overlaps an existing booking. | overlap — The requested interval overlaps an existing booking. | PASS |
| C5 | 11:30, 60 min, blocked | room_blocked | room_blocked — Room A-101 is blocked. | room_blocked — Room A-101 is blocked. | PASS |
| C6 | 13:00, 60 min | available | available — Room A-101 is available for the requested interval. | available — Room A-101 is available for the requested interval. | PASS |
| C7 | Compare B1 and B2 after C1–C6 | unchanged | unchanged — B1 10:00–11:00; B2 14:00–15:00 | unchanged — B1 10:00–11:00; B2 14:00–15:00 | PASS |

### 5.2 The suite on the branch

src/availability.test.ts — C3 gives actionable feedback for 121 minutes while C2 accepts 120. The test failed against the old message. See evidence/regression-before.txt.

```text
npm test

> smart-campus-availability@0.0.0 test
> vitest run


 RUN  v3.2.7 /workspace/scratch/ea5017ed39a6/w13/week-13/app

 ✓ src/booking.test.ts (2 tests) 4ms
stdout | src/availability.test.ts > Week 12 common contract > T1
T1 {"isAvailable":true,"reasonCode":"available","message":"Room A-101 is available for the requested interval."}

stdout | src/availability.test.ts > Week 12 common contract > T2
T2 {"isAvailable":false,"reasonCode":"overlap","message":"The requested interval overlaps an existing booking."}

stdout | src/availability.test.ts > Week 12 common contract > T3
T3 {"isAvailable":false,"reasonCode":"room_blocked","message":"Room A-101 is blocked."}

stdout | src/availability.test.ts > Week 12 common contract > T4
T4 {"isAvailable":false,"reasonCode":"invalid_time","message":"Enter valid HH:MM times and a positive whole-minute duration ending by 24:00."}

stdout | src/availability.test.ts > Week 12 common contract > T5
T5 {"isAvailable":false,"reasonCode":"too_long","message":"You requested 121 minutes. Choose 120 minutes or less."}

stdout | src/availability.test.ts > Week 12 common contract > T6
T6 {"isAvailable":false,"reasonCode":"past_time","message":"Choose a start time later than the current time."}

stdout | src/availability.test.ts > Week 12 common contract > T7
T7 {"isAvailable":true,"reasonCode":"available","message":"Room A-101 is available for the requested interval."}

 ✓ src/explain.test.ts (12 tests) 29ms
stdout | src/availability.test.ts > Week 12 common contract > T8 preserves both bookings after the same seven checks
T8 unchanged [{"id":"B1","start":600,"end":660,"label":"10:00–11:00"},{"id":"B2","start":840,"end":900,"label":"14:00–15:00"}]

 ✓ src/availability.test.ts (16 tests) 16ms

 Test Files  3 passed (3)
      Tests  30 passed (30)
   Start at  20:23:30
   Duration  554ms (transform 194ms, setup 0ms, collect 313ms, tests 49ms, environment 1ms, prepare 291ms)
```

### 5.3 Before and after

The browser screenshots show the same 11:30 request for 121 minutes. Both display too_long and preserve both bookings. The new message gives the duration and the correction.

## 6. Task 5 — the pull request

| Item | Value |
| --- | --- |
| Pull request URL | https://github.com/jonysama/se-practice/pull/20 |
| Base ← compare | week-13 ← fix/duration-feedback |
| Title | Improve duration feedback and test the 121-minute boundary |
| Issues linked | #18 and #19 |

```text
## Problem
#18 requests actionable duration feedback. #19 tracks the regression test.

## Changed files
`src/availability.ts` formats the message after the booking rule decides. `src/availability.test.ts` checks the exact feedback and the 120-minute boundary.

## Test evidence
29 baseline tests passed. The new test failed with the old wording and all 30 passed after the fix. C1–C7 cover zero, 120, 121, overlap, blocked, adjacent and unchanged bookings.

![Before](https://raw.githubusercontent.com/jonysama/se-practice/week-13/week-13/evidence/before.png)
![After](https://raw.githubusercontent.com/jonysama/se-practice/week-13/week-13/evidence/after.png)

## Risks
The exact-text assertion will need updating for a deliberate copy edit. Human review is pending.
```

## 7. Task 6 — the human code review

### 7.1 The review I received

Awaiting a classmate’s review of PR #20. No comments, responses or decision are recorded.

### 7.2 The review I gave

Awaiting the classmate’s pull request and the author’s own review.

## 8. Task 7 — the simulated AI-agent review

### 8.1 The prompt and the answer

```text
Review this pull request diff in read-only mode: do not rewrite or modify any file. Review it three times, as three reviewers: a security reviewer (permissions, secrets, input risks), a performance reviewer (unnecessary work, regressions) and a test reviewer (missing cases, weak assertions). For each finding give the file and line, a severity (high, medium or low) and the evidence.
Attached diff: /tmp/w13-fix.diff. Only read this diff. Limit response to three concise findings.
```

```text
- **Tests · Medium** — `week-13/app/src/availability.test.ts:47` checks the message only for 121 minutes. Hardcoding `121` would pass. Add a second valid over-limit request, such as 122 minutes, and assert that its message contains `122`.
- **Performance · Low** — `week-13/app/src/availability.ts:28` rebuilds the bookings array and allocates an object per booking on every validated request. This predates the change. If `BOOKINGS` is static, the projection can run once at module load.

The security pass found no issue in the supplied diff.
```

### 8.2 The findings, classified

These checks were performed by Codex. Student classifications await personal inspection.

| Reviewer | Finding | File and line | Severity | Classification | What I checked |
| --- | --- | --- | --- | --- | --- |
| security | No new unsafe output path identified | src/availability.ts:30 | low | confirmed | Read validateRequest and the React text interpolation in App.tsx. Only the validated numeric duration is interpolated. |
| performance | The two booking entries are copied for each check | src/availability.ts:28 | low | confirmed | Compared the same map call before and after; the patch adds no booking iteration. |
| tests | The new test exercises only one rejected duration | src/availability.test.ts:47 | medium | confirmed | Read the assertion and searched the suite for another over-limit message with a different value. |

## 9. Tasks 8–9 — the background-agent task, the merge, the evidence

### 9.1 The agent-task prompt and the answer

```text
Draft a bounded background-agent task for a 121-minute validation test. Use an isolated feature branch and fictional test data only. Allow only repository inspection, focused edits and local tests. Return a diff, test output and a reviewable PR description. Require human approval before merge; do not deploy.
Issue #19. Relevant files: week-13/app/src/availability.test.ts, availability.ts, validation.ts, booking.ts. From week-13/app run npm test. Provide a short specification only.
```

```text
**Issue #19 — 121-minute validation test**

Create an isolated `issue-19-validation-121` branch. Inspect `availability.test.ts`, `availability.ts`, `validation.ts`, and `booking.ts` under `week-13/app/src/` to identify the applicable duration rule. If the expected result is unclear from issue #19 and the repository, flag the ambiguity for review.

Add a regression test in `availability.test.ts` using a fictional booking lasting exactly 121 minutes. Make every other input valid so the assertion isolates the duration rule. Limit edits to the test and any focused source correction required by the documented rule.

Run `npm test` from `week-13/app`. Return the diff, the test output, and a draft PR description explaining the expected behavior and observed result. Stop for human review. Merge requires human approval. Deployment is out of scope.
```

### 9.2 My background-agent task

| Item | Value |
| --- | --- |
| Goal (the issue) | #19: reproduce the incorrect feedback and pin C2/C3. |
| Allowed files | Edit only app/src/availability.test.ts. Inspect availability.ts, booking.ts and validation.ts. Report source defects for #18. |
| Allowed commands | git status, git diff, git log, npm test from week-13/app. |
| Runtime limit | 15 minutes; stop and return logs on timeout. |
| Sandbox | Separate worktree and test branch, fictional room A-101, preinstalled dependencies. |
| Forbidden | Secrets, production access, deployment, dependency changes, pushing or merging directly into main or week-13. |
| Must return | Feature branch, diff, red and green test logs where available, reviewable pull request description. |
| Human approval | A classmate reviews the diff and a human approves before merge. |
| Rollback | Close the unmerged PR; main and week-13 keep their existing commits. |

### 9.3 The merge gate

| Gate (deck slide 29) | Met | Evidence |
| --- | --- | --- |
| Issue is clear and linked to the PR | yes | #18 and #19 are linked in PR #20. |
| Diff is focused; no secrets or unrelated changes | yes | Two app files, only formatting and regression assertions. |
| Required tests pass and evidence is visible | yes | 30/30 tests passed; C1–C7 and both browser screenshots recorded. |
| Reviewer questions are answered | no | No human review comments have been received. |
| Human reviewer approves before merge | no | PR #20 has no classmate approval. |

**Decision:** NO MERGE

| Item | Value |
| --- | --- |
| Merge commit (if merged) | None |
| Blocker and next step (if NO MERGE) | Request a classmate review, answer the questions and rerun tests on the reviewed commit. |

```text
* 6d0e6b5 week-13: baseline with README and .gitignore
* 758f541 setup: add name, group and gitignore
* 171506c Initial commit
```

### 9.4 The evidence trace

| Item | Value |
| --- | --- |
| Issue IDs | #18 and #19 |
| Branch | fix/duration-feedback |
| Commit IDs | 7d6c35a and 8af6b49 |
| Pull request | https://github.com/jonysama/se-practice/pull/20 |
| Reviewer | Awaiting classmate assignment |
| Test result | 30/30 on feature, 7/7 browser cases |
| Final merge status | NO MERGE — awaiting human review |

### 9.5 Checks I am keeping as FAIL or ERROR

No peer review has taken place. The original app stays on week-13 until the gate passes.

| Check | Why it stays |
| --- | --- |
| A1 | The regression test is on the feature branch. Moving it into week-13 requires the human merge gate. |
| E3 | A screenshot of an actual review requires a classmate’s comments. |
| L1 | Reviewer usernames are pending. |
| L7 | No incoming human review yet. |
| L8 | The classmate’s PR and outgoing review are pending. |
| L13 | Personal reflection is pending. |

## 10. Reflection

Awaiting the student’s own 80–150 words about the collaboration.

