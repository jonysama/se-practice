# AI Usage Disclosure — SIS #06

| Tool | Exact model / plan | Used for | Which files it touched |
| --- | --- | --- | --- |
| ChatGPT (web, GitHub editing connector) | GPT-6.2 | Requirements draft, code-based implementation, Node-RED flow, review, tests, technical report, declaration and disclosed reflection draft | report.md, AI_USAGE.md, submission.yml, code/, lowcode/, tests/browser-comparison.mjs, .github/workflows/sis-06.yml |
| ChatGPT (read-only phase) | GPT-6.2 | Review of immutable snapshot and candidate findings | none during review |
| Node-RED | 4.0.9, free self-hosted runtime | Actual visual flow; no built-in AI | lowcode/flow configuration |
| GitHub Actions and Playwright | Not AI | Real unit, browser, runtime security and audit checks, actual screenshots | evidence/ |

**The low-code platform's built-in AI:** not used.

**The code review ran in a mode where the assistant could not modify files, and git status showed no change afterwards:** no — the assistant used read-only operations in a separated review phase, with the same branch SHA before and after. No permission-disabled chat or student-local git status was recorded.

**Every finding in report.md §6.2 was labelled after I opened the file or ran the case myself:** no — assistant checked sources and actual CI; student verification pending.

**The eight test cases in report.md §5 were written before I built either version:** yes — eleven cases committed before both builds (d2ca35c9).

**No simulated or mocked result is counted as PASS:** yes.

**I tested only my own application, on my own machine or my own free account:** yes for the isolated owned lab builds in GitHub Actions; no external target or student-local run claimed.

**The acceptance criteria, the labels, the verdicts, the threat model, the selection, the decision and the reflection are my own judgement, written by me:** no — AI-assisted technical proposals; independent student approval pending; section 10 now includes an explicitly AI-assisted reflection draft that must be replaced by the student's own reflection.

**Every output in report.md was pasted from a real run, unedited:** yes — selected log lines and exact observed browser outputs, with commit patches identified.

**No real credentials, payment details, student records or personal data are anywhere in sis-06/:** no credentials or real application data observed; required name, group and ID in report/declaration only.

**Anything I accepted from the AI without fully understanding it:** student acceptance not confirmed. Review the validation pattern, JSONata, local server allowlist and security headers, and audit findings before signing.

Signed: pending student verification and signature
Date: 11 December 2026
