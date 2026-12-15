# Test results — Second Glance

Run 2026-12-15 with Node v24.22.1 and headless Chromium
(Playwright build chromium-1193), game served locally over HTTP.

## Logic tests (Node, importing the game's own modules)

26 checks, 26 passed:

- 4 scenes with 8 / 10 / 12 / 14 differences (44 total)
- every scene's difference ids unique, click spots inside the
  600x450 picture, click radius at least 26px
- closest pair of differences per scene: alpine 91px, glasshouse
  55px, observatory 75px, reef 71px (no ambiguous clicks)
- marking a difference exactly registers `found`; marking it again
  registers `already` with no penalty
- a far click registers `wrong` and costs exactly 5 seconds and
  the combo
- hint picks an unfound difference and the 12-second cooldown
  blocks a second hint
- finding every difference clears the scene with a time bonus and
  stars, unlocks the next scene; timeout fails; retry resets;
  clearing the reef wins the game

## Hand-in program

`MAKEFUN_OUTPUT_DIR=<tmp> node main.ts` writes `game/`
(index.html + 10 modules), `screenshots/` (4 JPEGs) and
`dossier.json` (975,979 bytes, under the cap). A second run into a
fresh directory produced byte-identical output (`diff -r` clean),
as the grader's two runs require.

`vendor/makefun-game.ts` is byte-identical to the kit starter's copy
(`diff` clean). No `http://` or `https://` reference exists anywhere
under `game/`; the page loads only its own modules. Every module
passes `node --check`.

## Screenshots

Real renders of the game in headless Chromium at 1280x800, staged
mid-hunt through the game's `?scene=&found=&time=&score=&hint=`
parameters, mouse parked over the copy panel so the gold loupe is in
frame, converted PNG to JPEG (quality 87) to stay under the
256 KiB cap:

- `1-alpine-hunt.jpg` (cover) — 162,666 bytes, 3 of 8 found, 5 still hiding
- `2-glasshouse-hint.jpg` — 181,298 bytes, 4 of 10 found, hint rings pulsing
- `3-observatory.jpg` — 147,756 bytes, 5 of 12 found
- `4-reef-last-seconds.jpg` — 167,326 bytes, 10 of 14 found, timer red at 0:13

All four were inspected visually: both panels side by side, green
rings with tick badges on found differences in both panels, the
"Still hiding" counter with progress dots, timer bar, score, combo
and scene chips all readable. First pass caught the alpine ducks
standing on the meadow instead of the lake, near-invisible chimney
smoke and blobby fireflies; all three were fixed and re-shot.
