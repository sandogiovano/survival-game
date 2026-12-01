# BUILD NOTES — Winter Survival

Built: 2026-12-01 (WIB) for make.fun bounty `best-survival-game-20261130-2200`
("Make the best survival game", $100 across 50 places, deadline
Wed 2026-12-02 05:00 WIB / Tue 2026-12-01 22:00 UTC).

## What was built

- `main.ts` — Node 22 entrypoint, no dependencies, serves `game/` on
  localhost:8080 (pattern taken from the earlier Turkey Run game, game code
  is entirely new, not copied).
- `game/index.html` — single self-contained canvas game, NO external
  requests (no CDN, fonts, or web images — all art is drawn with canvas).
  Title screen, HUD (health, hunger, day 1–5, day/night, inventory
  wood/stone/food, campfires/shelters), day/night cycle (60 s/day),
  WASD/arrows + mouse, gather (wood/stone/berries/fish), build campfire
  (5 wood + 3 stone, scares boars, heals nearby) and shelter (8 wood,
  heals nearby), boar threat (more at night, 12 HP/hit, fight back by
  clicking, +1 meat and +50 score per kill), hunger drain + eating (E),
  pause (P), restart (R), win = survive 5 days, lose = HP 0.
- `LICENSE` (MIT), `README.md`, `screenshots/` (empty — see below).

## How to run / test

```sh
cd ~/workspace/makefun-survival-game
node main.ts            # then open http://localhost:8080/ in Chrome
node main.ts --port 8902
```

Tests run 2026-12-01 (see final report for results): JS syntax check on the
extracted inline script, `node main.ts` serving HTTP 200 for `/` and 404
for a missing file, and a grep confirming no external URLs in `game/index.html`.

## Visual rebuild — 2026-12-01 (Bonfire style, after Sando: "jelek banget")

`game/index.html` was rewritten in place (mechanics untouched — same
numbers, costs, damage, day length, win/lose rules; only rendering changed).
New look, minimalist atmospheric survival in the spirit of The Bonfire:
Forsaken Lands (original canvas-drawn art, no copied assets, no external
requests, system serif fonts only — Georgia / Times New Roman):

- Palette: cold muted world — deep slate-blue night, pale grey-blue dawn,
  soft off-white snow/ash ground. The ONLY warm colour is campfire
  orange/gold, which stands out against the cold.
- Silhouette art: player (hooded cloak, lantern in hand), boars, pines,
  rocks, bushes as dark elegant silhouettes with a thin pale rim light,
  not flat cartoon blocks. Pines have snow-dusted branch edges.
- Layered parallax: distant misty hill ridges + a mid-ground pine forest
  line that scrolls slower than the world, foreground snow drifts.
- Atmosphere: falling snow/ash, drifting fog bands, vignette, twinkling
  stars + moon with halo at night, low pale sun glow at dawn/dusk.
  Night darkness overlay with warm light punched back through it
  (`lighter` radial glows): campfire glow (radius ~150) and the player's
  lantern glow, so nearby silhouettes are genuinely lit at night.
- Campfire: stone ring, crossed logs, three flickering flame tongues,
  rising embers. Shelter: dark A-frame with snow on the roof edge and a
  faint warm doorway glow.
- Animation: trees sway, player walks with leg swing + cloak bob and
  carries a glowing lantern, boars trot with a leg-swing bob, gathering
  shows a small shake + floating "+3 Kayu" style text in pale gold.
- UI: minimal and elegant — thin lines, small-caps serif lettering,
  translucent dark panels, health/hunger as thin elegant bars,
  "HARI 1 / 5 — MALAM", inventory as plain counts. No bright colours,
  no chunky cartoon UI, no emoji.
- Title screen is a poster: big campfire silhouette with warm glow,
  two flanking pines, "R I M B A / Bertahan di Pulau", subtitle and
  small controls at the bottom, "Klik atau tekan Enter untuk memulai".

