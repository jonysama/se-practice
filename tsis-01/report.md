# TSIS #01 — Report: Vibe-Coded Personal Website

**Name:** Zhanibek Alimkulov
**Group:** Monday 16:00-19:00
**Date:** 11 December 2026

AI-assisted engineering record. Personal facts, translations, decisions and student approval remain subject to the owner's review. No paid hosting or credentials will be used.

---

## 1. Setup

| | |
| --- | --- |
| Vibe-coding platform and plan | ChatGPT web with GitHub editing connector; free InfinityFree hosting required; no new purchase or paid hosting was made; whether the existing assistant account is on a free plan has not been verified. |
| Assistant (tool) | ChatGPT |
| Exact model | GPT-6.2 |
| Stack | Semantic HTML, CSS, vanilla JavaScript; no runtime framework |
| Languages of the site | Kazakh (kk), Russian (ru), English (en) |
| Hosting | InfinityFree free subdomain: https://zhanibek-portfolio.gt.tc/; owner uploaded the four public files |


## 2. Task 1 — requirements baseline and Agile plan

### 2.1 Baseline

| | |
| --- | --- |
| Target audience | Course instructor, classmates, and visitors interested in the author's learning projects |
| User goals | Understand the public learning portfolio, inspect project evidence, and reach the public GitHub profile in a preferred language. |
| Scope | One responsive personal learning journal with About, Work, Learning and Contact sections; full KK/RU/EN text and a local-only project filter. |
| Constraints | No new purchase; free InfinityFree HTTPS; truthful public information; no student ID, phone, address, grades, documents, other people's photos or credentials. |
| Risks | Unverified biography, incomplete translations, broken links, insecure hosting, form confusion and narrow-screen overflow. |
| Exclusions | Authentication, analytics, databases, real contact submission, invented qualifications or real personal records. |

### 2.2 Requirements

| ID | Functional requirement |
| --- | --- |
| FR-01 | Show a public introduction with the existing GitHub handle and purpose of the learning portfolio. |
| FR-02 | Provide About, Work, Learning and Contact navigation with stable section anchors. |
| FR-03 | Show Smart Campus and PaperDesk as AI-assisted educational prototypes, each linked to its repository evidence. |
| FR-04 | Offer Kazakh, Russian and English controls and translate all essential content and metadata. |
| FR-05 | Preserve the active section during a language switch and set the root lang attribute. |
| FR-06 | Provide a local project search form, with empty, matching and no-result feedback in the active language. |
| FR-07 | Provide a GitHub profile contact link and an explicit privacy statement. |
| FR-08 | Show learning interests and goals as interests rather than unverified qualifications or employment claims. |

| ID | Quality | Non-functional requirement (measurable) |
| --- | --- | --- |
| NFR-01 | responsiveness | At 390 and 1280 px, document scroll width equals viewport width. |
| NFR-02 | usability | Four navigation links and three language controls available without scrolling on desktop; all project results have understandable feedback. |
| NFR-03 | accessibility | Keyboard navigation, visible focus, semantic landmarks and labeled search field; no serious or critical axe issues in tested states. |
| NFR-04 | privacy | No private identifiers, tracking, real contact data or personal documents in the site; no third-party requests except when links are followed. |
| NFR-05 | security | HTTPS at public deployment; textContent rendering and no eval, credentials or server writes. |
| NFR-06 | performance | HTML, JS and CSS total under 100 KB uncompressed; no runtime library or remote font. |
| NFR-07 | maintainability | Translation dictionary separate from presentation; static source and run/deploy instructions in repository. |

### 2.3 User stories and acceptance criteria

| ID | As a … I want … so that … |
| --- | --- |
| US-01 | As a visitor I want a concise introduction so that I know whose learning portfolio I am viewing. |
| US-02 | As a reader I want section navigation so that I can reach projects and contact without searching the whole page. |
| US-03 | As a Kazakh or Russian reader I want a language switch so that I can read the same section in my preferred language. |
| US-04 | As a project visitor I want to filter the portfolio so that I can find a relevant example. |
| US-05 | As a mobile visitor I want a readable layout and keyboard-accessible controls so that I can use the website on a small screen. |
| US-06 | As a privacy-conscious visitor I want a safe contact link and privacy note so that I know the site does not collect my messages. |

