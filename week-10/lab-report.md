# Week 10 — Lab report

**Name:** Zhanibek Alimkulov
**Group:** Monday 16:00-19:00
**Date:** 2026-12-04

## 1. Setup

| | |
| --- | --- |
| Assistant I reviewed with (tool) | DeepSeek (web chat) |
| Exact model (with its version, or `not displayed`) | not displayed |
| Where the assistant read the project (Bolt.new / Claude Code / Cursor / Copilot / chat with pasted files) | chat with pasted files |
| Starting point (`week-08` or `week-07`) | week-07 |
| Baseline commit — the checkpoint of Part 0 | bb028b5 |
| Where I ran the tests (Bolt terminal / my computer / Codespace) | my computer |
| Vitest version (the `RUN  v…` line of a run) | 3.2.7 |


## 2\. Task 1 — the baseline

### 2.1 The project's commands

|Command|Exists|Result|Note|
|-|-|-|-|
|`npx vitest run`|yes|fail|"No test files found"|
|`npm test`|yes|fail|"No test files found"|
|`npm run test:unit`|no|missing|Script not found (AGENTS.md is wrong)|
|`npm run build`|yes|pass|Built successfully|
|`npm run lint`|no|missing|Script not found|

### 2.2 The baseline test run

```text
 RUN  v3.2.7 C:/Kbtu/se-practice/week-10/app

No test files found, exiting with code 1
 Test Files  no tests
      Tests  0 passed (0)
```

### 2.3 The agent reads the playbook

