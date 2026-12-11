# VocabFlow

A lightweight personal vocabulary trainer for recording English words, looking up dictionary information, and reviewing vocabulary through flashcards.

**Course:** LetPhil — JavaScript Fundamentals, Tier 2 Final Project  
**Author:** Will  
**Status:** In development — product planning and initial static UI prototype. The features below describe the planned final scope, not completed functionality.

## Project goal

VocabFlow aims to make vocabulary learning simple: enter a word, save its meaning, add personal context, and practice it later. This project is also a hands-on exercise in building a browser application with Vanilla JavaScript rather than relying on a framework or AI-generated business logic.

## Planned features

| Page | Features |
| --- | --- |
| Dashboard | Total Words, Mastered, To Review, automatic dictionary lookup, Start Practice |
| My Words | Expandable word list, definitions and examples, POS filters, live search/autocomplete, editable personal notes and delete |
| Practice | Filtered and shuffled flashcards, flip animation, Remember/Don't Remember, running score, progress and session summary |
| Contact | Validated feedback form with local persistence and confirmation; no real email sending |

## Development milestones

- [ ] **MVP 1 — Vocabulary Foundation:** navigation, mock vocabulary, dynamic rendering, add/delete and localStorage.
- [ ] **MVP 2 — Functional Vocabulary Trainer:** real dictionary API lookup and a complete flashcard practice session.
- [ ] **MVP 3 — Course-ready Product:** search, autocomplete, part-of-speech filtering, notes, Contact, responsive and final tests.

See [PLAN.md](PLAN.md) for requirements, UI states, data model and acceptance tests. POS filtering and note editing are proposed alternatives to the original course's deck and flashcard editing features; instructor acceptance is pending.

## Technology stack

- HTML5 and CSS3
- Vanilla JavaScript
- Axios (planned for dictionary requests)
- [Free Dictionary API](https://dictionaryapi.dev/) (planned integration)
- Browser localStorage (planned persistence)

## Running locally

The project is intended to run as a static website. From the project directory, open the existing `index.html` with VS Code Live Server, or serve the folder using an available static HTTP server. For example, if Python 3 is installed:

```bash
python3 -m http.server 8000
```

Open `http://localhost:8000/` in a browser. Use the same host and port when testing localStorage. A backend is not required. The final API integration will need internet access to the dictionary service (and Axios CDN if that option is selected).

These are intended run instructions; update them after testing the finished project. No live demo URL has been configured in this document.

## Data and privacy

The planned application stores vocabulary and feedback in browser localStorage. Data is specific to the browser and origin and is not synchronized across devices. Contact entries are stored locally and are not sent as emails. Dictionary queries send the entered word to the external dictionary service; personal notes and feedback should remain local.

## Learning approach

Will implements JavaScript business logic independently. AI assistance is used for HTML/CSS design, documentation, learning hints, and code review. [CLAUDE.md](CLAUDE.md) defines the collaboration boundaries and comment-only exercise format.

Planned JavaScript learning outcomes: DOM manipulation, event listeners, objects and nested arrays, component functions, array methods, Axios/async-await, error handling, JSON/localStorage, filtering, randomization, UI state and form validation.

## Project structure

```text
VocabFlow/
├── PLAN.md
├── CLAUDE.md
├── README.md
├── index.html
├── style.css
└── script.js
```

The structure is a target; retain existing file names where appropriate. Screenshots, actual completed features, verified test results, lessons learned and deployment URL should be added after implementation, not invented during planning.
