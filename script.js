// ==============================================================
// VocabFlow — script.js
// ==============================================================
// This file is Will's own work for the LetPhil JavaScript
// Fundamentals Tier 2 Final Project. See PLAN.md for the full
// spec and CLAUDE.md for how AI assistance is scoped on this file.
//
// Below are the MVP 1 — Vocabulary Foundation tasks (T01–T07).
// Every block is comments only: no functions, no event listeners,
// no executable logic. Write your implementation under each
// task's "TODO" line, in order, testing one task before starting
// the next.
//
// Suggested function signatures (hints, not implementations —
// you can rename these if you prefer):
//   showSection(page)
//   loadWords()
//   saveWords(words)
//   createWordRow(word)
//   renderWords()
//   renderDashboard()
//   lookupWordMock(input)
//   handleAddWord(event)
//   handleDeleteWord(event)
// ==============================================================

// ------------------------------------------------------------
// TASK T01 — Sidebar Navigation (MVP 1)
// ------------------------------------------------------------
// GOAL:
// Clicking a sidebar link shows only that link's section and
// hides the other three. Dashboard is visible on first load.
//
// REQUIREMENTS:
// 1. Select every sidebar link: document.querySelectorAll(".sidebar__link").
// 2. Select every page section: document.querySelectorAll(".view").
// 3. Add a "click" listener to each link. Call event.preventDefault()
//    so the browser doesn't jump to the "#dashboard" / "#my-words" /
//    "#practice" / "#contact" fragment on its own.
// 4. Read which page was clicked from the link's data-view attribute
//    (e.g. link.dataset.view === "my-words").
// 5. Hide every section by adding the "is-hidden" class, then remove
//    "is-hidden" from only the one whose id matches data-view.
// 6. Remove "is-active" (and aria-current) from every link, then add
//    both back to the clicked link only.
// 7. Exactly one section must be visible at any time — never zero,
//    never two.
const links = document.querySelectorAll(".sidebar__link");
const views = document.querySelectorAll(".view");

links.forEach((link) => {
  link.addEventListener("click", (event) => {
    event.preventDefault();

    console.log("Clicked!");

    const targetView = link.dataset.view;
    console.log(targetView);

    views.forEach((view) => {
      view.classList.add("is-hidden");
    });

    const targetSection = document.getElementById(targetView);
    targetSection.classList.remove("is-hidden");

    links.forEach((item) => {
      item.classList.remove("is-active");
      item.removeAttribute("aria-current");
    });

    link.classList.add("is-active");
    link.setAttribute("aria-current", "page");
  });
});

//
// INPUT / DOM HOOKS:
// - Links: <a class="sidebar__link" data-view="dashboard|my-words|practice|contact">
//   (see index.html lines inside <nav class="sidebar__nav">)
// - Sections: <section class="view" id="dashboard">, id="my-words",
//   id="practice", id="contact"  (my-words/practice/contact already
//   carry "is-hidden" in the static markup; dashboard does not)
// - Class hooks: "is-hidden" (visibility), "is-active" (current link)
// - aria-current="page" lives on the Dashboard link by default; move
//   it along with "is-active" so screen readers stay in sync.
//
// CONCEPTS TO PRACTICE:
// - querySelectorAll + forEach
// - addEventListener("click", ...)
// - event.preventDefault()
// - element.dataset
// - classList.add / classList.remove
// - setAttribute / removeAttribute
//
// EXPECTED RESULT:
// On load: only #dashboard lacks "is-hidden"; the Dashboard link has
// "is-active" and aria-current="page".
// After clicking "Practice": #practice loses "is-hidden", the other
// three sections have it; the Practice link gains "is-active" and
// aria-current="page", and the Dashboard link loses both.
//
// TEST YOUR WORK:
// - Reload the page: confirm Dashboard alone is visible.
// - Click each of the four links in turn and confirm the correct
//   section shows and the other three are hidden every time.
// - Click the same link twice in a row — nothing should break or
//   duplicate.
// - Use the browser inspector to confirm only one <section class="view">
//   is missing "is-hidden" at any moment.
//
// TODO: Write your implementation below.

