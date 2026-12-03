[![make.fun](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![rank](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/konzlodon74-dot/wordgame/rank.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![reward](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/konzlodon74-dot/wordgame/reward.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)

Bounty: https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01

# Ladder Swap

A word-climbing game: turn the start word into the target word, one rung at a
time. The twist: besides changing one letter, you may **swap two neighbouring
letters** (FORM → FROM) — a move classic word ladders don't allow, which opens
shortcuts and rescues dead ends.

## Rules

- Each move: change exactly one letter, or swap two neighbouring letters.
- Every step must be a real word in the game's dictionary (shown on screen when
  a word is rejected).
- You may not step on the same word twice in one climb.
- Finish at or under par for 3 stars; par+2 for 2 stars; any finish earns 1 star.
- 7 levels, from CAT → DOG to the long climb WORD → GAME.

## Controls

- Type a word, press Enter (or click **Climb**).
- **Undo** removes the last rung. **Hint** shows the next word on a known path.
- **Restart** restarts the level; Prev/Next level move between climbs.
- Keyboard and mouse both work; no install, no network.

## The wordplay

Changed letters light up gold; swapped letters light up green, and each rung is
labelled ("one letter changed" / "neighbour swap") so feedback is readable at a
glance. The swap move is the heart of the game: it turns anagrams into
stepping stones and makes every level solvable in more than one way.

## How to run

Serve `game/` with any static HTTP server and open `index.html` in desktop
Chrome. From this repository:

    node serve.ts        # then open http://localhost:8080

`main.ts` is the hand-in program: it copies `game/` and `screenshots/` to
`/output` and writes `dossier.json` (locally: `MAKEFUN_OUTPUT_DIR=out node main.ts`).

## Layout

- `game/index.html` — the page, with the how-to-play panel on screen
- `game/src/wordBank.js` — the dictionary and the 7 levels
- `game/src/gameLogic.js` — the pure rules (move judging, scoring, hints)
- `game/src/main.js` — the screen: ladder rendering, input, level navigation
- `game/style.css` — the look
- `main.ts` — hand-in program; `vendor/makefun-game.ts` — make.fun's dossier library
- `screenshots/` — 1-start.jpg, 2-play.jpg, 3-end.jpg

License: MIT (see LICENSE).
