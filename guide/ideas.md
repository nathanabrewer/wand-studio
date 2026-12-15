# Ideas and experiments

The next step is to bring observations from the first physical samples back into the simulator. Each study below has a question and an outcome that could change the design.

## How wide is a real mark?

The Detail preset assumes a 10 mm spot. Record the central stripe and the outer fringe at 12, 15 and 18 cm for the same material and surface. Keep these widths separate so a few distant droplets do not set the entire footprint. The simulator accepts three observed widths and interpolates between them.

[Download the blank measurement sheet](../docs/data/measurement-sheet.csv)

## Can a name fit into one pass?

A parallel bar can assign one tip to each row of a dot-matrix alphabet. Compare a seven-row name drawn in a single pass against a one-tip route. Measure letter height, legibility, missed rows and the cost of the extra heads. An adjustable bar could trade height for tighter line spacing.

![Simulated parallel nozzle bar in front of the practice wall](../docs/assets/nozzle-rail.jpg)

## Which motion helps an unsteady hand?

Replay the same irregular path using freehand and four wheels. Compare the number of distance and angle exclusions, spill and filled area. Repeat with a new motion seed. A consistent improvement across seeds is stronger evidence than a good result on one pass.

## Is the Mac useful in mixed reality?

Repeat the six-tip RGB comparison across two devices. Record the headset model, network conditions, timing percentiles, pending queue and pixel agreement. Follow the replay with a live hand pass to isolate tracking and texture delay. A faster solver helps only if the results arrive soon enough.

## What could come later?

| Concept | Next decision |
|---|---|
| Portable power | Measure the complete power budget and carried mass before selecting a battery system |
| Bluetooth | Compare latency variation and packet loss with the existing USB and Wi-Fi tests |
| UV inkjet | Study surface compatibility, the required gap, curing and total system cost with a specialist |
| Washable sponge art | Compare hand-pressed, captive foam daubers with a virtual stamp in a supervised art exercise |
| Multiple colors | Compare repeated RGB rows with a dedicated black channel on a photo containing shadows |

These are research directions. They add no parts to the [single-head baseline](build.md).

[Explore the automated tests](automations.md)
