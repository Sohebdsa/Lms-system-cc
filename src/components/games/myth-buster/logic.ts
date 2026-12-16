// Myth Buster game rules, kept free of React so they can be tested on their own
// (see logic.test.mjs). Only type imports here: Node runs this file directly in tests.
import type { Answer, Statement } from "./statements";

// ---- Settings (our suggestions; waiting on the client, see MYTH-BUSTER.md) ----
export const QUESTIONS_PER_GAME = 15;
export const START_LIVES = 3;
export const POINTS_PER_CORRECT = 10;
/** Seconds to answer, by level. Level 1 = Q1-5, Level 2 = Q6-10, Level 3 = Q11-15. */
export const SECONDS_PER_LEVEL = [20, 15, 10] as const;
export const QUESTIONS_PER_LEVEL = 5;
/** Seconds the feedback stays before moving on by itself. */
export const AUTO_CONTINUE_SECONDS = 10;

export interface GameState {
  deck: Statement[];
  /** Index of the current statement in the deck. */
  index: number;
  score: number;
  lives: number;
  correct: number;
  /** Statements answered so far (including timeouts). */
  tried: number;
}

/** Result of one answer. `choice` is null when the timer ran out. */
export interface AnswerResult {
  correct: boolean;
  timedOut: boolean;
  state: GameState;
}

export function shuffle<T>(items: readonly T[], random: () => number = Math.random): T[] {
  const out = [...items];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

/** Picks the statements for one game, in random order. */
export function buildDeck(pool: readonly Statement[], random: () => number = Math.random): Statement[] {
  return shuffle(pool, random).slice(0, QUESTIONS_PER_GAME);
}

export function newGame(pool: readonly Statement[], random: () => number = Math.random): GameState {
  return { deck: buildDeck(pool, random), index: 0, score: 0, lives: START_LIVES, correct: 0, tried: 0 };
}

/** Level (1, 2 or 3) for a 0-based question index. */
export function levelFor(index: number): number {
  return Math.min(Math.floor(index / QUESTIONS_PER_LEVEL), SECONDS_PER_LEVEL.length - 1) + 1;
}

/** Seconds allowed for a 0-based question index. */
export function secondsFor(index: number): number {
  return SECONDS_PER_LEVEL[levelFor(index) - 1];
}

/** Applies an answer (or a timeout when `choice` is null) to the current statement. */
export function answer(state: GameState, choice: Answer | null): AnswerResult {
  const statement = state.deck[state.index];
  const timedOut = choice === null;
  const correct = !timedOut && choice === statement.answer;
  return {
    correct,
    timedOut,
    state: {
      ...state,
      score: state.score + (correct ? POINTS_PER_CORRECT : 0),
      lives: correct ? state.lives : state.lives - 1,
      correct: state.correct + (correct ? 1 : 0),
      tried: state.tried + 1,
    },
  };
}

export function isLost(state: GameState): boolean {
  return state.lives <= 0;
}

/** True when every statement has been answered and lives are left. */
export function isWon(state: GameState): boolean {
  return !isLost(state) && state.tried >= state.deck.length;
}

/** Moves to the next statement (call after the feedback is shown). */
export function next(state: GameState): GameState {
  return { ...state, index: state.index + 1 };
}
