# Frontend Web Foundations

**Length:** 4–6 weeks, about 6–8 hours per week  
**Stack:** HTML, CSS, JavaScript only (no React, no build tools)  
**Outcome:** three live sites + one reviewed capstone  
**Pilot format:** this document is the product. Software can wait.

How to use this in a manual pilot: send learners one module at a time. They submit live URLs (GitHub Pages, Netlify, or similar). You mark projects with the rubrics below. Do not skip Project A to “save time” — that is the first real signal of whether they will finish.

---

## Rules of the path

**Done means live.** A file on a laptop is not a submission. A public URL is.

**AI is allowed as a tutor, not as a ghostwriter.** Learners may ask a tool to explain an error. They may not paste a whole project they cannot explain. If they cannot change a colour, a heading, and one behaviour on a call, the work does not pass.

**Phone-only learners are not this path.** They need a laptop (borrowed is fine) and a browser. Warn them before they pay.

**Completion (paid path):**

- All lessons marked complete
- Required exercises passing (pilot: honour system + spot check; later: auto-tests)
- Projects A, B, C submitted and meeting the “must” bar
- Capstone **Pass** on the rubric (resubmit allowed)

---

## Lesson list

Each lesson: 30–50 minutes teach + 20–40 minutes practice. Keep prose short. One example, then they type.

### Module 0 — How this works (2 lessons)

**0.1 What you will ship, and what “good” looks like**

- Goal: the learner can describe the four builds and the pass bar in their own words.
- Teach: LEARN → PRACTICE → BUILD → ASSESS → PROVE. Show one finished example (your own demo). Honest note: this path does not get them a job; it gets them evidence.
- Practice: write a 5-line “why I am here” in a text file. Not graded.
- Done when: they can name Projects A–C and the capstone.

**0.2 Files, folders, and opening a page**

- Goal: create `index.html`, open it in a browser, change text, refresh.
- Teach: folder = project; HTML is a file; VS Code (or any editor); `file://` is enough for now. GitHub account created, not used yet.
- Practice: page that says their name and Kampala/their town.
- Exercise 1: the file opens and shows an `<h1>`.
- Done when: they send a screenshot of the browser (pilot) or you watch them do it.

---

### Module 1 — HTML (4 lessons)

**1.1 Document skeleton**

- Goal: valid page with `<!DOCTYPE html>`, `html`, `head`, `title`, `body`.
- Teach: tags, nesting, `lang="en"`.
- Exercise 2: missing `title` vs present `title` (they must add it).
- Done when: view-source shows a real skeleton.

**1.2 Text, lists, links, images**

- Goal: headings, paragraphs, `ul`/`ol`, `a href`, `img` with `alt`.
- Teach: relative vs dummy image; never skip `alt`.
- Exercise 3: a list of 3 links that actually go somewhere.
- Exercise 4: an image with meaningful `alt`.
- Done when: page has heading, 2 paragraphs, list, link, image.

**1.3 Landmark structure**

- Goal: `header`, `nav`, `main`, `footer` instead of a soup of `div`s.
- Teach: why screen readers and hiring managers both care.
- Exercise 5: convert a messy page into landmarks.
- Done when: those four landmarks exist once each.

**1.4 Forms without JavaScript**

- Goal: `form`, `label`, `input`, `button`. Labels are not optional.
- Teach: `for` + `id`; types `text`, `number`, `tel`.
- Exercise 6: a labelled name + phone form that does not need to submit to a server.
- Done when: two labelled fields + a button.

**Gate:** Project A. Do not start CSS until A is submitted.

---

### Module 2 — CSS (5 lessons)

**2.1 Selectors, colour, type, box model**

- Goal: a separate `styles.css`; margin/padding/border; readable type (16px body).
- Teach: class vs element selectors; contrast (light text on light walls fails).
- Exercise 7: change page background and heading colour via CSS, not inline styles.
- Exercise 8: padding on a box so text is not stuck to the edge.
- Done when: HTML has no `style=""` for layout (inline for a demo once is fine; production work uses the stylesheet).

**2.2 Flexbox**

- Goal: a row of items that wrap; a simple nav.
- Teach: `display: flex`, `gap`, `justify-content`, `flex-wrap`.
- Exercise 9: three cards in a row on a wide screen.
- Done when: nav or cards use flex, not floats.