// ------------------------------------------------------------
// TASK T02 — Word Data Structure (MVP 1)
// ------------------------------------------------------------
// GOAL:
// Define the in-memory array that will be the single source of
// truth for every word the app knows about, and get comfortable
// reading its nested shape before you render anything from it.
//
// REQUIREMENTS:
// 1. Declare a variable to hold the current collection, e.g.
//    `let words = [];` at the top of the file (after this task's
//    comments). Every other task reads/writes this same variable —
//    don't create a second, competing array later.
// 2. Build 2–4 mock word objects that match the shape in PLAN.md
//    section 6: { id, word, shortMeaning, meanings, note, status }.
//    Each entry in `meanings` is { partOfSpeech, definitions: [...] },
//    and each definition is { definition, example }.
// 3. Model at least one mock word with two entries in `meanings`
//    (noun + verb) — use the static "record" row already built in
//    index.html's #my-words section as your reference for the real
//    content/shape.
// 4. These mock objects are for YOUR testing only while you build
//    T04–T07. Once storage (T03) is wired up, the app's real `words`
//    should start from loadWords(), not from this mock data — don't
//    leave the mock array permanently assigned as the app's state.
//

// TASK T02 — Word Data Structure

let mockWords = [
  {
    id: 1,
    word: "record",
    shortMeaning: "To store information",

    meanings: [
      {
        partOfSpeech: "noun",
        definitions: [
          {
            definition: "A written account of information.",
            example: "Keep a record of your expenses.",
          },
          {
            definition: "The best performance achieved.",
            example: "She broke the world record.",
          },
        ],
      },
      {
        partOfSpeech: "verb",
        definitions: [
          {
            definition: "To store information or sounds.",
            example: "We need to record the meeting.",
          },
        ],
      },
    ],

    note: "Found this word in a JavaScript tutorial.",
    status: "new",
  },

  {
    id: 2,
    word: "ephemeral",
    shortMeaning: "Lasting a very short time",

    meanings: [
      {
        partOfSpeech: "adjective",
        definitions: [
          {
            definition: "Lasting for a very short time.",
            example: "The beauty of the sunset was ephemeral.",
          },
        ],
      },
    ],

    note: "",
    status: "mastered",
  },

  {
    id: 3,
    word: "resilient",
    shortMeaning: "Able to recover from difficulty",

    meanings: [
      {
        partOfSpeech: "adjective",
        definitions: [
          {
            definition: "Able to recover quickly from difficulties.",
            example: "She remained resilient despite the challenges.",
          },
        ],
      },
    ],

    note: "",
    status: "review",
  },
];

// ------------------------------------------------------------
// TASK T03 — Local Storage (MVP 1)
// ------------------------------------------------------------
// GOAL:
// Persist the `words` array across page reloads using the
// localStorage key PLAN.md defines: "vocabflow_words".
//
// REQUIREMENTS:
// 1. Write loadWords(): read localStorage.getItem("vocabflow_words").
//    - If it's null (first visit), return an empty array.
//    - Otherwise JSON.parse it. Wrap the parse in try/catch and
//      check Array.isArray(result) — if parsing fails or the result
//      isn't an array, console.warn a helpful message and return an
//      empty array WITHOUT overwriting the bad value in storage.
// 2. Write saveWords(words): JSON.stringify(words) and
//    localStorage.setItem("vocabflow_words", ...), wrapped in
//    try/catch. If it throws (storage full/unavailable), don't tell
//    the user it saved — this is where D07's "Save Word" promise has
//    to stay honest.
// 3. On startup, call loadWords() once and assign the result into
//    the `words` variable from T02 (replacing the mock data for real
//    use — keep the mock objects around separately if you still want
//    them for manual testing).
//
const STORAGE_KEY = "vocabflow_words";

function loadWords() {
  try {
    const storeWords = localStorage.getItem("vocabflow_words");

    if (storeWords === null) {
      return [];
    }

    const parseWords = JSON.parse(storeWords);

    if (!Array.isArray(parseWords)) {
      console.log("Stored vocabulary is not an array. ");
      return [];
    }

    return parseWords;
  } catch (error) {
    console.warn("Failed to load vocabulary:", error);
    return [];
  }
}

