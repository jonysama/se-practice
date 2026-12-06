# AI Usage Disclosure — Week 11

| Tool | Exact model / plan | Used for | Which files it touched |
| --- | --- | --- | --- |
| OpenAI Codex | GPT-6, exact revision not displayed | Implementation from README §3 and the deck prompt | app/src/booking.ts, app/src/explain.ts, app/src/App.tsx |
| OpenAI Codex | GPT-6, same model in three fresh sessions | Prompt comparison | none |
| OpenAI Codex | GPT-6, fresh reviewer session | Read-only diff and project review | none |
| OpenAI Codex | GPT-6 | Verification, regression tests, V1/V2 repairs, browser checks, disclosure and report preparation | app/src/explain.ts, app/src/explain.test.ts, evidence/*.png, lab-report.md, submission.yml, AI_USAGE.md |

**Every file changed in Task 3 was reviewed by me before I accepted it:** no student review recorded. The implementation assistant inspected the changes.

**No API key, token or provider call is anywhere in app/src/:** yes.

**The review ran in a mode where the assistant could not edit and git status showed no change afterwards:** the reviewer was instructed to use read commands only and made no edits. The shared filesystem itself was writable.

**I labelled every finding after verifying it myself:** The student reports personally verifying the findings in §10. The implementation assistant separately reproduced the three findings.

**I used another assistant as well:** the same Codex model in separate sessions performed generation, prompt trials and review. Codex also assembled the report from the runs and diffs.

**Every terminal output in the report was taken from a real run:** yes.

**I can explain the timeout and contradictory output:** pending student demonstration.

**Anything accepted without fully understanding it:** pending student inspection.

Student signature pending. Prepared 6 December 2026.

Codex drafted an earlier reflection. The student supplied the final paragraph in §10, which was inserted verbatim.
