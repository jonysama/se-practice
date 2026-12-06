# AI Usage Disclosure — SIS #05

| Tool | Exact model / plan | Used for | Which files it touched |
| --- | --- | --- | --- |
| ChatGPT (web) | GPT-6.2 | Baseline inspection, candidate risk review, technical implementation, tests, report draft and revision of student-supplied reflection | project/AGENTS.md, project/README.md, project/src/booking.ts, project/src/filter.ts, project/test/domain.test.mjs, project/package.json, .github/workflows/sis-05.yml, report.md, AI_USAGE.md, submission.yml, evidence/ |
| GitHub Actions | Not an AI model | Actual npm, TypeScript, Vite and Node checks | No committed source modifications |

**The risk review ran in a mode where the assistant could not modify files, and git status showed no change afterwards:** no — the student later supplied an explicit no-edit prompt; the repeated baseline review used read-only GitHub calls and the branch HEAD was identical before and after (335f9bb). No dedicated permission-disabled session or student-local git status evidence was recorded. This repeat review followed the fixes.

**Every finding in report.md §5.2 was labelled after I opened the file or ran the command myself:** no — assistant performed the documented checks; independent student verification pending.

**Every change to project/ was reviewed by me as a diff before I accepted it:** no — assistant reviewed its own changes; student approval not yet recorded.

**AGENTS.md:** assistant authored and inspected it through GitHub; not auto-loaded or pasted by the student.

**The weaknesses, the labels, the scores, the decisions and the reflection are my own judgement, written by me:** no — technical judgements and reflection revision were AI-assisted. Original reflection draft supplied by student.

**Every output in report.md was pasted from a real run, unedited:** yes — selected unedited excerpts of actual Node and GitHub Actions output, explicitly labelled as excerpts.

**No real credentials, confidential data or personal data are anywhere in sis-05/:** no real project secrets or real room/user data observed; required student identification in report and declaration only. No exhaustive scan was performed.

**Anything I accepted from the AI without fully understanding it:** student understanding and acceptance have not been confirmed; review required before submission.

Signed: pending student review
Date: 6 December 2026
