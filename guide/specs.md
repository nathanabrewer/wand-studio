# Specifications

A nozzle’s fluid opening, the paint spot on the wall and the distance between dots are three different measurements. The simulator lets us vary the latter two before we have the first physical paint samples.

## Spray presets

| Preset | Aim distance | Accepted gap | Nominal spot | Pulse limit | Tilt limit |
|---|---:|---:|---:|---:|---:|
| Detail | 15 cm | 12–18 cm | 10 mm | 16 Hz | 18° |
| Standard | 20 cm | 15–25 cm | 20 mm | 20 Hz | 25° |
| Fast | 20 cm | 15–25 cm | 40 mm | 24 Hz | 25° |
| Fill | 25 cm | 19–31 cm | 35 mm | 18 Hz | 25° |

These are simulator inputs. A physical spot depends on the nozzle, material, flow and distance. The response of the complete paint path remains unmeasured.

**Pulsed** spaces separate bursts. **Continuous** keeps virtual flow over unpainted targets of the selected color. **Auto** streams inside solid areas and uses pulses near edges. Each tip evaluates the target independently. The simulated range is 4–60 Hz. A fast valve alone cannot establish the usable print rate.

## Three ways to move

- **Freehand** follows the tracked hand. Distance, tilt and speed can change together.
- **Four wheels** keeps a constant gap and squares the nozzle to the wall. The hand still sets the path across the surface.
- **Two strings** models a carriage suspended between two upper anchor points. Its route includes turns, travel over blank areas and reel speed limits.

![Two-string model suspended from two points above the sample mural](../docs/assets/two-string.jpg)

## What changes with more nozzles?

The comparison below uses a single teal pass on a 1.2 × 0.8 m wall. The mountain image fills 88% of the frame. Each run uses Detail, Continuous, Four wheels, a 15 cm gap and parallel nozzles at 65 mm spacing.

| Nozzles | Model time | Speedup | Covered | Added parts | With extra cups |
|---:|---:|---:|---:|---:|---:|
| 1 | 5 min 56 s | 1.00× | 100.0% | $0 | $0 |
| 3 | 2 min 07 s | 2.80× | 98.2% | $510 | $542.50 |
| 5 | 1 min 33 s | 3.84× | 98.2% | $1,020 | $1,085.00 |
| 7 | 1 min 15 s | 4.76× | 98.2% | $1,530 | $1,627.50 |

![Four completed simulated sweeps and their timing panels](../docs/assets/compare-final.jpg)

The seven-head pass saves 4 min 41 s and leaves 1.8% of the target below the model’s coverage threshold. More heads can miss thin details between tracks. Coverage says how much of the target reached the opacity threshold. It cannot establish film thickness or uniformity.

The estimate adds $185 per head, $70 per valve and optionally $16.25 per cup beyond the first. It excludes mounts, plumbing, control channels, integration and any added air capacity.

## Parallel and converging arrays

The model accepts 1–16 heads and up to eight colors. A parallel bar keeps a fixed spacing. When tips 65 mm apart aim at a common point 20 cm away, their projected spacing becomes 16.25 mm at 15 cm, falls to zero at 20 cm, then returns to 16.25 mm in reverse order at 25 cm. A converging bar trades width for overlap.

## Timing an 8 × 10 ft mural

This portrait study models a single black coat using a two-string carriage. The mountains use a centered fill crop. A solid rectangle gives a second workload. Times are hours, minutes and seconds and exclude setup, refills and cleanup.

| Pulse limit | Mountains 20 mm | Solid 20 mm | Mountains 40 mm | Solid 40 mm |
|---:|---:|---:|---:|---:|
| 5 Hz | 2:20:25 | 4:08:42 | 0:40:17 | 1:02:51 |
| 10 Hz | 1:15:01 | 2:05:18 | 0:23:33 | 0:32:18 |
| 15 Hz | 0:53:34 | 1:24:26 | 0:18:45 | 0:23:36 |
| 20 Hz | 0:43:01 | 1:04:10 | 0:18:00 | 0:22:15 |
| 24 Hz | 0:37:51 | 0:54:08 | 0:18:00 | 0:22:15 |
| 30 Hz | 0:33:46 | 0:46:45 | 0:18:00 | 0:22:15 |
| 40 Hz | 0:32:19 | 0:44:04 | 0:18:00 | 0:22:15 |
| 60 Hz | 0:32:18 | 0:44:04 | 0:18:00 | 0:22:15 |

At 40 mm, the model reaches a motion limit around 20 Hz. A higher pulse ceiling cannot shorten that route. Increasing the playback speed only shortens the time spent watching.

[See the build sheets](build.md) · [Explore the experiments](ideas.md)
