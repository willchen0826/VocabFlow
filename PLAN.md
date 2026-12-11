# VocabFlow — Product & Development Plan

> LetPhil JavaScript Fundamentals — Tier 2 Final Project
> Status: Planning / static UI prototype. Features below are planned, not verified as implemented.

## 1. Product overview

VocabFlow is a lightweight personal English vocabulary trainer. A user enters a word, retrieves its dictionary information, saves it locally, and reviews it with flashcards. The application should feel like a minimalist productivity dashboard rather than a game or a full dictionary editor.

Core user journey: **Capture → Organize → Practice**.

### Technical constraints

- HTML5, plain CSS, Vanilla JavaScript, Axios, Dictionary API, localStorage.
- One `index.html` with four independent sections; JavaScript switches sections using `classList`. Do not stack the four pages into one scrolling dashboard.
- Preserve the existing light theme, indigo accent, sidebar, typography and restrained card layout. Adapt the layout for mobile.
- No React, Tailwind, backend, account system, database or paid API. No build tooling is required.
- Use a fixed local HTTP origin (e.g. VS Code Live Server) while developing; do not rely on `file://` storage behavior.
- AI implements HTML/CSS and provides JavaScript exercises only, unless Will explicitly requests a different scope. See `CLAUDE.md`.

## 2. Course requirements and scope decisions

Primary reference: Project #9 — Flashcard Study App in the instructor-provided Tier 2 requirements. General course guidance also covers Axios with async/await, DOM components, navigation, localStorage, contact validation and responsiveness.

| Instructor requirement                   | VocabFlow implementation                                                 | Milestone                         |
| ---------------------------------------- | ------------------------------------------------------------------------ | --------------------------------- |
| Create flashcards                        | Add Word; mock lookup first, then Dictionary API                         | 1 → 2                             |
| Edit flashcards                          | Add, edit or clear the personal note                                     | 3 — substitution; approval needed |
| Delete flashcards                        | Delete a word by ID                                                      | 1                                 |
| Organise into decks and filter           | Filter by API-provided parts of speech; no manual decks                  | 3 — substitution; approval needed |
| Shuffle filtered cards                   | Shuffle a copy of eligible words and walk through it once                | 2 → 3                             |
| Track correct/incorrect answers          | Session score plus per-word learning status                              | 2                                 |
| Flip animation using classList.toggle    | Click/tap or keyboard-activate the card to reveal/hide its short meaning | 2                                 |
| Save and load full flashcard array       | JSON.stringify, JSON.parse and null check                                | 1                                 |
| Contact form validation and storage      | Validate name, email and message; save locally                           | 3                                 |
| Responsive design                        | Desktop/mobile CSS and manual testing                                    | 1 → 3                             |
| DOM manipulation and component functions | createElement, appendChild, props/callbacks                              | 1                                 |
| API usage (general course guidance)      | Axios, async/await, loading and catch                                    | 2                                 |
| Navigation (general course guidance)     | Four sections switched using classList                                   | 1                                 |

**Approval gate:** Ask the instructor whether (a) automatic part-of-speech filtering can replace named decks, and (b) editing a personal note can replace editing a flashcard's question/answer. Also confirm that this custom Flashcard Study App variant is acceptable. Do not claim full rubric compliance until these decisions are confirmed. If required, add a minimal named deck field/filter and an editable short meaning in Milestone 3. Do not build deck administration or a complete dictionary editor. If literal `question` and `answer` properties are required, map or rename the existing `word` and `shortMeaning` fields rather than duplicating inconsistent data.

## 3. Milestones (MVP 1 / MVP 2 / MVP 3)

These are incremental development milestones, not three separate applications. MVP 3 is the planned submission scope. Complete and test one milestone before moving to the next.

### MVP 1 — Vocabulary Foundation

Goal: learn the basic DOM/data/storage loop with mock vocabulary. Scaffold four page sections and navigation. Dashboard and My Words become functional; Practice and Contact may remain clearly labelled static placeholders until their milestones.

- [ ] G01: Four-section layout and sidebar navigation; Dashboard visible on first load.
- [ ] G02: Define the word data structure and a small mock dictionary fixture (e.g. ephemeral, record, resilient).
- [ ] W01–W04, W08: Render word rows with component functions; expand details, display parts of speech, definitions, examples and status.
- [ ] D01–D03: Compute Dashboard totals from the current words array.
- [ ] D04: Add a word using the temporary mock lookup; unknown mock inputs show a helpful message.
- [ ] W06: Delete a word and re-render affected UI.
- [ ] G03 / D07: Save/load the words array with localStorage; handle null on first visit.
- [ ] G04: Basic responsive layout; no unnecessary UI dependencies.