Re-test after rebuild (2026-12-01): extracted inline JS (36,256 bytes)
`node --check` OK; `node main.ts --port 8903` serves `/` → HTTP 200,
37,257 bytes, text/html; missing file → 404; grep finds zero
`http://` / `https://` URLs in `game/index.html`. Server stopped after
the test. No real-browser play-test was possible in this VM (no
Chrome/Playwright), same as before.


## v3 — Winter Survival + EXP / level-up — 2026-12-01 (after Sando: "bisa bikin ada expnya ga … visualnya dirombak sedikit realistis lagi, ganti namanya jadi winter survival")

Renamed RIMBA → **Winter Survival** (title screen, HUD, README, BUILD-NOTES,
`main.ts` server banner). Repo name stays `survival-game`. The world stays a
cold winter forest; the island story is now a snowstorm stranding, and the
pond is now a frozen lake ("DANAU BEKU").

EXP + level-up system (all in `game/index.html`, mechanics otherwise identical):
- EXP bar in the HUD (thin bar + "LV n" + "EXP x / y"), weapon level shown
  ("Kapak Lv 2 (dmg 18)").
- EXP: gather +10, kill boar +40, build campfire/shelter +30, new day +50.
- Curve: EXP needed = 100 + (level−1)×50 (100, 150, 200, …).
- On level-up the game pauses and shows a 3-card overlay; pick with mouse
  click or keys 1/2/3, then play resumes. Queued level-ups are offered one
  at a time. Choices: (a) Kapak Tajam — +1 axe level; (b) Darah Kuat —
  +25 max HP and +25 HP now; (c) Perut Kuat — +25 max hunger and hunger
  drains 10% slower (stacking, floor 50% of base). Chosen upgrade shows as
  a toast message.
- Damage note: base hit damage stays 12 (the v1/v2 value, boar HP 30), so
  Kapak Lv1 = 12 dmg, Lv2 = 18, Lv3 = 24, Lv4 = 30 — boars die in 3 → 2 → 1
  hits. A literal "+1 dmg" (1 dmg/hit) would have made a 30-HP boar take
  30 hits, so the upgrade is +1 axe *level* (+6 dmg) instead.
- HP/hunger bars and eating/regen now clamp to the (possibly upgraded)
  max HP / max hunger.

Visuals — more realistic winter, same Bonfire silhouette direction:
- Snow ground: layered drifts with blue shadow + bright crest line,
  footprints/tracks fading behind the walking player, twinkling sparkle
  glints on the snow.
- Pines: 5 drooping branch tiers (was 3), snow piled on upper edges with
  clumps, per-tree colour variation, bark-shaded trunk.
- Sky/light: soft rose-orange dawn/dusk band on the horizon, larger
  sun/moon glow, campfire with 4 flame layers, smoke drifting up, glowing
  embers, warm light spilling onto the snow around the fire.
- Character: hooded winter survivor with cloak shading + belt, muted
  crimson scarf fluttering, fur-lined boots, snow shadow, and a visible
  axe that swings when gathering/attacking — its edge glows brighter
  with each Kapak level.
- Still all canvas-drawn, zero external requests, system serif fonts only.

Re-test after v3 (2026-12-01): extracted inline JS (48,154 bytes)
`node --check` OK; `node main.ts --port 8904` serves `/` → HTTP 200,
49,231 bytes, text/html; missing file → 404; grep finds zero
`http://` / `https://` URLs in `game/index.html`; no "RIMBA" / "pulau"
strings left in the game file. Server stopped after the test.
No real-browser play-test was possible in this VM (no Chrome/Playwright).

## v4 — flat-vector visuals + fence — 2026-12-01 (after Sando sent two reference
images: a brown flat-vector boar and blue snowy flat-vector trees, and asked
for a fence to guard against boar attacks)

