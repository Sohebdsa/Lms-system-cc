# Platform Content – Changes Checklist

Source: `Platform Content.pdf` (client feedback, 15 pages).
Legend: `[ ]` to do · `[x]` done (branch `homepage-hero-navbar-updates`) · ❓ **needs clarification** · 📦 **needs material from client / P4G**

---

## 1. Home page

### Top / Navbar
- [x] Replace the logo with the official Collective Consciousness logo (gold infinity hands + teal name), from the client's file. Used in the navbar, the footer (on a cream card so the gold shows on yellow) and as the browser tab icon.
- ✅ Brand colours (coral / peach / blue) and the devi logo: not applied for now (logo only, confirmed).
- [x] Remove the orange "Start learning" pill button on the right of the navbar. *(Also removed the matching "Start learning free" button in the mobile menu.)*
- [x] In the thin strip under the navbar: remove the red item on the left, "(VIDEOS/GAMES)" and the "• BANGALORE, INDIA" item. Keep "KANNADA · HINDI · ENGLISH".

### Hero (big heading with the girl character)
- [x] Remove the "Free forever" sticker next to "LEARN ↘ PLAY".
- [x] Remove the lines "WITHOUT BORDERS" and "GROW UP*". Headline becomes just **LEARN ↘ PLAY**. *(Made the headline a bit bigger and moved the flower so the space doesn't look empty.)*
- [x] Remove the "No sign-up / Start learning" button.
- [x] Remove the third small link ("Show me around") under the hero (keep "→ Watch videos" and "→ Play games").
- [x] Removed Devi's speech-bubble line "Everything here is free. No sign-up!" to match the removed free/no-sign-up messaging.

### Scrolling ribbon (dark band: "12+ VIDEOS * 5 GAMES * OPEN ACCESS * FOR EVERY CHILD * INDIA")
- [x] Remove the ribbon completely (confirmed).

### Section 01 – "At a glance"
- [x] Remove the heading "EVERYTHING HERE IS FREE." and its "No sign-up" sticker. *(Only the "01 At a glance" label is left above the cards.)*
- [x] Change "12+ Educational videos" to **9**.
- [x] Remove the "∞ Free. Always." card. *(The 3 remaining cards now fill the row.)*
- [ ] ❓ *Games count still says 5. With 4 existing + 2 new games it would be 6. Which number is right?*

### Section 02 – "From awareness to impact" (Know / Access / Empower / Champion)
- [x] On the ACCESS card, remove the struck word ("No login"). Text becomes "No barriers. Learn instantly."

### Sections 03 and 04
- [x] Remove section 03 "Multilingual library" (featured videos) from the home page.
- [x] Remove section 04 "Interactive learning" (featured games) from the home page.
- [x] Renumber the remaining sections (the mission section is now "03").

### Mission section (red, "Education is a right, not a privilege")
- [x] Change "START LEARNING FREE" to "START LEARNING" (remove "FREE").
- [x] Remove the "Support the mission" button.
- ✅ Green marks mean "remove" too (confirmed).

### Footer
- [x] Remove the description text under the logo ("Free multilingual education for every child in India… no registration and no cost").
- [x] Remove the row of small pill badges under that text ("Societies Act 1860", "80G", "12A").
- ✅ Footer "Support the mission" button: keep it (confirmed). It is now the only donate link on the home page.

### Font
- [x] Use **Andika** for all text (body and normal headings). The big poster headings (e.g. "LEARN ↘ PLAY", "FROM AWARENESS") stay in Archivo Black. Andika has no Kannada or Hindi letters, so those use Noto Sans Kannada / Noto Sans Devanagari. Removed the old SF Pro, DM Sans and Syne fonts.

---

## 2. Power Dash (admin dashboard)
- [ ] ❓ *The "Power Dash Comments" page in the PDF is empty. Are there comments still to come?*

---

## 3. Games

### Existing games
- ❓ *The PDF lists the existing games as: Hygiene Run, Shopping Basket, Reproductive Puzzle, Period Lotto. **None of these are in the current platform.** Right now we have Picture Puzzle, Word Matching, Color Sort, Fruit Counter and Letter Scramble.*
  - 📦 *Do these 4 games already exist somewhere (links / code / files)? If yes, please share them. If no, we need a spec for each one, like the two below.*
  - [x] *Removed the 5 placeholder games (Picture Puzzle, Word Matching, Color Sort, Fruit Counter, Letter Scramble).*
  - [x] *The games page now lists the client's 6 games: **Myth Buster** (playable), and **Menstrual Products**, **Hygiene Run**, **Shopping Basket**, **Reproductive Puzzle** and **Period Lotto** with a "Coming soon" banner (in English, Hindi and Kannada). Each has a cover made from the site's character art.*
  - ❓ *The short descriptions for Hygiene Run, Shopping Basket, Reproductive Puzzle and Period Lotto are our guesses from the names. Please send the real ones.*

### New game 1 – Myth Buster (also called "Myth Detective")
*Built at `/games/myth-buster` with **draft** statements (20, in English, Hindi and Kannada) until the client sends the final list. Details, test results and our assumed answers to the questions below: `src/components/games/myth-buster/MYTH-BUSTER.md`.*
- [x] Welcome screen: title "MYTH BUSTER", intro text, START GAME button.
- [x] Instructions screen with a small swipe demo.
- [x] Main screen: one statement at a time, MYTH (left) / FACT (right) labels, score, lives left, progress.
- [x] Answer by swiping (left = Myth, right = Fact) **or** by two big buttons at the bottom.
- [x] Feedback after each answer: correct → green tick, "Correct! Well done!", explanation, add points. Wrong → show correct answer, explanation, lose a life.
- [x] Move on by itself after a short delay, or by tapping CONTINUE.
- [x] Time limit gets shorter: Level 1 (Q1–5) slow, Level 2 (Q6–10) medium, Level 3 (Q11–15) fast.
- [x] Game over after 3 wrong answers: show score, correct answers, number tried, message, PLAY AGAIN / EXIT GAME.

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
- [x] Added the first real placeholder video from P4G: "Pregnancy and Pregnancy Prevention" (video 8), with a cover image taken from the video.
- [x] The other 8 are sample school videos (kept for now, confirmed). They now have designed covers (subject colour + character) instead of random photos. Total is 9, matching the home page.
- [x] New video player in the site style: big play button, time shown, progress bar that works with touch and keyboard, mute and full screen.
- [x] Removed "free" from the page label ("9 lessons"). New videos show a "New" tag instead of "0 views".
- [x] Videos added in the admin now open on their own page (before, they showed "not found").
- [ ] 📦 The other 8 real videos from P4G. Each replaces one sample video.
- ❓ For "Pregnancy and Pregnancy Prevention": confirm the age group (shown as "Teens"), the subject name "Health & Hygiene", and the Hindi and Kannada titles.
- ❓ Do these go in through the admin panel (P4G uploads), or should we add them?
- ❓ Where should the real videos be hosted? Right now the video file sits inside the website. That is fine for one or two short videos, but 9 full videos should go on a video host (e.g. YouTube unlisted, Vimeo, or cloud storage).

---

## 5. Other notes
- ⚠️ The PDF contains the live admin username and password. Please change that password after sharing, and don't keep it in shared documents.
