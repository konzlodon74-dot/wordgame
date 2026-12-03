// gameLogic.js — pure rules for Ladder Swap. No DOM here: main.js renders what
// these functions decide, so the rules can be tested on their own.

import { isWord, LEVELS } from './wordBank.js';

// How far apart two same-length words are, letter by letter.
export function letterDiff(a, b) {
  let diff = 0;
  const positions = [];
  for (let i = 0; i < a.length; i++) {
    if (a[i] !== b[i]) { diff++; positions.push(i); }
  }
  return { diff, positions };
}

// True when b is a with exactly two neighbouring letters swapped.
export function isNeighbourSwap(a, b) {
  const { diff, positions } = letterDiff(a, b);
  if (diff !== 2) return false;
  const [i, j] = positions;
  return j === i + 1 && a[i] === b[j] && a[j] === b[i];
}

// Judge one attempted move from `current` to `next`.
// Returns { ok, kind, reason } where kind is "change" or "swap".
export function judgeMove(current, next) {
  const from = current.toUpperCase();
  const to = next.toUpperCase();
  if (to.length !== from.length) {
    return { ok: false, reason: `Keep it ${from.length} letters long.` };
  }
  if (to === from) {
    return { ok: false, reason: "That is the word you are already on." };
  }
  if (!isWord(to)) {
    return { ok: false, reason: `"${to}" is not in the game's dictionary.` };
  }
  const { diff } = letterDiff(from, to);
  if (diff === 1) return { ok: true, kind: "change" };
  if (isNeighbourSwap(from, to)) return { ok: true, kind: "swap" };
  return {
    ok: false,
    reason: "Change exactly one letter, or swap two neighbouring letters.",
  };
}

// Stars for finishing a level: 3 at or under par, 2 within par+2, else 1.
export function starsFor(moves, par) {
  if (moves <= par) return 3;
  if (moves <= par + 2) return 2;
  return 1;
}

// A fresh game state for one level.
export function newGame(levelIndex) {
  const level = LEVELS[levelIndex];
  return {
    levelIndex,
    level,
    chain: [level.start],
    moves: 0,
    swaps: 0,
    hintsUsed: 0,
    won: false,
    message: `Climb from ${level.start} to ${level.target}.`,
  };
}

// Apply a judged move to the state. Returns the new state (input untouched).
export function applyMove(state, nextWord) {
  const current = state.chain[state.chain.length - 1];
  const verdict = judgeMove(current, nextWord);
  if (!verdict.ok) {
    return { ...state, message: verdict.reason, lastKind: "error" };
  }
  if (state.chain.includes(nextWord.toUpperCase())) {
    return { ...state, message: "You already stepped on that word.", lastKind: "error" };
  }
  const chain = [...state.chain, nextWord.toUpperCase()];
  const won = nextWord.toUpperCase() === state.level.target;
  return {
    ...state,
    chain,
    moves: state.moves + 1,
    swaps: state.swaps + (verdict.kind === "swap" ? 1 : 0),
    won,
    lastKind: verdict.kind,
    message: won
      ? `You reached ${state.level.target} in ${state.moves + 1} moves!`
      : verdict.kind === "swap"
        ? "Nice swap! Neighbouring letters traded places."
        : "Good rung. Keep climbing.",
  };
}

// The next word on the level's known solution path after the current word,
// or null when the current word is off that path.
export function hintFor(state) {
  const current = state.chain[state.chain.length - 1];
  const idx = state.level.path.indexOf(current);
  if (idx === -1 || idx === state.level.path.length - 1) return null;
  return state.level.path[idx + 1];
}
