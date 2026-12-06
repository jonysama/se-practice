# Week 12 — Lab report

**Name:** Zhanibek Alimkulov
**Group:** Monday 16:00-19:00
**Date:** 6 December 2026

Fill in every section. **Do not delete, rename or renumber the headings.** The checker and the
grader find your answers by them. You can add rows to any table, but never remove its header.

---

## 1. Setup

| | |
| --- | --- |
| Starting point (`week-11`, `week-10`, `week-08` or `new`) | week-11 |
| Baseline commit — Part 1, step 5 | 0a614da3015f93e6a37bb71e3f3f0f73009d3e06 |
| Code-based stack (language, framework, test runner) | TypeScript, React, Vite, Vitest |
| Low-code builder | Node-RED, free self-hosted Community runtime; no cloud account or subscription |
| Assistant (tool) | ChatGPT (web, GitHub editing connector) |
| Its exact model (with its version, or `not displayed`) | GPT-6.2 |
| Where the code build ran (Bolt.new / my computer / Codespace) | GitHub Actions Ubuntu runner |


## 2. Task 1 — the baseline

### 2.1 The frozen version

| | |
| --- | --- |
| Current version (commit hash) | 0a614da3015f93e6a37bb71e3f3f0f73009d3e06 |
| The availability function (file and name) | app/src/booking.ts, availabilityReason and canBook |
| The booking data the page holds now | A-101: 10:00–11:00; B-204: empty list. B2 is not yet present. |
| The behaviour I expect, in one sentence | Check a future start/end interval against selected room, blocked status and existing bookings without changing them. |

### 2.2 The existing checks