**2.3 Mobile first**

- Goal: usable on a 360px-wide phone, then a desktop breakpoint.
- Teach: default = small screen; `min-width` media query around 720px or 768px.
- Exercise 10: stack cards on small, row on large.
- Done when: they show you phone + desktop (DevTools is enough).

**2.4 Reusable pieces**

- Goal: button, card, section spacing that repeat.
- Teach: one `.btn`, one `.card`, consistent `padding` scale (8 / 16 / 24).
- Exercise 11: two cards sharing the same class, not copy-pasted unique CSS.
- Done when: repeated UI uses classes.

**2.5 Polish without decoration-for-its-own-sake**

- Goal: hover/focus on links and buttons; images that do not overflow.
- Teach: `:focus` for keyboard; `max-width: 100%` on images; do not ship a 4MB photo.
- Exercise 12: focus ring visible; image scales down.
- Done when: no horizontal scroll on a phone.

**Gate:** Project B.

---

### Module 3 — JavaScript (5 lessons)

**3.1 Values and the console**

- Goal: `let`/`const`, strings, numbers, `console.log`.
- Teach: `script` at end of `body` or `defer`; why `var` is skipped here.
- Exercise 13: log their name and a number they calculated (e.g. 3 × 5000).
- Done when: console shows output from their file, not only the tutorial snippet.

**3.2 Functions and decisions**

- Goal: function with parameters; `if` / `else`.
- Teach: return values; comparison (`===`).
- Exercise 14: function `canAfford(balance, price)` returns true/false.
- Done when: they call it twice with different numbers.

**3.3 Arrays and loops**

- Goal: a list of items; `for` or `for...of`; template of “print each.”
- Teach: indexes; do not start with `map`/`reduce`.
- Exercise 15: array of 4 food names; log each.
- Done when: loop exists; not four separate `console.log` lines only.

**3.4 The DOM**

- Goal: `document.querySelector`, `textContent`, `addEventListener("click")`.
- Teach: HTML ids/classes as hooks; one button that changes a paragraph.
- Exercise 16: button toggles a short message on the page.
- Done when: click changes the document, not only the console.

**3.5 Forms that compute**

- Goal: `preventDefault`, read input values, write a result into the page.
- Teach: `Number()`, empty input, a simple error message in the UI.
- Exercise 17: two number fields, a total, reject empty/NaN.
- Exercise 18: show an error in a `<p>` when input is invalid.
- Done when: the page calculates without a server.

**Gate:** Project C.

---

### Module 4 — Small app + ship (4 lessons)

**4.1 Several files, one idea**

- Goal: `index.html`, `styles.css`, `app.js` with a single purpose.
- Teach: naming; comments only where intent is unclear.
- Exercise 19: split a working one-file page into three files without breaking it.
- Done when: all three files load.

**4.2 A list the user can change**

- Goal: add an item from an input; render the list; delete one item.
- Teach: array as source of truth; re-render; do not only append DOM nodes you cannot remove cleanly.
- Exercise 20: add + delete works after refresh? **No persistence required** (localStorage is optional extra, not a pass condition).
- Done when: add and delete work in one session.

**4.3 Basics of care**

- Goal: labels, alt text, button text that says the action, large enough tap targets.
- Teach: 44px-ish buttons; do not use click-only `div`s as buttons.
- Practice: audit Project C against a 6-point a11y list (below).
- Done when: they submit a short audit note (bullet list).

**4.4 Put it on the internet**

- Goal: GitHub repo + GitHub Pages (or Netlify drop). README: what it is, how to run locally, what they built.
- Teach: commit meaning; never commit secrets (none in this path).
- Practice: deploy a previous project if not already live.
- Done when: stranger can open the URL on their phone.

**Gate:** Capstone. Reviewer uses the capstone rubric only.

---

## Exercise map (28)

| # | Module | Check |
|---|--------|--------|
| 1 | 0 | `h1` visible in browser |
| 2 | 1 | `title` in head |
| 3 | 1 | three working links |
| 4 | 1 | image + real `alt` |
| 5 | 1 | header/nav/main/footer |
| 6 | 1 | labelled form fields |
| 7 | 2 | colours via stylesheet |
| 8 | 2 | padding on a box |
| 9 | 2 | flex row of three |
| 10 | 2 | stack then row at breakpoint |
| 11 | 2 | shared `.card` class |
| 12 | 2 | no horizontal scroll; focus visible |
| 13 | 3 | console from their script |
| 14 | 3 | `canAfford` true and false |
| 15 | 3 | loop over array |
| 16 | 3 | click changes the page |
| 17 | 3 | two numbers total |
| 18 | 3 | invalid input message |
| 19 | 4 | three-file split |
| 20 | 4 | add + delete list items |

