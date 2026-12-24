<img src="assets/g0_logo.png" alt="g0, say g null" width="320">

# g0 Hex Race

**An anti-gravity racing board game for 2 to 6 players.** A [madsomeness](https://madsomeness.de) game.

You fly a Null-Frame. In each step, you lay a tile and put your frame on it. If a rival was there before you, you follow their line or you cross it. The track comes from a deck of cards, and nobody knows when the finish comes.

There are no dice rolls, no weapons and no damage. There is only speed, curves, rivals and the load on your pilot.

![Section Cards](tracks/section-cards.png)

## How it works

- **Vector.** Select your speed in secret. It is the number of steps that you must make.
- **One step.** Lay a tile. Put your frame on it. The leader is first, then the other pilots in race order.
- **Follow.** The tile below shows the same line. A curve costs a maximum of 1 G.
- **Cross.** The tile below shows a different line. You cut through the Null Field of your rival. It gives you more G, but it throws you forward. This is a Ride. It does not use your counter.
- **Push.** If a frame is in your way, push it.
- **Slipstream.** If you had a Ride in this round, you can fly past the frame in front of you for 1 G.
- **Boost.** One more step, and it turns your nose toward its arrow.
- **Coast.** Switch off your drive and tell all pilots. You fly only straight. At the end of the round, your G goes to 0 and your Vector goes down by 1. If a collision puts your G above your Vector, you lose the Coast and keep your G.
- **Greyout.** From 7 G to 9 G, you cannot increase your Vector.
- **Blackout.** Above 9 G, your frame is a Dead Stick until the end of the next round. It flies straight ahead and bounces off the Walls.
- **Red Mist.** At V6, remove the limiter: six more steps straight ahead, from Mach 1 to almost Mach 3. After that, no one steers your frame until the race ends. It flies five steps in each round and bounces off the Walls.
- **The track.** Usually two sections are on the table. A new section comes when the last pilot leaves the rear section. If a pilot reaches the end first, the pilots in the rear section get a tow.
- **The deck.** Shuffle the Section Cards and make five stacks. Two of them are your track.
- **The finish.** The FINISH card is in the second stack. When it comes, there is one last round.
- **Action Cards.** Each pilot has one random card from a sponsor and one Unbranded card. A sponsor draft is optional. The six sponsors are Asmus Sprenger SE, Cheonha Group, Placid 老二, Mektoub Assurances, Sarab Energy and Haraka Freight.
- **Boosters.** After a race, open a booster with a new special tile or a new action for all pilots.

## Contents

| Path | Contents |
|:---|:---|
| [`g0_hex-race.md`](g0_hex-race.md) | The full rulebook with a quick reference. This file is the authority for all rules. |
| [`boosters.md`](boosters.md) | The rules cards of the boosters. This file contains spoilers. |
| [`tracks`](tracks/) | The [track deck](tracks/track-deck.pdf) to print, its source `deck.typ` and an overview of all cards |
| [`print`](print/) | STL files |
| [`site`](site/) | The website for g0.madsomeness.de. |
| [`assets`](assets/) | Logo |

## Status

g0 Hex Race is a playtest draft. The core rules were tuned mostly by goldfishing; very few have raced it at a table yet. The printable parts have only been printed by me. Part 10 of the rulebook shows the open points.

| Component | Status |
|:---|:---|
| Frame, straight tile, curve tile | STL files are complete. |
| Cluster with 19 hexes, start tile, Wall, Boost, Drag, Charge Pad, Power-up | STL files are new. No test print. |
| Track deck with card backs | PDF is complete. No test print. |
| Order track, order markers, Action Cards | Not started |
| Boosters | Rules are a draft. No STL files. |
| Rulebook as a PDF | Follows after the first playtest |

## What to print

![Two clusters with tiles, start tiles, frames and Walls](print/set-19_preview.png)

| File | Component | Quantity |
|:---|:---|:---|
| `g0-hex_frame.stl` | Frame | 1 for each pilot |
| `g0-hex_straight.stl` | Straight tile | 8 for each pilot |
| `g0-hex_curve.stl` | Curve tile | 3 for each pilot |
| `g0-hex_start.stl` | Start tile with the silhouette of a Null-Frame | 1 for each pilot |
| `g0-hex_cluster-19.stl` | Cluster | 12 |
| `g0-hex_wall.stl` | Wall token | 10 |
| `g0-hex_boost.stl` | Boost token | 3 |
| `g0-hex_drag.stl` | Drag token | 3 |
| `g0-hex_charge-pad.stl` | Charge Pad token | 3 |
| `g0-hex_power-up.stl` | Power-up token, optional | 2 |

A cluster is 160 x 142 mm and uses approximately 15 cm³ of plastic. It fits on a printer with a 180 x 180 mm plate, for example the Bambu Lab A1 mini. Print one cluster at a time.

You do not need the old files `g0-hex_section.stl` (7 hexes) and `g0-hex_gate-post.stl`. The old plate does not fit on the new cluster.

**Dice.** You also need three dice for each pilot: two with six sides for the Vector and the steps, and one with ten sides (0 to 9) for the G.

1. Print two clusters, two tiles and one frame.
2. Make sure that they fit.
3. Print all other parts.

Print all parts flat and without supports. Print the frame and the tiles of each pilot in one color.

**Colors.** Print the clusters in a neutral color, for example gray. Keep the bright colors for the pilots. Then you can read the lines easily.

**Tokens.** Boost, Drag, Charge Pad and Power-up have the same foot and rim as a tile. Tiles go on top of them. Print them in colors that no pilot uses.

**Sockets.** The small holes at the corners of the hexes have no function in the rules now. They stay for later parts, for example gates or barriers.

**Black lines.** Print the first 0.8 mm of tiles, start tiles and tokens in black. Then change to the main color. The line, the silhouette or the symbol stays black.

**The system.** The parts use the principle of [Gridfinity](https://gridfinity.xyz) by Zack Freedman: a tapered foot goes into an open grid. The rim of each tile has the same shape as the grid. The tiles are 30 mm wide on a 30.5 mm grid. Thus they do not fit on Gridfinity plates.

**Cards.** Print [`tracks/track-deck.pdf`](tracks/track-deck.pdf) on A4: 100 %, on two sides, turn on the long edge. The three sheets give 27 cards of 63 x 88 mm. They fit in standard card sleeves.

## Track deck

The cards come from `tracks/deck.typ`, a [Typst](https://typst.app) file with all sections as data. After you change it, install the Python packages `typst`, `fonttools` and `brotli`. Then run `python tracks/build.py`. The script makes the PDF, the overview and the pictures for the website. After that, run `python site/build.py`.

## Website

The files in `site` are static. Open `site/index.html` in a browser.

The start page shows one round, step by step. Select a label on the board to open a bubble. The bubble explains the event and shows the G. The moves and the texts are in `site/round.js`. The G in the bubbles comes from the moves. If you change a rule, also change the texts and the calculation in this file.

"Try the load" on the same page shows how curves change your G.

`site/sitemap.xml` and `site/robots.txt` use the address https://g0.madsomeness.de. When you publish a new version, change the date in `sitemap.xml`.

The page `site/rules.html` comes from the rulebook. After you change `g0_hex-race.md`, install the Python package `markdown`. Then run `python site/build.py`. The script also copies the STL files and the track deck for the download links.

## Fonts

The website and the track deck use the same fonts as the digital version of g0.

| Font | Use |
|:---|:---|
| Orbitron, weight 800 | Headlines, buttons, names and large numbers |
| 3270 | Small labels, table heads and notes |
| Karrik | Text |
| Inter Display Black | Bold words in the text |
| Noto Sans SC Black | Only the two characters in the name of the sponsor Placid 老二 |
| Résistance | Not in use. For headlines in Résistance, change `--head` in `site/style.css`. |

The font files are in `site/assets`. `Resistance-g0.woff2` is a changed version: it has a new semicolon. `NotoSansSC-Placid.woff2` contains only two characters. If you change the name of this sponsor, make a new file.

Orbitron, Karrik, Inter Display, Noto Sans SC and Résistance have the SIL Open Font License 1.1. The license of 3270 is in `site/assets/3270-LICENSE.txt`.