Visuals redrawn in canvas code to match the references (the reference image
files themselves were NOT embedded — the game stays 100% self-contained,
zero external requests, all art drawn with canvas):
- **Trees (6 kinds, random per tree):** flat-vector blue snowy pines
  (light blue and darker blue, 3 flat tiers, white snow cap on top plus
  snow blobs on the sides, small needle "v" marks) and bare winter trees
  (dark navy trunk + branches, pale-blue round or triangular canopies,
  white snow caps) plus a rounded blue tree with a tall dark trunk spike.
  Same 6 variants flank the title screen.
- **Boar:** flat-vector brown body (#66564e range) with white bristle
  dashes scattered over the body, pale tan inner ears and snout, two
  black nostril slits, a small white tusk, two white-dot eyes, thin legs
  with trot swing, and a thin tail with a 3-strand tuft. Hurt flash kept.
- Colours stay readable at night (flat blues/browns are mixed toward dark
  instead of becoming pure black silhouettes).

**Fence (new mechanic):** press **F** to build one log-fence segment in
front of the player (3 wood, snapped to a 32px grid so segments line up
into a wall, +5 score, +15 EXP). A segment is two rails + three posts
with snow on the top rail, 40 HP. Boars within ~50px of a fence stop and
attack the fence instead of the player (8 damage per hit, ~1 hit/sec);
a destroyed fence breaks apart with a "Pagar roboh!" message. Fences show
a small HP bar when damaged and a crack when below 60% HP. The player
can still walk through their own fence; only boars are blocked. Fence
count shows in the HUD, and the F control is listed in the hint bar,
title screen, pause screen, and README.
- Also fixed in passing: a boar hit used to clamp player HP to 100
  instead of the (possibly upgraded) max HP; it now clamps to max HP.

Re-test after v4 (2026-12-01): extracted inline JS `node --check` OK;
`node main.ts --port 8905` serves `/` → HTTP 200, text/html; missing file
→ 404; grep finds zero `http://` / `https://` URLs in `game/index.html`.
Server stopped after the test. No real-browser play-test was possible in
this VM (no Chrome/Playwright) — Sando should open it in Chrome to see
the new flat-vector look and the fence, and take the 3–4 screenshots.

## v4.1 — early-game difficulty tuning — 2026-12-01 (after Sando:
"gamenya terlalu susah di awal … di awal babinya jangan banyak banyak
dan jangan cepat cepat geraknya")

Day-based boar ramp (`BOAR_RAMP` in `game/index.html`). Before v4.1 the
game always used: cap 2 boars by day / 5 at night, spawn chance 0.25/s
(mean interval ~4s whenever below cap), boar speed rnd(70, 95)
(mean ~82.5) — and a new game started with 2 boars. Now:

| Day | Max boars (day / night) | Spawn interval (day / night) | Boar speed |
|-----|------------------------|------------------------------|------------|
| 1 | 1 / 3 | ~8.0s / ~5.3s | 42–57 (60%) |
| 2 | 2 / 4 | ~6.0s / ~4.0s | 53–71 (75%) |
| 3 | 3 / 5 | ~4.0s / ~2.7s | 70–95 (100%) |
| 4 | 4 / 5 | ~3.4s / ~2.3s | 77–105 (110%) |
| 5 | 5 / 5 | ~2.8s / ~1.9s | 84–114 (120%) |

How it works: `boarStats()` reads the day's row; night adds +2 to the
cap (capped at 5 overall) and ×1.5 spawn rate on top of the day values,
so Day 1 night (max 3, ~5.3s) is still clearly easier than Day 5 night
(max 5, ~1.9s). Speed is scaled live in the movement code
(`b.speed × day speedMult`, flee-fire ×1.3 kept), so boars already alive
also speed up as days pass. New game now starts with 1 boar instead of
2. HUD shows the threat level next to the score:
"Ancaman: Rendah" (Day 1–2), "Sedang" (Day 3), "Tinggi" (Day 4–5).

Unchanged on purpose: boar HP 30, boar damage to player 12, boar
damage to fence 8, player damage, hunger drain, win = survive 5 days.

Re-test after v4.1 (2026-12-01): extracted inline JS (57,557 bytes)
`node --check` OK; `node main.ts --port 8906` serves `/` → HTTP 200,
58,689 bytes, text/html; missing file → 404; grep finds zero `http://` /
`https://` URLs in `game/index.html`. Server stopped after the test.
Derived day/night cap, interval and speed values above were recomputed
from the table in the file and verified, not just copied from the plan.
No real-browser play-test was possible in this VM.

## Gate fixes — 2026-12-01 (before submission; the repo as uploaded would FAIL the gate)

Checked against `competition.yaml` / the kit in `kit/best-survival-game-20261130-2200-kit/`:

1. **`main.ts` replaced with the kit starter's `main.ts`, verbatim**
   (sha256 `a49a31dd51632fd11417659de17355afb52473c166ec58c2e3d4ce955aadf14e`).
   The old `main.ts` was a local HTTP server — wrong for this bounty.
   The new one copies `game/` and `screenshots/` to `/output`
   (or `$MAKEFUN_OUTPUT_DIR`) and writes `/output/dossier.json` with
   `buildDossier` from `vendor/makefun-game.ts`.
2. **`serve.ts` added** — the kit starter's `serve.ts`, verbatim (the
   extracted kit dir was missing it; it was taken from the kit tarball
   `kit/kit-download.tar.gz`, which also supplied the kit's missing
   `cli/site.json`, `harness/` and `starter/` files so the CLI check
   could run). Local play is now `node serve.ts` → http://localhost:8080.
   Verified: `/` → HTTP 200, 58,689 bytes; missing file → 404.
