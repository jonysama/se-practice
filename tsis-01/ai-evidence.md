# TSIS #01 — AI evidence

The six actual exchanges below took place in the same ChatGPT conversation on 11–12 December 2026, after publication, as retrospective phase-specific explanations and reviews. They are not the original implementation prompts. Exact individual timestamps are unavailable in this record. The prompts are copied from the user's messages and the textual answers from the assistant messages. Chat-only visualizations are identified in square brackets; code fences and Markdown are adapted to a plain-text archive. The evaluations are verbatim excerpts from the student-supplied reflection, matched to the corresponding topics by the assistant, not six separately submitted evaluations. The instructor can decide whether these retrospective exchanges satisfy the coursework process requirement.

## Exchange 1

| | |
| --- | --- |
| Phase | planning |
| Tool and model | ChatGPT GPT-6.2 with GitHub connector |
| Date | 11–12 December 2026 (Almaty) |
| Context given | report.md §2–4, initial and final source, diagrams, public browser evidence |

### Prompt

```text
Review the requirements, user stories, acceptance criteria and architecture of my JONY Field Notes personal website.
```

### Response

````text
## Planning review — JONY / Field Notes

I reviewed the requirements, user stories, acceptance criteria, architecture and recorded browser tests in your repository.

### 1. Requirements

The project defines eight functional requirements and seven non-functional requirements. They cover the essential features of a personal portfolio, including three-language support, responsive design, project navigation, search, accessibility and privacy.

The requirements are realistic for a small static website hosted on InfinityFree. However, NFR-04 should distinguish between cookies created by the website and cookies introduced by the hosting provider.

### 2. User stories and acceptance criteria

| Acceptance criterion | Verification | Result |
|---|---|---|
| AC-01 — Introduction | T-01 | PASS |
| AC-02 — Navigation | T-02 | PASS |
| AC-03 — Language switching | T-03, T-04 | PASS |
| AC-04 — Project search | T-05, T-06, T-07, T-14 | PASS |
| AC-05 — Mobile and accessibility | T-08, T-10, T-11, T-12 | PASS |
| AC-06 — Contact and privacy | T-09, T-13, T-15 | Partial on hosted site |

The Given/When/Then acceptance criteria are measurable and connected to actual tests. FR-03 and FR-08 could benefit from additional dedicated content-verification tests.

### 3. Architecture

[The chat displayed a graphical architecture diagram here; the editable source diagram is design/components.puml.]

The separation of HTML, CSS, interaction logic and translation dictionaries is appropriate. It reduces code duplication and makes the website easier to maintain. A backend or database would introduce unnecessary complexity for the current requirements.

The component and sequence diagrams accurately represent the implemented architecture, although the sequence diagram should use the actual function name `setLanguage()` instead of `switchLanguage()`.

### 4. Recommendations

- Retain the static architecture and centralized translation dictionary.
- Update the backlog statuses to reflect completed implementation and deployment.
- Document the hosting cookie and JavaScript-disabled access limitation.
- Complete independent user testing and personally review the translations.

**Conclusion:** The requirements and architecture provide a suitable foundation for the website. The local implementation passed 15/15 tests, while the deployed version passed 14/16. The remaining limitations should be documented rather than concealed.

