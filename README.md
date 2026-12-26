# Signal Vale

[![make.fun bounty](https://make.fun/badge/best-open-world-game-20261224-0000.svg)](https://make.fun/bounty/best-open-world-game-20261224-0000)

An original open world game built for the make.fun bounty
[Make the best open world game](https://make.fun/bounty/best-open-world-game-20261224-0000).

Cross a 3400x1500 vale on foot or by cart. Follow the dashed route along the
road, cross the river bridge, light five numbered beacons past the Old Mill,
Stone Arch, Lake Town and Watchtower, then reach the east gate.

## Play

Open `game/index.html` in a desktop browser. No network, no build step.

- WASD or arrow keys move, or click to move toward a point
- Mouse aims the lantern cone
- Shift runs
- E enters or exits the cart beside it (the cart is faster)
- M opens or closes the full map; a minimap is always on screen

## Entry harness

`main.ts` (Node 22, standard library only) copies `game/` and `screenshots/`
to the output directory and writes `dossier.json` deterministically.

## Screenshots

Real renders of the game at 1280x480: spawn vista with cart and route,
cart crossing toward the Stone Arch, full map at 3 of 5 beacons, and the
Watchtower run at 4 of 5 beacons.

MIT licensed. All art, names and code are original.