3. **`vendor/makefun-game.ts` unchanged** — sha256
   `dc67187521b24025ff952f8c231485a6eb92d6d71d29edd2a08154ffb4376129`,
   matches the kit manifest. Never modified.
4. **Screenshots resized to pass the gate** (each ≤ 256 KiB, long side
   ≤ 1280px, short side ≥ 480px; content only downscaled/compressed,
   never cropped or altered). PNG first (Pillow, LANCZOS, optimize=True)
   was still over the cap for all four (554,353 / 510,487 / 588,306 /
   309,680 bytes at 1280px), so all four became JPEG quality 80 and
   were renamed `.png` → `.jpg` (same `01-`/`02-`/`03-`/`04-` prefixes):
   - `01-title.jpg` — 1280×868, 77,488 bytes (75.7 KiB)
   - `02-daytime.jpg` — 1280×864, 62,546 bytes (61.1 KiB)
   - `03-night-campfire.jpg` — 1280×871, 74,896 bytes (73.1 KiB)
   - `04-level-up.jpg` — 1280×867, 61,631 bytes (60.2 KiB)
   The full-size originals still exist in Sando's media library uploads
   (`workspace/user/media_library/image/Screenshot_2026-12-01_at_*.png`).
5. **README.md updated** — `main.ts` now builds the dossier
   (`MAKEFUN_OUTPUT_DIR=out node main.ts`), play via `node serve.ts`;
   game/EXP/fence/difficulty details unchanged.
6. **Dossier build test (scratch copy, NOT the repo folder)** —
   copied `main.ts`, `serve.ts`, `vendor/`, `game/`, `screenshots/` to
   `/tmp/ws-dossier-test/`, ran `MAKEFUN_OUTPUT_DIR=out node main.ts`:
   **exit 0, no refusal on stderr**, `out/dossier.json` written
   (430,114 bytes, schema `makefun/dossier/v1`, cover index 0,
   images `01-title.jpg`, `02-daytime.jpg`, `03-night-campfire.jpg`,
   `04-level-up.jpg`, text = `game/index.html` in full, 58,689 bytes).
