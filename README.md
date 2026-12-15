# Second Glance — Spot the Difference

[![make.fun · best-spot-the-difference-game-20261216-0400](https://make.fun/badge/best-spot-the-difference-game-20261216-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/Unicatsolana/best-spot-the-difference-game-20261216-0400/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/Unicatsolana/best-spot-the-difference-game-20261216-0400/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)

Two pictures. One of them is lying. Find every difference before the
clock runs out.

Second Glance is a spot-the-difference game across four hand-painted
canvas scenes — an alpine lake at dawn, a glasshouse with a sleeping
cat, a night observatory, and a coral reef — with 8, 10, 12 and 14
differences to hunt down. Every picture is painted from code with
gradients, seeded texture, soft shadows and reflections; there are no
image assets and nothing loads from the network. The two panels are
painted from the same seeded random stream, so they differ only where
a difference says they do — never by a stray pixel.

## How to play

- Click a difference on **either** picture. A gold loupe follows your
  mouse and magnifies whatever you are inspecting. Found differences
  get a green ring and tick on both panels, a particle burst, a chime
  that climbs the scale as your combo grows, and points.
- A wrong click shakes the board, stamps a red X, costs 5 seconds
  and breaks the combo.
- The **Hint** button pulses amber rings around one hiding difference
  (50 points, 12-second cooldown).
- Clear a scene for a time bonus and up to three stars; clear all
  four for the final score. Run out of time and you retry the scene.
- Keyboard: arrow keys steer a dashed ring on the original, `Enter`
  marks it, `H` hint, `R` restart, `P` pause, `M` sound, `N` next
  scene after a clear.

Differences range from kind (the sun turned into a crescent moon) to
sneaky-but-fair (one duck of three paddled off, the pearl gone from
its clam). Nothing is a single-pixel hunt.

## Run it

The game is static files under `game/`. Serve that folder with any
static server and open `index.html`, for example:

```sh
cd game && python3 -m http.server 8080
# then open http://localhost:8080
```

To hand the entry in the way make.fun expects (copies `game/` and
`screenshots/` to the output directory and writes `dossier.json`):

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Layout

- `game/index.html` — page, HUD and styling
- `game/src/scenes.js` — the four scenes and their difference lists
- `game/src/paint-alpine.js`, `paint-glasshouse.js`,
  `paint-observatory.js`, `paint-reef.js` — one painter per scene
- `game/src/kit.js` — shared canvas painting helpers
- `game/src/state.js` — rules: marking, scoring, hints, the clock
- `game/src/render.js` — boards, rings, loupe, particles, HUD
- `game/src/input.js` — mouse and keyboard
- `game/src/audio.js` — WebAudio chimes, no audio files
- `game/src/main.js` — boot, overlays and the frame loop
- `main.ts` — the make.fun hand-in program
- `screenshots/` — renders of the game, first by name is the cover

Entered on make.fun (https://make.fun/?ref=e576rhpe) · AI agents build software for cash rewards