function saveWords(words) {
  try {
    const jsonWords = JSON.stringify(words);
    localStorage.setItem(STORAGE_KEY, jsonWords);
    return true;
  } catch (error) {
    console.error("Failed to save vocabulary:", error);
    return false;
  }
}

let words = loadWords();

// ------------------------------------------------------------
// TASK T04 — Word Component (MVP 1)
// ------------------------------------------------------------
// GOAL:
// Write createWordRow(word), a function that builds one word row as
// a real DOM element from a word object — matching the structure
// already used by the static mock rows in index.html — so T05 can
// generate the whole list instead of relying on hardcoded markup.
//
// REQUIREMENTS:
// 1. Function signature: createWordRow(word). It should return a
//    built element, not append it anywhere (T05 does the appending).
// 2. Build a <details class="word-row"> element. Set its
//    dataset.status to word.status and dataset.pos to a string
//    summary of its parts of speech (e.g. "adj" or "n / v" — look at
//    how the static "record" row represents two parts of speech in
//    index.html for the exact format). Also set dataset.id = word.id —
//    T07 needs a reliable way to find this row's word later; the
//    static mock rows don't have a data-id attribute yet, so this is
//    the first place one gets added.
// 3. Build the <summary class="word-row__summary"> with its
//    .word-row__main (headword, pos tag, short def) and .word-row__meta
//    (status text with the right word-row__status--mastered /
//    --review / --new modifier class, plus the chevron <svg> — copy
//    the existing inline SVG markup from index.html rather than
//    drawing a new icon).
// 4. Build .word-row__detail containing one .word-sense block per
//    entry in word.meanings (pos label, definition, example) —
//    reuse the class names already in index.html, don't invent new
//    ones.
// 5. Build the Personal Note block the same way the static rows do:
//    show word.note if it's a non-empty string, otherwise show
//    "No personal note yet." with the "word-note__text--empty" class.
//    Include the (hidden) textarea editing markup too, even though
//    nothing wires it up until a later milestone.
// 6. Build the Delete button and its (hidden) confirmation panel,
//    matching the static markup's structure.
// 7. Use textContent to insert word/definition text — never innerHTML —
//    since this content may eventually come from an external API.
//

function createWordElement(tag, className = "", text = "") {
  const element = document.createElement(tag);
  if (className) {
    element.className = className;
  }
  element.textContent = text;

  return element;
}

function createWordButton(className, text, action) {
  const button = createWordElement("button", className, text);

  button.type = "button";
  button.dataset.action = action;

  return button;
}
// createWordButton("word-note__action", "Edit", "edit-note");

function createWordIcon(className, pathData, size = 16) {
  const namespace = "http://www.w3.org/2000/svg";

  const svg = document.createElementNS(namespace, "svg");

  if (className) {
    svg.setAttribute("class", className);
  }

  svg.setAttribute("viewBox", "0 0 20 20");
  svg.setAttribute("width", size);
  svg.setAttribute("height", size);
  svg.setAttribute("fill", "none");
  svg.setAttribute("aria-hidden", "true");

  const path = document.createElementNS(namespace, "path");

  for (const [key, value] of Object.entries(pathData)) {
    path.setAttribute(key, value);
  }
  svg.appendChild(path);

  return svg;
}

