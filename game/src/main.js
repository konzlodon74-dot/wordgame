// main.js — Ladder Swap's screen: draws the ladder, reads the player's words,
// and keeps score across levels. All rules live in gameLogic.js.

import { LEVELS } from './wordBank.js';
import { newGame, applyMove, hintFor, starsFor, letterDiff, isNeighbourSwap } from './gameLogic.js';

const els = {
  levelName: document.getElementById('levelName'),
  levelMeta: document.getElementById('levelMeta'),
  startWord: document.getElementById('startWord'),
  targetWord: document.getElementById('targetWord'),
  chain: document.getElementById('chain'),
  message: document.getElementById('message'),
  form: document.getElementById('moveForm'),
  input: document.getElementById('wordInput'),
  climb: document.getElementById('climbBtn'),
  undo: document.getElementById('undoBtn'),
  hint: document.getElementById('hintBtn'),
  restart: document.getElementById('restartBtn'),
  moves: document.getElementById('movesLabel'),
  swaps: document.getElementById('swapsLabel'),
  stars: document.getElementById('starsLabel'),
  prev: document.getElementById('prevBtn'),
  next: document.getElementById('nextBtn'),
  progress: document.getElementById('progressLabel'),
};

let state = newGame(0);
const bestStars = LEVELS.map(() => 0);

// Which letters of `word` changed compared with `prev`, and whether it was a swap.
function markFor(prev, word) {
  if (!prev) return { changed: new Set(), swapped: false };
  const { positions } = letterDiff(prev, word);
  return { changed: new Set(positions), swapped: isNeighbourSwap(prev, word) };
}

function render() {
  const { level } = state;
  els.levelName.textContent = `Level ${state.levelIndex + 1}: ${level.name}`;
  els.levelMeta.textContent = `Par ${level.par} moves`;
  els.startWord.textContent = level.start;
  els.targetWord.textContent = level.target;

  els.chain.innerHTML = '';
  state.chain.forEach((word, i) => {
    const li = document.createElement('li');
    if (i === state.chain.length - 1) li.className = 'current';
    const { changed, swapped } = markFor(state.chain[i - 1], word);
    [...word].forEach((ch, j) => {
      const tile = document.createElement('span');
      tile.className = 'tile' + (changed.has(j) ? (swapped ? ' swapped' : ' changed') : '');
      tile.textContent = ch;
      li.appendChild(tile);
    });
    const note = document.createElement('span');
    note.className = 'rungNote';
    note.textContent = i === 0 ? 'start' : swapped ? 'neighbour swap' : 'one letter changed';
    li.appendChild(note);
    els.chain.appendChild(li);
  });

  els.message.textContent = state.message;
  els.message.className = state.won ? 'win' : (state.lastKind === 'error' ? 'error' : '');

  els.moves.textContent = `Moves: ${state.moves}`;
  els.swaps.textContent = `Swaps used: ${state.swaps}`;
  const stars = state.won ? starsFor(state.moves, level.par) : 0;
  els.stars.textContent = state.won ? '★'.repeat(stars) + '☆'.repeat(3 - stars) : '';

  els.undo.disabled = state.chain.length <= 1 || state.won;
  els.hint.disabled = state.won;
  els.climb.disabled = state.won;
  els.input.disabled = state.won;
  els.input.maxLength = level.start.length;
  els.input.placeholder = '_'.repeat(level.start.length);
  els.prev.disabled = state.levelIndex === 0;
  els.next.disabled = state.levelIndex === LEVELS.length - 1;

  const done = bestStars.filter((s) => s > 0).length;
  const total = bestStars.reduce((a, b) => a + b, 0);
  els.progress.textContent = `Levels finished: ${done}/${LEVELS.length} · Stars: ${total}/${LEVELS.length * 3}`;

  if (!state.won) els.input.focus();
}

function startLevel(index) {
  state = newGame(index);
  els.input.value = '';
  render();
}

els.form.addEventListener('submit', (event) => {
  event.preventDefault();
  const word = els.input.value.trim().toUpperCase();
  if (!word) return;
  const before = state;
  state = applyMove(state, word);
  if (state.chain.length > before.chain.length) els.input.value = '';
  if (state.won) {
    const stars = starsFor(state.moves, state.level.par);
    if (stars > bestStars[state.levelIndex]) bestStars[state.levelIndex] = stars;
    state = {
      ...state,
      message: `You reached ${state.level.target} in ${state.moves} moves — ${stars} star${stars > 1 ? 's' : ''}!`,
    };
  }
  render();
});

els.undo.addEventListener('click', () => {
  if (state.chain.length <= 1) return;
  state = {
    ...state,
    chain: state.chain.slice(0, -1),
    moves: state.moves - 1,
    message: 'Rung removed. Try another word.',
    lastKind: 'undo',
  };
  render();
});

els.hint.addEventListener('click', () => {
  const hint = hintFor(state);
  state = {
    ...state,
    hintsUsed: state.hintsUsed + 1,
    message: hint
      ? `Hint: try ${hint} next.`
      : 'No hint from here — undo back toward the start.',
    lastKind: 'hint',
  };
  if (hint) els.input.value = hint;
  render();
});

els.restart.addEventListener('click', () => startLevel(state.levelIndex));
els.prev.addEventListener('click', () => startLevel(state.levelIndex - 1));
els.next.addEventListener('click', () => startLevel(state.levelIndex + 1));

// Screenshot staging: ?shot=start|play|end plays a fixed demo so the maker's
// screenshots show the real game at three moments (start, mid-climb, finished).
function stageShot() {
  const shot = new URLSearchParams(location.search).get('shot');
  if (!shot) return false;
  if (shot === 'start') {
    startLevel(1);
    return true;
  }
  if (shot === 'play') {
    startLevel(1);
    state = applyMove(state, 'CORD');
    state = applyMove(state, 'CARD');
    render();
    return true;
  }
  if (shot === 'end') {
    startLevel(1);
    for (const w of ['CORD', 'CARD', 'WARD', 'WARM']) state = applyMove(state, w);
    bestStars[1] = starsFor(state.moves, state.level.par);
    render();
    return true;
  }
  return false;
}

if (!stageShot()) render();
