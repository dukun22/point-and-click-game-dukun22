# Misteri Pasar Malam — 13 scenes, 104 hotspots, 23 items, 31 dialogues, 8 puzzles, 2 endings

![make.fun bounty](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)
![rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/dukun22/point-and-click-game-dukun22/rank.svg)
![reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/dukun22/point-and-click-game-dukun22/reward.svg)

Entry for the [make.fun best point and click game bounty](https://make.fun/bounty/best-point-and-click-game-20261206-2000).

A complete point-and-click adventure set at a travelling Indonesian night
market (pasar malam). You are Sari, a young detective whose grandfather's
heirloom keris, the Keris Naga Api, was stolen from its display case at dusk.
The market packs up at dawn: interview the stall keepers, follow the red
thread, win the balloon-dart booth, ride the bianglala ferris wheel, read the
fortune teller's cards, crack the mirror room of the haunted house, open the
magician's caravan, and decide the thief's fate on the grand finale stage.

## What is inside

- **13 painted scenes**, all drawn in code on canvas: market gate, food-stall
  row, game booths, carousel, ferris wheel, fortune-teller tent (outside and
  in), haunted house and its mirror room, backstage caravans, inside the
  magician's caravan, river dock, and the grand finale stage. Animated
  bianglala and carousel, swaying lanterns, string lights, steam, fireflies,
  river shimmer and sweeping stage spotlights.
- **104 interactive hotspots** with look / use / talk responses and a smart
  cursor that names what a click will do; hold Space to highlight every
  hotspot with its label.
- **23 inventory items** with examine text and combination puzzles
  (flashlight + batteries, rope + boat hook, and more).
- **31 dialogue conversations** with 10 characters, branching topics and a
  deduction sequence; click to skip a line, hold Ctrl to fast-forward.
- **8 puzzles**: an item-trade chain, a balloon-dart timing game, a ferris
  wheel stop-timing rescue, a dialogue deduction, a mirror-and-lamplight
  room, a four-digit caravan padlock, a shadow-puppet ordering puzzle, and a
  river retrieval — then a finale choice with **2 endings** plus epilogues.
- **5 chapters** with a quest journal that tracks objectives and clues,
  tiered hints, save / load (localStorage), title screen, how-to-play and
  credits.
- **Synthesised sound**: a gamelan-flavoured pentatonic music loop, crowd
  murmur, crickets and effects, all generated with WebAudio — no audio files.
- Keyboard and mouse, desktop Chrome, fully offline static files.

## Run

Serve the game folder with any static server, or use the bundled one:

```sh
node serve.ts        # then open http://localhost:8080
```

Hand the entry in (copies `game/` and `screenshots/` to the output directory
and writes `dossier.json`):

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

Screenshots are real renders of the game staged through `game/index.html?shot=cover|booths|tent|stage`
(see `shots.json`).