| ID | Story | Given | When | Then |
| --- | --- | --- | --- | --- |
| AC-01 | US-01 | Home page loaded | I read the introduction | Public handle and learning portfolio purpose are visible. |
| AC-02 | US-02 | Site loaded | I activate the Work link | URL hash becomes #work and work section is reached. |
| AC-03 | US-03 | I am at #work | I choose KK then RU then EN | The hash stays #work and document language and text change. |
| AC-04 | US-04 | Project list visible | I submit blank, matching and unmatched searches | Localized validation, matching count or no-results feedback appears. |
| AC-05 | US-05 | 390 px viewport | I inspect layout and use keyboard | No horizontal overflow; controls are reachable and focus visible. |
| AC-06 | US-06 | Contact section visible | I inspect the link and privacy note | Public GitHub profile is the contact target; no personal data is submitted. |

### 2.4 Backlog

| Item | Stories / requirements | Priority | Iteration | Status |
| --- | --- | --- | --- | --- |
| Define public profile and content boundaries | US-01 FR-01 FR-08 | must | 1 | requirements frozen |
| Design single-page navigation and layout | US-02 FR-02 NFR-01 | must | 1 | implemented; local tests passed |
| Implement localized content and filter | US-03 US-04 FR-04 FR-05 FR-06 | must | 1 | planned |
| Accessibility, mobile and source review | US-05 NFR-03 NFR-07 | must | 2 | local quality complete; deployed; owner review pending |
| Privacy, deployment and evidence | US-06 FR-07 NFR-04 NFR-05 | must | 2 | planned |

### 2.5 Checkpoints

| Checkpoint | Date | Commit | Questions asked | What changed |
| --- | --- | --- | --- | --- |
| CP1 Requirements | 11 December 2026 | 49302f7 | — | requirements and privacy baseline |
| CP2 Design | 11 December 2026 | 63e1342 | — | sitemap, wireframes and both editable UML diagrams before implementation |
| CP3 Prototype | 11 December 2026 | 62a172c | — | original usable generated source, unchanged |
| CP4 Quality | 11 December 2026 | 5e95f04 | — | accessibility labels, fallback privacy fix, 15 browser checks and local screenshot evidence |
| CP5 Launch | 11 December 2026 | a7650d3 | — | owner published to free InfinityFree domain; genuine HTTPS browser evidence and hosting limitations recorded |


## 3. Task 2 — content, privacy and ethics

### 3.1 Content inventory

| Item | kk | ru | en | Source and owner | Licence or permission |
| --- | --- | --- | --- | --- | --- |
| Introduction and public handle | yes | yes | yes | existing public GitHub account jonysama | public handle; owner to approve wording |
| Smart Campus project | yes | yes | yes | existing week-12 branch of author's public se-practice repo | link only; no third-party code copied |
| PaperDesk project | yes | yes | yes | existing sis-06 branch of author's public se-practice repo | link only; AI-assisted work described as such |
| Learning interests | yes | yes | yes | course context; no qualifications claimed | proposed text for owner confirmation |
| Contact and privacy | yes | yes | yes | public GitHub profile and site behavior | no email or phone published |
| Decorative visual elements | n/a | n/a | n/a | original CSS shapes and typography | original implementation; no stock photos |

### 3.2 Personal details

| Detail | Decision | Why |
| --- | --- | --- |
| Public GitHub handle | public | Already identifies the public repository without a private ID. |
| Course project descriptions | public | Public repository evidence; clearly AI-assisted. |
| Educational interests | public | General learning goals only; owner approval pending. |
| High school, major, achievements and hobbies | omitted | Not confirmed for public use; no invented biographical information. |
| Student ID, home address, phone, grades, documents | omitted | Private and prohibited on website. |
| Personal photos, other people's details | omitted | No permission established; not necessary. |

### 3.3 Privacy and ethical risks

