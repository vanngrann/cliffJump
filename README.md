# Doodle Cliff Dive

A hand-drawn, notebook-doodle style cliff diving game for the browser. No build step and no dependencies: just open `index.html`.

## How to play

1. Click **DIVE**, then pick a male or female diver.
2. A card shows the dive: number of spins, entry (feet first or head first), spin direction, and the score you need to pass.
3. **Hold SPACE** (or tap and hold on mobile) to jump and tuck. The longer you hold, the faster you spin.
4. **Let go** to stretch out. The spin keeps going for a moment, then slows down.
5. Hit the water stretched out at the right angle. Four judges score you from 1 to 10.
6. Reach the pass score to move up to a taller cliff. You get **3 tries** per height, then it's game over.
7. A perfect 40 earns a **+10 bonus**.

Keys: `Space` to dive/spin/continue, `← →` to pick a diver, `R` to restart.

## Project structure

```
doodle-cliff-dive/
├── index.html        Page shell: loads fonts, stylesheet and scripts
├── css/
│   └── style.css     Full-screen canvas and page styles
└── js/               Plain scripts, loaded in this order:
    ├── config.js     Canvas setup, sizing, colours, fonts
    ├── doodle.js     Hand-drawn helpers (wobbly lines, circles, text, paper cards)
    ├── figure.js     Stick-figure poses and drawing (incl. long hair)
    ├── levels.js     Cliff heights, spin cards, pass scores, cliff shapes
    ├── state.js      Tuning constants, game state, dive setup, judging/scoring
    ├── update.js     Physics, spin momentum, camera
    ├── render.js     Scene, dive card, sticky note, judges, menus, game over
    ├── input.js      Keyboard, mouse/touch, menu handling
    └── main.js       Animation loop (starts the game)
```

The scripts share global variables, so keep the load order in `index.html`.

## Tuning

Most gameplay knobs are constants at the top of `js/state.js`:

| Constant | What it does |
|---|---|
| `TRIES` | Tries per cliff height (3) |
| `PERFECT_BONUS` | Bonus points for a perfect 40 (10) |
| `SPIN_START` / `SPIN_ACCEL` / `SPIN_MAX` | Spin speed while holding (rev/s), how fast it builds, the cap |
| `SPIN_COAST` | How quickly the spin fades after letting go (lower = longer coast) |
| `OPEN_W` | Leftover spin speed when fully stretched out |
| `KICK_X` / `KICK_Y` / `KICK_DIST` | Jump-off speed and how far out before dropping straight down |

Cliff heights and spin cards are in `js/levels.js` (`heightOf`, `spinPool`, `needOf`, `makeCard`).

## Running

Open `index.html` in any modern browser, or serve the folder (for example `npx serve .` or `python3 -m http.server`). Handwriting fonts load from Google Fonts. Offline, it falls back to a system font.
"# cliffJump" 