Exercises 21–28 are reserved for stretch (same skills, new numbers/copy). Do not invent new topics to fill them. In the pilot, 1–20 are enough.

---

## Project A — Profile page

**Ship:** a one-page personal profile. Live URL.

**Local angle:** this is what they would send a small studio, an NGO internship, or a WhatsApp “please look at my work” message. Not a copy of a Western “ninja developer” template.

**Must include**

- Name, city/town, one-sentence goal
- Photo or a simple initials block (photo optional if they prefer)
- List of 3 skills they actually have today (honest: “HTML beginner” is allowed)
- List of 3 things they want to learn
- At least 2 external links (e.g. GitHub, LinkedIn, WhatsApp is OK as `https://wa.me/...`)
- `header`, `main`, `footer`
- Semantic headings (`h1` once)

**Must not**

- CSS frameworks or pasted theme
- JavaScript (none required; extra JS does not help the mark)
- Lorem ipsum as the only body copy

**Pass (must)**

| Criterion | Fail | Pass |
|-----------|------|------|
| Live URL | Broken or local-only | Opens on a phone |
| Structure | Div soup, no landmarks | Landmarks + one `h1` |
| Content | Empty or fake English filler only | Real sentences about them |
| Links | Dead or `#` only | At least two real destinations |
| Images | Missing `alt` if image used | `alt` describes the image |

**Should (does not block pass if must is met):** readable font size, some spacing, footer with year.

**Submit:** URL + 3 sentences: who it is for, what they would change next.

**Timebox:** 4–8 hours after Module 1.

---

## Project B — Local landing page

**Ship:** a marketing page for a real or clearly fictional **Ugandan** micro-business or campus service.

**Approved contexts (pick one):** market stall / boutique, boda or delivery point, church or mosque event, campus printing shop, salon, pharmacy, SACCO information page, restaurant/takeaway. Same technical bar for all.

**Must include**

- Business name, what they sell, where (area/road is enough), how to contact (phone link `tel:` and/or WhatsApp)
- At least 3 offerings (cards or list)
- Clear primary action (Call, Order on WhatsApp, Visit)
- Mobile-first layout; usable at ~360px
- Separate CSS file
- One `nav` with in-page links (e.g. About, Offerings, Contact)

**Must not**

- Bootstrap/Tailwind CDN “to look pro”
- Auto-playing video
- Uncompressed hero image that takes forever on data

**Pass (must)**

| Criterion | Fail | Pass |
|-----------|------|------|
| Local specificity | Generic “Our Company Inc.” | Place + contact a Ugandan user would believe |
| Layout | Horizontal scroll on phone | No horizontal scroll; type readable |
| CSS | All inline or one giant HTML file | Linked stylesheet; repeated UI uses classes |
| Action | No way to contact | `tel:` and/or `wa.me` works |
| Responsive | Desktop-only | Stacks on small, organised on large |

**Should:** hover/focus on buttons; consistent spacing.

**Submit:** URL + which real business inspired it (even if names are changed).

**Timebox:** 6–10 hours after Module 2.

---

## Project C — Money calculator

**Ship:** a small tool that computes something people here actually argue about.

**Approved contexts (pick one):** school fees remaining after a deposit; airtime/data bundle comparison (two options, which is cheaper per unit); simple market stall “price × quantity − discount”; taxi/boda estimate using a learner-chosen rate they document on the page (must state the assumption, e.g. “UGX per km, fictional”).

**Must include**

- At least two inputs and one output on the page
- `label`s for every input
- Button that computes (not only `oninput` magic they cannot explain)
- Invalid input: empty or non-number shows a message, does not print `NaN`
- Amounts shown as **UGX** with thousands separators if they can; whole numbers are acceptable
- `app.js` (or clearly separated script) — not a single inline `onclick` soup

**Must not**

- Call a paid API
- Crypto, forex trading, or “investment returns”
- A framework

**Pass (must)**

