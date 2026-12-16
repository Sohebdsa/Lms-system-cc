# Myth Buster game

Folder: `src/components/games/myth-buster/`
Page: `/games/myth-buster`
Spec: client feedback PDF, "New game 1 – Myth Buster" (see `PLATFORM-CONTENT-CHECKLIST.md`, section 3).

## Goal

A quick, friendly game that helps children and teens tell **myths** about periods and
puberty apart from **facts**, and learn the real reason behind each one.

- One statement at a time. The player says **MYTH** or **FACT**.
- Answer by **swiping the card** (left = Myth, right = Fact), by **tapping the two big buttons**,
  or with the **left / right arrow keys**.
- After each answer, show if it was right, the correct answer, and a short explanation.
- 3 lives. A wrong answer, or running out of time, costs one life.
- 15 statements per game, in 3 levels that get faster.
- Works in **English, Hindi and Kannada** (follows the site's language switch).
- Works on phones (touch) and computers (mouse, keyboard).

## Files

| File | What it does |
|---|---|
| `MythBusterGame.tsx` | The game screens: welcome, how to play, play, results. |
| `statements.ts` | The statement pool (myth or fact, explanation) in en / hi / kn. |
| `text.ts` | All button and screen text in en / hi / kn. |
| `logic.ts` | Game rules with no UI: pick statements, levels, timer, scoring, lives. |
| `logic.test.mjs` | Automated tests for `logic.ts`. Run with `npm test`. |
| `MYTH-BUSTER.md` | This file. |

## Rules used (until the client confirms)

These are our suggested answers to the open questions in the checklist.

| Question | What we built | Status |
|---|---|---|
| Name | "Myth Buster" | ❓ waiting on client |
| Seconds per level | Level 1 (Q1–5) 20s, Level 2 (Q6–10) 15s, Level 3 (Q11–15) 10s | ❓ waiting on client |
| Points | 10 per correct answer, no speed bonus | ❓ waiting on client |
| Timer runs out | Counts as a wrong answer (lose a life) | ❓ waiting on client |
| Finish all 15 with lives left | "You're a Myth Buster!" win screen | ❓ waiting on client |
| Order of statements | 15 picked at random from the pool each game | ❓ waiting on client |
| Moving on | CONTINUE button, or moves on by itself after 10 seconds | ❓ waiting on client |
| MYTH / FACT wording | Only MYTH and FACT (no TRUE/FALSE) | ❓ waiting on client |

## Content status

- The client PDF statement list is **not in the repo** and has problems (repeats, cut-off rows).
  `statements.ts` has **20 draft statements** written by us from the PDF topics
  (periods, puberty, products, hygiene, menopause, taboos), each with an explanation.
- ❗ **All statements, explanations and the Hindi / Kannada translations are drafts.**
  They need the client's content and a medical check before launch.
- No illustrations yet: the game uses the existing Devi and Gauri character art.

## Test cases

Status: ✅ pass · ❌ fail · ⏳ not tested yet. "Auto" = covered by `npm test`.
Last run: 2026-12-14.

### Game rules (`logic.ts`, auto)

| # | Test | Expected | Status |
|---|---|---|---|
| L1 | Build a game deck | 15 statements, no repeats, all from the pool | ✅ auto |
| L2 | Two new decks | Order is shuffled (not always the same) | ✅ auto |
| L3 | Level for Q1, Q5, Q6, Q10, Q11, Q15 | 1, 1, 2, 2, 3, 3 | ✅ auto |
| L4 | Time limit per level | 20s, 15s, 10s | ✅ auto |
| L5 | Correct answer | +10 points, lives unchanged, correct count +1 | ✅ auto |
| L6 | Wrong answer | +0 points, lose 1 life | ✅ auto |
| L7 | Timer runs out | Same as wrong answer | ✅ auto |
| L8 | 3rd life lost | Game is over | ✅ auto |
| L9 | All 15 answered with lives left | Game is won | ✅ auto |
| L10 | Every statement | Has text and explanation in en, hi and kn | ✅ auto |

### Screens and play (browser)

| # | Test | Expected | Status |
|---|---|---|---|
| S1 | Open `/games/myth-buster` | Welcome screen: MYTH BUSTER title, intro, START GAME | ✅ |
| S2 | Tap START GAME | How-to-play screen with an animated swipe demo | ✅ |
| S3 | Tap LET'S PLAY | First statement, score 0, 3 hearts, "1 / 15", Level 1, timer at 20s | ✅ |
| S4 | Tap FACT on a fact | Green tick, "Correct! Well done!", explanation, score 10 | ✅ |
| S5 | Tap the wrong answer | "Not quite", shows the right answer, explanation, one heart lost | ✅ |
| S6 | Swipe the card left / right | Same as tapping MYTH / FACT | ✅ simulated mouse drag (not yet tried on a real touch phone) |
| S7 | Press ← / → keys | Same as tapping MYTH / FACT | ✅ |
| S8 | Tap CONTINUE | Next statement, progress goes up | ✅ |
| S9 | Wait on the feedback | Moves on by itself after 10s | ✅ |
| S10 | Let the timer run out | Counts as wrong, shows "Time's up!" | ✅ |
| S11 | Reach question 6 and 11 | Level 2 (15s) and Level 3 (10s) | ✅ |
| S12 | Lose 3 lives | Game over screen: score, correct, tried, message, PLAY AGAIN, EXIT GAME | ✅ |
| S13 | Answer all 15 with lives left | Win screen with the same details | ✅ |
| S14 | PLAY AGAIN | New shuffled game from question 1 with 3 lives | ✅ |
| S15 | EXIT GAME | Goes back to the games list | ✅ |
| S16 | Switch language to हिंदी / ಕನ್ನಡ | Statements, explanations and buttons change language | ✅ |
| S17 | Phone width (375px) | Everything fits, buttons are big enough to tap | ✅ 375px: no sideways scroll, buttons 133×64px |
| S18 | Games list and home page | Myth Buster card shows; home says 6 games | ✅ |
| S19 | Browser console | No errors | ✅ |

## Actions taken

**2026-12-14**
- Created the `myth-buster` folder and this file.
- Wrote 20 draft statements (9 myths, 11 facts) with explanations, in English, Hindi and Kannada.
  Two come straight from the PDF topics: "first period means ready for marriage" (myth)
  and the menopause row (fact). Others use facts from the client's own videos
  (cycle 21–35 days, period 3–7 days).
- Wrote `logic.ts` (game rules) and `logic.test.mjs` (automated tests); added `npm test`.
- Built `MythBusterGame.tsx`: welcome, how to play (swipe demo), play (swipe card, buttons,
  arrow keys, timer bar, hearts, progress, level), feedback with explanation and auto-continue,
  and results (game over / win) with PLAY AGAIN and EXIT GAME.
- Added Myth Buster to the games list (`src/lib/data.ts`) and the game page map
  (`src/app/games/[slug]/page.tsx`), with a cover image made from the Devi art
  (`public/games/myth-buster.jpg`). Home page "Interactive games" count changed from 5 to 6.
- Ran `npm test`: 10 / 10 rule tests pass. `tsc` and `eslint` clean.
- Checked every screen in the browser (S1–S19 above), in English, Hindi and Kannada,
  on desktop and phone width. Played a full winning game (150 points), a game over by
  wrong answers, and a game over by time-outs. No console or server errors.

## Next steps

1. Get the final statement list, explanations and translations from the client, and replace the drafts.
2. Get answers to the "Rules used" questions and adjust `logic.ts` (all numbers are at the top of the file).
3. Medical review of all content.
4. Illustrations for statements (the PDF suggests puberty, products and hygiene pictures).
5. Sound effects for right / wrong (optional).
