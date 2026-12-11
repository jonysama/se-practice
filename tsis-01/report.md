# TSIS #01 — Report: Vibe-Coded Personal Website

**Name:** Zhanibek Alimkulov
**Group:** Monday 16:00-19:00
**Date:** 11 December 2026

AI-assisted engineering record. Personal facts, translations, decisions and student approval remain subject to the owner's review. No paid hosting or credentials will be used.

---

## 1. Setup

| | |
| --- | --- |
| Vibe-coding platform and plan | ChatGPT web with GitHub editing connector; no new purchase or paid hosting; account plan not asserted |
| Assistant (tool) | ChatGPT |
| Exact model | GPT-6.2 |
| Stack | Semantic HTML, CSS, vanilla JavaScript; no runtime framework |
| Languages of the site | Kazakh (kk), Russian (ru), English (en) |
| Hosting | InfinityFree free subdomain required; owner account and URL pending |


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
| Design single-page navigation and layout | US-02 FR-02 NFR-01 | must | 1 | planned |
| Implement localized content and filter | US-03 US-04 FR-04 FR-05 FR-06 | must | 1 | planned |
| Accessibility, mobile and source review | US-05 NFR-03 NFR-07 | must | 2 | planned |
| Privacy, deployment and evidence | US-06 FR-07 NFR-04 NFR-05 | must | 2 | planned |

### 2.5 Checkpoints

| Checkpoint | Date | Commit | Questions asked | What changed |
| --- | --- | --- | --- | --- |
| CP1 Requirements | 11 December 2026 | 49302f7 | — | requirements and privacy baseline |
| CP2 Design | pending | pending | — | sitemap, wireframes, UML before implementation |
| CP3 Prototype | pending | pending | — | first usable output |
| CP4 Quality | pending | pending | — | tests and review |
| CP5 Launch | pending | pending | — | public hosting and deployed tests |


## 3. Task 2 — content, privacy and ethics

### 3.1 Content inventory

| Item | kk | ru | en | Source and owner | Licence or permission |
| --- | --- | --- | --- | --- | --- |
| Introduction and public handle | planned | planned | planned | existing public GitHub account jonysama | public handle; owner to approve wording |
| Smart Campus project | planned | planned | planned | existing week-12 branch of author's public se-practice repo | link only; no third-party code copied |
| PaperDesk project | planned | planned | planned | existing sis-06 branch of author's public se-practice repo | link only; AI-assisted work described as such |
| Learning interests | planned | planned | planned | course context; no qualifications claimed | proposed text for owner confirmation |
| Contact and privacy | planned | planned | planned | public GitHub profile and site behavior | no email or phone published |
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

**First usable output, committed unchanged:** (the commit hash)

The exact initial prompt:

```text
(paste here)
```

### 5.2 Clean-up of the generated code

What you looked for, and what you found and removed. `none found` is a result when you say how you
looked.

| Looked for | What I found and removed |
| --- | --- |
| Unused code | |
| Placeholder text | |
| Fabricated claims | |
| Exposed secrets | |
| Unnecessary packages | |

---

## 6. Task 5 — the three-language experience

### 6.1 Essential elements in every language

At least eight rows. **Kind:** `navigation`, `button`, `validation`, `metadata` or `content`: the
first four each at least once. Use the columns of your three languages.

| Element | Kind | Kazakh | Russian | English |
| --- | --- | --- | --- | --- |
| | | | | |
| | | | | |
| | | | | |
| | | | | |
| | | | | |
| | | | | |
| | | | | |
| | | | | |

### 6.2 Review and encoding

| | |
| --- | --- |
| How I reviewed the translations (and which tools assisted) | |
| How the switch keeps the visitor on the same page | |
| `lang` attribute per language | |
| UTF-8 and Kazakh letters checked on the deployed site | |

---

## 7. Task 6 — testing, security and quality

### 7.1 Traceability

Every acceptance criterion from §2.3. **Result:** `PASS` or `FAIL`.

| Criterion | Requirement(s) | Test(s) | Result |
| --- | --- | --- | --- |
| AC-01 | | | |
| AC-02 | | | |
| AC-03 | | | |
| AC-04 | | | |
| AC-05 | | | |
| AC-06 | | | |

### 7.2 Executed tests

At least 12. **Category:** navigation, language switching, responsive layout, links, forms,
accessibility, browser compatibility, error handling, deployed-site: all nine at least once.
**Result:** `PASS` or `FAIL`, as observed.

| ID | Category | Steps | Expected | Observed | Result | Environment |
| --- | --- | --- | --- | --- | --- | --- |
| T-01 | | | | | | |
| T-02 | | | | | | |
| T-03 | | | | | | |
| T-04 | | | | | | |
| T-05 | | | | | | |
| T-06 | | | | | | |
| T-07 | | | | | | |
| T-08 | | | | | | |
| T-09 | | | | | | |
| T-10 | | | | | | |
| T-11 | | | | | | |
| T-12 | | | | | | |

### 7.3 Automated checks

The tool, what it checked, and its real output or score.

| Tool | What it checked | Result |
| --- | --- | --- |
| | | |

```text
(paste here)
```

### 7.4 Manual user test

With at least one other person. Their role, not their name.

| Tester (role) | What they tried | What they found | What I corrected |
| --- | --- | --- | --- |
| | | | |

### 7.5 Security and dependability

| Area | Status | Evidence |
| --- | --- | --- |
| HTTPS | | |
| Input validation | | |
| Secret handling | | |
| Authentication (`none`, or the threat model) | | |
| Graceful failure | | |
| Backup of source files | | |

---

## 8. Task 7 — AI workflow and agentic review

### 8.1 Context engineering

What the assistant received, instead of a vague prompt.

| Context | How I gave it |
| --- | --- |
| Requirements | |
| Repository map | |
| Constraints | |
| Relevant files | |

### 8.2 The agentic review

The prompt you sent the reviewing agent, exactly. It reviews the code against your requirements,
security, accessibility and maintainability.

```text
(paste here)
```

### 8.3 Suggestions and decisions

At least 3 `accepted`, 1 `corrected` (accepted after you fixed it) and 1 `rejected`.

| # | Suggestion | Decision | Reason | Evidence |
| --- | --- | --- | --- | --- |
| 1 | | | | |
| 2 | | | | |
| 3 | | | | |
| 4 | | | | |
| 5 | | | | |

---

## 9. Task 8 — deployment and launch

### 9.1 Launch record

| | |
| --- | --- |
| Public URL (https://…) | |
| Final commit | |
| Release tag | |
| Launch date | |
| Hosting limitations | |
| Known limitations | |

### 9.2 Checks on the deployed site

**Result:** `PASS` or `FAIL`, on the public URL.

| Check | Result | Note |
| --- | --- | --- |
| Every language | | |
| Every navigation path | | |
| Every asset (images, fonts, styles) | | |
| Every form | | |
| Mobile layout | | |

### 9.3 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| | |

---

## 10. Reflection

<!-- 400-600 words, in your own words, without the assistant: what changed from the first prompt to
     launch, what you verified, the remaining limitations, and the next improvement.
     Worthless: "Vibe coding was fun and the AI built my website quickly."
     Worth everything: "The first output had one HTML file per language, three copies of every
     section; T-04 failed when I changed my major in one of them. Moving the texts into
     lang/kk.json, ru.json and en.json made ..." -->

<!-- Write your reflection below this line -->
