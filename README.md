# Walt Disney World Adventure Game

An interactive, choice-driven adventure game built with **p5.js** (and `p5.sound`). Players start at Walt Disney World, choose between two parks, manage a snack inventory, and experience different endings based on their decisions.

## Overview

In this game, you navigate through different park scenarios using keyboard choices:
- **Start Screen:** Choose between **Magic Kingdom** and **Animal Kingdom**.
- **Animal Kingdom:** Find out the park closes in 30 minutes—either head over to **Magic Kingdom** or **Go Home** (Game Over).
- **Magic Kingdom:** Decide whether to pick up a snack (`🍿`) or continue without one, or go home.
- **Activity Choice:** Pick your final adventure of the night:
  - **Fireworks:** Requires a snack first! If you don't have one, you're sent to the **Hunger** screen to get one before watching the fireworks show with animated particles and sound.
  - **Space Mountain:** Outcome depends on your inventory (`hasFood`):
    - **Without a snack:** Fun coaster ride!
    - **With a snack:** Intense roller coaster + eating a snack leads to getting sick (`🤢 YOU THREW UP!`).

## Controls

| Key | Action |
| :--- | :--- |
| `1` | Select first option on the current screen |
| `2` | Select second option on the current screen |
| `3` | Select third option (e.g., Go Home from Magic Kingdom, or return to the castle from Activity Choice) |
| `R` / `r` | Reset game state, clear inventory/particles, stop audio, and return to the start screen |

## Project Structure & Required Assets

Make sure the following image and audio files are placed in your project directory alongside your script:

### Images & GIFs
- `disney.png` — Disney World logo on the start screen
- `disneycastle.webp` — Castle background on the start screen
- `popcorn.webp` — Background image in Magic Kingdom
- `space.gif` — Animation displayed on the Space Mountain screen

### Audio Files
- `fireworks.m4a` — Fireworks show sound effect
- `coaster.m4a` — Space Mountain ride sound effect
- `fail.mp3` — Game over / going home sound effect
- `roar.wav` — Animal Kingdom entrance sound effect
- `blehh.mp3` — Sound effect when riding Space Mountain after getting a snack
