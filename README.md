[![make.fun · best-point-and-click-game-20261206-2000](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/Boyoke-Encok/best-point-and-click-game-20261206-2000/rank.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/Boyoke-Encok/best-point-and-click-game-20261206-2000/reward.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)

# The Keeper's Last Light

A complete, original point and click adventure that plays offline in a
desktop browser from its own static files. Built for [make.fun's
best-point-and-click-game-20261206-2000 bounty](https://make.fun/bounty/best-point-and-click-game-20261206-2000).

## The story

Night is falling on the lighthouse cottage and the lamp is dark. Mara, the
young keeper, must light it before the storm swallows the rocks. The brass
key hangs by the door; the lamp oil sleeps in the desk drawer; and the
portrait of Old Tomas — the keeper before her — remembers everything, if you
ask him.

## How to play

Click a hotspot to use it. The cursor turns to a pointer over anything
usable, and a label names it.

- **Brass key** (on the hook by the door) — take it.
- **Desk drawer** — locked until the key opens it; the lamp oil is inside.
- **Portrait of Old Tomas** — talk to him. His advice changes with what
  you have already done; he never repeats himself.
- **Brass lantern** — dry until it has oil. Pour the oil, strike the match,
  and the beam goes out over the sea.

Mara strolls toward whatever you click, and every click answers at once.
`M` mutes the rain, `R` starts over.

## Files

- `game/` — the playable game: `index.html` plus `src/` (config, state,
  audio, dialogue, hotspots, scene, main), plain Canvas 2D and WebAudio
  synth, no libraries, no network requests.
- `main.ts` — the Node 22 entrypoint: copies `game/` and `screenshots/` to
  `/output` and writes `dossier.json` with the kit's `vendor/makefun-game.ts`.
- `screenshots/` — four real renders of the game's own code: the cover
  (both inventory objects in hand, Tomas urging Mara on), the dialogue with
  Tomas, the opening moment, and the lit lamp.

## Tech notes

- Static files only; every script, image and sound is a file under `game/`
  or a `data:` URI. Sounds are synthesized with WebAudio — there are no
  audio files.
- `?shot=cover|dialogue|explore|win` stages a real, reachable game state
  for screenshots; nothing is drawn only for the camera.
- Screenshots are taken at 1280x720 in a headless browser.