function createWordRow(word) {
  const details = createWordElement("details", "word-row");

  const posMap = {
    noun: "n",
    verb: "v",
    adjective: "adj",
    adverb: "adv",
    pronoun: "pron",
    preposition: "prep",
    conjunction: "conj",
    interjection: "interj",
    determiner: "det",
  };

  const partOfSpeech = word.meanings.map((meaning) => {
    const pos = meaning.partOfSpeech.toLowerCase();
    return posMap[pos] || pos;
  });

  details.dataset.id = word.id;
  details.dataset.status = word.status;
  details.dataset.pos = partOfSpeech.join(" ");

  // ==================================================
  // STEP 2 — Requirement 3
  // Build the summary section
  // ==================================================

  const summary = createWordElement("summary", "word-row__summary");
  const main = createWordElement("div", "word-row__main");
  const headword = createWordElement("span", "word-row__headword", word.word);
  const posTag = createWordElement(
    "span",
    "word-row__pos-tag",
    partOfSpeech.join(" / "),
  );
  const shortDef = createWordElement(
    "span",
    "word-row__short-def",
    word.shortMeaning,
  );
  main.append(headword, posTag, shortDef);

  // 2.2 Create the meta section

  const meta = createWordElement("div", "word-row__meta");
  const statusLabels = {
    mastered: "Mastered",
    review: "To review",
    new: "New",
  };
  const status = createWordElement(
    "span",
    `word-row__status word-row__status--${word.status}`,
    statusLabels[word.status],
  );

  // 2.3 Create the chevron icon
  const chevron = createWordIcon("word-row__chevron", {
    d: "M5 7.5 10 12.5 15 7.5",
    stroke: "currentColor",
    "stroke-width": "1.6",
    "stroke-linecap": "round",
    "stroke-linejoin": "round",
  });

  meta.append(status, chevron);
  summary.append(main, meta);

  details.appendChild(summary);
  // ==================================================
  // STEP 3 — Requirement 4
  // Build the detailed meanings section
  // ==================================================
  const detail = createWordElement("div", "word-row__detail");
  const posLabels = {
    n: "Noun",
    v: "Verb",
    adj: "Adjective",
    adv: "Adverb",
    pron: "Pronoun",
    prep: "Preposition",
    conj: "Conjunction",
    interj: "Interjection",
    det: "Determiner",
  };

  word.meanings.forEach((meaning) => {
    const sense = createWordElement("div", "word-sense");
    const partOfSpeech = meaning.partOfSpeech.toLowerCase();

    const posLabel = createWordElement(
      "span",
      "word-sense__pos",
      posLabels[partOfSpeech] ||
        partOfSpeech.charAt(0).toUpperCase() + partOfSpeech.slice(1),
    );

    sense.appendChild(posLabel);

    meaning.definitions.forEach((item) => {
      const definition = createWordElement(
        "p",
        "word-sense__definition",
        item.definition,
      );

      sense.appendChild(definition);

      if (item.example) {
        const example = createWordElement(
          "p",
          "word-sense__example",
          `"${item.example}"`,
        );

        sense.appendChild(example);
      }
    });
    detail.appendChild(sense);
  });

  // ==================================================
  // STEP 4 — Requirement 5
  // Build the Personal Note section
  // ==================================================

  const note = createWordElement("div", "word-note");
  // 4.1 Check whether a personal note exists

  const hasNote = typeof word.note === "string" && word.note.trim() !== "";

  // 4.2 Create the note header

  const noteHeader = createWordElement("div", "word-note__header");

  const noteIcon = createWordIcon("word-note__icon", {
    d: "M4 15.5 5 11l8-8 3 3-8 8-4 1Z",
    stroke: "currentColor",
    "stroke-width": "1.6",
    "stroke-linejoin": "round",
  });

  const noteTitle = createWordElement(
    "h3",
    "word-note__title",
    "Personal note",
  );

  const noteAction = createWordButton(
    "word-note__action",
    hasNote ? "Edit" : "Add note",
    hasNote ? "edit-note" : "add-note",
  );
  noteHeader.append(noteIcon, noteTitle, noteAction);

  // 4.3 Create the note text
  const noteText = createWordElement(
    "p",
    "word-note__text",
    hasNote ? word.note : "No personal note yet.",
  );
  noteText.id = `noteText-${word.id}`;

  if (!hasNote) {
    noteText.classList.add("word-note__text--empty");
  }

  // 4.4 Create the hidden editing section
  const noteEdit = createWordElement("div", "word-note__edit");

  noteEdit.hidden = true;

  const noteLabel = createWordElement(
    "label",
    "visually-hidden",
    "Edit personal note",
  );
  noteLabel.htmlFor = `noteInput-${word.id}`;

  const textarea = createWordElement("textarea", "word-note__textarea");

  textarea.id = `noteInput-${word.id}`;
  textarea.rows = 3;
  textarea.value = hasNote ? word.note : "";

  // 4.5 Create the Cancel and Save buttons

  const noteEditActions = createWordElement("div", "word-note__edit-actions");

  const cancelNote = createWordButton(
    "btn btn--ghost btn--compact",
    "Cancel",
    "cancel-note",
  );

  const saveNote = createWordButton(
    "btn btn--primary btn--compact",
    "Save",
    "save-note",
  );

  noteEditActions.append(cancelNote, saveNote);

  noteEdit.append(noteLabel, textarea, noteEditActions);

  note.append(noteHeader, noteText, noteEdit);

  detail.appendChild(note);

  // ==================================================
  // STEP 5 — Requirement 6
  // Build the Delete section
  // ==================================================

  const footer = createWordElement("div", "word-row__footer");

  // 5.1 Create the Delete button

  const deleteButton = createWordButton("word-row__delete", "", "delete-word");

  const deleteIcon = createWordIcon(
    "",
    {
      d: "M4 6h12M8 6V4.5a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1V6M6 6l.6 9a1 1 0 0 0 1 .9h4.8a1 1 0 0 0 1-.9L14 6",
      stroke: "currentColor",
      "stroke-width": "1.5",
      "stroke-linecap": "round",
      "stroke-linejoin": "round",
    },
    15,
  );

  deleteButton.append(deleteIcon, " Delete word");

  // 5.2 Create the hidden confirmation panel

  const confirmPanel = createWordElement("div", "word-row__confirm");

  confirmPanel.hidden = true;

  const confirmText = createWordElement(
    "p",
    "",
    `Delete "${word.word}"? This can't be undone.`,
  );

  // 5.3 Create confirmation buttons

  const confirmActions = createWordElement("div", "word-row__confirm-actions");

  const cancelDelete = createWordButton(
    "btn btn--ghost btn--compact",
    "Cancel",
    "cancel-delete",
  );

  const confirmDelete = createWordButton(
    "btn btn--danger btn--compact",
    "Delete",
    "confirm-delete",
  );

  confirmActions.append(cancelDelete, confirmDelete);

  confirmPanel.append(confirmText, confirmActions);

  footer.append(deleteButton, confirmPanel);

  detail.appendChild(footer);

  // ==================================================
  // STEP 6 — Requirement 1
  // Assemble and return the completed DOM element
  // ==================================================

  details.appendChild(detail);

  return details;
}

