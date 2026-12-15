# Software

Three apps share the work of finding a surface, fitting artwork to it and rehearsing a paint pass. Wand Space can run the entire virtual session on Vision Pro. A nearby Mac can take over the paint calculation.

## Wand Space · Vision Pro

1. **Find a wall.** Select a detected vertical surface or open a floating practice wall. For a custom rehearsal, set the wall width and height before placing the image.
2. **Place the artwork.** Use Photos, Files or the mountain sample. Drag to position the image, adjust its scale and choose a single color or a palette.
3. **Choose a tool.** Try a freehand wand first. Switch to four wheels to remove variation in distance and tilt. Two strings plans an automatic pass.
4. **Save and hide.** Hide the stencil and move a relaxed hand across the wall. The virtual wand follows the hand, checks the gap and paints matching areas. The preview shows the nozzle width and distance band.
5. **Inspect the result.** Show the stencil to reveal missed details. Clear the virtual coat to repeat the pass. The separate guided demo explains the workflow with narration.

![Six individually assigned nozzle positions on the Vision Pro color setup screen](../docs/assets/color-heads.jpg)

**A first color exercise.** Choose six tips and repeat red, green and blue twice. Each image pixel is mapped to a loaded paint. Near-white areas stay bare. Each nozzle visits its own target color, so the planner may need additional passes. In the 1.2 × 0.8 m mountain study, the first simulated color pass took 3 min 19 s and filled 96.0% of the target.

![Completed six-tip RGB mountain study in Wand Space](../docs/assets/color-sweep.jpg)

## Wand Studio · Mac

For a quick rehearsal without a headset, open **Floating canvas**. Move a Vive tracker to see the virtual wand in 3D. Hold it upright where you want the center of the mural, press **C** and sweep across the virtual wall.

Import a building model in OBJ format and choose the face to paint. Place the artwork and check the projected wand with a mouse or Vive tracker. Three matching wall points register the tracker frame. A known offset locates the nozzle relative to the tracker. Check the center and each corner before trusting the overlay.

## Tracking checks

We used one Gen 2 Lighthouse base station and one Vive tracker. The native reader on a Mac with an Apple M1 Max recorded how often position and orientation updates arrived. In both moving trials, 95% of the gaps between updates were 10 ms or shorter. The time from hand movement to a visible mark still needs a separate test.

| Trial | Duration | Updates | Mean rate | p95 gap | Longest gap |
|---|---:|---:|---:|---:|---:|
| Moving 1 | 53.84 s | 11,371 | 211.2 Hz | 10.0 ms | 19.9 ms |
| Moving 2 | 42.60 s | 9,043 | 212.2 Hz | 9.9 ms | 25.9 ms |
| At rest | 16.07 s | 3,474 | 216.1 Hz | 9.9 ms | 17.6 ms |

At rest, 95% of positions fell within 0.49 mm of the median position. The largest deviation was 3.46 mm. We had no independent reference for the moving trials, so accuracy in motion remains unknown. A repeatable test would slide the tracker along a straight guide between two stops a known distance apart, then return it to the start. Repeating at several speeds would reveal distance errors, sideways drift and how closely each return matches the starting point.

## Mac Assist

For **Mac Assist**, start sharing in Wand Studio and select the paired Mac from the headset. The Mac receives a raster stencil and settings, then processes virtual tip motion or sweep steps. It returns paint changes and updated simulation state. Hand tracking and rendering stay on Vision Pro.

| Indicator | What it tells you |
|---|---|
| Vision Pro | The headset calculates the virtual paint |
| Mac ready | Connected and waiting for work |
| Syncing Mac | Preparing a new layout or pass |
| Mac live | A returned simulation update was applied within the last 550 ms |
| Local · link lost | The headset has taken over the live session |

The live readout separates the age of the applied pose, the solver’s work and the wait for an updated paint texture. A low solve time can coexist with a late visible mark.

## Wand Capture · iPhone

Use the phone to measure a rectangular patch on a detected wall. Mark the lower left, lower right and upper left corners, in that order. The Mac can receive the dimensions and return a placement preview. The same dimensions can be shared from the headset. Register the tracker independently because dimensions alone do not locate a surface in tracker coordinates.

## What runs on the hardware?

The current controller exercises time communication over USB serial or Wi-Fi UDP. The phone and headset share measurements, artwork previews or virtual paint requests. The firmware’s physical outputs remain disabled by default. The virtual wand switch controls the simulation.

The applications are private development builds. Screenshots show simulator sessions from several iterations, so an older control layout can appear in a recording.

[Run through the automated tests](automations.md) · [Read the specifications](specs.md)
