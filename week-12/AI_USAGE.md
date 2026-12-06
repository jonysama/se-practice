# AI Usage Disclosure — Week 12

| Tool | Exact model / plan | Used for | Which files it touched |
| --- | --- | --- | --- |
| ChatGPT (web, GitHub editing connector) | GPT-6.2 | Code implementation using the instructor prompt, Node-RED configuration, test automation, report and comparison; initial AI-assisted reflection draft and factual correction to the later student-supplied reflection | app/src/validation.ts, app/src/availability.ts, app/src/App.tsx, app/src/index.css, app/src/availability.test.ts, app/README.md, lowcode/, tests/browser-comparison.mjs, .github/workflows/week-12.yml, lab-report.md, AI_USAGE.md, submission.yml |
| Node-RED | 4.0.9, free self-hosted Community runtime; no built-in AI | Actual visual flow and form execution | Runtime reads lowcode/flows.json and settings.js |
| GitHub Actions and Playwright | Not AI | Real Vitest, Vite, browser and npm audit runs; captured screenshots and committed artifacts | evidence/ only (automated evidence commits) |

**Every file the assistant changed in Task 3 was reviewed by me before I accepted it (§4.4):** no — assistant inspected its changes and the CI evidence; independent student review is pending.

**The contract and T1–T8's expected results were committed before either build:** yes — b432928 before 865499f and e8c2354.

**No booking rule was changed to make one build pass:** yes — original booking.ts unchanged; both builds apply the fixed rule order and both pass the same cases.

**No simulated, mocked or hand-typed result is counted as a PASS in §6:** yes — all cases executed through actual browser forms.

**I tested only my own builds and my own account in §8:** yes — assistant/CI tests targeted only the student's two local lab builds; no cloud account was used.

**I labelled every claim in §9.3 after checking it myself:** no — assistant verified and proposed the labels; student independent confirmation pending.

**I used another assistant as well (to explain an error, to draft text in lab-report.md, …):** no — ChatGPT GPT-6.2 was the sole AI assistant used here.

**Every terminal output in lab-report.md was pasted from a real run, unedited:** yes — actual selected log lines and machine-recorded browser output; evidence JSON retained.

**Anything I accepted from the AI without fully understanding it:** Student acceptance and understanding are not independently confirmed. In particular, review the JSONata expression, local editor permissions, audit results and source diffs. Section 10 now contains the student's supplied reflection, with an AI-assisted correction of the unsupported claim that the initial low-code overlap rule failed T7. The student reports personally running T1–T8 on both platforms; no student-local terminal logs have been supplied. Independent diff and claim review and signature remain pending.

The student subsequently supplied both deck prompts directly in chat. The follow-up answers are recorded in lab-report.md §§4.3 and 9.2, with their retrospective timing disclosed. No additional student test runs were claimed at that point. The later student reflection reports personal execution of T1–T8, which is recorded as the student's statement rather than independently observed evidence.

Signed: pending student review
Date: 6 December 2026