GitHub Actions, original Week 11 code copied byte-for-byte, run [47686359418](https://github.com/jonysama/se-practice/actions/runs/47686359418). Commands: `npm ci --no-audit --no-fund`, `npm test`, `npm run build`. Selected actual log lines:

```text
2026-12-06T18:37:05.9382018Z [2m Test Files [22m [1m[32m2 passed[39m[22m[90m (2)[39m
2026-12-06T18:37:05.9383268Z [2m      Tests [22m [1m[32m14 passed[39m[22m[90m (14)[39m
2026-12-06T18:37:07.4560479Z [32m✓ built in 381ms[39m
```

### 2.3 The baseline screenshot

evidence/baseline.png is a real 1200 × 850 Chrome screenshot of the running Week 11 page, captured before any application changes. The original start/end form and room selector are the baseline for comparison. The screenshot was committed by the isolated evidence workflow.


## 3. Task 2 — the common contract, before any build

### 3.1 The user story

As a campus student, I want to choose a start time and duration for Room A-101 and receive a clear availability decision, so that I can plan my study session without modifying the booking list.

Fixed data: A-101, B1 10:00–11:00, B2 14:00–15:00, now 09:00, blocked no unless specified. Order: invalid_time (invalid duration or end after 24:00), past_time (start <= now), too_long (duration > 120), room_blocked, overlap (strict inequalities), available. Invalid clock format is rejected as invalid_time. No real data, login or database.

### 3.2 SC1–SC6, for both builds

| ID | Criterion (the deck's) | Code-based build | Low-code build |
| --- | --- | --- | --- |
| SC1 | Start time must be in the future. | start and now fields; past_time | start and now form fields; past_time expression |
| SC2 | Duration must be greater than zero and at most 120 minutes. | duration input; invalid_time or too_long | duration form input; integer validation and limit |
| SC3 | Overlapping bookings are unavailable. | strict start < booking.end and end > booking.start | JSONata strict overlap against B1 and B2 |
| SC4 | Blocked room is unavailable. | roomBlocked checkbox; room_blocked | roomBlocked yes/no select; room_blocked |
| SC5 | Display a clear decision without changing existing bookings. | result status and fixed readonly bookings | result fields and per-request fixed data |
| SC6 | Invalid input receives understandable feedback. | reasonCode and readable message | reasonCode and readable escaped message |

### 3.3 Inputs and outputs

| Field | Type and allowed values | Code-based control or value | Low-code control or value |
| --- | --- | --- | --- |
| start | HH:MM, same day | text clock field | form clock field |
| durationMinutes | whole minutes | text numeric input, parsed and validated | form text value, JSONata integer check |
| roomBlocked | yes / no | checkbox boolean | yes/no select |
| now | HH:MM, default 09:00 | clock field | form clock field |
| bookings | fixed B1 and B2, unchanged | readonly constant | fixed Change node JSON |
| isAvailable | true / false | boolean in result | calculated boolean |
| reasonCode | six fixed codes | result code | expression output |
| message | clear sentence | React text | escaped template text |


## 4. Task 3 — the code-based build

### 4.1 Three parts

| Part | File in `app/` (and function) | What it does |
| --- | --- | --- |
| Validation | | |
| Availability calculation | | |
| UI display | | |

### 4.2 How to run it

```text
(paste here)
```

### 4.3 The implementation prompt and the answer

What you sent, exactly (the deck's prompt with `[environment]` replaced, and the contract if you sent
it):

```text
(paste here)
```

The assistant's answer, pasted unedited (its description of each changed file is enough if the code
is long):

```text
(paste here)
```

### 4.4 Every changed file, decided

**Decision:** `accept`, `modify` or `reject`.

| File | What the assistant changed | Decision | Why |
| --- | --- | --- | --- |
| | | | |
| | | | |

### 4.5 Desktop and narrow screens

<!-- What evidence/code-desktop.png and evidence/code-narrow.png show, and anything you changed so the
     page works at phone width. Write below this line -->

---

## 5. Task 4 — the low-code build

### 5.1 The builder

| | |
| --- | --- |
| Builder | |
| Plan (must be a free one: say so) | |
| Built-in AI used (`no`, or `yes` and for what) | |
| Export (what is in `lowcode/`) | |

### 5.2 The configuration

| | |
| --- | --- |
| Start-time control | |
| Duration control | |
| Room-status control | |
| Current-time control | |
| Bookings data (where B1 and B2 live) | |
| Availability workflow (the rules, in order) | |
| Expressions or scripts (paste each one) | |

### 5.3 What the builder cannot implement

One row per requirement it could not meet, and what you did instead. If it met them all, one row:
`none`, and how you know.

| Requirement | What I did instead |
| --- | --- |
| | |

### 5.4 Incomplete, mocked or simulated

<!-- Name every part of the low-code build that is not real. "None" only if true. Write below this line -->

---

## 6. Task 5 — the identical tests

| ID | Input | Expected | Code-based observed | Code verdict | Low-code observed | Low-code verdict |
| --- | --- | --- | --- | --- | --- | --- |
| T1 | 11:30, 60 min | available | | | | |
| T2 | 10:30, 60 min | overlap | | | | |
| T3 | 11:30, 60 min, blocked = yes | room_blocked | | | | |
| T4 | 11:30, 0 min | invalid_time | | | | |
| T5 | 11:30, 121 min | too_long | | | | |
| T6 | 08:00, 30 min | past_time | | | | |
| T7 | 13:00, 60 min (ends at B2 start) | available | | | | |
| T8 | run T1–T7 then inspect bookings | unchanged | | | | |


## 7. Task 6 — the engineering effort

### 7.1 Minutes per phase

Whole minutes, timed as you went.

| Phase | Code-based | Low-code |
| --- | --- | --- |
| Setup | | |
| Implementation | | |
| Debugging | | |
| Testing | | |

### 7.2 Results

| | Code-based | Low-code |
| --- | --- | --- |
| Acceptance tests passed (`N/8`, as in §6) | | |
| Unresolved defects (a number) | | |

### 7.3 Review, export and version control

| | Code-based | Low-code |
| --- | --- | --- |
| How a change is reviewed | | |
| How it is exported | | |
| How it is version-controlled | | |

### 7.4 Measured or impression

**Kind:** `measured` or `impression`. At least one of each.

| Statement | Kind |
| --- | --- |
| | |
| | |

---

## 8. Task 7 — the security review

**Result:** `ok`, `issue` or `n/a` (with the reason in the evidence).

| Area | What I inspected or tried | Code-based | Low-code | Evidence |
| --- | --- | --- | --- | --- |
| Input validation and output handling | | | | |
| Permissions and public sharing | | | | |
| Secrets | | | | |
| Connector access | | | | |
| Dependency and platform updates (SCA) | | | | |
| Safe manual runtime checks (DAST) | | | | |

**Only my own builds and my own account were tested:** yes / no

---

## 9. Comparison and recommendation

### 9.1 The comparison matrix

Evidence, not opinions. *Functional tests* is `N/8`, as in §6. *Build and repair time* is
implementation + debugging from §7.1, in minutes.

| Criterion | Code-based | Low-code | Evidence |
| --- | --- | --- | --- |
| Functional tests | | | |
| Build and repair time | | | |
| Customization | | | |
| Security controls | | | |
| Versioning / portability | | | |
| Ongoing cost | | | |

### 9.2 The comparison prompt and the answer

What you sent, exactly (the deck's prompt, then what you attached or pasted):

```text
(paste here)
```

The answer, unedited:

```text
(paste here)
```

### 9.3 Its claims, checked

**Label:** `confirmed`, `plausible` or `unsupported`.

| Claim (from the answer) | What I checked | Label |
| --- | --- | --- |
| | | |
| | | |
| | | |

### 9.4 My recommendation

**Recommended:** code-based / low-code

<!-- At least 40 words, citing your own numbers from §6, §7 and §8. Write below this line -->

### 9.5 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| | |

---

## 10. Reflection

<!-- 80-150 words, in your own words, without the assistant: what the AI produced, what it got
     wrong, and what you verified yourself. Name at least one test case (T1...).
     Worthless: "Low-code was easier but code is more flexible. AI helped a lot."
     Worth everything: "The builder's AI wrote the overlap rule with <=, so T7 (13:00, 60 min) came
     back Unavailable; I fixed the expression to <. The comparison answer said the builder 'encrypts
     all data', which I marked unsupported: nothing on the free plan's settings page says so. Setup
     took 34 minutes against 6." -->

<!-- Write your reflection below this line -->
