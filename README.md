# Lantern Bay Kart GP

[![Bounty](https://make.fun/badge/best-kart-racer-game-20261222-1600.svg)](https://make.fun/bounty/best-kart-racer-game-20261222-1600)
[![Rank](https://make.fun/badge/best-kart-racer-game-20261222-1600/irawanjong-commits/lantern-bay-kart-gp/rank.svg)](https://make.fun/bounty/best-kart-racer-game-20261222-1600)
[![Reward](https://make.fun/badge/best-kart-racer-game-20261222-1600/irawanjong-commits/lantern-bay-kart-gp/reward.svg)](https://make.fun/bounty/best-kart-racer-game-20261222-1600)

A kart racer around a lantern-lit coastal circuit at dusk. You start at the
back of an eight-kart grid — Mango, Lagoon, Pandan, Dusk, Ember, Citron and
Harbour are already ahead of you — and fight through three laps of palm-lined
bends, sand aprons and glowing track lanterns to cross the chequered line
first.

![Mid-race at Lantern Bay](screenshots/1-play.jpg)

## How to play

Open `game/index.html` in a desktop browser. It is a single self-contained
file: no build step, no libraries, no network requests, works fully offline.

- **Drive:** Arrow keys or WASD (up = accelerate, down = brake/reverse)
- **Use item:** SPACE
- **Start / race again:** ENTER or click

## The race

- **3 laps, 8 karts.** The HUD shows your lap, position, speed, race timer
  and current item; the minimap tracks the whole field.
- **Countdown lights** hold the grid, then it's a rolling fight for position.
  Karts bump, jostle and spin each other out.
- **Item lanterns** (the glowing `?` boxes) hand out one of three items:
  - **Boost Lantern** — a burst of flame-tailed speed
  - **Tide Shield** — a bubble that absorbs one hit
  - **Oil Slick** — drop it behind you and watch a rival spin
- **Sand is slow.** Cutting across the apron or the island grass bleeds
  speed, so the racing line matters.
- **Finish screen** with your placement and the top five, then race again.

![On the starting grid](screenshots/2-grid.jpg)
![Grabbing an item lantern](screenshots/3-items.jpg)
![Crossing the line first](screenshots/4-finish.jpg)

## Tech

Plain HTML/CSS/JavaScript on a `<canvas>`, all inline in `game/index.html`.
The circuit is a Catmull-Rom spline sampled into a centreline; lap counting,
positions and off-track slowdown all derive from each kart's progress along
it. Rival karts steer toward a lookahead point on the line with individual
skill and lane offsets. A tiny WebAudio synth provides the engine hum and
item chime. `main.ts` (Node 22, standard library only) packages the entry
and writes the make.fun dossier using `vendor/makefun-game.ts`.

## License

MIT — see `LICENSE`.
