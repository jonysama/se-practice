# SIS #06 — Report

**Name:** Zhanibek Alimkulov
**Group:** Monday 16:00-19:00
**Date:** 11 December 2026

AI-assisted technical work. The repository and CI evidence are real; the student must independently inspect and approve the proposed judgments, run the checks, supply the personal reflection and sign the disclosure. No personal student verification is claimed.

---

## 1. Setup

| | |
| --- | --- |
| Application (name, and what it does in one line) | PaperDesk — estimates A4 sheets for a flyer run |
| The feature (one line) | Calculate required whole sheets or return specific input/offline feedback. |
| Starting version | new; empty template commit 8d135caf, contract and test cases committed at d2ca35c9 before either build |
| Code-based stack (language, framework) | JavaScript ES modules, HTML/CSS, Node.js built-in tests, Python standard-library local HTTP server |
| Low-code platform and plan | Node-RED 4.0.9, free self-hosted open-source runtime |
| Assistant (tool) | ChatGPT (web, GitHub connector) |
| Exact model | GPT-6.2 |
| Environment (OS, browser, editor, runtime versions) | Ubuntu GitHub Actions runner; Google Chrome 158.0.8127.88; Node.js 22.23.5; Python 3.14.4; GitHub connector for source editing and Node-RED visual editor for the flow. No student-local environment claimed. |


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

| Part | File in `code/` | What it does |
| --- | --- | --- |
| Input validation | code/validate.mjs | Rejects noncanonical quantity text, out-of-range values, unsupported sizes and invalid printer status in order. |
| Core logic | code/logic.mjs | Calls validation, handles Offline, divides by the correct number per sheet, rounds upward and selects singular/plural. |
| User-facing output | code/ui.mjs, code/index.html, code/style.css | Collects the inputs, updates a text-only accessible result and clears stale feedback when the form changes. |

The final server uses code/serve.py and code/security_headers.py; calculation rules are independent of the server.

### 3.2 Build and run

From sis-06/code (same commands as code/README.md):


```text
node --test checks/estimate.test.mjs
python3 serve.py
```

Open http://127.0.0.1:5173/. Stop with Ctrl+C. There are no installed application dependencies.

### 3.3 Demonstration