| Risk | What could go wrong on my site | What I did about it |
| --- | --- | --- |
| Oversharing | A private ID or address appears in public content | Use handle only and avoid private identifiers in source and domain. |
| Copyright | A borrowed photo or template is used without permission | No photos or external templates; original CSS and text. |
| False claims | AI invents experience, awards or skills | Link only to existing projects, describe them as educational AI-assisted prototypes. |
| Bias in generated text | Translation exaggerates experience or assumes identity | Use neutral wording and ask owner to verify all three languages. |
| Account security | Hosting or GitHub credentials leak | No account credentials in files; use the provider's login directly. |

### 3.4 Contact method

Use the existing public GitHub profile as the only contact method. No contact submission, email address, telephone number or user tracking is needed.


## 4. Task 3 — software design and UML

### 4.1 Sitemap and wireframes

```text
index.html (EN / KK / RU)
├── #about — introduction
├── #work — project cards and filter
├── #learning — topics and next steps
└── #contact — GitHub and privacy
```

| Wireframe | File in design/ |
| --- | --- |
| Desktop | design/wireframe-desktop.puml |
| Mobile | design/wireframe-mobile.puml |

### 4.2 Diagrams

| Diagram | Kind | File in design/ |
| --- | --- | --- |
| Behaviour | sequence | design/language-sequence.puml |
| Structure | component | design/components.puml |

### 4.3 Architecture

| | |
| --- | --- |
| Page or component structure | A semantic single page, header, main sections and footer; separate stylesheet, translations and interaction script. |
| Navigation | Native anchors for the four sections; skip link and ordinary external GitHub links. |
| Language switching | Buttons select a dictionary and update text, metadata and root language without changing the current anchor. |
| Storage | No database, cookie or local storage; selected language and project filter live in memory only. |

### 4.4 Design decisions

| # | Decision | Alternative considered | Trade-off |
| --- | --- | --- | --- |
| 1 | Static one-page journal | Multi-page React portfolio | Smaller payload and simpler hosting; individual sections share one document. |
| 2 | Central translation dictionary | Three HTML copies | One structure reduces drift; JavaScript is needed to switch language. |
| 3 | Local search and public GitHub contact | Server-side contact form | Avoids storing messages or credentials; visitors cannot send messages directly. |

### 4.5 Reused components

| Component | Where it is used | Licence |
| --- | --- | --- |
| none | Original layout, CSS and copy; system font stack | No external assets or libraries distributed. |

## 5. Task 4 — vibe-coded implementation

### 5.1 The first version

**First usable output, committed unchanged:** 62a172ccd8d416ff7faddd005d234d9bce3f1347

The assistant worked from the student's original assignment request and the CP1 requirements and CP2 design in the repository. The following is the exact opening project brief from the user message, not a separately student-authored implementation prompt.


```text
Build and publish your own personal website through a documented vibe-coding workflow:

requirements, design, coding, testing, review and launch as one traceable process.

Kazakh, Russian and English; desktop and mobile; a free InfinityFree subdomain over HTTPS.

A website without verifiable engineering evidence is incomplete. The report is Markdown in

your repository (tsis-01/report.md). The PR link pasted here is the submission. No e-mail.
```

