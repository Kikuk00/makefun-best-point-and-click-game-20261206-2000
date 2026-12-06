# The Last Lamp of Gull Rock

[![make.fun · best-point-and-click-game-20261206-2000](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/Kikuk00/makefun-best-point-and-click-game-20261206-2000/rank.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/Kikuk00/makefun-best-point-and-click-game-20261206-2000/reward.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)

A complete original point-and-click game. You are **Mara**, keeper of the lighthouse on Gull
Rock. On a stormy night the great lamp has gone out and a ship is bearing down on the rocks.
Explore the keeper's cottage, talk to **Pip the gull** — who remembers everything you do —
collect the oil can, the flint and the brass key hidden under the rug, unlock the lamp room,
oil the great lamp and strike the spark before the ship arrives.

## How to play

- **Click things to look** — every hotspot answers with a line of story.
- **Click an inventory item, then a place, to use it** — oil on the lamp, key on the door,
  flint on the lamp. Wrong combinations get a witty refusal, never a dead end.
- **Esc** closes a line of dialogue. **Tab** cycles the hotspots.
- The ship creeps closer while you work, but it never sinks the run — it holds off the rocks
  until you light the lamp. Win state: the lamp lit, the ship turning away, "The light is back".

## The game

- Painted canvas scene: the cottage interior (wooden beams, rug, shelf, drawer, stove, window
  onto the storm sea) and the lamp room with its great Fresnel lens.
- Mara the keeper, readable by silhouette — dark coat, red scarf — and Pip the gull on the
  windowsill, whose lines change after you take the oil, find the key, and unlock the door.
- Inventory strip with usable objects, hover tooltips, a cursor that answers back, and a
  ship-progress meter for tension.
- All art drawn in canvas code — no copied assets, no network requests, no audio. Pure
  static files under `game/`, playable offline in desktop Chrome.

## Screenshots

Real renders of the game's own code, staged deterministically with `?shot=start|play|puzzle|win`:

1. `1-start.jpg` — the cottage, Mara, Pip talking, oil and flint in the pocket.
2. `2-play.jpg` — mid-game, brass key found, Pip remembering.
3. `3-puzzle.jpg` — the lamp room, the lamp oiled, flint armed.
4. `4-win.jpg` — the lamp lit, the ship safe, "The light is back".

## Run it

Serve `game/` with any static server (for example `python3 -m http.server 8080 --directory game`)
and open `http://localhost:8080`. Build the entry's hand-in with
`mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts`.

## License

MIT — see `LICENSE`.