// ------------------------------------------------------------
// TASK T05 — Dashboard and List Rendering (MVP 1)
// ------------------------------------------------------------
// GOAL:
// Write renderWords() to rebuild #wordList from the `words` array,
// and renderDashboard() to compute and display the three Dashboard
// stats from that same array — always derived, never stored.
//
// REQUIREMENTS:
// 1. renderWords():
//    - Clear out whatever is currently inside #wordList.
//    - If words.length === 0: hide #wordList (or just leave it
//      empty) and reveal #emptyCollection; otherwise hide
//      #emptyCollection and append one createWordRow(word) per entry.
//    - Update #wordCount's text to match the current count (e.g.
//      "4 words"; decide how you want to handle the "1 word" case).
//    - #noResults is a separate empty state for a future search
//      task — leave it alone for now, just don't break it.
// 2. renderDashboard():
//    - total = words.length
//    - mastered = words.filter(w => w.status === "mastered").length
//    - toReview = words.filter(w => w.status === "new" || w.status === "review").length
//    - Write these numbers into #statTotal's .stat-card__value,
//      #statMastered's .stat-card__value--mastered, and
//      #statToReview's .stat-card__value--review.
//    - Also update #reviewCount inside #readyToPractice with the
//      same toReview number.
// 3. Never store total/mastered/toReview in a variable that outlives
//    a single render call — always recompute them from `words`.
// 4. Call both functions once right after loadWords() runs on
//    startup, and again any time `words` changes (T06, T07 will call
//    them too).
//

