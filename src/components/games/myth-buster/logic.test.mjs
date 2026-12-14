// Tests for the Myth Buster game rules. Run with: npm test
// Node 22.18+ runs the .ts files directly (type stripping).
import { test } from "node:test";
import assert from "node:assert/strict";
import {
  QUESTIONS_PER_GAME, START_LIVES, POINTS_PER_CORRECT,
  buildDeck, newGame, levelFor, secondsFor, answer, isLost, isWon, next,
} from "./logic.ts";
import { STATEMENTS } from "./statements.ts";

const play = (state, choice) => next(answer(state, choice).state);
const right = (s) => s.deck[s.index].answer;
const wrong = (s) => (s.deck[s.index].answer === "myth" ? "fact" : "myth");

test("L1: a deck has 15 different statements from the pool", () => {
  const deck = buildDeck(STATEMENTS);
  assert.equal(deck.length, QUESTIONS_PER_GAME);
  assert.equal(new Set(deck.map((s) => s.id)).size, QUESTIONS_PER_GAME);
  for (const s of deck) assert.ok(STATEMENTS.includes(s));
});

test("L2: decks are shuffled", () => {
  const orders = new Set(Array.from({ length: 20 }, () => buildDeck(STATEMENTS).map((s) => s.id).join()));
  assert.ok(orders.size > 1);
});

test("L3: levels change at questions 6 and 11", () => {
  // 0-based indexes for Q1, Q5, Q6, Q10, Q11, Q15
  assert.deepEqual([0, 4, 5, 9, 10, 14].map(levelFor), [1, 1, 2, 2, 3, 3]);
});

test("L4: time limit is 20s, 15s, 10s by level", () => {
  assert.deepEqual([0, 5, 10].map(secondsFor), [20, 15, 10]);
});

test("L5: a correct answer adds points and keeps lives", () => {
  const s = newGame(STATEMENTS);
  const r = answer(s, right(s));
  assert.equal(r.correct, true);
  assert.equal(r.state.score, POINTS_PER_CORRECT);
  assert.equal(r.state.lives, START_LIVES);
  assert.equal(r.state.correct, 1);
  assert.equal(r.state.tried, 1);
});

test("L6: a wrong answer costs a life and no points", () => {
  const s = newGame(STATEMENTS);
  const r = answer(s, wrong(s));
  assert.equal(r.correct, false);
  assert.equal(r.state.score, 0);
  assert.equal(r.state.lives, START_LIVES - 1);
  assert.equal(r.state.tried, 1);
});

test("L7: running out of time counts as wrong", () => {
  const s = newGame(STATEMENTS);
  const r = answer(s, null);
  assert.equal(r.timedOut, true);
  assert.equal(r.correct, false);
  assert.equal(r.state.lives, START_LIVES - 1);
});

test("L8: losing the 3rd life ends the game", () => {
  let s = newGame(STATEMENTS);
  s = play(s, wrong(s));
  s = play(s, wrong(s));
  assert.equal(isLost(s), false);
  s = answer(s, wrong(s)).state;
  assert.equal(isLost(s), true);
  assert.equal(isWon(s), false);
});

test("L9: answering all 15 with lives left wins", () => {
  let s = newGame(STATEMENTS);
  for (let i = 0; i < QUESTIONS_PER_GAME - 1; i++) s = play(s, i < 2 ? wrong(s) : right(s));
  assert.equal(isWon(s), false);
  s = answer(s, right(s)).state;
  assert.equal(isWon(s), true);
  assert.equal(s.correct, 13);
  assert.equal(s.score, 13 * POINTS_PER_CORRECT);
});

test("L10: every statement has text and an explanation in en, hi and kn", () => {
  assert.ok(STATEMENTS.length >= QUESTIONS_PER_GAME);
  for (const s of STATEMENTS) {
    assert.ok(s.answer === "myth" || s.answer === "fact", s.id);
    for (const lang of ["en", "hi", "kn"]) {
      assert.ok(s.text[lang]?.trim(), `${s.id} text ${lang}`);
      assert.ok(s.why[lang]?.trim(), `${s.id} why ${lang}`);
    }
  }
});