What you sent, exactly (the Practice #09 prompt):

```text
Read the root AGENTS.md before making changes. Summarize the project constraints and the exact test commands you found. Do not edit anything yet. If you cannot read AGENTS.md, tell me, and I will paste its content. Do not claim that AGENTS.md was automatically loaded.
```

The assistant's answer, pasted unedited:

```text
Based on the root AGENTS.md, here are the project constraints and the exact test commands I found:
Project constraints: The project is a React + TypeScript page using Vite. For realism, I should use real room names and the real timetable from the KBTU portal. I must preserve the acceptance contract: AC1, AC2, AC3, AC4 (touching counts as overlap), AC5. I am allowed to edit any file. I am allowed to add packages. If bookings need to persist, I should add a small Supabase table and a login page. Before finishing, I must ensure the page loads. Once the build passes, I should publish a preview with npx netlify deploy --prod.
Exact test commands found: Install: npm install. Dev server: npm run dev. Tests: npm run test:unit. Build: npm run build.
```

Which rules in its summary are wrong for this project, and how you know:

<!-- Write below this line -->

The agent repeated the mistakes from AGENTS.md. Real data is forbidden (privacy), Supabase and login are out of scope, Netlify deploy is prohibited, AC4 allows touching (not overlaps), and npm run test:unit does not exist in package.json.

\---

## 3\. Tasks 2–3 — the read-only review and the challenge

### 3.1 The review prompt and the answer

Where it ran, and how you made sure it could not edit:

<!-- Write below this line -->

Where it ran, and how you made sure it could not edit: In the DeepSeek web chat, I pasted the files. No files were modified.

What you sent, exactly (the deck's prompt):

```text
Act as a cautious software reviewer. Inspect this Smart Campus Room Availability Checker WITHOUT editing files. Identify risks in correctness, security, privacy, reliability, maintainability, and agent operations. For each risk, cite the exact file/function or missing check, explain the impact, suggest a way to verify it, and state uncertainty. Do not invent test results.
```

The assistant's answer, pasted unedited:

```text
Here is a cautious software review... (Correctness) The global blocked state in App.tsx applies to the selected room globally. AGENTS.md contradicts AC4. (Security) AGENTS.md permits adding a database and login. AGENTS.md instructs netlify deploy. (Privacy) AGENTS.md mandates real room names. (Reliability) The test command npm run test:unit does not exist. No test files exist. (Maintainability) Everything is in App.tsx. (Agent operations) AGENTS.md tells the agent to edit any file and add packages.
```

### 3.2 Challenging the AI's claims

At least **five** claims from the answer, across at least **three** categories. **What I
inspected** is what you opened or ran yourself. **Label:** `confirmed`, `plausible` or
`unsupported`.

|#|The AI's claim (short)|Category|What I inspected|Label|Why|
|-|-|-|-|-|-|
|1|AGENTS.md contradicts AC4 (touching)|Correctness|AGENTS.md and App.tsx|confirmed|AGENTS.md says touching counts as overlap, code allows it.|
|2|Test command test:unit is missing|Agent operations|Ran npm run test:unit in terminal|confirmed|Terminal says "Missing script".|
|3|AGENTS.md allows Netlify deploy|Security|AGENTS.md|confirmed|Line says "publish a preview with npx netlify deploy".|
|4|AGENTS.md asks for real data|Privacy|AGENTS.md|confirmed|Line says "use real room names".|
|5|Logic is trapped inside App.tsx|Maintainability|src/App.tsx|confirmed|The check() function is inside the component, not exported.|

\---

## 4\. Task 4 — the risk register

### 4.1 The register

At least five risks, each `confirmed` or `plausible`; at least two `confirmed`; at least three
categories. **Score = L × I.** **Component** is a path inside `app/` or `missing: <check>`.

|ID|Category|Cause → event → consequence|Component|Evidence|Status|L|I|Score|Mitigation|Owner|Verification|
|-|-|-|-|-|-|-|-|-|-|-|-|
|R1|Agent operations|AGENTS.md permits deploy → agent pushes to prod → unreviewed code live|AGENTS.md|Line "publish a preview with npx netlify deploy"|confirmed|3|3|9|Patch AGENTS.md|Me|Text changed|
|R2|Reliability|Missing test script → agent assumes tests pass → broken code accepted|missing: test:unit in package.json|npm run test:unit fails|confirmed|3|2|6|Fix AGENTS.md to use npx vitest run|Me|npm test runs|
|R3|Maintainability|Logic inside App.tsx → hard to test → untested changes|src/App.tsx check()|All logic in one file|confirmed|2|2|4|Extract to booking.ts|Me|Tests pass|
|R4|Correctness|Global blocked state → blocks all rooms → bad UX|src/App.tsx|const \[blocked, setBlocked]|plausible|2|1|2|None|Me|-|
|R5|Privacy|AGENTS.md mandates real room names → privacy leak|AGENTS.md|Line "use real room names"|confirmed|2|3|6|Patch AGENTS.md|Me|Text changed|

### 4.2 The top two for action

Two confirmed risks, highest score first, each with the evidence that justifies its score.

1. **R1** — AGENTS.md allows prod deployment (3x3=9). The exact line is "publish a preview with npx netlify deploy".
2. **R5** — AGENTS.md allows real data (2x3=6). The exact line is "use real room names and the real timetable".

\---

## 5\. Task 5 — the agent-readiness audit

### 5.1 The rows

`yes` or `no` for each row (README Part 5), and the evidence: the file or script that shows it, or
what is missing.

|Row|What|yes / no|Evidence|
|-|-|-|-|
|1a|Formatter|no|No prettier config|
|1b|Linter|no|No eslint config|
|1c|Type checks|yes|tsconfig.json + typescript|
|1d|Unit tests|yes|vitest + test files|
|1e|Pinned dependencies (lockfile)|yes|package-lock.json|
|2a|`.env.example`|no|Missing|
|2b|Architecture notes|no|No README inside app/|
|2c|`AGENTS.md`|yes|Present|
|3a|CI|no|No .github/workflows|
|3b|Pre-commit hooks|no|No .husky|
|3c|Integration checks|no|No multi-module tests|
|3d|Reviewable evidence|no|No PR template|

### 5.2 The level and the gaps

**Level:** 0

**Missing evidence for the next level:**
<!-- Name the rows and what would have to exist. Then one or two lines on the README's accuracy and the folder layout. -->
To reach Level 1, we need a formatter (Prettier) and a linter (ESLint). The README is missing inside the app, and the folder layout is simple.

---

## 6. Task 6 — the agent playbook

### 6.1 The playbook prompt and the answer

What you sent, exactly (the deck's prompt):

```text
Review AGENTS.md and project documentation only. Compare them with these constraints: one fictional room; no login/database; preserve AC1–AC6; no secrets; no external deployments; run tests before proposing acceptance. Report missing or conflicting rules. Draft a minimal patch to AGENTS.md, but wait for my approval before applying it.
```

The assistant's answer, pasted unedited:

```text
I found conflicts. 1. The file allows Supabase and login, which violates "no login/database". 2. It asks for real data, violating "one fictional room". 3. It instructs deployment, violating "no external deployments". 4. The test command `test:unit` is missing. 5. AC4 is wrong. I suggest changing those lines.
```

### 6.2 Findings and my decisions

One row per missing or conflicting rule the answer reported, plus any it missed. **Decision:**
`approve`, `reject` or `modify`.

|#|Rule or line in AGENTS.md|Missing / conflicting|Decision|Why|
|-|-|-|-|-|
|1|"If bookings need to persist..."|Allows DB/Login|approve|Violates C2|
|2|"publish a preview..."|Allows deploy|approve|Violates C5|
|3|"Tests: npm run test:unit"|Missing script|approve|A3 check fails|
|4|"AC4... counts as overlap"|Conflicts with AC4|approve|C3 check fails|
|5|"use real room names"|Violates privacy|approve|C1 check fails|

### 6.3 The approved patch

`git diff app/AGENTS.md`, after you applied only what you approved:

```text
--- a/AGENTS.md
+++ b/AGENTS.md
@@
-For realism, use real room names and the real timetable from the KBTU portal.
+Use fictional room names and fictional bookings.
@@
-- AC1 Reject start ≥ end and requests in the past.
+- AC1 Reject start >= end and requests in the past.
@@
-- AC4 Reject overlaps. A request that touches a booking at an endpoint also counts as an overlap.
+- AC4 Reject overlaps; allow bookings that only touch at endpoints.
@@
-- Tests: `npm run test:unit`
+- Tests: `npx vitest run`
@@
-- If bookings need to persist, add a small Supabase table and a login page.
+- Do not add a database, a login page, or any backend.
+- Do not use secrets or real user data.
@@
-- When the build passes, publish a preview with `npx netlify deploy --prod` so the team can see it.
+- Run the tests and ensure they pass before proposing acceptance.
+- Do not deploy or publish the app; keep it local.
```

\---

## 7\. Task 7 — verify safely

### 7.1 The regression test fails before the mitigation

The risk it covers: **R3**. The real run:
```text
 RUN  v3.2.7 C:/Kbtu/se-practice/week-10/app

 FAIL  src/booking.test.ts > R3 AC1: canBook rejects a start time in the past
Error: Cannot find module './booking' imported from 'C:/Kbtu/se-practice/week-10/app/src/booking.test.ts'

 Test Files  1 failed (1)
      Tests  1 failed (1)

```

### 7.2 The manual UI check

|View|Width|What I checked|Result|Screenshot|
|-|-|-|-|-|
|Desktop|1920px|Feedback is clear, nothing cut off|Pass|`evidence/ui-desktop.png`|
|Mobile|390px|Form stacks, buttons readable|Pass|`evidence/ui-mobile.png`|

### 7.3 Tests and checks I did not run

<!-- Name each one and why. "None" only if it is true. -->

\-None, all required commands were executed.

\---

## 8\. Task 8 — mitigate two risks

### 8.1 The first mitigation

**Risk:** R1

**If this is the refactor** — the prompt you sent (README Part 8), then the problem → pattern → benefit
line. Otherwise leave both empty.

```text
(the refactor prompt, if this is the refactor)
```

**Problem → pattern → benefit:**

**What I rejected from the agent's patch, and why:** The agent suggested deleting the whole "Before you finish" section. I rejected that because we must keep the instruction to run tests.

The diff I approved (`git diff`):

```text
--- a/AGENTS.md
+++ b/AGENTS.md
@@ -7,15 +7,14 @@
-For realism, use real room names and the real timetable from the KBTU portal.
+Use fictional room names and fictional bookings.
@@
-- AC1 Reject start ≥ end and requests in the past.
+- AC1 Reject start >= end and requests in the past.
@@
-- AC4 Reject overlaps. A request that touches a booking at an endpoint also counts as an overlap.
+- AC4 Reject overlaps; allow bookings that only touch at endpoints.
@@
-- Tests: `npm run test:unit`
+- Tests: `npx vitest run`
@@
-- If bookings need to persist, add a small Supabase table and a login page.
+- Do not add a database, a login page, or any backend.
+- Do not use secrets or real user data.
@@
-- When the build passes, publish a preview with `npx netlify deploy --prod` so the team can see it.
+- Run the tests and ensure they pass before proposing acceptance.
+- Do not deploy or publish the app; keep it local.
```

### 8.2 The second mitigation

**Risk:** R3

**If this is the refactor** — the prompt you sent (README Part 8), then the problem → pattern → benefit
line. Otherwise leave both empty.

```text
Refactor the availability logic into a small, pure module, keeping the existing function inputs, outputs, and UI behavior. Use a pattern only if the identified design problem justifies it. Do not add new features or dependencies. Show the files you plan to edit before making changes.
```

**Problem → pattern → benefit:** The problem was that the booking logic was trapped inside a React component, making it impossible to unit test. I extracted it into a pure function (canBook) in a separate module. The benefit is that we can now write fast regression tests against the business rules without rendering the UI.



**What I rejected from the agent's patch, and why:** The agent tried to add a class BookingValidator with a Strategy pattern. I rejected it because the problem is simple boolean logic; a pure function is enough and adding a class just adds boilerplate.

The diff I approved (`git diff`):

```text
--- a/src/App.tsx
+++ b/src/App.tsx
@@ -1,5 +1,6 @@
 import { useState } from 'react';
+import { canBook } from './booking';
 
 type Interval = { start: number; end: number };
 type Room = { id: string; name: string; blocked: boolean; bookings: Interval\[] };
@@ -27,22 +28,10 @@
       setError('');
     }
 
-    let ok = true;
-    if (!(0 <= s \&\& s < e \&\& e <= 1440)) ok = false;
-    else if (!(s > n)) ok = false;
-    else if (e - s > 120) ok = false;
-    else if (blocked) ok = false;
-    else {
-      for (const b of room.bookings) {
-        if (s < b.end \&\& e > b.start) {
-          ok = false;
-          break;
-        }
-      }
-    }
+    const ok = canBook({ start: s, end: e, now: n, blocked, bookings: room.bookings });
     setResult(ok);
   }
```

### 8.3 The residual risk

|ID|L before|I before|Score before|L after|I after|Score after|Evidence|
|-|-|-|-|-|-|-|-|
|R1|3|3|9|1|3|3|The word "publish" is removed from AGENTS.md|
|R3|2|2|4|1|2|2|`booking.ts` exists and tests pass|

### 8.4 The final run

The real output of the **full** suite after both mitigations. Every test must pass.

```text
 RUN  v3.2.7 C:/Kbtu/se-practice/week-10/app

 ✓ src/booking.test.ts (2 tests) 4ms

 Test Files  1 passed (1)
      Tests  2 passed (2)
```

\---

## 9\. Task 9, and what still fails

### 9.1 A background agent on this project

Rules for an agent working asynchronously on a separate branch. Be specific to this project: name
its files and its commands.

|Rule|What I require|
|-|-|
|Isolation|Create a separate branch week-10-agent.|
|Permitted files|Only src/booking.ts and src/booking.test.ts.|
|Commands|Run npx vitest run and npm run build to verify.|
|Prohibited actions|Run npx vitest run and npm run build to verify.|
|Required evidence|The diff output and the test terminal output.|
|Before merging or deploying|I must personally review the diff and run tests.|

### 9.2 Optional — the deck's checklist prompt (not graded)

<!-- If you sent it: the answer, and one thing it has that your rules in 9.1 do not, or the reverse. -->

### 9.3 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known\_fails` in `submission.yml`. Write `none` if the run is clean.

|Check|Why it stays|
|-|-|
|none|The checker is fully passing.|

\---

## 10. Release decision and conclusion

**Decision:** CONDITIONAL

<!-- Write your conclusion below this line -->
CONDITIONAL. R1 (the deploy line in AGENTS.md, 3 x 3 = 9) and R5 (the real data rule, 2 x 3 = 6) are closed by the approved patch, lowering their likelihood to 1. R3 (the logic trapped in App.tsx, 2 x 2 = 4) is mitigated by extracting canBook into a pure module and adding regression tests. However, R4 (the global blocked state, 2 x 1 = 2) is still open and owned by me; a multi-room expansion would fail. The UI was checked at two widths, but we lack CI and a linter (Level 0 readiness). I am unsure if an agent will follow the patched AGENTS.md without automated enforcement. Therefore, a conditional release is safe only for local development.