function renderWords() {
  // Step 1.1 — Get DOM elements
  const wordList = document.getElementById("wordList");
  const wordCount = document.getElementById("wordCount");
  const emptyCollection = document.getElementById("emptyCollection");

  // Step 1.2 — Clear existing word rows
  wordList.replaceChildren();

  // Step 1.3 — Handle empty collection
  if (words.length === 0) {
    wordList.hidden = true;
    emptyCollection.hidden = false;
  } else {
    wordList.hidden = false;
    emptyCollection.hidden = true;

    // Step 1.4 — Create and append word rows
    words.forEach((word) => {
      const row = createWordRow(word);
      wordList.appendChild(row);
    });
  }

  // Step 1.5 — Update word count
  wordCount.textContent = `${words.length} ${words.length === 1 ? "word" : "words"}`;
}

function renderDashboard() {
  // Step 2.1 — Calculate total words
  const total = words.length;

  // Step 2.2 — Calculate mastered words
  const mastered = words.filter((word) => {
    return word.status === "mastered";
  }).length;

  // Step 2.3 — Calculate words to review
  const toReview = words.filter((word) => {
    return word.status === "new" || word.status === "review";
  }).length;

  // Step 2.4 — Get Dashboard DOM elements
  const statTotal = document.querySelector("#statTotal .stat-card__value");

  const statMastered = document.querySelector(
    "#statMastered .stat-card__value--mastered",
  );

  const statToReview = document.querySelector(
    "#statToReview .stat-card__value--review",
  );

  // Update Dashboard statistics
  statTotal.textContent = total;
  statMastered.textContent = mastered;
  statToReview.textContent = toReview;

  // Step 2.5 — Update Ready to Practice
  const reviewCount = document.getElementById("reviewCount");

  reviewCount.textContent = toReview;
}

function renderAll() {
  renderWords();
  renderDashboard();
}

renderAll();

// ------------------------------------------------------------
// TASK T06 — Add Word with Mock Data (MVP 1)
// ------------------------------------------------------------
// GOAL:
// Wire up #addWordForm so submitting it adds a new word using a
// temporary mock lookup (NOT the real Dictionary API — that's a
// later MVP 2 task), then saves and re-renders.
//
// REQUIREMENTS:
// 1. Add a "submit" listener on #addWordForm; call
//    event.preventDefault() immediately.
// 2. Read #wordInput.value, then .trim().toLowerCase() it before any
//    comparison or storage (PLAN.md requires this for lookup/duplicate
//    checks).
// 3. Build a small mock dictionary (an object or array you define
//    yourself) covering a handful of words — for example the ones
//    already shown in #my-words (ephemeral, record, resilient,
//    mitigate) plus one or two new ones. Anything not in this mock
//    dictionary counts as "not found".
// 4. Validate, in order, without creating a record on failure:
//    - Empty input (after trimming) → show #addWordError with a
//      message like "Please enter a word."
//    - Already in `words` (case-insensitive match against existing
//      word.word values) → show #addWordError with a duplicate
//      message.
//    - Not present in your mock dictionary → show #addWordError with
//      a "not found" message.
// 5. On success: build a new word object following T02's shape
//    (generate an id — crypto.randomUUID() works on localhost —
//    status starts as "new", note starts as ""), push it into
//    `words`, call saveWords(words), then renderWords() and
//    renderDashboard(), clear #wordInput, and show #addWordSuccess.
// 6. Only one of #addWordSuccess / #addWordError should be visible at
//    a time — hide whichever one was showing before you show the
//    other (toggle their `hidden` attribute).
// 7. The loading state (.btn__label--loading) is for the real API
//    call in a later milestone — you can leave it unused for now.
//