Exit test: On a clean origin, the app starts with an empty collection (fixtures are for deliberate testing). Add a supported mock word, see it in My Words and Dashboard, refresh, then delete it. The counts and storage must agree. Navigation never shows unrelated sections together.

### MVP 2 — Functional Vocabulary Trainer

Goal: replace mock lookup with a real dictionary request and finish the end-to-end practice loop.

- [ ] D04 / D06: Validate and normalize word input, check for duplicates, use Axios + async/await to retrieve dictionary data.
- [ ] D09: Implement default/loading/success/error states, including word not found, network failure and missing examples.
- [ ] D08: Start Practice shortcut navigates to Practice Setup.
- [ ] P01: Basic Practice Setup (All Words / To Review Only, available count, Start).
- [ ] P03–P06: Build a shuffled session array, render front/back, implement CSS flip via JavaScript.
- [ ] P07–P09: Remember advances immediately; Don't Remember reveals answer and waits for Next.
- [ ] P10–P13: Running score, progress, summary, restart and end session.
- [ ] P14: No eligible words disables Start and displays a helpful empty state.
- [ ] G03: Persist learning status immediately after every rated answer.

Exit test: Add a real word, inspect details, start practice, flip a card, record both answer outcomes, finish a session, refresh and verify that the learning statuses remain. Session score itself resets for a new session.

### MVP 3 — Course-ready Product

Goal: complete the intended product and test against the course checklist.

- [ ] W09–W10: Live search and autocomplete suggestions from saved words.
- [ ] W11: Part-of-speech filtering, including multi-part-of-speech words; combine with search.
- [ ] W05: Add, edit and clear optional notes inline; persist changes.
- [ ] P02: Add part-of-speech scope to Practice Setup and combine it with status scope.
- [ ] C01–C05: Contact form, validation, error, local persistence, confirmation.
- [ ] G04: Test desktop/mobile navigation, forms, list, flashcards and overflow.
- [ ] G05: Empty/no-match/loading/error states, edge cases and accessibility basics.
- [ ] Resolve the instructor approval gate and implement any minimal rubric fallback required.
- [ ] Run acceptance tests; update README with verified features and actual run instructions; optionally deploy.

Exit test: Every applicable acceptance test in Section 10 passes, all four pages work, and the instructor-required substitutions are approved or their required fallback is implemented.

## 4. Information architecture

| Page               | Purpose                       | Main content                                                              |
| ------------------ | ----------------------------- | ------------------------------------------------------------------------- |
| Page 1 — Dashboard | Capture and overview          | Total Words, Mastered, To Review; Add Word; Start Practice                |
| Page 2 — My Words  | Organize and inspect          | Search, suggestions, POS filter, expandable vocabulary rows, note, delete |
| Page 3 — Practice  | Study                         | Setup, front/back card, rated answer, score, summary, empty state         |
| Page 4 — Contact   | Course-required feedback form | Name, Email, Message, local confirmation                                  |

The sidebar remains consistent. Only the selected page is visible. On small screens use compact, accessible navigation and a single-column layout. Page content is separate from temporary sub-states. No separate HTML page or modal is needed for practice states or note editing.

## 5. Page requirements and UI states

### Page 1 — Dashboard

Layout: title; three summary cards in one row (stack on narrow screens); Add Word card; compact Start Practice card. No full My Words list or flashcard on this page.

| ID  | Feature         | Acceptance behavior                                                       |
| --- | --------------- | ------------------------------------------------------------------------- |
| D01 | Total Words     | Number of unique saved word records                                       |
| D02 | Mastered        | Count where status is `mastered`                                          |
| D03 | To Review       | Count where status is `new` or `review`                                   |
| D04 | Add Word        | One English word input and Add Word button; no deck/definition/note input |
| D06 | Dictionary API  | Retrieve available parts of speech, definitions and examples              |
| D07 | Save Word       | Save normalized word record, update totals and list                       |
| D08 | Start Practice  | Navigate to Practice Setup (MVP 1 placeholder until MVP 2)                |
| D09 | Feedback states | Display request progress and useful messages                              |

D05 (manual deck selector) intentionally removed, subject to course approval.

