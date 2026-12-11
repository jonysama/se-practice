# SIS #06 — Report

**Name:**
**Group:**
**Date:**

Fill in every section. **Do not delete, rename or renumber the headings.** The checker and the
grader find your answers by them. You can add rows to any table, but never remove its header.

---

## 1. Setup

| | |
| --- | --- |
| Application (name, and what it does in one line) | |
| The feature (one line) | |
| Starting version (`new`, or the commit hash of the unchanged starting version) | |
| Code-based stack (language, framework) | |
| Low-code platform and plan | |
| Assistant (tool) | |
| Exact model (with its version, or `not displayed`) | |
| Environment (OS, browser, editor, runtime versions) | |

---

## 2. Task 1 — baseline and requirements

### 2.1 User, problem, feature and scope

A student society is preparing a small run of flyers. Its volunteers usually know how many copies they want, but they buy paper by the sheet. One extra copy can require another full sheet. A volunteer also needs to know when the printer is unavailable before treating a paper estimate as actionable. The feature answers one question: how many single-sided A4 sheets should the volunteer set aside for this run?

The volunteer enters the number of flyers, selects a finished size and supplies the printer status for this demonstration. Two A5 flyers or four A6 flyers fit on one sheet. Any partially used sheet counts as a whole sheet. An invalid request must explain which field to correct. An offline printer must produce a failure message even when the size and quantity are valid. The result is an estimate for one request. Repeating it neither creates a job nor adds to an inventory total. The two builds use the same fictional printer status and do not need an account, a network printer or a price list.

### 2.2 Acceptance criteria

| ID | Observable criterion | Kind | How I check it |
| --- | --- | --- | --- |
| AC1 | Round the required number of A4 sheets up. | normal | T1 and T7 leave one unfilled sheet. |
| AC2 | Accept 1 and 500; reject other quantities outside this range and noncanonical integer text. | invalid | T2–T6 and T9. |
| AC3 | Validate size and status in that order after quantity. | invalid | T10 and T11. |
| AC4 | Return offline feedback with no sheet estimate for a valid offline request. | failure | T8. |
| AC5 | Repeated estimates return identical output and create no job. | normal | Run T7 twice without restarting. |

### 2.3 Feature contract

| Part | Specification |
| --- | --- |
| Inputs (types, allowed ranges) | Quantity as canonical ASCII digits 1–500; size exactly A5 or A6; status exactly Ready or Offline. |
| Outputs | One text field: N sheet / N sheets, or one explanatory message. |
| Rules | Check quantity, size and status, then handle Offline. For Ready, divide by two or four and round up. No persistent state. |
| Error feedback | Use the exact messages in the test table. |

| # | Input | Expected result |
| --- | --- | --- |
| 1 | 5 / A5 / Ready | 3 sheets |
| 2 | 0 / A5 / Ready | Enter a quantity from 1 to 500. |
| 3 | 12 / A5 / Offline | Printer offline. Try again later. |

## 3. Task 2 — code-based implementation

### 3.1 Structure

The file in `code/` for each part (add the function name if you like: `code/logic.js: decide`).

| Part | File in `code/` | What it does |
| --- | --- | --- |
| Input validation | | |
| Core logic | | |
| User-facing output | | |

### 3.2 Build and run

The commands, exactly as in `code/README.md`:

```text
(paste here)
```

### 3.3 Demonstration

<!-- Name the screenshot(s) in evidence/ (code-....png) and say what each shows. Write below this line -->

### 3.4 AI prompts, edits and my own decisions

