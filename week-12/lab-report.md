# Week 12 — Lab report

**Name:** Zhanibek Alimkulov
**Group:** Monday 16:00-19:00
**Date:** 6 December 2026

Technical report prepared with disclosed ChatGPT assistance. The source, test evidence and audit output are real. Proposed file decisions, claim labels and recommendation await independent student review; section 10 contains the student-supplied reflection with a disclosed factual correction. The student reports personally running the tests; personal diff approval and signature are still not recorded.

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
| Validation | app/src/validation.ts — clockMinutes, validateRequest | Validates HH:MM and positive whole-minute duration; calculates the end without allowing the next day. |
| Availability calculation | app/src/booking.ts — availabilityReason; app/src/availability.ts — checkAvailability | Reuses unchanged ordered rules; supplies immutable B1 and B2, maps the reason to a Boolean and message. |
| UI display | app/src/App.tsx — App; app/src/index.css | Collects the four inputs, displays all three outputs as text, resets stale decisions on edits and lists both fixed bookings. |

### 4.2 How to run it

From the repository root:


```text
cd week-12/app
npm ci
npm test
npm run build
npm run dev -- --host 127.0.0.1
```

Open the URL printed by Vite. The browser comparison workflow used the local URL http://127.0.0.1:5173/. No production deployment.

### 4.3 The implementation prompt and the answer

The user requested the lab from its supplied instructions; the following exact instructor prompt (environment substituted) was applied by the assistant to the frozen contract in §3. It was relayed from the assignment rather than claimed as a separately typed student chat message.


```text
Act as a software engineering assistant. Implement the Smart Campus availability contract in my Week 11 React + TypeScript project on GitHub Actions. Keep all six acceptance criteria unchanged. Use fictional data only. Separate deterministic booking rules from presentation. Explain limitations and provide tests. Do not invent successful test results.
```

The assistant's implementation summary, as provided in the conversation:


```text
I preserved the Week 11 booking calculation and its original tests. The new validation module parses clocks and whole-minute durations; the availability adapter supplies the two fixed bookings and returns the three required outputs. The React form and responsive CSS display the decision without modifying the fixtures. The new tests cover the eight cases, malformed inputs and rule precedence. The optional Week 11 explanation feature is not displayed; no external API or database is introduced.
```



#### Follow-up student-supplied prompt (retrospective)

The student sent this exact prompt in the chat after the original implementations and CI runs. The words 'my computer' are in the supplied prompt; the actual verified environment remains GitHub Actions. The original exchange above is retained to preserve chronology. This follow-up did not change either implementation or claim a student-local run.

```text
Act as a software engineering assistant. Implement the Smart Campus availability contract in my computer (React + TypeScript, Vite). Keep all six acceptance criteria unchanged. Use fictional data only. Separate deterministic booking rules from presentation. Explain limitations and provide tests. Do not invent successful test results.
```

The assistant's follow-up answer, unedited:

```text
The implementation preserves the original Week 11 booking rules and all six shared acceptance criteria. Input validation, availability calculation and presentation are separated into independent modules. The React interface accepts the start time, duration, current time and room status, then displays `isAvailable`, `reasonCode` and a readable message.

The fictional bookings B1 and B2 remain unchanged during availability checks. The existing and additional unit tests passed 29/29, and all eight shared browser test cases passed. The application is limited to local availability checking and does not create actual reservations.
```

### 4.4 Every changed file, decided