Sources: [Requirements and design report](https://github.com/jonysama/se-practice/blob/tsis-01/tsis-01/report.md), [implementation](https://github.com/jonysama/se-practice/tree/tsis-01/tsis-01/site), and [public browser test evidence](https://github.com/jonysama/se-practice/blob/tsis-01/tsis-01/evidence/browser-results.json).

No files were modified during this review.
````

### My evaluation

My first prompt asked for a responsive one-page portfolio in Kazakh, Russian and English, with a local project filter. The generated prototype contained four separate files: `index.html`, `style.css`, `app.js` and `translations.js`. I kept the original version unchanged in commit `62a172c`. At first, the website looked simple, but it already had the main functionality I needed. My next step was to check whether the generated features actually worked correctly instead of focusing only on the appearance of the website.


## Exchange 2

| | |
| --- | --- |
| Phase | implementation |
| Tool and model | ChatGPT GPT-6.2 with GitHub connector |
| Date | 11–12 December 2026 (Almaty) |
| Context given | Four runtime files; 53 matching keys in each dictionary; actual search and responsive CSS |

### Prompt

```text
Explain the implementation of my personal website, including HTML, CSS, JavaScript and its three-language translation system.
```

### Response

````text
## Implementation — JONY / Field Notes

The website is implemented using semantic HTML, CSS and vanilla JavaScript. It follows a static, client-side architecture without a backend, database or external runtime framework. This makes it suitable for free InfinityFree hosting and simplifies deployment and maintenance.

### 1. Project structure

| File | Responsibility |
|---|---|
| `index.html` | Page structure, navigation and default English content |
| `style.css` | Visual design, responsive layout and accessibility styles |
| `app.js` | Language switching, project filtering and interactive feedback |
| `translations.js` | Kazakh, Russian and English translation dictionaries |

### 2. HTML — page structure

The website uses semantic elements such as `header`, `nav`, `main`, `section`, `article` and `footer`. Its content is divided into four sections: About, Work, Learning and Contact.

Navigation uses native HTML anchors, such as `#work`, allowing visitors to move between sections without loading another page.

### 3. CSS — responsive design

The stylesheet uses CSS Grid, Flexbox, custom properties and media queries. Desktop layouts contain multiple columns, while screens narrower than 760 pixels display content vertically.

```css
@media (max-width: 760px) {
  .projects, .learning, .contact {
    grid-template-columns: 1fr;
  }
}
```

The design also includes visible keyboard focus, flexible typography and support for reduced-motion preferences. The abstract illustration is created entirely with CSS, avoiding external image dependencies.

### 4. JavaScript — interactive functionality

The `app.js` file implements two main functions:

- `setLanguage()` changes the active language and updates page content, metadata and accessible labels.
- `renderResults()` filters project cards and displays localized search feedback.

The search uses `trim()` and `toLocaleLowerCase()` to normalize input. Results are calculated entirely inside the browser. The form does not send search queries to a server.

### 5. Three-language translation system

The `translations.js` file contains 53 matching translation keys for each language.

| Key | Kazakh | Russian | English |
|---|---|---|---|
| `navWork` | Жобалар | Проекты | Work |
| `navLearning` | Оқу | Обучение | Learning |
| `navContact` | Байланыс | Контакт | Contact |

HTML elements are connected to these dictionaries using `data-i18n` attributes.

```javascript
for (const el of document.querySelectorAll('[data-i18n]')) {
  el.textContent = text[el.dataset.i18n];
}
```

When a visitor selects a language, JavaScript retrieves the corresponding dictionary and updates the existing DOM elements without reloading the page or changing its navigation anchor.

### 6. Security and limitations

The implementation uses `textContent` rather than `innerHTML`, reducing HTML injection risks. Search controls remain disabled until JavaScript initializes. The website contains no application-level authentication, credentials or personal-data submission.

One limitation is that InfinityFree introduces its own browser-verification mechanism, which affected the deployed cookie and JavaScript-disabled tests. The current language selection also resets when the page is refreshed.

**Conclusion:** The implementation provides a lightweight, maintainable and responsive personal website. Its four public files total 25,533 bytes, and the three-language system avoids maintaining separate HTML pages.

Source: [Website implementation in GitHub](https://github.com/jonysama/se-practice/tree/tsis-01/tsis-01/site).

No files were modified during this explanation.
````

### My evaluation

One of the most important architectural decisions was to keep all translations in a separate `translations.js` file. The translation dictionaries contain 53 matching keys for each language, while the HTML elements use `data-i18n` attributes. This allows me to maintain one page instead of creating three separate versions of the same website. The disadvantage is that whenever I add new text, I need to update all three dictionaries. However, I think this is a reasonable trade-off because it makes the website easier to maintain and reduces inconsistencies between languages.


## Exchange 3

| | |
| --- | --- |
| Phase | testing |
| Tool and model | ChatGPT GPT-6.2 with GitHub connector |
| Date | 11–12 December 2026 (Almaty) |
| Context given | report.md §2.3 and §7.2; local and hosted Playwright results |

### Prompt

```text
Analyze the actual browser test results of my personal website against its acceptance criteria and identify remaining limitations.
```

### Response

````text
## Testing — JONY / Field Notes

I analyzed the recorded Playwright browser tests against the six acceptance criteria defined in the project requirements. The tests were executed in Chrome and Firefox, both locally and on the published InfinityFree website.

[Visual test summary: Local environment 15/15, 100% passed; Deployed environment 14/16, 87.5% passed.]

### 1. Acceptance criteria verification

| Criterion | Test evidence | Result |
|---|---|---|
| AC-01 — Introduction | T-01: public handle and portfolio purpose visible | PASS |
| AC-02 — Navigation | T-02: all four section anchors work | PASS |
| AC-03 — Language switching | T-03, T-04: three languages, preserved anchor and 53 matching translation keys | PASS |
| AC-04 — Project search | T-05, T-06, T-07, T-14: empty, matching, unmatched and localized feedback | PASS |
| AC-05 — Responsiveness and accessibility | T-08, T-10, T-11, T-12: responsive layout, keyboard focus, accessibility and Firefox | PASS |
| AC-06 — Contact and privacy | T-09, T-13, T-15: correct contact links, but hosting limitations remain | PARTIAL |

Additionally, T-16 confirmed that all four public website files returned HTTP 200 over HTTPS.

### 2. Failed tests

| Test | Actual observation | Likely cause |
|---|---|---|
| T-13 | Website loading timed out with JavaScript disabled | InfinityFree browser-verification mechanism |
| T-15 | A `__test` cookie was present | Hosting-provider verification cookie |

Both tests passed locally. The deployed failures indicate environmental limitations rather than demonstrated defects in the application's calculation or interaction logic. They should remain recorded as FAIL.

### 3. Accessibility results

The axe-core check detected no serious or critical accessibility violations. However, it reported one moderate issue: `landmark-complementary-is-top-level`.

The responsive layout passed at both 390 px and 1280 px in all three languages. Keyboard navigation and visible focus also passed their automated checks.

### 4. Remaining limitations

- The hosting provider's verification mechanism limits access without JavaScript.
- Language selection is not preserved after refreshing the page.
- Automated accessibility testing does not establish full WCAG compliance.
- Independent human usability testing and linguistic review remain necessary.
- External GitHub link destinations were inspected, but their availability was not independently tested.

### 5. Recommendation

Retain the existing implementation and document the two deployed failures transparently. Future improvements should address the remaining accessibility issue and include independent usability testing across all three languages.

**Conclusion:** The recorded tests support the website's readiness for normal browser use as a personal learning portfolio. However, privacy and graceful failure requirements are only partially satisfied in the hosted environment.

Evidence: [Local browser results](https://github.com/jonysama/se-practice/blob/tsis-01/tsis-01/evidence/local/browser-results.json) · [Deployed browser results](https://github.com/jonysama/se-practice/blob/tsis-01/tsis-01/evidence/browser-results.json).

This analysis uses existing test evidence. No new test results were invented, and no files were modified.
````

### My evaluation

For external feedback, I prepared several tasks covering language switching, project search, opening project links and keyboard navigation. I wanted another person to use the website without instructions on how its features worked. This would help me understand whether the interface was clear to someone seeing it for the first time.


## Exchange 4

| | |
| --- | --- |
| Phase | debugging |
| Tool and model | ChatGPT GPT-6.2 with GitHub connector |
| Date | 11–12 December 2026 (Almaty) |
| Context given | Original failed and corrected CI runs 48845543568, 48845702548; public run 48849510418 |

### Prompt

```text
Investigate the Firefox installation error and the two failed tests on my deployed InfinityFree personal website.
```

### Response

````text
## Debugging — JONY / Field Notes

I investigated the original GitHub Actions failure, the corrected browser configuration and the test results from the published InfinityFree website. The investigation identified one resolved environment compatibility problem and two remaining deployment limitations.

### 1. Firefox installation error — resolved

The original GitHub Actions runner used Ubuntu 26.04 through the `ubuntu-latest` configuration. Playwright 1.51.1 did not support installing Firefox on that operating system.

The actual error was:

```text
Failed to install browsers
Error: ERROR: Playwright does not support firefox on ubuntu26.04-x64
Process completed with exit code 1.
```

The workflow was corrected by selecting Ubuntu 24.04 explicitly and installing Firefox with its required dependencies.

```yaml
runs-on: ubuntu-24.04
```

The subsequent browser job completed successfully, including Firefox compatibility test T-12.

This was an infrastructure compatibility issue, not a defect in the website's JavaScript.

### 2. T-13 — JavaScript-disabled access

**Expected:** The English content and navigation remain available when JavaScript is disabled.

**Actual result:**

```text
TimeoutError: locator.innerText:
Timeout 30000ms exceeded.
Waiting for locator('#about')
```

The same test passed locally. The likely cause is InfinityFree's browser-verification mechanism, which requires JavaScript before granting access to the hosted page.

The application's static English fallback works locally, but the hosting environment prevents it from being reached under these test conditions.

**Decision:** Retain the FAIL result and document the hosting limitation.

### 3. T-15 — unexpected cookie

**Expected:** No browser storage entries, cookies or JavaScript errors.

**Actual observation:**

| Item | Result |
|---|---|
| Local storage | 0 entries |
| Session storage | 0 entries |
| JavaScript errors | 0 |
| Cookies | `__test` present |

The website's application code does not create cookies. The observed cookie is consistent with InfinityFree's browser-verification mechanism.

**Decision:** Retain the FAIL result and distinguish application-level privacy from hosting-provider behavior.

### 4. Final debugging results

| Issue | Status |
|---|---|
| Firefox installation | Fixed |
| Firefox language switching and search | PASS |
| JavaScript-disabled local fallback | PASS |
| JavaScript-disabled hosted access | FAIL — hosting limitation |
| Hosted cookie verification | FAIL — hosting limitation |
| HTTPS and public assets | PASS |

### 5. Recommendation

Keep the explicit Ubuntu 24.04 configuration for reproducible browser testing. Document the hosting limitations instead of weakening the acceptance tests to obtain artificial passing results.

**Conclusion:** The Firefox installation problem was successfully resolved. The website passed all 15 local tests and 14 of 16 deployed tests. The two remaining failures are consistent with hosting-specific behavior and should remain visible in the engineering report.

Evidence: [Original failed run](https://github.com/jonysama/se-practice/actions/runs/48845543568) · [Corrected browser run](https://github.com/jonysama/se-practice/actions/runs/48845702548) · [Public deployment tests](https://github.com/jonysama/se-practice/actions/runs/48849510418).

No files were modified during this investigation.
````

### My evaluation

Another problem comes from InfinityFree hosting, where the verification cookie and JavaScript-disabled access restrictions caused tests T-15 and T-13 to fail. These limitations are documented in sections 9.1 and 9.3 of my report. I decided to keep them visible because passing most tests does not mean that the application works perfectly in every situation.


## Exchange 5

| | |
| --- | --- |
| Phase | refactoring |
| Tool and model | ChatGPT GPT-6.2 with GitHub connector |
| Date | 11–12 December 2026 (Almaty) |
| Context given | Initial commit 62a172c and release candidate e4b72d7; local form regression tests |

### Prompt

```text
Review the project search implementation and explain how the no-JavaScript privacy correction improves the original code.
```

### Response

````text
## Refactoring — JONY / Field Notes

The project search is implemented entirely on the client side. It filters the Smart Campus and PaperDesk project cards without requiring a backend, database or external search service.

The privacy correction improves the original implementation by preventing unintended transmission of search terms when JavaScript is unavailable.

### 1. Original implementation

The original HTML contained an enabled search field with a `name` attribute:

```html
<input id="query" name="query" type="search">
```

JavaScript prevented normal form submission using `event.preventDefault()`. However, if JavaScript was disabled or failed to initialize, the browser could submit the search term through a standard GET request.

This created a potential privacy issue because the search term could appear in the URL, browser history or server logs. Actual leakage was not recorded; the risk was identified through source inspection.

### 2. Refactored implementation

The corrected HTML removes the `name` attribute and disables the search controls by default.

```html
<input id="query" type="search" disabled>
<button type="submit" disabled>Filter</button>
```

JavaScript enables the controls only after initialization and event-handler registration:

```javascript
setLanguage('en');

for (const control of form.querySelectorAll('input, button')) {
  control.disabled = false;
}
```

This introduces a fail-safe behavior: if JavaScript cannot initialize, visitors cannot accidentally submit search terms.

A `noscript` message also explains why search and language switching are unavailable.

### 3. Benefits of the correction

| Aspect | Before | After |
|---|---|---|
| Search without JavaScript | Enabled | Disabled |
| Accidental query submission | Possible | Prevented through normal form interaction |
| Privacy protection | Dependent on JavaScript | Additional HTML-level protection |
| English fallback content | Available | Preserved |
| Normal project filtering | Supported | Preserved |

### 4. Regression testing

The recorded local browser results confirm that the correction did not break existing functionality.

| Test | Description | Result |
|---|---|---|
| T-05 | Empty search validation | PASS |
| T-06 | Matching project and reset | PASS |
| T-07 | HTML-like malicious input | PASS |
| T-13 | JavaScript-disabled fallback | PASS |
| T-14 | Localized validation feedback | PASS |

T-13 still fails on InfinityFree because the hosted page could not be reached with JavaScript disabled. This limitation is separate from the locally verified form correction.

### 5. Conclusion

The refactoring improves privacy and failure handling without introducing dependencies or changing the website's intended functionality. Removing the input name and disabling controls until initialization provides stronger protection than relying exclusively on `event.preventDefault()`.

Evidence: [Original implementation](https://github.com/jonysama/se-practice/commit/62a172ccd8d416ff7faddd005d234d9bce3f1347) · [Privacy correction](https://github.com/jonysama/se-practice/commit/e4b72d778c055a3d585a0549cbdec70c3f1873cc) · [Regression tests](https://github.com/jonysama/se-practice/blob/tsis-01/tsis-01/evidence/local/browser-results.json).

No files were modified during this review.
````

### My evaluation

One problem was related to the search form before JavaScript initialization. I removed the `name` attribute from the search input and disabled the form controls until JavaScript was ready. These changes were committed in `e4b72d7`.


## Exchange 6

| | |
| --- | --- |
| Phase | review |
| Tool and model | ChatGPT GPT-6.2 with GitHub connector |
| Date | 11–12 December 2026 (Almaty) |
| Context given | Final read-only inspection of runtime files, requirements, public browser results and axe.json |

### Prompt

```text
Perform a final read-only review of my personal website against its requirements, security, accessibility and maintainability. Do not modify files.
```

### Response

````text
## Final read-only review — JONY / Field Notes

**Review scope:** functional requirements, security, privacy, accessibility, maintainability and deployment readiness.

The website has a suitable architecture for a small personal portfolio. The main functionality is supported by recorded browser tests. The remaining concerns are primarily related to hosting limitations, accessibility and documentation consistency.

### 1. Requirements compliance

| Area | Result | Evidence |
|---|---|---|
| Introduction and project content | PASS | FR-01, FR-03, FR-08; HTML inspection |
| Section navigation | PASS | T-02 |
| Three-language support | PASS | T-03, T-04 |
| Project search | PASS | T-05, T-06, T-07, T-14 |
| Responsive layout | PASS | T-08 |
| Accessibility | PASS with limitation | T-10, T-11 |
| Privacy and failure handling | PARTIAL | T-13, T-15 |
| HTTPS deployment | PASS | T-16 |

### 2. Review findings

| ID | Severity | Finding | Recommendation |
|---|---|---|---|
| R-01 | Medium | InfinityFree prevents verified access with JavaScript disabled. | Document the hosting limitation. |
| R-02 | Medium | The hosted environment introduces a verification cookie. | Distinguish hosting cookies from application tracking. |
| R-03 | Low | The privacy `aside` element triggers a moderate axe landmark finding. | Consider replacing it with a styled `div` and rerun axe. |
| R-04 | Low | Language selection resets after refreshing the page. | Consider a URL-based language parameter without cookies. |
| R-05 | Low | Some backlog statuses and UML terminology do not match the final implementation. | Synchronize documentation with the source code. |

### 3. Security review

The search implementation uses `textContent`, avoiding direct insertion of untrusted HTML. Input length is limited to 80 characters, and form submission is intercepted by JavaScript. Search controls are disabled until initialization completes.

No application-level credentials, authentication, analytics, database operations or personal-data submission were identified in the inspected public source.

No high-severity application security defects were identified within this review's scope. This is not a comprehensive penetration test.

### 4. Accessibility review

The implementation provides semantic HTML, visible keyboard focus, a skip link, labeled form controls, accessible language buttons and localized status messages.

The existing axe report contains one moderate best-practice violation and no serious or critical violations. Independent screen-reader and human usability testing would provide stronger evidence.

### 5. Maintainability review

The four-file architecture is appropriate for the project's size. Separating translation dictionaries from presentation reduces duplication. All three dictionaries contain 53 keys.

The main maintainability improvement would be formatting the compact CSS and introducing automated checks that verify every HTML translation attribute has a corresponding dictionary entry.

### 6. Release recommendation

**Accept the current release with documented limitations.**

The evidence supports normal use of the published portfolio:

- Local browser tests: 15/15 passed.
- Deployed browser tests: 14/16 passed.
- Public HTTPS assets: all four returned HTTP 200.
- Accessibility: no serious or critical automated findings.

The remaining hosted failures should not be concealed or converted into artificial passing results. Independent user testing and personal translation verification remain outstanding.

**Review evidence:** [Source code](https://github.com/jonysama/se-practice/tree/tsis-01/tsis-01/site), [requirements](https://github.com/jonysama/se-practice/blob/tsis-01/tsis-01/report.md), [browser results](https://github.com/jonysama/se-practice/blob/tsis-01/tsis-01/evidence/browser-results.json), [accessibility report](https://github.com/jonysama/se-practice/blob/tsis-01/tsis-01/evidence/axe.json).

This review was strictly read-only. No files, tests, commits or deployment settings were modified.
````

### My evaluation

I also used axe to check accessibility. It reported one moderate issue, `landmark-complementary-is-top-level`, which remains unresolved. Another detail is that switching languages does not reload the page or change the visitor's scroll position, but it resets the active search. I documented this limitation instead of ignoring it.

## Earlier engineering evidence

| Phase | Evidence |
| --- | --- |
| Planning | 49302f7 — requirements and privacy before coding |
| Design | 63e1342 — UML and wireframes |
| Implementation | 62a172c — initial unchanged prototype |
| Testing | 48845702548, 48845909706 — actual local browser runs |
| Debugging | 48845543568 failed Firefox installation; f28e1ec corrected the runner |
| Refactoring | e4b72d7 — no-script form guard and focus |
| Review | report.md §8; axe moderate finding retained |
| Launch | a7650d3 — actual public screenshots and browser results |

The original initial prompt is documented in report.md §5. The full original engineering exchange transcript was not reconstructed or invented.
