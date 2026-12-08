# Platform Content – Changes Checklist

Source: `Platform Content.pdf` (client feedback, 15 pages).
Legend: `[ ]` to do · `[x]` done (branch `homepage-hero-navbar-updates`) · ❓ **needs clarification** · 📦 **needs material from client / P4G**

---

## 1. Home page

### Top / Navbar
- [ ] 📦 Replace the logo with the correct organisation logo. *(We need the final logo file. Is it one of `public/CCLogo.png`, `CCLOGOONLY.png`, `CCLogowhitebg.png`, or a new one?)*
- [x] Remove the orange "Start learning" pill button on the right of the navbar. *(Also removed the matching "Start learning free" button in the mobile menu.)*
- [x] In the thin strip under the navbar: remove the red item on the left, "(VIDEOS/GAMES)" and the "• BANGALORE, INDIA" item. Keep "KANNADA · HINDI · ENGLISH".

### Hero (big heading with the girl character)
- [x] Remove the "Free forever" sticker next to "LEARN ↘ PLAY".
- [x] Remove the lines "WITHOUT BORDERS" and "GROW UP*". Headline becomes just **LEARN ↘ PLAY**. *(Made the headline a bit bigger and moved the flower so the space doesn't look empty.)*
- [x] Remove the "No sign-up / Start learning" button.
- [x] Remove the third small link ("Show me around") under the hero (keep "→ Watch videos" and "→ Play games").
- [x] Removed Devi's speech-bubble line "Everything here is free. No sign-up!" to match the removed free/no-sign-up messaging.

### Scrolling ribbon (dark band: "12+ VIDEOS * 5 GAMES * OPEN ACCESS * FOR EVERY CHILD * INDIA")
- [ ] Remove the ribbon. ❓ *The strike line covers the whole band. Remove it completely, or keep "INDIA"?*

### Section 01 – "At a glance"
- [ ] Remove the heading "EVERYTHING HERE IS FREE." and its "No sign-up" sticker. ❓ *What heading should replace it, or should the section have no heading?*
- [ ] Change "12+ Educational videos" to **9**.
- [ ] Remove the "∞ Free. Always." card.
- [ ] ❓ *Games count still says 5. With 4 existing + 2 new games it would be 6. Which number is right?*

### Section 02 – "From awareness to impact" (Know / Access / Empower / Champion)
- [ ] On the ACCESS card, remove the struck word ("No sign-up"). Text becomes "No barriers. Learn instantly."

### Sections 03 and 04
- [ ] Remove section 03 "Multilingual library" (featured videos) from the home page.
- [ ] Remove section 04 "Interactive learning" (featured games) from the home page.
- [ ] Renumber the remaining sections (the mission section is currently "05").

### Mission section (red, "Education is a right, not a privilege")
- [ ] Change "START LEARNING FREE" to "START LEARNING" (remove "FREE").
- [ ] Remove the "Support the mission" button.
- ❓ *These marks are green, not red. Do green marks also mean "remove"? We have assumed yes.*

### Footer
- [ ] Remove the description text under the logo ("Free multilingual education for every child in India… no registration and no cost").
- [ ] Remove the row of small pill badges under that text.
- ❓ *The footer still has a "Support the mission" button. Keep it or remove it (to match the mission section)?*

### Font
- [ ] ❓ *Client asks "Is Andika font being used?" — **No.** The site uses Syne, DM Sans, Archivo Black and SF Pro Display. Do they want Andika? Note: Andika covers English letters only, not Kannada or Hindi scripts, so we would still need a second font for those. If yes, which text should use it (body text only, or headings too)?*

---

## 2. Power Dash (admin dashboard)
- [ ] ❓ *The "Power Dash Comments" page in the PDF is empty. Are there comments still to come?*

---

## 3. Games

### Existing games
- ❓ *The PDF lists the existing games as: Hygiene Run, Shopping Basket, Reproductive Puzzle, Period Lotto. **None of these are in the current platform.** Right now we have Picture Puzzle, Word Matching, Color Sort, Fruit Counter and Letter Scramble.*
  - 📦 *Do these 4 games already exist somewhere (links / code / files)? If yes, please share them. If no, we need a spec for each one, like the two below.*
  - ❓ *Should the current 5 placeholder games be removed?*

### New game 1 – Myth Buster (also called "Myth Detective")
- [ ] Welcome screen: title "MYTH BUSTER", intro text, START GAME button.
- [ ] Instructions screen with a small swipe demo.
- [ ] Main screen: one statement at a time, MYTH (left) / FACT (right) labels, score, lives left, progress.
- [ ] Answer by swiping (left = Myth, right = Fact) **or** by two big buttons at the bottom.
- [ ] Feedback after each answer: correct → green tick, "Correct! Well done!", explanation, add points. Wrong → show correct answer, explanation, lose a life.
- [ ] Move on by itself after a short delay, or by tapping CONTINUE.
- [ ] Time limit gets shorter: Level 1 (Q1–5) slow, Level 2 (Q6–10) medium, Level 3 (Q11–15) fast.
- [ ] Game over after 3 wrong answers: show score, correct answers, number tried, message, PLAY AGAIN / EXIT GAME.

Clarifications / material:
- ❓ Final name: "Myth Buster" or "Myth Detective"?
- ❓ Exact seconds per level (slow / medium / fast)? We suggest 20s / 15s / 10s.
- ❓ Points per correct answer? Any bonus for speed?
- ❓ What happens if the student finishes all 15 without losing 3 lives? (A "You won" screen? Keep going with more statements?)
- ❓ What happens when the timer runs out — counts as wrong?
- ❓ Pick 15 statements at random from the list each game, or a fixed order?
- 📦 **Explanation text for every statement.** The PDF only gives the statements, not the "why" shown after each answer.
- 📦 Kannada and Hindi translations of the statements and explanations.
- 📦 Illustrations (the PDF suggests them for puberty, products and hygiene).
- ❓ The statement list has problems we need confirmed:
  - The second and third tables repeat many "Fact" statements from the first table.
  - Some rows are cut off (e.g. "Menopause is the stage when periods…", "Getting your first period means that your body is fully grown and ready for marriage").
  - There are more myths than facts. Is that OK?
  - The suggestions mention TRUE/FALSE and RIGHT/WRONG too. Should we only use MYTH/FACT?

### New game 2 – Menstrual product use and disposal
- [ ] Choose a product: sanitary pad, reusable cloth pad, tampon, menstrual cup.
- [ ] Level 1 – Sanitary pad: (A) put on a pad, (B) change and throw away a pad.
- [ ] Level 2 – Cloth pad: (A) put on a cloth pad, (B) wash, rinse, dry in sun, store.
- [ ] Level 3 – Tampon: (A) use a tampon (simple, non-graphic animation), (B) remove and throw away.
- [ ] Level 4 – Menstrual cup: (A) fold and insert, (B) empty, wash, store.
- [ ] Objects should react to actions (pad sticks, wings fold, bin opens, water animation, etc.). Wrong move → object goes back with a gentle hint.
- [ ] Show the learning message at the end of each level.

Clarifications / material:
- ❓ The PDF ends with "make it an action-based game, not drag-and-drop", but every step in the spec is drag-and-drop. What does "action-based" mean here (tap, swipe, timed, mini-games)?
- ❓ Levels: must the student finish them in order, or can they pick any product?
- ❓ Is there a score, stars or timer, or just completion?
- ❓ Tampon and cup levels: please confirm these are right for the student age group, and who approves the drawings.
- ❓ Small errors in the PDF: in the cup level step 4 says "Insert tampon" (should be "Insert cup"?); the cloth pad table skips step 4.
- ❓ "Get comfortable – select a position from illustrated options": which options, and is there a wrong choice?
- 📦 Illustrations / art style for underwear, pads, wrapper, bin, basin, clothesline, cup, positions — or approval for us to create them.
- 📦 Kannada and Hindi translations of steps, feedback and learning messages.
- ❓ Who checks the health information is medically correct before launch?

---

## 4. Videos tab
- [ ] Remove current sample videos when the real ones arrive.
- 📦 P4G to provide the placeholder videos (links or files) — 9 videos to match the home page count. Include title (English / Kannada / Hindi), language, and thumbnail if possible.
- ❓ Do these go in through the admin panel (P4G uploads), or should we add them?

---

## 5. Other notes
- ⚠️ The PDF contains the live admin username and password. Please change that password after sharing, and don't keep it in shared documents.