The complete first source is retained in [CP3](https://github.com/jonysama/se-practice/commit/62a172ccd8d416ff7faddd005d234d9bce3f1347): index.html, style.css, translations.js, app.js, README.md and AGENTS.md. Later changes are separate CP4 commits.

### 5.2 Clean-up of the generated code

| Looked for | What I found and removed |
| --- | --- |
| Unused code | Inspected the small source tree, DOM bindings and 53 translation keys; no unrelated framework or build scaffold was present. |
| Placeholder text | All visible sections contain specific repository-backed project content; unconfirmed school, major and awards omitted. |
| Fabricated claims | Both projects are described as AI-assisted educational prototypes, not professional projects or personal accomplishments. |
| Exposed secrets | Original checker W2 and W3 passed; no credentials, student ID or phone in the site source. |
| Unnecessary packages | No runtime package.json or dependencies; Playwright and axe are CI-only. |
| Localization/accessibility | Added localized navigation and return-to-top accessible labels; fixed keyboard focus inside the language control. |
| Graceful failure and privacy | Removed the search input name and disabled form controls until JavaScript initializes; no-script fallback retains English content without submitting the search. |


## 6. Task 5 — the three-language experience

### 6.1 Essential elements in every language

| Element | Kind | Kazakh | Russian | English |
| --- | --- | --- | --- | --- |
| About | navigation | Мен туралы | Обо мне | About |
| Work | navigation | Жобалар | Проекты | Work |
| Learning | navigation | Оқу | Обучение | Learning |
| Contact | navigation | Байланыс | Контакт | Contact |
| Explore | button | Жобаларды көру | Посмотреть проекты | Explore my work |
| Filter | button | Іздеу | Найти | Filter |
| Reset | button | Тазарту | Сбросить | Reset |
| Empty search | validation | Сұрау енгізіңіз немесе «Тазарту» батырмасын басыңыз. | Введите запрос или нажмите «Сбросить». | Enter a search term or choose Reset. |
| No results | validation | Жоба табылмады. Басқа сөз енгізіңіз. | Проекты не найдены. Попробуйте другой запрос. | No matching projects. Try another term. |
| Page title | metadata | JONY / Жазбалар — Оқу портфолиосы | JONY / Заметки — Учебное портфолио | JONY / Field notes — Learning portfolio |
| Description | metadata | Жеке оқу портфолиосы: шағын бағдарламалық жобалар, тестілеу және оқу мақсаттары. | Личное учебное портфолио: небольшие проекты, тестирование и цели обучения. | A personal learning portfolio: small software projects, testing and learning goals. |
| Privacy | content | Сайтта аналитика, аккаунт және хабарлама жіберу жоқ. Іздеу осы бетте орындалады және ешқайда жіберілмейді. Сыртқы сілтемелер GitHub-қа апарады. | На сайте нет аналитики, аккаунтов и отправки сообщений. Поиск выполняется внутри страницы и никуда не передаётся. Внешние ссылки ведут на GitHub. | This site has no analytics, accounts or contact submission. Search stays in this page and is not sent anywhere. External links open GitHub when you follow them. |

### 6.2 Review and encoding

| | |
| --- | --- |
| How I reviewed the translations (and which tools assisted) | GPT-6.2 generated all dictionaries; assistant inspected the rendered headings and validation feedback and tested matching key sets. Owner linguistic review pending. |
| How the switch keeps the visitor on the same page | setLanguage changes DOM text and metadata in place and preserves location hash; T-03 confirmed #work remains. Matching search is reset when language changes to avoid stale localized terms. |
| lang attribute per language | document.documentElement.lang becomes kk, ru or en; T-03 checked each setting. |
| UTF-8 and Kazakh letters checked on the deployed site | UTF-8 and Kazakh letters observed in T-04 locally and on the public HTTPS site; owner also supplied a Kazakh browser screenshot. |

Local screenshots remain under evidence/local/. The public browser run captured evidence/lang-kk.png, evidence/lang-ru.png and evidence/lang-en.png. The owner separately supplied screenshots in chat showing Kazakh, Russian, English and a narrow mobile view.


## 7. Task 6 — testing, security and quality

### 7.1 Traceability

All six acceptance criteria were exercised locally and the public release was tested; hosted limitations are recorded separately. Results are assistant/CI observations, pending student approval.

| Criterion | Requirement(s) | Test(s) | Result |
| --- | --- | --- | --- |
| AC-01 | FR-01 FR-08 | T-01 | PASS |
| AC-02 | FR-02 | T-02 | PASS |
| AC-03 | FR-04 FR-05 | T-03 T-04 | PASS |
| AC-04 | FR-06 | T-05 T-06 T-07 T-14 | PASS |
| AC-05 | NFR-01 NFR-03 | T-08 T-10 T-11 T-12 | PASS |
| AC-06 | FR-07 NFR-04 | T-09 T-13 T-15 | PASS |

### 7.2 Executed tests

The original local run 48845909706 passed 15/15; its full results remain in evidence/local/browser-results.json. The following table reports the actual deployed run [48849510418](https://github.com/jonysama/se-practice/actions/runs/48849510418), with 14 PASS and 2 FAIL. The source is the same four-file deployment bundle supplied to the owner. The raw browser observations are retained in evidence/browser-results.json; the hosting cookie value is omitted from the report table.

| ID | Category | Steps | Expected | Observed | Result | Environment |
| --- | --- | --- | --- | --- | --- | --- |
| T-01 | navigation | Read introduction | Handle jonysama and learning purpose visible | Hi, I'm jonysama. This is my learning journal: a collection of small software experiments and the evidence behind them. | PASS | Chrome public HTTPS |
| T-02 | navigation | Click each navigation link | Four target section hashes match | #about, #work, #learning, #contact | PASS | Chrome public HTTPS |
| T-03 | language switching | Navigate to Work, switch kk, ru, en | Correct root lang; #work unchanged; localized heading and title | kk: Мен жұмыс істеген жобалар / JONY / Жазбалар — Оқу портфолиосы; ru: Над чем я работал / JONY / Заметки — Учебное портфолио; en: What I've been working on / JONY / Field notes — Learning portfolio | PASS | Chrome public HTTPS |
| T-04 | language switching | Compare dictionary key sets and metadata | All 3 dictionaries have identical keys; Kazakh characters present | 53 matching keys; Жеке оқу портфолиосы: шағын бағдарламалық жобалар, тестілеу және оқу мақсаттары. | PASS | Chrome public HTTPS |
| T-05 | forms | Submit blank search | Localized empty feedback and no network submission | Enter a search term or choose Reset. | PASS | Chrome public HTTPS |
| T-06 | forms | Search PaperDesk then Reset | One result then two | Projects found: 1; reset 2 | PASS | Chrome public HTTPS |
| T-07 | error handling | Search unmatched HTML-like text | No results, no inserted image, reset restores list | No matching projects. Try another term.; images=0 | PASS | Chrome public HTTPS |
| T-08 | responsive layout | Set 390 px viewport, then 1280 px | No horizontal overflow | [[390,"kk",390],[390,"ru",390],[390,"en",390],[1280,"kk",1280],[1280,"ru",1280],[1280,"en",1280]] | PASS | Chrome public HTTPS |
| T-09 | links | Inspect GitHub profile and project targets | Three expected HTTPS GitHub links | https://github.com/jonysama/se-practice/tree/week-12/week-12; https://github.com/jonysama/se-practice/tree/sis-06/sis-06; https://github.com/jonysama | PASS | Chrome public HTTPS |
| T-10 | accessibility | Tab from fresh page | First tab reveals skip link; all buttons named | {"active":"skip","outline":"solid"}; buttons=5 | PASS | Chrome public HTTPS |
| T-11 | accessibility | Run axe-core | No serious or critical accessibility violations | landmark-complementary-is-top-level:moderate | PASS | Chrome public HTTPS |
| T-12 | browser compatibility | Use Firefox and submit matching search | Both language switch and search work | Firefox: ru, visible 1 | PASS | Firefox public HTTPS |
| T-13 | error handling | Load with JavaScript disabled | English content and navigation remain visible | TimeoutError: locator.innerText: Timeout 30000ms exceeded. Call log:   - waiting for locator('#about')  | FAIL | Chrome public HTTPS |
| T-14 | forms | Switch language after blank search | Localized validation updates in all languages | Сұрау енгізіңіз немесе «Тазарту» батырмасын басыңыз. / Введите запрос или нажмите «Сбросить». / Enter a search term or choose Reset. | PASS | Chrome public HTTPS |
| T-15 | security | Inspect runtime storage and page errors | No storage entries and no page errors | No local/session storage or page errors; hosting __test cookie present (value omitted) | FAIL | Chrome public HTTPS |
| T-16 | deployed-site | Fetch public page and assets via browser | HTTPS and HTTP 200 for all source assets | [["index.html",200],["style.css",200],["translations.js",200],["app.js",200]] | PASS | Chrome public HTTPS |

T-13 and T-15 remain FAIL: the hosted page could not be reached in the no-JavaScript context within the test timeout and the hosting environment set a __test cookie. These observations are consistent with the host's browser verification; the website source itself does not write cookies. No change to the acceptance test was made to conceal these differences.

### 7.3 Automated checks

| Tool | What it checked | Result |
| --- | --- | --- |
| Playwright | Chrome and Firefox, language, anchors, search, mobile, no-script fallback | Local 15/15; public HTTPS 14/16. |
| axe-core 4.10.3 | Local accessibility rules in English page state | One moderate landmark issue; no serious or critical issues. |
| Node syntax check | app.js and translations.js | Both syntax checks passed. |
| Byte count | Four public assets | 25,533 bytes uncompressed (under 100 KB). |
| Original course checker | Site layout, privacy and design file checks | W1–W6 and D1–D2 passed in pre-report run; final checker will be recorded separately. |

Selected actual CI log lines, unedited:


```text
2026-12-11T18:19:49.9016662Z {"id":"T-11","category":"accessibility","steps":"Run axe-core","expected":"No serious or critical accessibility violations","observed":"landmark-complementary-is-top-level:moderate","verdict":"PASS","environment":"Chrome local HTTP"}
2026-12-11T18:19:51.9871384Z {"id":"T-13","category":"error handling","steps":"Load with JavaScript disabled","expected":"English content and navigation remain visible","observed":"English introduction and 4 navigation links; search disabled=true","verdict":"PASS","environment":"Chrome local HTTP"}
2026-12-11T18:19:54.6233405Z BROWSER_TOTAL 15 PASS 15 FAIL 0
2026-12-11T18:19:54.6895450Z  5955 site/index.html
2026-12-11T18:19:54.6895775Z  5977 site/style.css
2026-12-11T18:19:54.6896013Z  2070 site/app.js
2026-12-11T18:19:54.6896274Z 11531 site/translations.js
```

Public HTTPS run 48849510418, selected actual output:

```text
2026-12-11T18:39:49.3203830Z {"id":"T-13","category":"error handling","steps":"Load with JavaScript disabled","expected":"English content and navigation remain visible","observed":"TimeoutError: locator.innerText: Timeout 30000ms exceeded.\nCall log:\n  - waiting for locator('#about')\n","verdict":"FAIL","environment":"Chrome public HTTPS"}
2026-12-11T18:39:50.0538493Z {"id":"T-16","category":"deployed-site","steps":"Fetch public page and assets via browser","expected":"HTTPS and HTTP 200 for all source assets","observed":"[[\"index.html\",200],[\"style.css\",200],[\"translations.js\",200],[\"app.js\",200]]","verdict":"PASS","environment":"Chrome public HTTPS"}
2026-12-11T18:39:50.9409145Z BROWSER_TOTAL 16 PASS 14 FAIL 2
```

Axe's moderate issue is landmark-complementary-is-top-level. It remains disclosed; no full WCAG compliance claim is made.

### 7.4 Manual user test

Feedback supplied by the site owner on 12 December 2026 (Almaty time). Tester role: external user; name, exact device and screen width were not supplied. The observations below are the reported manual test, not additional automated test results.

| Tester (role) | What they tried | What they found | What I corrected |
| --- | --- | --- | --- |
| External user | KK → RU → EN; inspected headings, navigation, descriptions, buttons, search messages and layout | All three languages switched; no horizontal scrolling at the tested size; project names remained in English | No correction required for these observations |
| External user | Search Paper, смарт and asdfgh; then Reset | PaperDesk found for Paper; no match for смарт or asdfgh; Reset restored both cards | Kept cross-language search as a known limitation; multilingual keywords proposed |
| External user | Inspected both project links | Links point to GitHub; label View project evidence did not clearly identify the destination; network restrictions prevented verification of the actual transition and return | Proposed clearer label View on GitHub; no change made to the deployed source |
| External user | Tab through 17 interactive elements; inspect mobile focus sequence | All controls reachable, orange focus outline visible, skip link present; mobile focus order moves from navigation back up to language buttons | Recorded mobile focus order as an accessibility improvement; no source correction claimed |

The tester rated usability **8/10**. The first impression was a clear, minimalist educational portfolio with calm colours. The tester appreciated the three languages and suggested searching by Russian project names, remembering the language after refresh, using actual project screenshots and improving mobile keyboard order. No application changes were made on the basis of these suggestions after the published release. The external navigation result remains unverified.

### 7.5 Security and dependability

| Area | Status | Evidence |
| --- | --- | --- |
| HTTPS | checked | T-16 confirmed HTTPS and HTTP 200 for all four assets; owner screenshot shows public HTTPS URL. |
| Input validation | checked locally | Trim and cap search length; no HTML insertion or network submission; T-05, T-07 and T-14. |
| Secret handling | checked source | No key or account credentials in site; W2/W3 pass; no hosting credential requested. |
| Authentication | none | Public-only portfolio; no private area or user account to protect. |
| Graceful failure | limitation | Local no-script fallback passed; hosted T-13 timed out with JS disabled. |
| Backup of source files | available | Versioned branch, first prototype retained and four-file deployment artifact generated from e4b72d7. |


## 8. Task 7 — AI workflow and agentic review

### 8.1 Context engineering

| Context | How I gave it |
| --- | --- |
| Requirements | Original user-supplied assignment plus frozen report §2 FR/NFR and AC. |
| Repository map | Four public runtime files, two documentation files, design sources and test script. |
| Constraints | Three languages, mobile, free hosting, no private data, no fabricated claims, no runtime framework. |
| Relevant files | Assistant read index.html, app.js, translations.js, style.css, browser test logs and axe result. |

### 8.2 The agentic review

The review instruction below is quoted from the user's supplied course README (not asserted as an independently written student prompt). The assistant inspected the source and browser evidence, then recorded actual findings.


```text
Ask an agent to review the code against your requirements, security, accessibility and maintainability. Verify every important finding yourself.
```

Review observations: the English fallback protects readability if JavaScript fails, but the original form could submit data without its event handler; accessible labels were not all localized; the Firefox install was incompatible with the runner's Ubuntu version; the current local axe check found a moderate complementary landmark issue. The student must personally verify decisions.

### 8.3 Suggestions and decisions

Assistant-led technical choices and proposals for student approval, not a signed record of personal decisions.

| # | Suggestion | Decision | Reason | Evidence |
| --- | --- | --- | --- | --- |
| 1 | Use centralized language dictionaries | accepted | One structure and 53 matching keys avoid three drifting HTML versions. | translations.js; T-03 and T-04. |
| 2 | Keep anchor navigation and text-only feedback | accepted | Browser native behavior plus safe text updates. | app.js textContent; T-02 and T-07. |
| 3 | Keep static English fallback and local-only data | accepted | Main content remains readable if scripts fail. | T-13, T-15; index.html. |
| 4 | Keep the original native search form | corrected | Without JavaScript the form must not transmit search text; disable controls until initialized and remove input name. | e4b72d7; T-13 re-test shows search disabled. |
| 5 | Add a server-side contact form or authentication for a personal page | rejected | Unnecessary private data handling and deployment complexity; GitHub link meets FR-07. | CP2 design decision 3; T-09. |

AI evidence records six actual retrospective phase-specific exchanges after deployment. The student-supplied reflection excerpts are mapped to topics as evaluations; these are not six individually submitted evaluations. The original engineering exchanges remain incomplete.


## 9. Task 8 — deployment and launch

### 9.1 Launch record

| | |
| --- | --- |
| Public URL | https://zhanibek-portfolio.gt.tc/ |
| Final commit | e4b72d778c055a3d585a0549cbdec70c3f1873cc (four public files in the deployed bundle) |
| Release tag | tsis-01-v1.0.0 (verified Git ref pointing to deployed source) |
| Launch date | 11 December 2026 |
| Hosting limitations | Free InfinityFree subdomain; owner created the account and uploaded the archive. DNS and hosting service warnings appeared during setup. Hosted no-JavaScript check timed out and a host verification cookie appeared. No credentials requested. |
| Known limitations | No contact submission, no database or authentication. One moderate accessibility finding, T-13 and T-15 failed on the host, independent user feedback recorded in §7.4; multilingual search, mobile focus order and external link verification remain limitations. Six retrospective AI exchanges are documented; original phase transcripts remain incomplete. |

Owner supplied browser screenshots in chat showing the public site in English, Kazakh and Russian, plus a mobile emulation view. Actual public browser screenshots were independently captured by GitHub Actions in [run 48849510418](https://github.com/jonysama/se-practice/actions/runs/48849510418) and committed in a7650d3: [desktop](evidence/launch-desktop.png), [mobile](evidence/launch-mobile.png), [Kazakh](evidence/lang-kk.png), [Russian](evidence/lang-ru.png), [English](evidence/lang-en.png). Local prototype evidence remains separate.

### 9.2 Checks on the deployed site

| Check | Result | Note |
| --- | --- | --- |
| Every language | PASS | T-03 and T-04: all three languages, metadata and 53 keys; owner screenshots. |
| Every navigation path | PASS | T-02: four section hashes reached. T-09: expected external link destinations inspected, not an external availability scan. |
| Every asset (images, fonts, styles) | PASS | T-16: index.html, style.css, translations.js, app.js all HTTP 200 via HTTPS. No external images or fonts. |
| Every form | PASS | T-05, T-06, T-07, T-14: empty, matching, unmatched and localized feedback in the real public form. |
| Mobile layout | PASS | T-08: 390 and 1280 px in all three languages, no horizontal overflow; mobile screenshot. |

Other deployed tests: T-13 and T-15 FAIL as explained in §7.2. No claim of unrestricted hosting or zero cookies on the hosted environment.

### 9.3 Checks I am keeping as FAIL or ERROR

The original checker run [48856182643](https://github.com/jonysama/se-practice/actions/runs/48856182643), at commit 5b44d10, measured 26 PASS, 0 FAIL, 0 ERROR. A1, L11 and L15 passed the structural checks, with six retrospective AI exchanges, four reported manual user-test rows and a 506-word student-supplied reflection. No structural FAIL remains.

The public browser tests T-13 and T-15 still fail, as recorded in §7.2 and §9.1. The moderate axe finding, cross-language project search and mobile focus order are not claimed fixed. External project navigation was not verified by the manual tester due to network restrictions. The retrospective AI exchanges and student feedback/reflection were archived after the original deadline; the checker does not establish that every original workflow phase or deadline requirement was satisfied. The private student ID remains omitted from the public declaration.

## 10. Reflection

<!-- Write your reflection below this line -->

### §1. Starting Point

My first prompt asked for a responsive one-page portfolio in Kazakh, Russian and English, with a local project filter. The generated prototype contained four separate files: `index.html`, `style.css`, `app.js` and `translations.js`. I kept the original version unchanged in commit `62a172c`. At first, the website looked simple, but it already had the main functionality I needed. My next step was to check whether the generated features actually worked correctly instead of focusing only on the appearance of the website.

### §2. Main Architectural Decision

One of the most important architectural decisions was to keep all translations in a separate `translations.js` file. The translation dictionaries contain 53 matching keys for each language, while the HTML elements use `data-i18n` attributes. This allows me to maintain one page instead of creating three separate versions of the same website. The disadvantage is that whenever I add new text, I need to update all three dictionaries. However, I think this is a reasonable trade-off because it makes the website easier to maintain and reduces inconsistencies between languages.

### §3. Problems and Fixes

One problem was related to the search form before JavaScript initialization. I removed the `name` attribute from the search input and disabled the form controls until JavaScript was ready. These changes were committed in `e4b72d7`. I also used axe to check accessibility. It reported one moderate issue, `landmark-complementary-is-top-level`, which remains unresolved. Another detail is that switching languages does not reload the page or change the visitor's scroll position, but it resets the active search. I documented this limitation instead of ignoring it.

### §4. User Feedback

For external feedback, I prepared several tasks covering language switching, project search, opening project links and keyboard navigation. I wanted another person to use the website without instructions on how its features worked. This would help me understand whether the interface was clear to someone seeing it for the first time. At the time of writing, the results of the independent user test have not been confirmed, so I cannot yet draw conclusions from this part of the evaluation.

### §5. Remaining Limitations

The website still has several limitations. Project search works only with the text displayed in the currently selected language. The website also has no backend, so its functionality is limited to client-side operations. Another problem comes from InfinityFree hosting, where the verification cookie and JavaScript-disabled access restrictions caused tests T-15 and T-13 to fail. These limitations are documented in sections 9.1 and 9.3 of my report. I decided to keep them visible because passing most tests does not mean that the application works perfectly in every situation.

### §6. Next Step

My next improvement would be multilingual project search. I would add searchable keywords in Kazakh, Russian and English to each project card, allowing visitors to find projects regardless of the currently selected language. To verify this improvement, I would repeat the search tests independently in all three languages and check partial matches, empty results and the reset function. This change would make the search more useful without requiring major changes to the existing architecture. I would also rerun the accessibility checker after making these improvements.