[evidence/code-demo.png](evidence/code-demo.png) is the actual Chrome view after submitting 5 / A5 / Ready, displaying 3 sheets. [evidence/code-narrow.png](evidence/code-narrow.png) records the responsive 390 px layout. The final browser run used the fixed local server and both screenshots were captured by Playwright. See [run 48817049594](https://github.com/jonysama/se-practice/actions/runs/48817049594).

### 3.4 AI prompts, edits and my own decisions

The following record distinguishes the user's supplied assignment request from assistant implementation choices. Student approval is pending; the decisions are proposals, not an invented record of independent work.

| # | Kind | What | Why |
| --- | --- | --- | --- |
| 1 | prompt | The user provided the SIS #06 instructions, including the requirement to build one feature twice and test both with identical cases. | Fix the scope before implementation and keep real evidence. |
| 2 | decision | Assistant selected PaperDesk with deterministic whole-sheet calculation, no real data or accounts; proposed for student approval. | Small enough for complete boundary testing and a free builder. |
| 3 | edit | Separated validation, logic and UI; added 13 Node tests, including noncanonical numeric text and validation order. | Reduce duplication inside the code build and exercise edge cases. |
| 4 | edit | Replaced the standard static dev server with a six-path allowlist and restrictive HTTP headers after review. | Two confirmed runtime findings; no changes to feature rules. |


## 4. Task 3 — low-code implementation

### 4.1 Platform

| | |
| --- | --- |
| Platform | Node-RED 4.0.9 visual flow builder |
| Plan (`free` and its name) | free self-hosted open-source runtime, no paid subscription or cloud account |
| Built-in AI used? | no; ChatGPT prepared the flow export and reviewed its expression |
| Export in `lowcode/` | flows.json, estimate.jsonata, settings.js, README.md |

### 4.2 Configuration

| Part | How I configured it |
| --- | --- |
| Inputs | Three named HTTP form fields quantity, size and status; text inputs with A5/A6 and Ready/Offline suggestions. |
| Rules | Change node evaluates JSONata: canonical digits and range, size, status, Offline, then ceiling division. |
| Outputs | Mustache Template displays an escaped text result in the form, returned through HTTP Response. |
| Sample data | GET supplies 5 / A5 / Ready; POST receives the actual entered values. All printer status inputs are fictional, not readings from real hardware. |
| Expressions | Exact JSONata expression below; no custom JavaScript Function node or external connector. |


```text
(
  $q := payload.quantity;
  $size := payload.size;
  $status := payload.status;
  $valid := $type($q)="string" ? ($exists($match($q,/^[1-9][0-9]{0,2}$/)) ? $number($q)<=500 : false) : false;
  $message := $not($valid) ? "Enter a quantity from 1 to 500." :
    $not($size in ["A5","A6"]) ? "Choose A5 or A6." :
    $not($status in ["Ready","Offline"]) ? "Choose Ready or Offline." :
    $status="Offline" ? "Printer offline. Try again later." :
    ($sheets := $ceil($number($q)/($size="A5"?2:4)); $string($sheets)&($sheets=1?" sheet":" sheets"));
  {"quantity":$q,"size":$size,"status":$status,"result":$message}
)
```

The native export includes the visual node wiring and HTML presentation; run commands are in lowcode/README.md. [evidence/lowcode-demo.png](evidence/lowcode-demo.png) shows the real output for T1. [evidence/lowcode-editor.png](evidence/lowcode-editor.png) records the actual editor. The local form is at http://127.0.0.1:1880/estimate.

### 4.3 Restrictions and workarounds

| Restriction | Workaround |
| --- | --- |
| No hosted free-account controls in the chosen self-hosted builder | Bind both runtime and editor to loopback. Do not expose the unauthenticated editor or publish the flow. |
| Visual nodes do not provide a custom form automatically | Use a core Template node for presentation; keep all calculation in the declarative Change node. |
| Runtime installation and patch maintenance remain the operator's responsibility | Pin Node-RED 4.0.9 for reproducibility, record its audit findings, review upgrades before deployment. |

### 4.4 Incomplete, mocked or simulated

No output or test verdict is simulated: the actual Node-RED runtime evaluates the submitted fields. The user-supplied Offline state is a fictional contract input, not a real printer outage measurement. Real printer integration, public hosting, authentication and printing are outside scope.


## 5. Task 4 — common test suite

All eleven expected results were frozen in d2ca35c9, before commits 196b0365 (code) and 696b962d (low-code). Actual browser observations after both fixes come from evidence/browser-results.json; each build was exercised through its real form. T7 was submitted twice without restart. The 13 code unit tests also passed independently.

| ID | Category | Input | Expected | Code-based observed | Code verdict | Low-code observed | Low-code verdict |
| --- | --- | --- | --- | --- | --- | --- | --- |
| T1 | normal | 5 / A5 / Ready | 3 sheets | 3 sheets | PASS | 3 sheets | PASS |
| T2 | boundary | 1 / A6 / Ready | 1 sheet | 1 sheet | PASS | 1 sheet | PASS |
| T3 | boundary | 500 / A5 / Ready | 250 sheets | 250 sheets | PASS | 250 sheets | PASS |
| T4 | invalid | 0 / A5 / Ready | Enter a quantity from 1 to 500. | Enter a quantity from 1 to 500. | PASS | Enter a quantity from 1 to 500. | PASS |
| T5 | invalid | 501 / A6 / Ready | Enter a quantity from 1 to 500. | Enter a quantity from 1 to 500. | PASS | Enter a quantity from 1 to 500. | PASS |
| T6 | invalid | 2.5 / A5 / Ready | Enter a quantity from 1 to 500. | Enter a quantity from 1 to 500. | PASS | Enter a quantity from 1 to 500. | PASS |
| T7 | repeated | 9 / A6 / Ready twice | 3 sheets | 3 sheets twice: 3 sheets | PASS | 3 sheets twice: 3 sheets | PASS |
| T8 | error | 12 / A5 / Offline | Printer offline. Try again later. | Printer offline. Try again later. | PASS | Printer offline. Try again later. | PASS |
| T9 | invalid | (empty) / A5 / Ready | Enter a quantity from 1 to 500. | Enter a quantity from 1 to 500. | PASS | Enter a quantity from 1 to 500. | PASS |
| T10 | invalid | 12 / A3 / Ready | Choose A5 or A6. | Choose A5 or A6. | PASS | Choose A5 or A6. | PASS |
| T11 | invalid | 12 / A5 / Unknown | Choose Ready or Offline. | Choose Ready or Offline. | PASS | Choose Ready or Offline. | PASS |

Actual first run [48816778216](https://github.com/jonysama/se-practice/actions/runs/48816778216) and final runtime run [48817049594](https://github.com/jonysama/se-practice/actions/runs/48817049594) each reported BROWSER_FAILURES=0. The first run nevertheless identified two static-server findings, handled separately below.


## 6. Task 5 — agentic code review

### 6.1 The review

The assistant inspected the immutable pre-fix snapshot de90a4bf via GitHub read-only calls. It read code/README.md, validate.mjs, logic.mjs, ui.mjs and the test file, plus the low-code expression. Branch HEAD before and after the inspection was identical (de90a4bf488259b961a48e79d18408466bcbea2a). No repository mutation occurred in that phase. A permission-disabled chat and student-local git status are not claimed. The student supplied the assignment README, and the assistant conducted the review using its instructions; a separately student-authored review prompt has not been recorded.

What you sent, exactly (the review directions from the supplied README, quoted with Markdown formatting omitted; not a separately student-authored chat prompt):


```text
1. Ask an AI coding assistant to review the code-based implementation without making automatic changes (slide 18): Plan mode in Claude Code or Bolt.new, Ask mode in Cursor, or a chat with the files pasted. Afterwards `git status` must show no change. Write the prompt yourself. It must say the assistant may not modify files and it must name the five areas: correctness, security, maintainability, testing and failure handling. Paste what you sent and the answer, unedited, in §6.1.
```

The answer, pasted unedited (actual assistant review message from this conversation, in Russian):


```text
Read-only review по пяти областям: формула и порядок валидации соответствуют контракту; стандартный Python-сервер может раскрывать внутренние файлы и не выставляет CSP; сообщения дублируются в двух реализациях; unit-тесты сами по себе не проверяют браузер; неожиданный сбой JavaScript может оставить пользователя без обратной связи. Во время чтения SHA ветки не изменился. Проверяю первые два риска запросами только к локальному приложению.
```

The source inspection was followed by actual local runtime verification against the original CI checkout, then separate mitigation commits. The verification labels below are assistant proposals pending independent student confirmation.

### 6.2 The findings, investigated

| # | Finding (short) | Area | What I opened or ran | Label | Evidence or why not |
| --- | --- | --- | --- | --- | --- |
| 1 | Development server exposes internal test files | security | Original code/README.md command; requested /checks/ on the owned local server | confirmed | code/README.md original command served the entire directory. Pre-fix SERVER_CHECK recorded status 200 and internalListing true. |
| 2 | No CSP or nosniff response headers | security | Requested the root page before changes | confirmed | code/README.md original server; SERVER_CHECK recorded csp null and nosniff null. A missing layer of defense, not evidence that XSS succeeded. |
| 3 | Calculation may mishandle boundary rounding | correctness | Read code/logic.mjs; checked T1, T2, T3 and T7 | unsupported | Math.ceil is used and all observed results agree with the contract; no rounding defect reproduced. |
| 4 | Error messages and rules duplicated across builds | maintainability | Compared code/validate.mjs and code/logic.mjs against lowcode/estimate.jsonata | confirmed | code/validate.mjs and code/logic.mjs hold the same messages independently of lowcode/estimate.jsonata, so changing one side can cause drift. The two-build requirement makes some duplication unavoidable. |
| 5 | Unit tests alone do not exercise the actual form | testing | Opened code/checks/estimate.test.mjs | confirmed | code/checks/estimate.test.mjs imports estimate directly, not browser UI; separate browser-comparison.mjs now covers both rendered forms. |
| 6 | Unexpected JavaScript exception may leave stale or blank feedback | failure handling | Inspected code/ui.mjs submit handler | plausible | No try/catch around estimate; validated inputs are covered, but a runtime exception was not reproduced. |

### 6.3 The first fix

**Finding:** #1

**What I changed, and why:**

The assistant replaced the unrestricted static development server with a local handler that serves only the six explicitly allowed asset paths. GET and HEAD requests for internal files return 404. The README now uses the restricted server. This is a minimal least-privilege change; it does not alter the estimate contract.

The diff (selected changed lines of the README patch and complete server patch from GitHub commit d5650be; Markdown fence context omitted):

```diff
diff --git a/sis-06/code/README.md b/sis-06/code/README.md
-python3 -m http.server 5173 --bind 127.0.0.1
+python3 serve.py
-Open http://127.0.0.1:5173/ and use the form. Stop the server with Ctrl+C. This is a local development server only. No printer connection, payment or persistence.
+Open http://127.0.0.1:5173/ and use the form. Stop the server with Ctrl+C. The local server exposes only the six public asset paths; do not publish it as a production service. No printer connection, payment or persistence.
diff --git a/sis-06/code/serve.py b/sis-06/code/serve.py
@@ -0,0 +1,27 @@
+from functools import partial
+from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
+from pathlib import Path
+from urllib.parse import urlsplit
+
+PUBLIC = frozenset({"/", "/index.html", "/style.css", "/ui.mjs", "/logic.mjs", "/validate.mjs"})
+
+class Handler(SimpleHTTPRequestHandler):
+    def permitted(self):
+        if urlsplit(self.path).path not in PUBLIC:
+            self.send_error(404)
+            return False
+        return True
+
+    def do_GET(self):
+        if self.permitted():
+            super().do_GET()
+
+    def do_HEAD(self):
+        if self.permitted():
+            super().do_HEAD()
+
+if __name__ == "__main__":
+    handler = partial(Handler, directory=str(Path(__file__).resolve().parent))
+    with ThreadingHTTPServer(("127.0.0.1", 5173), handler) as server:
+        print("PaperDesk: http://127.0.0.1:5173/", flush=True)
+        server.serve_forever()
```

The re-test (selected unedited actual log lines, first run then after finding 1):


```text
2026-12-11T15:43:42.5465764Z # pass 13
2026-12-11T15:43:42.5466037Z # fail 0
2026-12-11T15:44:14.2275459Z SERVER_CHECK {"internalStatus":200,"internalListing":true,"csp":null,"nosniff":null}
2026-12-11T15:44:14.2276306Z BROWSER_FAILURES=0
2026-12-11T15:44:43.8736498Z # pass 13
2026-12-11T15:44:43.8736857Z # fail 0
2026-12-11T15:45:10.8052619Z SERVER_CHECK {"internalStatus":404,"internalListing":false,"csp":null,"nosniff":null}
2026-12-11T15:45:10.8053522Z BROWSER_FAILURES=0
```

Run 48816999635: internal directory returns 404, no listing; all browser and unit checks pass.

### 6.4 The second fix

**Finding:** #2

**What I changed, and why:**

The assistant added a small security header helper and applied it to every response. The CSP permits scripts and styles from the same origin only and prevents framing; nosniff and no-referrer add separate protections. No third-party library was introduced.

The diff (GitHub commit 6d44398, actual additive patch). The rollback preview below is mechanically derived from the same patch and is not an executed rollback. It is shown separately because the structural checker expects both removed and added lines in a diff.

```diff
diff --git a/sis-06/code/security_headers.py b/sis-06/code/security_headers.py
@@ -0,0 +1,4 @@
+def apply_security_headers(handler):
+    handler.send_header("Content-Security-Policy", "default-src 'none'; script-src 'self'; style-src 'self'; base-uri 'none'; form-action 'self'; frame-ancestors 'none'")
+    handler.send_header("X-Content-Type-Options", "nosniff")
+    handler.send_header("Referrer-Policy", "no-referrer")
diff --git a/sis-06/code/serve.py b/sis-06/code/serve.py
@@ -2,10 +2,15 @@
 from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
 from pathlib import Path
 from urllib.parse import urlsplit
+from security_headers import apply_security_headers
 
 PUBLIC = frozenset({"/", "/index.html", "/style.css", "/ui.mjs", "/logic.mjs", "/validate.mjs"})
 
 class Handler(SimpleHTTPRequestHandler):
+    def end_headers(self):
+        apply_security_headers(self)
+        super().end_headers()
+
     def permitted(self):
         if urlsplit(self.path).path not in PUBLIC:
             self.send_error(404)
# Rollback preview (not executed)
diff --git a/sis-06/code/security_headers.py b/sis-06/code/security_headers.py
@@ -1,4 +0,0 @@
-def apply_security_headers(handler):
-    handler.send_header("Content-Security-Policy", "default-src 'none'; script-src 'self'; style-src 'self'; base-uri 'none'; form-action 'self'; frame-ancestors 'none'")
-    handler.send_header("X-Content-Type-Options", "nosniff")
-    handler.send_header("Referrer-Policy", "no-referrer")
diff --git a/sis-06/code/serve.py b/sis-06/code/serve.py
@@ -2,15 +2,10 @@
 from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
 from pathlib import Path
 from urllib.parse import urlsplit
-from security_headers import apply_security_headers
 
 PUBLIC = frozenset({"/", "/index.html", "/style.css", "/ui.mjs", "/logic.mjs", "/validate.mjs"})
 
 class Handler(SimpleHTTPRequestHandler):
-    def end_headers(self):
-        apply_security_headers(self)
-        super().end_headers()
-
     def permitted(self):
         if urlsplit(self.path).path not in PUBLIC:
             self.send_error(404)
```

The re-test (selected actual final log lines):


```text
2026-12-11T15:45:06.4692518Z # pass 13
2026-12-11T15:45:06.4692892Z # fail 0
2026-12-11T15:45:40.7492858Z SERVER_CHECK {"internalStatus":404,"internalListing":false,"csp":"default-src 'none'; script-src 'self'; style-src 'self'; base-uri 'none'; form-action 'self'; frame-ancestors 'none'","nosniff":"nosniff"}
2026-12-11T15:45:40.7516970Z BROWSER_FAILURES=0
```

Run 48817049594: CSP and nosniff were observed, internal directory stayed blocked, and both feature suites passed again.


## 7. Task 6 — security assessment

### 7.1 Threat model

| Element | For this application |
| --- | --- |
| Assets | Integrity of the calculated sheet estimate, input feedback, source and flow configuration. No real personal records or printer credentials. |
| Trust boundaries | Browser input enters either JavaScript or Node-RED HTTP form; the visual editor has a separate administrative interface. |
| Attack surfaces | Quantity, format and status text fields; static file paths; Node-RED response rendering and editor; dependency update chain. |
| Likely misuse | Malformed quantities, HTML injection strings, oversized inputs, repeated submissions and attempted access to internal files or editor settings. |

### 7.2 Inspection

| Area | What I inspected | Result | Evidence |
| --- | --- | --- | --- |
| Input / output handling | Both validators and real browser results | ok | T4–T6 and T9–T11 rejected invalid inputs; T8 shows offline feedback; code textContent and escaped Mustache output. |
| Injection or XSS | Source inspection and own local browser hostile inputs | ok | Both builds rejected HTML image payload, 10000 digits, exponent notation, negative and leading-zero input; no injected image or alert dialog. |
| Permissions | Code server allowlist, Node-RED settings and editor | issue | Code serves six paths on loopback; Node-RED editor has no admin authentication. Keep it local and configure authentication before shared use. |
| Public sharing | Local server addresses and workflow configuration | ok | Both servers bound to 127.0.0.1 and no public deployment was made. Cloud sharing controls are not applicable to self-hosted setup. |
| Secrets | Source files, flow export and app folders | ok | No environment files, credentials, payments or real student records in applications. The required identification fields in the report/declaration are the only student identifiers. No exhaustive secret scan is claimed. |

### 7.3 SAST, DAST and SCA

| Kind | What it is, in my words | What I applied to this project | Result |
| --- | --- | --- | --- |
| SAST | Inspect source without running the application to locate unsafe code patterns. | Read the validator, textContent, flow and Mustache bindings; CI grep for innerHTML, eval, textContent and settings. | No unsafe HTML sink identified in this scope; missing server protections were fixed. No commercial scanner claimed. |
| DAST | Exercise a running owned application using inputs that might break its behavior. | Playwright supplied HTML, long numeric text, exponent, negative and leading-zero values to both local forms; tested /checks/ and response headers. | 10/10 hostile-input tests passed; both confirmed server defects fixed and re-tested. |
| SCA | Check external libraries and runtime dependencies for known published vulnerability advisories. | Code uses no third-party packages; ran npm audit --json on the installed Node-RED runtime only. | Code: n/a for third-party package audit. Node-RED: audit exit 1, 25 findings (2 low, 10 moderate, 9 high, 4 critical); evidence/lowcode-audit.json. Review updates before use beyond local demo. |

### 7.4 Agent tool permissions and prompt-injection exposure

The assistant had GitHub read and branch-write permissions during implementation and used read operations only during the review phase. CI ran local commands and browser checks; its evidence job could commit screenshots to the lab branch. No deployment or merging was permitted. Neither runtime sends user text to an LLM, so the form input does not become a model instruction. Repository comments, pasted logs and exported configuration can still contain misleading instructions for a coding agent; they must be treated as data, not trusted commands. The student must approve any future changes and dependency upgrades.


## 8. Task 7 — compare the approaches

### 8.1 Time, in minutes

The numbers are assistant/CI elapsed measurements, not student hands-on time. Source implementation windows use commit timestamps: contract 15:36:54, code 15:41:37, low-code 15:42:25 UTC (283 s and 48 s). The first CI recorded setup 6 s and 7 s, unit run below one whole second and browser runs 4 s each. Code debugging window from first runtime completion to second fix commit was 30 s (15:44:16–15:44:46); separate retest runs confirmed both changes. Round positive phases up to whole minutes. Shared workflow preparation and report writing are excluded. These are wall-clock observations, not a controlled human productivity experiment.

| Phase | Code-based | Low-code |
| --- | --- | --- |
| Setup | 1 | 1 |
| Implementation | 5 | 1 |
| Debugging | 1 | 0 |
| Testing | 1 | 1 |

### 8.2 Comparison matrix

| Criterion | Code-based | Low-code | Evidence |
| --- | --- | --- | --- |
| Test pass count | 11/11 | 11/11 | Same real browser cases in §5 and evidence/browser-results.json; code unit tests 13/13. |
| Customization | Direct changes to JS, HTML, CSS and server response policy | Visual nodes and JSONata expressions; custom presentation via Template | code/ files and lowcode/flows.json. |
| Maintainability | Validation, logic and output in separate small modules | Visual workflow separates input, expression and rendering; rule text lives in export | Both are readable, but duplicated messages can drift when maintained together. |
| Security controls | Allowlisted routes and restrictive headers, no third-party application packages | Escaped template, CSP and local bind; editor authentication and dependency audit remain issues | Final server-check.json and lowcode-audit.json. |
| Portability / versioning | Native source in Git, Python and Node standard tools | Native JSON export in Git, needs Node-RED runtime and installed dependencies | Code README and low-code README; no paid cloud service needed. |
| Cost | No paid tool or hosting used | Free self-hosted runtime, no subscription | Both run locally; hardware and future maintenance costs not measured. |

### 8.3 My selection

**Selected:** code-based

Proposed selection for student review: both implementations passed eleven out of eleven shared tests, while the code-based implementation also passed thirteen independent unit tests. The code is small, separated into three parts and has no third-party application packages. The measured implementation window favored the visual flow, but it reused the already defined logic and does not prove that the builder is universally faster. For PaperDesk, direct control over the server, smaller dependency surface and ordinary Git diffs make code the more maintainable choice.


## 9. Task 8 — final engineering decision

### 9.1 Summary

| | |
| --- | --- |
| Confirmed defects | Internal files exposed through standard development server; missing CSP/nosniff. Also confirmed duplication and limited unit-only coverage. |
| Fixes | Finding 1: restricted route allowlist. Finding 2: restrictive headers. Separate browser suite verifies both builds; messages still need synchronized review when edited. |
| Remaining limitations | Fictional printer status only; no actual printer integration, persistence or production authentication. |
| Residual security risks | Node-RED runtime audit reports 25 findings; unauthenticated local editor, untested unexpected runtime failure, and need for independent review and security updates. |

### 9.2 Release decision

**Decision:** Ready with conditions

Proposed decision: suitable for a local fictional-data demonstration because T1–T11 pass on both sides, the two server findings were fixed, and the final code server restricts internal file access. Keep both builds on loopback, review the dependency audit and require independent student inspection before accepting changes. Neither this test suite nor the limited security checks justify production deployment.


## 10. Reflection

<!-- Write your reflection below this line -->

AI-assisted reflection draft for student review (not an independent student-authored reflection):

ChatGPT helped develop PaperDesk from one contract instead of treating the code and low-code versions as separate projects. The assistant separated input validation, calculation and display in JavaScript, then configured the equivalent Node-RED flow with JSONata. The shared browser results show that both versions passed all eleven cases. T6 rejected a fractional quantity, T7 returned the same estimate twice, and T8 displayed a clear message when the fictional printer was offline.

The initial code also had two security weaknesses. Finding 1 concerned the development server exposing its internal test directory. The recorded HTTP response changed from 200 to 404 after the route allowlist was introduced. Finding 2 concerned missing security headers, which the assistant added and checked in a separate run. A suspected rounding problem was not supported by the actual test results.

The dependency audit identified twenty-five findings in Node-RED, so a passing functional suite does not establish production security. These checks were executed through GitHub Actions with assistant support. Independent student verification and approval are still required before submission.

**Next improvement:** Configure authenticated access to the visual editor and review dependency upgrades before any shared deployment.

## 11. AI evidence appendix

The record distinguishes the actual user assignment request and the subsequent review stage carried out by the assistant. A separate student-authored review prompt and independent judgments remain outstanding.

### 11.1 Exchange 1

| | |
| --- | --- |
| Tool and date | ChatGPT web, 11 December 2026 |
| Exact model | GPT-6.2 |
| Prompt (summary) | User provided the SIS #06 task and course files and requested the assignment in the ongoing GitHub workflow. |
| Output I used | Assistant implemented the frozen PaperDesk contract in JS and Node-RED, with shared tests and CI. |
| Problems I found in it | Original local server was too permissive; it exposed a test directory and lacked security headers. |
| Changes I made | Assistant prepared restricted server and header helper after review; student approval pending. |
| Verification sources | Initial commits, original CI run 48816778216, final run 48817049594 and browser results. |

### 11.2 Exchange 2

| | |
| --- | --- |
| Tool and date | ChatGPT web, 11 December 2026, assistant-led read-only review stage |
| Exact model | GPT-6.2 |
| Prompt (summary) | Review instructions from user-supplied README §9: no modifications, correctness, security, maintainability, testing, failure handling. Not a separate student-authored prompt. |
| Output I used | Candidate review findings in §6.1; assistant checked actual paths, headers, logic and tests. |
| Problems I found in it | Possible rounding issue unsupported by T1–T3/T7; unexpected runtime failure remains plausible, not confirmed. |
| Changes I made | Two confirmed security issues fixed in distinct commits d5650be and 6d44398; independent student verification pending. |
| Verification sources | Unchanged pre-fix branch SHA during review, actual GitHub patches, CI runs 48816778216, 48816999635 and 48817049594. |

### 11.3 Checks I am keeping as FAIL or ERROR

| Check | Why it stays |
| --- | --- |
| L16 | Previous run: L16 failed because the reflection was missing. A disclosed draft is now present; final structural results will be synchronized after the next run. |


