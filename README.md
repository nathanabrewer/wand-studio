# Wand Studio

**Two inches. A 100-foot wall.** How do you take a sketch up the side of a building when your spray head makes a round mark at most two inches wide? We’re testing the pieces of a tracked, single-color mural printer.

**[Open Playground](https://nathanabrewer.github.io/wand-studio/playground.html)** · [Explore Wand Studio](https://nathanabrewer.github.io/wand-studio/) · [Compare pass widths](https://nathanabrewer.github.io/wand-studio/#coverage) · [Try the stencil](https://nathanabrewer.github.io/wand-studio/#try) · [Watch the simulator](https://nathanabrewer.github.io/wand-studio/#comparison)

Start with [a 10 × 8 ft wall and a 2″ round head](https://nathanabrewer.github.io/wand-studio/playground.html?head=round&w=10&h=8&overlap=0), or enter your dimensions in the coverage calculator. Choose a head and overlap, then select **Try this wall**. Playground accepts walls from 1 to 100 ft per side with a maximum aspect ratio of 6∶1.

![Registering three points on a wall with a tracked wand and a single Lighthouse](docs/assets/wall-registration.svg)

We have a working Mac and Vision Pro simulation and [single-station tracking results](guide/software.md#tracking-checks). The one-head bench design still needs paint tests. A building-scale mural is the ambition.

[Compare the mounts over a raised seam](https://nathanabrewer.github.io/wand-studio/playground.html?study=reach) to see what a ball joint can absorb. The simulation uses a six-inch wheelbase and a quarter-inch ridge. These are design assumptions.

## Project notebook

[Open the field guide](https://nathanabrewer.github.io/wand-studio/field-guide.html) · [Compare four simulated sweeps](https://nathanabrewer.github.io/wand-studio/field-guide.html#comparison) · [Download the parts list](docs/data/parts.csv)

| Chapter | What you can explore |
|---|---|
| [Build sheets](guide/build.md) | The 36 parts lines for the first prototype, the paint cup, equipment on hand and open checks |
| [Specifications](guide/specs.md) | Spray modes, mounts, extra head cost, coverage and time for an 8 × 10 ft mural |
| [Software](guide/software.md) | Wand Space on Vision Pro, Wand Studio on Mac, Wand Capture on iPhone and the tracking workflow |
| [Automations](guide/automations.md) | A repeatable hand motion, local and Mac-assisted response times, sweep comparisons and link tests |
| [Ideas](guide/ideas.md) | What to measure next, from one-pass lettering to portable power and alternate media |

## Project status

Wand Space 0.16 paints virtually. Hardware specifications in this guide identify the prototype inventory. Spray patterns, coverage and wall times remain model results until measured against a physical sample. The [blank measurement sheet](docs/data/measurement-sheet.csv) records the observations needed to calibrate the model.

This repository contains the public guide and its website. Application source, device firmware, internal test tooling and purchasing records remain private.