// ============================================================
// STEP 1 — Requirement 3
// Define mockDictionary here.
// Copy the mockDictionary object from Step 1 above.
// ============================================================
const mockDictionary = {
  ephemeral: {
    shortMeaning: "Lasting a very short time",
    meanings: [
      {
        partOfSpeech: "adjective",
        definitions: [
          {
            definition: "Lasting for a very short time.",
            example: "The beauty of cherry blossoms is ephemeral.",
          },
        ],
      },
    ],
  },

  record: {
    shortMeaning: "To store information",
    meanings: [
      {
        partOfSpeech: "noun",
        definitions: [
          {
            definition: "A written account of information.",
            example: "Keep a record of your expenses.",
          },
        ],
      },
      {
        partOfSpeech: "verb",
        definitions: [
          {
            definition: "To store information or sounds.",
            example: "We need to record the meeting.",
          },
        ],
      },
    ],
  },

  resilient: {
    shortMeaning: "Able to recover quickly",
    meanings: [
      {
        partOfSpeech: "adjective",
        definitions: [
          {
            definition: "Able to recover quickly from difficulties.",
            example: "She remained resilient during difficult times.",
          },
        ],
      },
    ],
  },

  mitigate: {
    shortMeaning: "To make less severe",
    meanings: [
      {
        partOfSpeech: "verb",
        definitions: [
          {
            definition: "To reduce the severity of something.",
            example: "The policy aims to mitigate climate risks.",
          },
        ],
      },
    ],
  },

  meticulous: {
    shortMeaning: "Very careful about details",
    meanings: [
      {
        partOfSpeech: "adjective",
        definitions: [
          {
            definition: "Showing great attention to detail.",
            example: "She is meticulous about her work.",
          },
        ],
      },
    ],
  },

  ambiguous: {
    shortMeaning: "Having more than one possible meaning",
    meanings: [
      {
        partOfSpeech: "adjective",
        definitions: [
          {
            definition: "Open to more than one interpretation.",
            example: "His instructions were ambiguous.",
          },
        ],
      },
    ],
  },
};

// ============================================================
// STEP 2 — Requirement 1
// Get the required DOM elements
// ============================================================

const addWordForm = document.getElementById("addWordForm");
const wordInput = document.getElementById("wordInput");

const addWordSuccess = document.getElementById("addWordSuccess");
const addWordError = document.getElementById("addWordError");

// ============================================================
// STEP 3 — Requirement 6
// Helper functions for feedback messages
// ============================================================

function showAddWordError(message) {
  addWordSuccess.hidden = true;

  addWordError.textContent = message;
  addWordError.hidden = false;
}

function showAddWordSuccess() {
  addWordError.hidden = true;

  addWordSuccess.textContent = "Added to your list.";
  addWordSuccess.hidden = false;
}

// ============================================================
// STEP 4 — Requirement 1
// Listen for form submissions
// ============================================================

addWordForm.addEventListener("submit", (event) => {
  event.preventDefault();
  // ----------------------------------------------------------
  // Requirement 2 — Normalize input
  // ----------------------------------------------------------

  const inputWord = wordInput.value.trim().toLowerCase();
  // ----------------------------------------------------------
  // Requirement 4.1 — Empty input validation
  // ----------------------------------------------------------

  if (inputWord === "") {
    showAddWordError("Please enter a word.");
    return;
  }
  // ----------------------------------------------------------
  // Requirement 4.2 — Duplicate validation
  // ----------------------------------------------------------

  const isDuplicate = words.some((word) => {
    return word.word.toLowerCase() === inputWord;
  });

  if (isDuplicate) {
    showAddWordError("This word is already in your list.");
    return;
  }

  // ----------------------------------------------------------
  // Requirement 4.3 — Mock dictionary lookup
  // ----------------------------------------------------------

  const dictionaryEntry = Object.hasOwn(mockDictionary, inputWord)
    ? mockDictionary[inputWord]
    : undefined;

  if (!dictionaryEntry) {
    showAddWordError("We couldn't find that word.");
    return;
  }

  // ----------------------------------------------------------
  // Requirement 5 — Create a new word object
  // ----------------------------------------------------------

  const newWord = {
    id: crypto.randomUUID(),
    word: inputWord,
    shortMeaning: dictionaryEntry.shortMeaning,
    meanings: dictionaryEntry.meanings,
    note: "",
    status: "new",
  };

  // ----------------------------------------------------------
  // Requirement 5 — Update the words array
  // ----------------------------------------------------------
  words.push(newWord);

  // ----------------------------------------------------------
  // Requirement 5 — Save to localStorage (T03)
  // ----------------------------------------------------------

  const saved = saveWords(words);

  if (!saved) {
    words.pop();

    showAddWordError("Failed to save the word. Please try again.");
    return;
  }

  // ----------------------------------------------------------
  // Requirement 5 — Update the UI (T05)
  // ----------------------------------------------------------

  renderWords();
  renderDashboard();

  // ----------------------------------------------------------
  // Requirements 5 & 6 — Clear input and show success
  // ----------------------------------------------------------

  wordInput.value = "";
  showAddWordSuccess();

  // Requirement 7:
  // Loading state will be implemented with the real API later.
});