| Criterion | Fail | Pass |
|-----------|------|------|
| Correctness | Wrong maths for the stated rule | Matches the rule written on the page |
| Validation | `NaN` or silent fail | Visible error, no crash |
| DOM | Console-only result | Result visible in HTML |
| Honesty | Hidden formula | Short note: what the formula is |
| Structure | One 200-line HTML file | HTML + CSS + JS |

**Should:** disable the button while invalid; reset control.

**Submit:** URL + the formula in one line.

**Timebox:** 6–10 hours after Module 3.

---

## Capstone — Local list app

**Ship:** a one-purpose app: the user maintains a **list of items** and can add, remove, and see a simple summary.

**Pick one context (same skills):**

1. **Stall inventory** — item name, quantity, optional unit price; show how many kinds of item; optional total value if price is present  
2. **SACCO / group contributions** — member name, amount this week; show count of members and sum of amounts  
3. **Campus lost and found** — item, location found, contact; show count of open items  

If they invent a fourth context, it must still be add / remove / summary. No login, no backend, no React.

**Must include**

- The three-file split (`index.html`, `styles.css`, `app.js`)
- Add item from a form
- Remove item
- Summary that updates (count and, if money is in scope, a total)
- Empty state (“No items yet”)
- Mobile-usable
- README in the repo: purpose, how to run, what they implemented themselves
- Live URL

**Must not**

- Accounts, databases, copy-pasted admin dashboards
- Libraries other than optional fonts
- Features they cannot explain in 5 minutes

**Optional stretch (not required to pass):** `localStorage` so a refresh keeps the list.

### Capstone rubric

Score each row **0** (missing), **1** (partial), **2** (solid). **Pass = 14/20 and no Must-fail.** Must-fail = live URL dead, or add/remove broken, or they cannot explain the code.

| Area | 0 | 1 | 2 |
|------|---|---|---|
| **Works** | Add or remove broken | Works with a bug they documented | Add, remove, summary all work |
| **Data in JS** | DOM-only spaghetti, no list in memory | Array exists but re-render is messy | Array is source of truth; UI re-renders |
| **HTML quality** | Unlabelled inputs, no structure | Some labels / landmarks | Form labels, landmarks, one `h1` |
| **CSS / mobile** | Unusable on phone | Usable but messy | No horizontal scroll; clear hierarchy |
| **Copy / context** | Generic to-do clone with no place | Weak local framing | A Ugandan user understands the job of the page |
| **README + honesty** | None | README exists, thin | README + they can explain every function |
| **Validation** | Crashes or empty adds | Some checks | Empty item blocked; numbers validated if used |
| **Code clarity** | Unreadable paste | Readable in places | Names make sense; files split |
| **Polish** | Broken images, huge files | Acceptable | Focus states, decent spacing |
| **Independence** | Cannot change behaviour when asked | Changes with hints | Changes a label, a colour, and one rule on a call |

**Reviewer script (10–12 minutes)**

1. Open the live URL on a phone.  
2. Add two items, delete one, check summary.  
3. Ask: “Where is the list stored while the page is open?”  
4. Ask them to change the empty-state sentence and one colour.  
5. Ask what they would add next (and what they would *not* add yet).

**Outcomes:** Pass / Changes requested (written bullets, one resubmit round in the pilot) / Fail (does not meet must). Fail is rare if they submitted A–C honestly; it is for broken or fully outsourced work.

**Timebox:** 10–16 hours after Module 4.

---

## Suggested calendar (6 weeks)

| Week | Focus | Ship |
|------|--------|------|
| 1 | M0 + M1 | Project A |
| 2 | M2 start | — |
| 3 | M2 end | Project B |
| 4 | M3 | Project C |
| 5 | M4 | Capstone in progress |
| 6 | Buffer + review | Capstone Pass |

Faster learners finish in four weeks. Do not open Module 3 because they are “bored” of CSS. Layout is where most of them are actually weak.

---

## What you still owe them (not in this draft)

- A finished **demo** of A, B, C, and the capstone (you should build these first).
- One **worked example** per lesson (keep under one screen).
- For software later: automated tests for exercises 2–18 only; A–C and capstone stay human-reviewed.

Instructor demos live in `demos/` (profile, Jajja’s Rolex landing, fees calculator, stall inventory). If those are not done, do not take payment. The path is only real when you can show the destination.