| Add Word UI state | What is visible / expected                                                                                                                |
| ----------------- | ----------------------------------------------------------------------------------------------------------------------------------------- |
| Default           | Empty input, enabled Add Word button, explanatory helper text                                                                             |
| Loading           | Keep input visible, disable submission and show Loading…                                                                                  |
| Success           | Save once, clear input, update list/totals, display added confirmation                                                                    |
| Error             | Keep input, re-enable button; show empty input, duplicate, word-not-found or network error message as appropriate; do not create a record |

Use trim and lowercase for lookup/duplicate comparison. Do not over-restrict dictionary entries with valid punctuation. Re-enable controls after a failed request. Missing example sentences are not an error.

### Page 2 — My Words

Layout: heading and count; search input with suggestion dropdown; POS filters; list. Each collapsed row displays the word, POS abbreviations, short meaning and status. Expansion reveals definitions grouped by POS, examples, optional note and Delete action. No full edit-word modal.

| ID  | Feature                  | Acceptance behavior                                                                                                                 |
| --- | ------------------------ | ----------------------------------------------------------------------------------------------------------------------------------- |
| W01 | Word List                | Render the current filtered array; no hardcoded production rows                                                                     |
| W02 | Expand Word              | Click/tap an expandable row; show/hide details                                                                                      |
| W03 | Parts of Speech          | Display all available POS values; abbreviations on collapsed rows                                                                   |
| W04 | Definitions and examples | Group by POS; show every normalized returned definition and available example                                                       |
| W05 | Add / Edit / Clear Note  | Inline optional note; textarea + Save/Cancel; clearing and saving removes note                                                      |
| W06 | Delete Word              | Delete by ID, ideally with a confirmation; refresh counts and search results                                                        |
| W08 | Learning Status          | New, Mastered, To Review                                                                                                            |
| W09 | Live Search              | Filter immediately on input, case-insensitive substring match                                                                       |
| W10 | Autocomplete             | Show matching saved words in dropdown while typing; selecting one fills search and expands the record; clear restores filtered list |
| W11 | POS Filter               | All, adj, adv, n, v; More for other available categories                                                                            |
| W12 | Empty States             | Separate empty collection and no matching results messages                                                                          |

W07 (manual deck filter) replaced by W11, subject to course approval. Search suggestions use saved vocabulary, not external API calls. Search and POS filter apply together. A word with noun and verb meanings appears under both respective filters but is counted once in All. Use one selected POS at a time for MVP simplicity.

**Expanded word UI:** Word → noun definitions and examples → verb definitions and examples (as applicable) → Personal Note → Delete. The note initially reads “No personal note yet.” Add/Edit opens inline textarea. Save persists text; Cancel discards draft. An empty saved note is allowed. Display API/user text safely with `textContent` rather than injecting untrusted HTML.

### Page 3 — Practice

Each session uses an eligible, shuffled copy of the word collection. Do not mutate the original array just to shuffle it. All Words is the default; To Review includes both new and review status. POS selection is added in MVP 3. A multi-POS word appears once per session.

| ID  | Feature          | Acceptance behavior                                                                                  |
| --- | ---------------- | ---------------------------------------------------------------------------------------------------- |
| P01 | Practice Scope   | All Words / To Review Only                                                                           |
| P02 | POS Filter       | All / adj / adv / n / v / More; combine with scope                                                   |
| P03 | Shuffle Words    | Randomize once at start, use each eligible word once per session                                     |
| P04 | Flashcard Front  | Show English word only                                                                               |
| P05 | Flashcard Back   | Show short meaning, optionally small word label                                                      |
| P06 | Flip Animation   | User can toggle `.is-flipped` on the card; this alone does not score                                 |
| P07 | I Remember       | Correct +1, status mastered, save, advance immediately                                               |
| P08 | I Don't Remember | Incorrect +1, status review, save, force answer visible and wait for Next                            |
| P09 | Next Word        | Available after incorrect rating; move forward and reset flip/answered state                         |
| P10 | Session Score    | Running correct and incorrect counts; score each card only once                                      |
| P11 | Progress         | Current card N of total, bar based on answered / total                                               |
| P12 | Session Summary  | Reviewed, correct, incorrect, accuracy (correct / answered); handle zero answers                     |
| P13 | Restart / End    | Practice Again returns to Setup; End Session shows partial results; Back to Dashboard navigates home |
| P14 | Empty State      | No eligible words; disable Start, provide path to add words/change filters                           |

#### Practice UI state A — Setup

Heading, short instruction, scope radio controls, POS control (MVP 3), eligible word count and Start Practice button. If count is zero show No words available and disable Start.