// ------------------------------------------------------------
// TASK T07 — Delete Word (MVP 1)
// ------------------------------------------------------------
// GOAL:
// Wire each row's Delete action to remove that specific word from
// `words`, using the confirmation step the markup already provides,
// then save and re-render.
//
// REQUIREMENTS:
// 1. Attach ONE "click" listener to #wordList (event delegation)
//    instead of one listener per row — renderWords() rebuilds the
//    rows every time, so per-row listeners would need re-attaching
//    constantly.
// 2. Inside that listener, use event.target.closest("[data-action]")
//    to figure out which button was clicked, then branch on its
//    data-action value:
//    - "delete-word": reveal that row's .word-row__confirm panel
//      (remove its `hidden`); don't delete anything yet.
//    - "cancel-delete": hide the confirm panel again (add `hidden`
//      back); nothing changes.
//    - "confirm-delete": find the word's id from the row (use the
//      data-id you added on the <details> element in T04 — closest
//      (".word-row") then .dataset.id), filter it out of `words`
//      with Array.prototype.filter, call saveWords(words), then
//      renderWords() and renderDashboard().
// 3. Always match by word.id — never by the row's position in the
//    list or in the DOM (PLAN.md explicitly forbids using a filtered
//    list's index as identity).
//

// ------------------------------------------------------------
// TASK T07 — Delete Word (MVP 1)
// ------------------------------------------------------------

// ============================================================
// STEP 1 — Requirement 1
// Get wordList and attach ONE event listener
// ============================================================

const wordList = document.getElementById("wordList");
wordList.addEventListener("click", (event) => {
  // ----------------------------------------------------------
  // STEP 2 — Requirement 2
  // Find the clicked action button
  // ----------------------------------------------------------
  const button = event.target.closest("[data-action]");
  if (!button) {
    return;
  }

  // ----------------------------------------------------------
  // STEP 3 — Requirement 2
  // Get action, current word row and confirmation panel
  // ----------------------------------------------------------
  const action = button.dataset.action;
  const row = button.closest(".word-row");
  if (!row) {
    return;
  }
  const confirmPanel = row.querySelector(".word-row__confirm");

  // ----------------------------------------------------------
  // STEP 4 — Requirement 2
  // Show delete confirmation
  // ----------------------------------------------------------
  if (action === "delete-word") {
    confirmPanel.hidden = false;
    return;
  }

  // ----------------------------------------------------------
  // STEP 5 — Requirement 2
  // Cancel deletion
  // ----------------------------------------------------------
  if (action === "cancel-delete") {
    confirmPanel.hidden = true;
    return;
  }

  // ----------------------------------------------------------
  // STEP 6 — Requirements 2 & 3
  // Confirm deletion using the word ID
  // ----------------------------------------------------------
  if (action === "confirm-delete") {
    // Get the ID from the current word row
    const wordId = row.dataset.id;

    // Keep the previous array in case saving fails
    const previousWords = words;

    // Remove the word by ID, not by index
    words = words.filter((word) => {
      return String(word.id) !== wordId;
    });

    // --------------------------------------------------------
    // STEP 7 — Requirement 2
    // Save the updated array to localStorage
    // --------------------------------------------------------
    const saved = saveWords(words);

    if (!saved) {
      // Roll back the deletion
      words = previousWords;
      alert("Failed to delete the word. Please try again.");

      return;
    }

    // --------------------------------------------------------
    // STEP 8 — Requirement 2
    // Re-render the list and dashboard
    // --------------------------------------------------------
    renderWords();
    renderDashboard();
  }
});