Proposed decisions following assistant source and diff inspection; student acceptance not yet recorded. Code-build commit [865499f](https://github.com/jonysama/se-practice/commit/865499feca75cb7b50d7cf1f8865a9df2e2d0954).

| File | What the assistant changed | Decision | Why |
| --- | --- | --- | --- |
| app/src/validation.ts | Added strict clock and duration parser | accept | Input is validated before the unchanged core sees it. |
| app/src/availability.ts | Added immutable B1/B2, contract adapter, six messages | accept | Adapts start + duration to the original start/end rule; no rule precedence changed. |
| app/src/App.tsx | Replaced room/end selector and optional explanation panel with four contract controls and three outputs | accept | One room is required; the removed panel is explicitly optional in Week 12. |
| app/src/index.css | Responsive grid, single-column narrow form, focus styles | accept | Phone viewport check measured 390 px content width at 390 px viewport. |
| app/src/availability.test.ts | Added T1–T8, invalid-input and precedence tests | accept | Reproducible regression tests with exact reason codes and booking immutability. |
| app/README.md | Added commands, module map, scope | accept | Installation, tests and build were exercised in CI. |
| app/src/booking.ts | No change to the original core | accept | Preserve the Week 11 rule order and strict overlap; verified against baseline. |
| app/package.json and package-lock.json | No changes | accept | No new project dependencies introduced. |

The testing infrastructure in tests/browser-comparison.mjs and the workflow .github/workflows/week-12.yml was added separately; it drives the same controls in both running forms and stores actual observations. A proposed deployment or external API is rejected as out of scope.

### 4.5 Desktop and narrow screens

[evidence/code-desktop.png](evidence/code-desktop.png) shows T1 at desktop width: 11:30, 60, now 09:00, not blocked, and the available reason. [evidence/code-narrow.png](evidence/code-narrow.png) shows the same form at 390 px with a single-column layout and the result plus B1 and B2. Playwright verified that the document scroll width equals the viewport width (390 px). Original baseline used an end time; both new screenshots show duration. Screenshots are genuine Chrome captures from the CI runtime.

The original suite and new tests ran together: 29 tests passed in three files; Vite built successfully. See [run 47686983323](https://github.com/jonysama/se-practice/actions/runs/47686983323). Browser results are recorded separately in §6.


## 5. Task 4 — the low-code build

### 5.1 The builder

| | |
| --- | --- |
| Builder | Node-RED 4.0.9, visual flow editor and runtime |
| Plan (must be a free one: say so) | Free open-source self-hosted Community runtime; no paid subscription or cloud account |
| Built-in AI used (`no`, or `yes` and for what) | no; ChatGPT assisted with configuring the exported nodes and expression |
| Export (what is in `lowcode/`) | flows.json (importable node graph), availability.jsonata (same rule expression), settings.js (loopback configuration), README.md (run and import instructions) |

The chosen alternative is a real free local visual builder rather than a separate cloud account. The instructor's examples allow any free builder; cloud-account-specific settings are not applicable here. Node-RED core nodes and expression support are documented at https://nodered.org/docs/user-guide/nodes. The local runner opened the visual editor and ran the flow through HTTP.

### 5.2 The configuration

| | |
| --- | --- |
| Start-time control | HTTP form input with id/name start; template shows escaped current value |
| Duration control | Text input durationMinutes with numeric keyboard hint; expression rejects non-whole or nonpositive values |
| Room-status control | roomBlocked yes/no select |
| Current-time control | now input, default 09:00 |
| Bookings data (where B1 and B2 live) | Fixed bookings B1 + B2 Change node sets a fresh message-level JSON array on each request |
| Availability workflow (the rules, in order) | GET defaults or POST inputs → fixed bookings Change → ordered JSONata Change → escaped Mustache Template → HTTP Response |
| Expressions or scripts (paste each one) | Default input JSON, booking JSON, complete JSONata expression and template bindings reproduced below; no custom Function node. |

Default inputs in the Initial form inputs Change node:


```json
{"start":"11:30","durationMinutes":"60","now":"09:00","roomBlocked":"no"}
```

Fixed booking array in the Fixed bookings B1 + B2 Change node:


```json
[
  {
    "id": "B1",
    "start": 600,
    "end": 660,
    "label": "10:00–11:00"
  },
  {
    "id": "B2",
    "start": 840,
    "end": 900,
    "label": "14:00–15:00"
  }
]
```

Complete expression stored in Ordered availability rules (JSONata) Change node:


```text
(
  $clock := function($v) {
    $type($v) != "string" ? -1 :
    $exists($match($v, /^(?:[01][0-9]|2[0-3]):[0-5][0-9]$/)) ?
      $number($substring($v,0,2))*60+$number($substring($v,3,2)) : -1
  };
  $duration := function($v) {
    $type($v) != "string" ? -1 :
    $exists($match($v,/^[0-9]+$/)) ?
      ($digits := $replace($v,/^0+/,""); $digits="" ? 0 : $length($digits)>4 ? 10000 : $number($digits)) : -1
  };
  $s := $clock(payload.start);
  $n := $clock(payload.now);
  $d := $duration(payload.durationMinutes);
  $e := $s+$d;
  $blocked := payload.roomBlocked="yes";
  $overlap := $count($filter(bookings,function($b){$s < $b.end and $e > $b.start})) > 0;
  $code := ($s<0 or $n<0 or $d<=0 or $e>1440 or $not(payload.roomBlocked in ["yes","no"])) ? "invalid_time" :
    $s<=$n ? "past_time" :
    $d>120 ? "too_long" :
    $blocked ? "room_blocked" :
    $overlap ? "overlap" : "available";
  $messages := {
    "invalid_time":"Enter valid HH:MM times and a positive whole-minute duration ending by 24:00.",
    "past_time":"Choose a start time later than the current time.",
    "too_long":"A booking can last at most 120 minutes.",
    "room_blocked":"Room A-101 is blocked.",
    "overlap":"The requested interval overlaps an existing booking.",
    "available":"Room A-101 is available for the requested interval."
  };
  {
    "start":payload.start,"durationMinutes":payload.durationMinutes,"now":payload.now,
    "blocked":$blocked,"bookings":bookings,
    "isAvailable":$code="available","reasonCode":$code,"message":$lookup($messages,$code)
  }
)
```

Mustache bindings used by the Template node (double braces escape values):


```html
{{payload.start}}
{{payload.durationMinutes}}
{{payload.now}}
{{^payload.blocked}}selected{{/payload.blocked}}
{{#payload.blocked}}selected{{/payload.blocked}}
{{#payload.isAvailable}}Available{{/payload.isAvailable}}
{{^payload.isAvailable}}Unavailable{{/payload.isAvailable}}
{{payload.isAvailable}}
{{payload.reasonCode}}
{{payload.message}}
{{#payload.bookings}}<li>{{id}} {{label}}</li>{{/payload.bookings}}
```

HTTP response sets Content-Type to text/html; CSP restricts scripts and external resources, forms to self, and frames to none; X-Content-Type-Options is nosniff. The full node graph and form template are in the export. Run according to lowcode/README.md. The editor is reached at http://127.0.0.1:1880/red/ and the form at http://127.0.0.1:1880/availability.

### 5.3 What the builder cannot implement

| Requirement | What I did instead |
| --- | --- |
| none for SC1–SC6 | All eight contract cases ran through the actual Node-RED form and returned the expected results in §6. |
| Cloud account or public sharing settings | Used free self-hosted Node-RED bound to 127.0.0.1 instead; no cloud account created, no public deployment. |
| Fully drag-and-drop custom HTML form with no expressions | Used the builder's core Template and Change nodes; HTML/CSS is presentation only, rule calculation is declarative JSONata. |

### 5.4 Incomplete, mocked or simulated

None of the T1–T8 results is mocked or simulated. The actual Node-RED runtime produced each output. B1 and B2 are intentionally fictional fixed data required by the contract, not fabricated test results. Hosted cloud sharing and account authentication were not evaluated. [lowcode-form.png](evidence/lowcode-form.png) is the working form, and [lowcode-editor.png](evidence/lowcode-editor.png) is the real visual editor capture.


## 6. Task 5 — the identical tests

Inputs and expected results were committed before either implementation in [b432928](https://github.com/jonysama/se-practice/commit/b432928f7276aa2ed3dffcbea5e87fcc04937576). Both builds were run locally in the same CI browser using identical case values. Playwright filled the real fields, clicked Check availability and read reasonCode, isAvailable and message from the actual rendered DOM. T8 compares both booking lists before and after T1–T7. The full machine-recorded observations are in [evidence/browser-results.json](evidence/browser-results.json).

| ID | Input | Expected | Code-based observed | Code verdict | Low-code observed | Low-code verdict |
| --- | --- | --- | --- | --- | --- | --- |
| T1 | 11:30, 60 min | available | available; isAvailable=true; nonempty message | PASS | available; isAvailable=true; nonempty message | PASS |
| T2 | 10:30, 60 min | overlap | overlap; isAvailable=false; nonempty message | PASS | overlap; isAvailable=false; nonempty message | PASS |
| T3 | 11:30, 60 min, blocked = yes | room_blocked | room_blocked; isAvailable=false; nonempty message | PASS | room_blocked; isAvailable=false; nonempty message | PASS |
| T4 | 11:30, 0 min | invalid_time | invalid_time; isAvailable=false; nonempty message | PASS | invalid_time; isAvailable=false; nonempty message | PASS |
| T5 | 11:30, 121 min | too_long | too_long; isAvailable=false; nonempty message | PASS | too_long; isAvailable=false; nonempty message | PASS |
| T6 | 08:00, 30 min | past_time | past_time; isAvailable=false; nonempty message | PASS | past_time; isAvailable=false; nonempty message | PASS |
| T7 | 13:00, 60 min (ends at B2 start) | available | available; isAvailable=true; nonempty message | PASS | available; isAvailable=true; nonempty message | PASS |
| T8 | run T1–T7 then inspect bookings | unchanged | B1 10:00–11:00 and B2 14:00–15:00 before and after; unchanged | PASS | B1 10:00–11:00 and B2 14:00–15:00 before and after; unchanged | PASS |

Actual run 47686983323 reported BROWSER_FAILURES=0. The original 14 unit tests were retained and the expanded suite passed 29/29. The two evidence sources are separate: browser tests establish identical outputs; unit tests additionally exercise rule precedence and malformed input.


## 7. Task 6 — the engineering effort

### 7.1 Minutes per phase

These are assistant/CI wall-clock measurements, not claims of the student's personal hands-on time. Installation and test timing were captured during the CI run 47686983323. Implementation windows come from adjacent commit timestamps (contract b432928 at 18:39:46 UTC, code 865499f at 18:40:43, flow e8c2354 at 18:41:49). Both implementations passed on the first runtime test; no functional repair phase was needed. Whole minutes round positive phases up; raw seconds are preserved to show the actual differences.

| Phase | Code-based | Low-code |
| --- | --- | --- |
| Setup | 1 | 1 |
| Implementation | 1 | 2 |
| Debugging | 0 | 0 |
| Testing | 1 | 1 |

Raw setup: 2 seconds (npm ci) vs 7 seconds (Node-RED npm install). Implementation windows: 57 s vs 66 s. Testing: 2 s unit/build plus 2 s browser for code; 5 s browser for low-code. The latter includes editor capture. Shared browser automation setup and course report writing are excluded from both build times; shared harness preparation was 82 seconds between e8c2354 and ceb5caf. The later editor screenshot refinement is evidence preparation, not a booking-rule repair. These short CI durations do not represent a general human productivity benchmark.

### 7.2 Results

| | Code-based | Low-code |
| --- | --- | --- |
| Acceptance tests passed (`N/8`, as in §6) | 8/8 | 8/8 |
| Unresolved defects (a number) | 0 | 0 |

Zero unresolved functional defects in T1–T8 is not zero security findings: npm audit reports 5 code and 21 builder-runtime dependency findings (§8).

### 7.3 Review, export and version control

| | Code-based | Low-code |
| --- | --- | --- |
| How a change is reviewed | Git diff of pure rules, validation, UI and unit tests | Node graph in editor; compare flows.json and JSONata expression; replay browser tests |
| How it is exported | Source tree, package-lock.json and Vite build generated locally | Native Node-RED flow JSON, separate expression and runtime settings |
| How it is version-controlled | Regular Git commits and PR | Exported JSON is committed; node IDs and layout changes can make diffs noisy |

### 7.4 Measured or impression

| Statement | Kind |
| --- | --- |
| Both builds passed 8/8 and the code suite passed 29/29; code install took 2 seconds vs 7 seconds for Node-RED. | measured |
| For a maintainer already familiar with TypeScript, a short pure function feels easier to review than a large exported flow; no general human speed advantage was established. | impression |


## 8. Task 7 — the security review

The review was carried out by the assistant on the two owned, isolated local builds only. Automated browser interaction used the same hostile inputs requested in the deck; no third-party service was scanned. No claim of a student-local manual run is made. Official guidance: https://nodered.org/docs/user-guide/runtime/securing-node-red.

| Area | What I inspected or tried | Code-based | Low-code | Evidence |
| --- | --- | --- | --- | --- |
| Input validation and output handling | Read validation.ts, React rendering, JSONata and Mustache template; submitted abc, -5, and a literal HTML image payload | ok | ok | Each build returned invalid_time / false for all three strings; no image element and no alert dialog. React text and Mustache double braces escape output; low-code response also sets CSP. |
| Permissions and public sharing | Inspect local bind and runtime settings; no public deployment | ok | issue | Both apps bound to 127.0.0.1. Node-RED editor has no admin authentication in this local setup; do not expose it to other users or networks. Cloud sharing settings are not applicable. |
| Secrets | Inspected project tree, settings, graph, screenshots and secret-pattern checker | ok | ok | No actual keys, .env, credentials or user records in app or flow; only fictional room data. Required student identification appears in report/declaration only. Not an exhaustive secret scan. |
| Connector access | Inspect imports and nodes for database or external HTTP connectors | n/a | n/a | React calculation runs locally and flow contains HTTP In, Change, Template, Response only; no external data source or credential-bearing connector. |
| Dependency and platform updates (SCA) | Ran npm audit --json against app lockfile and installed Node-RED runtime | issue | issue | Both exited 1. Code: 5 findings (2 moderate, 1 high, 2 critical). Node-RED: 21 (2 low, 6 moderate, 9 high, 4 critical). See committed audit JSON. The maintainer must review upgrades; self-hosted operator, not a SaaS provider, patches Node-RED. |
| Safe manual runtime checks (DAST) | Entered the three test strings through each local form using Playwright | ok | ok | Six browser checks, all PASS; zero images with src=x and zero dialog events. No full DAST scanner or third-party testing; this is limited dynamic input validation evidence. |

**Only my own builds and my own account were tested:** yes

No cloud account was used; all dynamic requests targeted this student's two local lab builds on the runner. The audit fetched registry advisory metadata, not scans of third-party systems. Do not use either build in production before reviewing dependency findings and enabling appropriate access controls. Audit counts are not a direct measure of comparative exploitability.


## 9. Comparison and recommendation

### 9.1 The comparison matrix

| Criterion | Code-based | Low-code | Evidence |
| --- | --- | --- | --- |
| Functional tests | 8/8 | 8/8 | Same browser checks in evidence/browser-results.json; code also has 29 unit tests. |
| Build and repair time | 1 min | 2 min | §7.1 implementation plus debugging, rounded up; raw 57 vs 66 seconds. |
| Customization | Full React/TypeScript control, independent pure rules | Visual graph, declarative JSONata, HTML template needed for custom form | app/src and lowcode/flows.json. |
| Security controls | Local bind, validation, React escaping; 5 audit findings | Local bind, escaped Mustache, CSP; 21 audit findings and local unauthenticated editor | §8 and audit JSON; limited browser checks only. |
| Versioning / portability | Source + lockfile, npm/Vite/Node runtime | Native JSON export and settings; Node-RED runtime needed | Both stored in Git; flow graph is inspectable, not framework-independent. |
| Ongoing cost | No paid tools or hosting used in lab; maintainer handles updates | Free self-hosted runtime; no paid cloud plan or hosting used; operator handles updates | Local CI execution only; production hosting and long-term maintenance not priced. |

### 9.2 The comparison prompt and the answer

The instructor's exact prompt was used with the supplied contract, browser results, measured seconds and security checklist. The comparison answer was recorded in this conversation after the real tests. This was not a separate student-authored chat exchange.


```text
Compare these code-based and low-code implementations against the same requirements and test evidence. Assess correctness, maintainability, portability, cost, and security. Identify unsupported assumptions. For each risk, provide the observable evidence needed to verify it. Do not treat a platform as secure merely because it is low-code.
```

Context supplied: §3 fixed contract, §6 identical results 8/8 and 8/8, §7 setup 2 s and 7 s / implementation 57 s and 66 s / testing 4 s and 5 s, and §8 audit findings 5 and 21 with all six hostile-input checks passing.

The answer, pasted unedited:


```text
Both builds passed 8/8 browser acceptance cases, including the strict overlap boundary and unchanged bookings. The code build retained 14 original tests and now has 29 unit tests in total, which provides additional regression coverage. Node-RED offers a visually inspectable flow and an exportable JSON configuration, but portability still depends on its runtime. The measured automated setup was 2 seconds for code and 7 seconds for Node-RED; this does not establish that either approach is universally faster. Both dependency audits reported vulnerabilities (5 and 21 respectively), so neither is production-ready merely because the tests pass. Local-only bindings and the observed hostile-input results support limited local use; production authentication, patch status and public sharing require separate evidence. I recommend the code build for this small feature because its existing deterministic core and unit tests simplify ongoing regression review.
```



#### Follow-up student-supplied prompt (retrospective)

The student sent this exact prompt in the chat after the original implementations and CI runs. The comparison used the same recorded browser, timing and audit evidence. The original exchange above is retained to preserve chronology. This follow-up did not change either implementation or claim a student-local run.

```text
Compare these code-based and low-code implementations against the same requirements and test evidence. Assess correctness, maintainability, portability, cost, and security. Identify unsupported assumptions. For each risk, provide the observable evidence needed to verify it. Do not treat a platform as secure merely because it is low-code.
```

The assistant's follow-up answer, unedited:

```text
Both implementations achieved 8/8 on the same acceptance tests. The code-based implementation offers more direct control over validation, testing and source-level changes. Node-RED provides visual workflow configuration and an exportable JSON representation, although its execution depends on the Node-RED runtime.

The measured implementation times were 57 seconds for the code-based version and 66 seconds for the low-code version. These AI-assisted timings do not establish a universal productivity advantage.

Both implementations rejected the tested invalid and malicious inputs. However, dependency audits reported five findings for the code-based implementation and twenty-one for Node-RED. Production security cannot be established without reviewing these findings and access controls.

I recommend the code-based implementation because its existing deterministic booking logic, 29 passing unit tests and Git-based source review provide a practical foundation for future maintenance.
```

### 9.3 Its claims, checked

Labels below are assistant verification against actual repository evidence; independent student verification remains pending.

| Claim (from the answer) | What I checked | Label |
| --- | --- | --- |
| Both builds passed 8/8, including overlap boundary and unchanged data | evidence/browser-results.json T7 returns available; T8 before/after lists match exactly for each build | confirmed |
| Code retains 14 original tests and 29 unit tests in total | Baseline run 47686359418 and comparison run 47686983323; original test source unchanged | confirmed |
| Node-RED graph is visually inspectable and exportable | lowcode/flows.json and real editor screenshot; flow ran using exported config | confirmed |
| Setup was 2 seconds vs 7 seconds | CODE_SETUP_SECONDS=2 and LOWCODE_SETUP_SECONDS=7 in actual CI log | confirmed |
| Both dependency audits reported 5 and 21 findings | evidence/code-audit.json and evidence/lowcode-audit.json metadata.vulnerabilities | confirmed |
| Local-only controls support limited local use, not production readiness | Loopback settings and observed input checks support the narrow claim; no full penetration test | plausible |

### 9.4 My recommendation

**Recommended:** code-based

Proposed recommendation: both implementations meet the shared contract at 8/8. The code-based version retained the existing deterministic booking function and has 29 passing unit tests in addition to the identical browser tests. Implementation and repair took about one minute versus two after rounding; the raw difference was only nine seconds and cannot establish a universal speed advantage. For this small project, the original source and lockfile make future regression review straightforward. The audit reported five findings for code and twenty-one for the builder runtime, so neither is production-ready. I would keep the code build local and review the dependency upgrades before considering deployment.

### 9.5 Checks I am keeping as FAIL or ERROR

| Check | Why it stays |
| --- | --- |
| none | GitHub Actions run 47687548974: 18 PASS, 0 FAIL, 0 ERROR. The declaration records this run. |


## 10. Reflection

<!-- Student-supplied reflection, with an AI-assisted factual correction to the T7 statement. The student reports independently running T1–T8; the repository's recorded test runs are from CI. No personal repair of the overlap rule is claimed, because the initial committed flow already used strict inequalities and T7 passed. -->

The AI helped me build both the code-based and low-code versions of the Smart Campus checker. It generated the validation logic, the UI components, and the low-code workflow. However, I personally verified the work by running tests T1 through T8 on both platforms. During this check, I focused on the overlap rule: using `<=` instead of `<` would cause test T7 (13:00, 60 min) to incorrectly fail. The recorded implementation uses strict overlap comparisons, and T7 passed on both platforms. I recommend the code-based approach because it passed 8/8 tests, is easier to version control with Git, and offers better customization than the visual builder.
