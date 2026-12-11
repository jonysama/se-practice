# TSIS #01 — AI evidence

This is a truthful record of one ongoing ChatGPT conversation. The assistant completed several engineering phases within that conversation; they are not represented as six independent student-authored exchanges. The full source, commits and CI logs are retained. Additional exact prompts, complete answers and student evaluations are still required.

## Exchange 1

| | |
| --- | --- |
| Phase | planning and implementation (one ongoing exchange) |
| Tool and model | ChatGPT GPT-6.2 with GitHub connector |
| Date | 11 December 2026 |
| Context given | User supplied TSIS assignment and original course files; assistant created CP1 requirements, CP2 design, CP3 site and CP4 quality. |

### Prompt

The following is the exact opening excerpt of the user's assignment request; the full assignment is in the supplied README.


```text
Build and publish your own personal website through a documented vibe-coding workflow:

requirements, design, coding, testing, review and launch as one traceable process.

Kazakh, Russian and English; desktop and mobile; a free InfinityFree subdomain over HTTPS.

A website without verifiable engineering evidence is incomplete. The report is Markdown in

your repository (tsis-01/report.md). The PR link pasted here is the submission. No e-mail.
```

### Response

The following is an actual assistant status message during implementation, not a complete response transcript:


```text
Первая версия сайта уже в GitHub, в отдельном CP3-коммите. Для загрузки на InfinityFree нужны всего четыре файла: `index.html`, `style.css`, `translations.js`, `app.js`. Сейчас проверю реальный браузер, локализацию, поиск и доступность.
```

The initial generated source is complete at commit 62a172c. The review and subsequent changes are in f28e1ec and e4b72d7. CI run 48845909706 contains actual browser and accessibility output.

### My evaluation

Student evaluation has not yet been provided. Assistant's technical assessment: the source meets the local acceptance tests; the initial runner failed because Firefox installation was incompatible, and the initial form required a no-script privacy correction. The hosted release remains unverified.

## Engineering phase record (not additional AI exchanges)

| Phase | Evidence |
| --- | --- |
| Planning | 49302f7 — requirements and privacy before coding |
| Design | 63e1342 — UML and wireframes |
| Implementation | 62a172c — first unchanged source |
| Testing | 48845702548, 48845909706 — real tests |
| Debugging | 48845543568 failed Firefox setup on Ubuntu; f28e1ec fixed runner |
| Refactoring | e4b72d7 — no-script form guard and focus |
| Review | report.md §8; axe moderate finding retained |

Do not count this phase table as six complete exchanges. Add the student's actual distinct prompts and responses, with genuine evaluations, before claiming that criterion is satisfied.
