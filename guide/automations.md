# Automations

When the wand feels slow, is the paint calculation late, or is the hand outside the accepted distance? A repeatable motion lets us change one part of the setup and check both explanations.

## Wave test

In Wand Space 0.16 choose **Paint studio → Wave test → Run all**. Rest your hand. The software supplies the motion. A full comparison takes about 35 seconds plus synchronization. A Vision Pro only run takes about 18 seconds.

Each pass gets a fresh practice card and the same 3.5-second hand trace. A smooth pass turns into fast reversals, a brief tracking loss and loose loops with changing depth and angle. A fixed seed makes the path repeatable. **Replay** keeps it. **New motion** changes it.

| Pass | Mount | Spray |
|---|---|---|
| Current setup | Current manual mount, or freehand for two strings | Current settings |
| Detail | Freehand | Continuous, 10 mm spot |
| Fast | Freehand | Auto, 40 mm spot |
| Pulsed | Freehand | Standard, 20 Hz ceiling |
| Wheels | Four wheels | Continuous, 40 mm spot |

The virtual hand is sampled at 60 Hz. Of 210 ticks, 196 inputs reach the solver, including one lift. Each profile uses the same nozzle bank and relative movement around its own target distance. The order of local and assisted passes alternates.

The two processors start from identical paint state. The test compares their finished pixels and excludes mismatched pairs from the recommendation. If the Mac disconnects, the test reports an incomplete pass and finishes the remaining local work. The practice card stays separate from the mural.

## Reading a result

- **p95 response** is the interval within which 95% of scheduled inputs were applied. At 60 Hz each new input is due after 16.7 ms.
- **Solve** times the paint calculation. **Reply** includes the Mac solver, packing and transport. The full response also includes scheduling and applying the returned changes. The percentiles overlap and should not be added.
- **Blocked inputs** count distance and angle exclusions. They help separate missed geometry from a delayed decision.
- **Filled** is the share of the target painted the right color. **Spill** counts paint outside the target or in the wrong color. Both use the same opacity threshold.
- **Best balance** ranks coverage multiplied by the correctly placed fraction and the on-time fraction. The score favors useful paint delivered on time. It can favor a wider spot even if fine detail matters more for a particular image.

## One-Mac timing check

This development check ran the replay client and the actual Wand Studio service on the **same Mac**. The client used six tips in a repeated red, green and blue layout. The current setup was also Detail, providing a repeat. All five final images matched across 980 paired inputs.

| Setup | Local response | Assisted response | Mac solve | Reply |
|---|---:|---:|---:|---:|
| Current setup | 4.5 ms | 11.1 ms | 0.107 ms | 7.13 ms |
| Detail | 4.4 ms | 13.6 ms | 0.118 ms | 7.99 ms |
| Fast | 6.3 ms | 12.5 ms | 0.373 ms | 7.97 ms |
| Pulsed | 5.4 ms | 12.2 ms | 0.143 ms | 6.95 ms |
| Wheels | 4.3 ms | 11.3 ms | 0.371 ms | 6.76 ms |

All values are p95. The additional messaging cost exceeded the paint calculation in this check. A headset-to-Mac run is needed to judge performance over Wi-Fi. The replay excludes optical hand tracking, immersive rendering and display latency. It cannot predict a physical valve’s response.

## Automatic sweeps

**Compare** paints four clean copies of one image with 1, 3, 5 and 7 nozzles on the same clock. It holds the wall dimensions, spray, placement and motion limits constant. Pause to inspect gaps or finish all four routes to compare cost and time.

[Watch the comparison](../docs/assets/compare-sweeps.mp4) · [See the measured simulation outputs](specs.md)

A separate **Try a sweep** exercise repeats Steady, Quick and Wobbly motion across four test cards. This visual exercise helps choose a mount. Use Wave test to compare processors.

![The four motion exercise cards in Wand Space](../docs/assets/try-sweep.jpg)

## Link and regression tests

The Mac can compare USB serial and UDP echoes with the controller outputs disabled. Record median, p95, p99 and packet loss separately for each path. Repeat with tracking active to check contention. Echo timing covers the message round trip.

The development suite checks reproducible motion, recovery after tracking loss, identical paint checkpoints, timeouts and fallback. The 0.16 development run passed 66 automated tests. Separate checks interrupted an active pass and verified that cancellation and a dropped connection left the original mural alone.

[Explore the apps](software.md) · [See what remains to measure](ideas.md)