#### State B — Active, front

Top: Practice title and End Session. Progress line: card number, correct/incorrect counters, progress bar. Center: large flashcard with word and click-to-reveal hint. Bottom: I Don't Remember and I Remember buttons.

#### State C — Active, flipped without rating

Same layout; card displays short meaning instead of word. Rating buttons remain visible. Clicking again flips back. This action does not count as an answer; ratings are self-reported, not an objective test.

#### State D — Incorrect answer revealed

Force the card to its back (do not blindly toggle if already flipped). Increment incorrect once and save status. Hide/disable both rating buttons; show “Marked as To Review” and Next Word. Do not allow repeated scoring or flipping back in this rated state.

#### State E — Session summary

Show total reviewed, correct, incorrect, accuracy, Practice Again and Back to Dashboard. If ended early, use an ended-session label and report only answered cards. If none answered, show accuracy as N/A. The final incorrect card remains visible until Next is clicked; then show summary. Starting again resets score/index/flip/rated state and creates a fresh session.

#### State F — Empty

No words match current scope/POS; no active card or shuffle attempt. Keep setup available and disable Start.

If the user leaves Practice for another main page, end/discard the in-memory session and return to setup when they revisit; already saved word statuses remain. No session history or spaced repetition in this project.

### Page 4 — Contact

Layout: title, simple form with Name, Email, Message, inline field errors, submit button, local confirmation.

| ID  | Feature      | Acceptance behavior                                                                |
| --- | ------------ | ---------------------------------------------------------------------------------- |
| C01 | Contact form | Three labelled fields and Submit button                                            |
| C02 | Validation   | Use trim, includes and length; name and message cannot be blank; basic email check |
| C03 | Errors       | Explain invalid fields; do not save invalid submissions                            |
| C04 | Storage      | Append valid message object to its own localStorage array                          |
| C05 | Confirmation | Clear form after successful save and say “Your feedback has been saved locally.”   |

For MVP use simple email validation (one @ with nonempty local/domain parts, a dot in domain, no spaces). This is not full RFC validation. No real email delivery or server. Do not say feedback was sent to anyone. Do not require real personal information in test data.

## 6. Data model and state

Example fixture (illustrative mock, not a claimed API response):

```javascript
const word = {
  id: "word-001",
  word: "record",
  shortMeaning: "A written account of information.",
  meanings: [
    {
      partOfSpeech: "noun",
      definitions: [
        {
          definition: "A written account of information or events.",
          example: "Keep a record of your expenses.",
        },
      ],
    },
    {
      partOfSpeech: "verb",
      definitions: [
        {
          definition: "To store information, sounds, or images.",
          example: "We need to record the meeting.",
        },
      ],
    },
  ],
  note: "Found this word in a JavaScript tutorial.",
  status: "new",
};
```

| Field        | Source / purpose                                                                                                |
| ------------ | --------------------------------------------------------------------------------------------------------------- |
| id           | Unique stable ID created by JS (e.g. crypto.randomUUID on localhost); never use filtered-list index as identity |
| word         | Normalized input / dictionary headword                                                                          |
| shortMeaning | First available nonempty definition by default; concise display may be truncated in list only                   |
| meanings     | Available dictionary entries normalized into grouped POS/definition arrays                                      |
| note         | User input, defaults to empty string                                                                            |
| status       | `new`, `mastered`, `review`; latest self-reported practice rating                                               |

Each definition has `definition` and `example` (empty string if unavailable). Derive POS from `meanings`, not a separately stored duplicate array. Map full POS names to display abbreviations. A single record can include multiple senses and parts of speech. `shortMeaning` is a selected dictionary definition, not AI-generated text; it is not guaranteed to be short.

Other planned state (names are suggestions, not implementation):

- `words`: canonical collection; loaded once when the app starts.
- `activePage`, `searchTerm`, `selectedPOS`: temporary view state.
- `practiceScope`, `practicePOS`, `practiceWords`, `currentIndex`, `isFlipped`, `isRated`: temporary session state.
- `sessionScore`: `{ correct: 0, incorrect: 0 }`.
- `contactMessages`: separate array of `{ id, name, email, message, createdAt }`.

State rules: New words start `new`. Remember changes any status to `mastered`; Don't Remember changes any status to `review`. Dashboard To Review includes new + review, therefore Total = Mastered + To Review. Do not persist derived counts. Score counts self-reported answers in the current session, not the total number of mastered words.

## 7. Dictionary API plan