7. **Kit CLI check** (`node <kit>/cli/makefun.mjs check --repo
   /tmp/ws-dossier-test --worktree --kit <kit>`; no keypair/API key
   needed for this command): with LICENSE+README in the scratch copy,
   **4 passed, 1 failed, 15 skipped, 5 checked at submission**.
   Passed: `competition_open` (now is between 2026-11-30T22:00Z and
   deadline 2026-12-01T22:00Z), `snapshot` (16 files, 1,174,839 bytes),
   `license_osi` (LICENSE declares SPDX MIT, OSI-approved),
   `entrypoint` (main.ts selects node22). **Failed: only
   `transcripts_present`** — no transcript bundle was given, as
   expected; the bundle step is still to do (see below). The 5
   at-submission checks (`repo_public`, `repo_owner`,
   `repo_created_after_open`, `commit_in_repo`, `duplicate_snapshot`)
   are only evaluated at submit time. Note from check output: with no
   transcripts, authored coverage reads 0 of 2001 lines — the transcript
   bundle must cover the sessions that wrote this game or the
   transcript gate will fail at submission.

## Still missing (do NOT submit until these are done)

1. **Push the gate fixes to the repo — NOT done.** The repo
   https://github.com/sandogiovano/survival-game currently holds the
   OLD `main.ts` (server), the OLD full-size PNG screenshots, and NO
   `vendor/` or `serve.ts`. Still to upload (replace in place):
   new `main.ts`, new `serve.ts`, `vendor/makefun-game.ts`, and the 4
   resized `.jpg` screenshots (replacing the 4 `.png` ones — the old
   PNGs must be DELETED from `screenshots/`, otherwise the folder
   holds 8 files and fails the 4-max cap). Also update `README.md`.
   Nothing was pushed or uploaded by this fix session.
2. **Screenshots (3–4, real renders)** — DONE locally (see Gate fixes
   above): 4 resized JPEGs in `screenshots/`, all within gate caps.
   They still need to replace the PNGs in the repo (item 1).
3. **vendor/makefun-game.ts** — DONE locally (kit copy, unchanged,
   sha256 verified). Still needs uploading to the repo (item 1).
4. **Submission** — BLOCKED, not submitted. Sando already has a Solana
   wallet (confirmed 2026-12-01 16:10 WIB) — do NOT create a new
   wallet/keypair. Still needed, to be confirmed by the main agent:
   how Sando signs/connects to make.fun (his make.fun account / API key
   `af_...` / keypair file on his side), the kit CLI submit step, and the
   AI-transcript bundle. Never ask Sando for a seed phrase, private key,
   or keypair file contents.
5. **Transcript bundle** — the AI coding-agent transcripts that built this
   game must be bundled with the submission (kit `bundle` command).
   `check` currently FAILS `transcripts_present` without it, and
   authored coverage reads 0% with no transcripts.

## How Sando uploads the files (pick one)

**Option A — GitHub web upload (easiest, no git needed):**
1. Open https://github.com/sandogiovano/survival-game in the browser.
2. Click **Add file → Upload files**.
3. Drag in these files from this folder: `main.ts`, `LICENSE`,
   `README.md`, and the whole `game/` folder (with `index.html` inside).
   (Uploading our `README.md` will replace the repo's current
   one-line README — that is intended.)
4. Leave `screenshots/` and `vendor/` out for now — both are empty
   folders and GitHub web upload cannot upload empty folders anyway.
   Add them later once screenshots exist and the kit file is copied.
5. Click **Commit changes** (commit to `main`).

**Option B — git from his PC:**
```sh
git clone https://github.com/sandogiovano/survival-game.git
cd survival-game
# copy main.ts, LICENSE, README.md, and the game/ folder in here
git add main.ts LICENSE README.md game/
git commit -m "Add Winter Survival game"
git push origin main
```
After either option, the repo root should contain `main.ts`, `LICENSE`,
`README.md`, and `game/index.html`.