**Kind:** `prompt` (what you asked), `edit` (a substantive change to the AI's output) or `decision`
(a choice you made yourself). At least three rows, at least one `prompt` and one `decision`.

| # | Kind | What | Why |
| --- | --- | --- | --- |
| 1 | | | |
| 2 | | | |
| 3 | | | |

---

## 4. Task 3 — low-code implementation

### 4.1 Platform

| | |
| --- | --- |
| Platform | |
| Plan (`free` and its name) | |
| Built-in AI used? (`no` / `yes`: what it generated) | |
| Export in `lowcode/` (the file names, or `none`: see `lowcode/README.md`) | |

### 4.2 Configuration

How each part of the contract (§2.3) is configured in the builder.

| Part | How I configured it |
| --- | --- |
| Inputs | |
| Rules | |
| Outputs | |
| Sample data | |
| Expressions | |

### 4.3 Restrictions and workarounds

| Restriction | Workaround |
| --- | --- |
| | |

### 4.4 Incomplete, mocked or simulated

<!-- Everything in the low-code version that is incomplete, mocked or simulated, clearly labelled.
     "None" only if it is true. Write below this line -->

---

## 5. Task 4 — common test suite

| ID | Category | Input | Expected | Code-based observed | Code verdict | Low-code observed | Low-code verdict |
| --- | --- | --- | --- | --- | --- | --- | --- |
| T1 | normal | 5 / A5 / Ready | 3 sheets | Pending | NOT RUN | Pending | NOT RUN |
| T2 | boundary | 1 / A6 / Ready | 1 sheet | Pending | NOT RUN | Pending | NOT RUN |
| T3 | boundary | 500 / A5 / Ready | 250 sheets | Pending | NOT RUN | Pending | NOT RUN |
| T4 | invalid | 0 / A5 / Ready | Enter a quantity from 1 to 500. | Pending | NOT RUN | Pending | NOT RUN |
| T5 | invalid | 501 / A6 / Ready | Enter a quantity from 1 to 500. | Pending | NOT RUN | Pending | NOT RUN |
| T6 | invalid | 2.5 / A5 / Ready | Enter a quantity from 1 to 500. | Pending | NOT RUN | Pending | NOT RUN |
| T7 | repeated | 9 / A6 / Ready twice | 3 sheets | Pending | NOT RUN | Pending | NOT RUN |
| T8 | error | 12 / A5 / Offline | Printer offline. Try again later. | Pending | NOT RUN | Pending | NOT RUN |
| T9 | invalid | (empty) / A5 / Ready | Enter a quantity from 1 to 500. | Pending | NOT RUN | Pending | NOT RUN |
| T10 | invalid | 12 / A3 / Ready | Choose A5 or A6. | Pending | NOT RUN | Pending | NOT RUN |
| T11 | invalid | 12 / A5 / Unknown | Choose Ready or Offline. | Pending | NOT RUN | Pending | NOT RUN |

## 6. Task 5 — agentic code review

### 6.1 The review

How you made sure the assistant made no automatic changes, and what it was given:

<!-- Write below this line -->

What you sent, exactly:

```text
(paste here)
```

The answer, pasted unedited:

```text
(paste here)
```

### 6.2 The findings, investigated

At least **five**. **Area:** `correctness`, `security`, `maintainability`, `testing` or
`failure handling`. **Label:** `confirmed`, `plausible` or `unsupported`. A confirmed finding's
evidence names a file in `code/` or a test case (T1…).

| # | Finding (short) | Area | What I opened or ran | Label | Evidence or why not |
| --- | --- | --- | --- | --- | --- |
| 1 | | | | | |
| 2 | | | | | |
| 3 | | | | | |
| 4 | | | | | |
| 5 | | | | | |

### 6.3 The first fix

**Finding:** #?

**What I changed, and why:**

The diff (`git diff`), or `not feasible` and why:

```text
(paste here)
```

The re-test (the real output, or the T-cases run again and their results):

```text
(paste here)
```

### 6.4 The second fix

**Finding:** #?

**What I changed, and why:**

The diff (`git diff`), or `not feasible` and why:

```text
(paste here)
```

The re-test (the real output, or the T-cases run again and their results):

```text
(paste here)
```

---

## 7. Task 6 — security assessment

### 7.1 Threat model

| Element | For this application |
| --- | --- |
| Assets | |
| Trust boundaries | |
| Attack surfaces | |
| Likely misuse | |

### 7.2 Inspection

**Result:** `ok`, `issue` or `n/a`.

| Area | What I inspected | Result | Evidence |
| --- | --- | --- | --- |
| Input / output handling | | | |
| Injection or XSS | | | |
| Permissions | | | |
| Public sharing | | | |
| Secrets | | | |

### 7.3 SAST, DAST and SCA

| Kind | What it is, in my words | What I applied to this project | Result |
| --- | --- | --- | --- |
| SAST | | | |
| DAST | | | |
| SCA | | | |

### 7.4 Agent tool permissions and prompt-injection exposure

<!-- At least 30 words: what the coding assistant could read, run and change, and where text a
     user types could reach a model as instructions. Write below this line -->

---

## 8. Task 7 — compare the approaches

### 8.1 Time, in minutes

| Phase | Code-based | Low-code |
| --- | --- | --- |
| Setup | | |
| Implementation | | |
| Debugging | | |
| Testing | | |

### 8.2 Comparison matrix

Evidence, not opinions. **Test pass count** as `N/M`, exactly as your §5 table counts it.

| Criterion | Code-based | Low-code | Evidence |
| --- | --- | --- | --- |
| Test pass count | | | |
| Customization | | | |
| Maintainability | | | |
| Security controls | | | |
| Portability / versioning | | | |
| Cost | | | |

### 8.3 My selection

**Selected:** code-based / low-code

<!-- At least 40 words: why, for THIS feature, from the evidence above. Write below this line -->

---

## 9. Task 8 — final engineering decision

### 9.1 Summary

| | |
| --- | --- |
| Confirmed defects | |
| Fixes | |
| Remaining limitations | |
| Residual security risks | |

### 9.2 Release decision

**Decision:** Ready / Ready with conditions / Not ready

<!-- Keep one answer above. Ready is not allowed while a code-based case in section 5 is FAIL.
     Then at least 30 words: why, naming the findings or test cases it rests on. -->

<!-- Write your justification below this line -->

---

## 10. Reflection

<!-- 150-200 words, in your own words, without the assistant: how useful the AI was, which of its
     suggestions were wrong, and what you verified yourself.
     Worthless: "The AI was very helpful and saved me a lot of time."
     Worth everything: "Claude (claude-sonnet-5-5) found that seats=2.5 was accepted (finding 1,
     confirmed by T5). It also claimed the counter could go negative; T7 showed it cannot." -->

<!-- Write your reflection below this line -->

**Next improvement:**

---

## 11. AI evidence appendix

At least **two** complete exchanges.

### 11.1 Exchange 1

| | |
| --- | --- |
| Tool and date | |
| Exact model | |
| Prompt (summary) | |
| Output I used | |
| Problems I found in it | |
| Changes I made | |
| Verification sources | |

### 11.2 Exchange 2

| | |
| --- | --- |
| Tool and date | |
| Exact model | |
| Prompt (summary) | |
| Output I used | |
| Problems I found in it | |
| Changes I made | |
| Verification sources | |

### 11.3 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| | |