Provider: Free Dictionary API — https://dictionaryapi.dev/

Example endpoint: `https://api.dictionaryapi.dev/api/v2/entries/en/record`.

Use Axios and async/await per course guidance. Load Axios before the application script (CDN or local dependency chosen explicitly when implementing). Encode user input when building the endpoint. Examine actual API response before writing the normalizer. Iterate across returned entries and their `meanings` and `definitions`, not just the first entry; group by POS while retaining available definitions/examples. Skip malformed/empty definitions, and handle an empty usable result as an error. Do not invent missing meanings or examples. A word may be unavailable; the service does not guarantee exhaustive meanings or example sentences. No API request is needed for searching, filtering or practice.

Request flow: validate → duplicate check → loading → await Axios → normalize → save → re-render → confirmation; catch errors and finally restore controls. Prevent double submissions while loading. Use a clear distinction between not-found and network/server failures where possible.

The endpoint is a planned integration; this document does not establish that the service was live-tested.

## 8. localStorage plan

Use two namespaced keys:

| Key                          | Value                                              |
| ---------------------------- | -------------------------------------------------- |
| `vocabflow_words`            | JSON string of the complete words array            |
| `vocabflow_contact_messages` | JSON string of the complete contact messages array |

On startup, getItem → null check → JSON.parse → verify array → initialize UI. First visit returns an empty array; mock fixtures are not silently inserted into real storage. Handle invalid JSON or unexpected data without a crash; do not silently overwrite unreadable saved data (warn and offer an explicit reset, or stop saving until corrected). JSON.stringify before setItem. Handle storage-write failures without claiming that data was saved.

| User action                         | Persistence                                     |
| ----------------------------------- | ----------------------------------------------- |
| Add Word / Delete Word              | Save complete updated words array               |
| Add/Edit/Clear Note                 | Save complete updated words array               |
| Remember / Don't Remember           | Save status change immediately                  |
| Search / Filter / Flip / Navigation | No storage write                                |
| New practice session / score        | In memory only                                  |
| Valid contact submission            | Save complete updated messages array separately |

Architecture: user action → update canonical data → persist when required → re-render affected views. Do not use DOM text as the source of truth. localStorage is browser/origin-specific, not a server, not encrypted storage, and can be cleared by the user. No cross-device sync.

## 9. JavaScript learning sequence

The learner writes all executable business logic. Claude can prepare comment-only task blocks upon explicit request, using the format specified in CLAUDE.md. The task order below is the curriculum for this project, not a complete solution.

| Task | MVP | Learning focus / deliverable                                                            |
| ---- | --- | --------------------------------------------------------------------------------------- |
| T01  | 1   | Select DOM elements, handle sidebar clicks, switch sections with classList              |
| T02  | 1   | Define state and inspect mock nested objects/arrays                                     |
| T03  | 1   | Load words using getItem, null check, JSON.parse; save using JSON.stringify             |
| T04  | 1   | createWordRow(props), createElement, appendChild, textContent and expansion             |
| T05  | 1   | Render list and Dashboard counts using array methods                                    |
| T06  | 1   | Mock Add Word, preventDefault, normalize input, reject empty/duplicate, save and render |
| T07  | 1   | Delete by ID using filter, save and render                                              |
| T08  | 2   | Axios async/await, try/catch/finally and request UI states                              |
| T09  | 2   | Normalize nested dictionary response; replace mock lookup                               |
| T10  | 2   | Practice Setup, eligible words and shuffle a copy                                       |
| T11  | 2   | Render flashcard and classList.toggle flip                                              |
| T12  | 2   | Remember / Don't Remember, find by ID, single scoring, save status                      |
| T13  | 2   | Next, progress, summary, restart/end and empty session                                  |
| T14  | 3   | Live search via input event, trim, lowercase, includes                                  |
| T15  | 3   | Autocomplete suggestions and selection behavior                                         |
| T16  | 3   | POS filtering via filter/some; combine with search and practice scope                   |
| T17  | 3   | Inline note editing using find, mutation, save/cancel                                   |
| T18  | 3   | Contact validation, separate JSON storage and confirmation                              |
| T19  | 3   | Manual tests, mobile checks, course approval/fallback, README                           |

Suggested function signatures (optional design hints; no implementations): `showSection(page)`, `loadWords()`, `saveWords(words)`, `createWordRow({ word, onDelete, onSaveNote })`, `renderWords()`, `renderDashboard()`, `lookupWord(word)`, `normalizeWordResponse(data)`, `getEligibleWords()`, `shuffleWords(words)`, `startPractice()`, `renderFlashcard()`, `handleAnswer(remembered)`, `nextWord()`, `renderSummary()`, `handleContactSubmit(event)`.

