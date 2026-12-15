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

## Hand-guided UV

Could a muralist roll an inkjet head across a panel? [CYCJET already makes a handheld UV marker](https://www.cycjet.com/detail/2602240025) for text and logos up to 36 mm high. Its [industrial example](https://www.cycjet.com/detail/revolutionizing-traditional-screen-printing-cycjet-ch3uv-handheld-inkjet-printer-efficiently-powers-marking-upgrades-for-automotive-leaf-springs) uses an encoder to follow movement and an integrated curing lamp.

The [Ricoh MH5420](https://www.ricoh.com/products/industrial-inkjet-printheads/ricoh-mh5420-mh5440) weighs 155 g on its own. The active strip is **54.1 mm (2.13 inches)** across. Ten feet of travel gives about 1.775 square feet of image before overlap. Covering an eight-foot height takes at least 46 horizontal passes at that width. A complete tool also needs ink delivery, drive electronics, a carriage and a protected curing system.

Our first experiment would use a dry, weighted carriage on a smooth panel. Wheels would set the gap, an encoder would measure travel along a stripe and the Vive tracker would help locate each stripe on the larger image. Repeat a line from both directions, lift the carriage, then check how closely it realigns. Rough brick, wheel slip and uneven joints all complicate the next pass.

For perspective, [wallPen’s E2 manual, page 78](https://service.wallpen.com/downloads/wallPen%20E2%20User%20Manual%202.1.9%20-%20Web.pdf#page=78) describes laser gap control and a typical 6–8 mm distance for that machine. The correct gap depends on the system. UV exposure and uncured ink require professional controls, including shielding. See [HSE guidance on UV printing](https://www.hse.gov.uk/pubns/guidance/p35.pdf).

## A wider spray pass

Our [Paasche A-AUAR-0](https://paascheairbrush.com/products/a-auar-0) has a listed ⅛–2 inch round pattern. The separate [A-AUAF-0](https://paascheairbrush.com/products/a-auaf-0) has a 2–6 inch fan and lists twice the airflow, 2 CFM versus 1 CFM. The [Graco 515](https://www.graco.com/us/en/contractor/product/269515-contractor-flat-tip.html) provides a 10-inch reference from a different, airless system. Neither alternative is in the bench build.

The [pass comparison](https://nathanabrewer.github.io/wand-studio/#coverage) counts the full width of the first stripe. Each additional stripe adds its width multiplied by the fraction left after overlap. [Graco describes 50% overlap](https://www.graco.com/us/en/homeowner/support/magnum-content/spray-techniques.html) for broad spraying. Each material and head needs its own test for even coverage, paint consumption and edge quality.

## What could come later?

| Concept | Next decision |
|---|---|
| Portable power | Measure the complete power budget and carried mass before selecting a battery system |
| Bluetooth | Compare latency variation and packet loss with the existing USB and Wi-Fi tests |
| Grip display | Evaluate the readability of a 128 × 128 grayscale OLED while moving the wand and check how quickly it reflects a missed area |
| Washable sponge art | Compare hand-pressed, captive foam daubers with a virtual stamp in a supervised art exercise |
| Multiple colors | Compare repeated RGB rows with a dedicated black channel on a photo containing shadows |

These are research directions. They add no parts to the [single-head baseline](build.md).

[Explore the automated tests](automations.md)
