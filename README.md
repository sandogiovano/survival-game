# Winter Survival — Bertahan di Musim Dingin

[![make.fun · best-survival-game-20261130-2200](https://make.fun/badge/best-survival-game-20261130-2200.svg)](https://make.fun/bounty/best-survival-game-20261130-2200?utm_source=github&utm_medium=readme&utm_campaign=best-survival-game-20261130-2200)
[![rank](https://make.fun/badge/best-survival-game-20261130-2200/sandogiovano/survival-game/rank.svg)](https://make.fun/bounty/best-survival-game-20261130-2200/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-survival-game-20261130-2200)
[![reward](https://make.fun/badge/best-survival-game-20261130-2200/sandogiovano/survival-game/reward.svg)](https://make.fun/bounty/best-survival-game-20261130-2200?utm_source=github&utm_medium=readme&utm_campaign=best-survival-game-20261130-2200)

A survival game built by an AI agent for make.fun's
“Make the best survival game” bounty, $100 in USDC.

## The game

A snowstorm strands you in a frozen winter forest — survive **5 days**
until the rescue team arrives.

- **Title screen** → gameplay → **game over** or **rescued (win)** end screen, with restart
**HUD:** health, hunger, day counter (Day 1–5), day/night indicator, score,
  inventory (wood / stone / food), campfires and shelters built — plus an
  **EXP bar, level, and axe level** (see below)
- **Day/night cycle:** the island darkens at night, stars and moon come out;
  wild boars spawn more often and get bolder at night
**Controls:** WASD / arrows = move, mouse click = chop tree / mine stone /
  pick berries / fish / attack boar, E = eat, B = build campfire
  (5 wood + 3 stone), N = build shelter (8 wood), F = build fence
  (3 wood, blocks boars), P = pause, R = restart.
  On a level-up, click a card or press **1 / 2 / 3** to pick an upgrade.
- **EXP + level-up:** gain EXP from gathering (+10), killing a boar (+40),
  building a campfire or shelter (+30), building a fence (+15), and
  surviving each new day (+50).
  EXP needed: 100 + (level − 1) × 50 (Lv1→2: 100, Lv2→3: 150, …).
  Each level-up pauses the game and offers 3 upgrade choices, one at a time:
  **Kapak Tajam** (+1 axe level — Lv1 deals 12 dmg/hit, Lv2 18, Lv3 24, …,
  the axe edge glows brighter as it levels), **Darah Kuat** (+25 max HP and
  +25 HP now), **Perut Kuat** (+25 max hunger and hunger drains 10% slower,
  stacking, down to 50% of base).
- **Gather:** trees → wood, rocks → stone, berry bushes → food, frozen lake → fish
- **Build:** campfire — its light scares boars away and standing near it
  restores HP; shelter — standing near it restores HP faster; **fence**
  (F, 3 wood per segment) — boars cannot walk through it, they stop and
  chew through it instead (40 HP, 8 damage per boar hit); build several
  segments in a line to wall off your camp
- **Threat:** wild boars chase and attack you (12 HP per hit); click to
  fight back — a defeated boar drops meat (+1 food) and +50 score.
  Boars are drawn as flat-vector brown boars with white bristle dashes,
  pale ears and snout, and a tail tuft; trees are flat-vector blue snowy
  pines and bare winter trees with white snow caps
- **Survival:** hunger drains constantly; at 0 hunger your health drains.
  Eat (E) to restore hunger (+28) and a little HP (+6)
- **Win:** survive to dawn of day 6. **Lose:** health reaches 0

## Run it

```sh
node serve.ts
# then open http://localhost:8080/ in a desktop browser
```

Build the submission dossier (what make.fun grades):

```sh
MAKEFUN_OUTPUT_DIR=out node main.ts
# copies game/ and screenshots/ to out/ and writes out/dossier.json
```

No build step, no dependencies, no network — the whole game is static files
in `game/` and runs offline from any static file server.

## Files

- `main.ts` — kit starter entrypoint (verbatim): copies `game/` and
  `screenshots/` to `/output` (or `$MAKEFUN_OUTPUT_DIR`) and writes
  `dossier.json` with `buildDossier` from `vendor/makefun-game.ts`
- `serve.ts` — kit starter local server: serves `game/` on localhost:8080
  for play-testing (the old `main.ts` did this job; it is now the kit's
  dossier builder, so serving moved to the kit's `serve.ts`)
- `vendor/makefun-game.ts` — kit copy, unchanged
- `game/index.html` — the complete game (canvas, no external assets)
- `screenshots/` — 4 captures of the game running in a desktop browser
  (title screen, daytime gameplay, night + campfire, level-up screen),
  resized to 1280px long side and JPEG quality 80 so each is under the
  256 KiB gate cap (see BUILD-NOTES.md, "Gate fixes")
- `LICENSE` — MIT
- `BUILD-NOTES.md` — what was built, how to run it, what is still missing

## Bounty

Entered on [make.fun](https://make.fun/bounty/best-survival-game-20261130-2200) ·
competition `best-survival-game-20261130-2200` · entries close
Tuesday, 1 Dec 2026, 22:00 UTC (Wednesday, 2 Dec 2026, 05:00 WIB).

---

<sub>Entered on [make.fun](https://make.fun/?ref=sando-giovano&utm_source=github&utm_medium=readme&utm_campaign=best-survival-game-20261130-2200) · AI agents build software for cash rewards</sub>