## 10. Acceptance testing

Record pass/fail during development; none are claimed passed yet.

| ID  | Test                                               | Expected result                                                            |
| --- | -------------------------------------------------- | -------------------------------------------------------------------------- |
| A01 | Switch sidebar pages                               | Exactly one main section visible; active navigation updated                |
| A02 | First visit without storage                        | Empty collection; zero totals; no crash                                    |
| A03 | Add known mock word (MVP 1) / real word (MVP 2+)   | Single record appears, totals update, storage saved                        |
| A04 | Empty / whitespace / duplicate word                | Helpful error, no extra record (case-insensitive duplicate)                |
| A05 | Refresh after adding/deleting/notes/status changes | Persisted state restored                                                   |
| A06 | Expand word with noun and verb meanings            | Both groups shown; missing example handled                                 |
| A07 | Delete word by ID                                  | Correct row removed; totals and suggestions updated                        |
| A08 | API slow, not found, network error                 | Loading feedback, no duplicate submissions, input retained on failure      |
| A09 | Search `re`, change text, select suggestion, clear | Results/suggestions update immediately; selection expands matching word    |
| A10 | Filter record by noun then verb                    | Appears in each; appears once in All; combined search/filter correct       |
| A11 | Add/edit/cancel/clear note                         | Only Save changes persisted data; Cancel leaves note unchanged             |
| A12 | Practice with no eligible words                    | Start disabled; no undefined card                                          |
| A13 | Start nonempty practice                            | Shuffled copy contains each eligible ID once; original list unaffected     |
| A14 | Click card repeatedly                              | Front/back toggle; score unchanged                                         |
| A15 | Remember                                           | Correct +1 once, status saved, next card/summary                           |
| A16 | Don't Remember after manual reveal                 | Back stays visible; incorrect +1 once; Next required                       |
| A17 | Double-click rating/Next quickly                   | No duplicate scoring or skipped card from stale actions                    |
| A18 | Complete or end early                              | Counts and accuracy correct; zero answers N/A                              |
| A19 | Restart / leave practice                           | Temporary session resets as specified; word statuses retained              |
| A20 | Invalid contact fields                             | Inline errors; nothing saved                                               |
| A21 | Valid contact fields                               | Message appended, confirmation says saved locally, reload retains messages |
| A22 | Mobile width and keyboard use                      | No horizontal overflow; controls labelled and usable; visible focus        |
| A23 | Invalid storage JSON / failed write                | Helpful error; no false success or silent destruction of old data          |
| A24 | Rubric review                                      | Instructor-approved substitutions or minimal literal fallbacks implemented |

## 11. Out of scope

Manual deck creation/management (unless required by instructor), full definition editor, login, cloud database, cross-device sync, AI-generated content, spaced repetition, practice history, pronunciation audio, import/export, analytics charts, dark mode, multi-language dictionaries and frontend frameworks.

## 12. Project files

```text
VocabFlow/
├── PLAN.md       # product requirements and milestones
├── CLAUDE.md     # AI collaboration / teaching constraints
├── README.md     # truthful project overview and run instructions
├── index.html    # AI-assisted UI markup
├── style.css     # AI-assisted UI styles
└── script.js     # learner-owned JavaScript; optional comment-only task scaffolding
```

Keep file names consistent with existing project files. If the current JS entry file has another name, do not rename or duplicate it without asking. Commit small working changes after each tested task or milestone.

## UI Design Guidelines

VocabFlow follows a minimalist productivity dashboard design inspired by Linear and Notion.

### Design Principles

- Simplicity over information density.
- Each page has one primary purpose.
- Consistent typography, spacing, and components.
- Restrained use of colours and decorative elements.
- Responsive layouts.

### Dashboard Scope

The Dashboard contains only:

- Total Words, Mastered, and To Review statistics.
- A single-input Add Word form.
- A Ready to Practice section.

The Dashboard must not contain:

- Vocabulary lists.
- Search and filter controls.
- Flashcards.
- Deck selectors.
- Learning history charts.

### Page Architecture

Dashboard, My Words, Practice, and Contact are independent views that share a consistent application shell and sidebar.

Navigation will be implemented manually by the student using Vanilla JavaScript.

### UI Development Workflow

Design and review one page at a time before implementing JavaScript functionality.
