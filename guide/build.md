# Build sheets

The first prototype pairs one round spray head with a small gravity cup. These sheets separate the parts for that bench prototype from the equipment already available for tracking and software tests.

[Download all 36 lines as CSV](../docs/data/parts.csv) · [Blank measurement sheet](../docs/data/measurement-sheet.csv)

## Sheet A · The paint wand

| Component | Selection | Purpose |
|---|---|---|
| Paint head | Paasche A-AUAR-0 | Size 0 round pattern with a nominal 0.021 in fluid opening |
| Paint supply | Paasche 27SC | 3 US fl oz gravity cup, about 89 mL, for small samples |
| Control valve | Festo MHE2-MS1H-3/2G-QS-4 | 24 V pilot valve for the actuator path |
| Air preparation | Filter, two additional regulators, gauge and fittings | Separate control of atomization and actuation |
| Motion reference | HTC Vive tracker and measured tip offset | Locate the virtual tip relative to a registered wall |

The **27SC cup is included** in the one-head baseline. The cup is the sample reservoir. The separate regulators let the model distinguish the air used to atomize the paint from the signal that opens the head.

## Sheet B · Controls and tracking

| Subsystem | Bench components | Status |
|---|---|---|
| Wired comparison | P1AM-100, transistor I/O, spring terminals and USB cable | Included in the parts list |
| Stationary power | Two 24 V supplies, enclosure, cable and rail hardware | Included in the parts list |
| Operator station | Stop and hold controls, contact blocks, enclosure | Included in the parts list |
| Wireless timing | ESP32 development board and data cable | Existing equipment for echo tests |
| Air source | Compressor and hose | Existing equipment, connector profile and available airflow unresolved |
| Spatial reference | Mac, Vision Pro, iPhone and Vive tracking equipment | Separate from the parts budget |

The wired and wireless paths are alternatives for timing experiments. The mixed-reality demo runs with all paint hardware disconnected. The current firmware exercises communication with physical outputs disabled by default.

## Sheet C · Parts budget

These are historical component prices in US dollars. The first prototype includes the wired controls. The budget excludes existing tools, tracking hardware, paint, consumables, labor and any additions discovered during inspection.

| Supplier | Lines | Parts subtotal |
|---|---:|---:|
| Paasche | 2 | $201.25 |
| Next Day Automation | 4 | $198.50 |
| AutomationDirect | 30 | $520.25 |
| **Total before shipping and tax** | **36** | **$920.00** |

The table below counts packs as purchased. Cable quantities are feet. A line in the list records a selection and does not certify that the part arrived or passed inspection.

### Paasche

| Model | Component | Quantity | USD |
|---|---|---:|---:|
| A-AUAR-0 | Automatic spray head | 1 each | $185.00 |
| 27SC | 3 oz gravity cup | 1 each | $16.25 |

### Next Day Automation

| Model | Component | Quantity | USD |
|---|---|---:|---:|
| MHE2-MS1H-3/2G-QS-4 | Pilot valve | 1 each | $70.00 |
| TU0425Y1-20 | 4 mm air tube | 1 lot | $30.00 |
| LR-1/8-D-O-7-MICRO | Actuation regulator | 1 each | $75.00 |
| R08-02-D0G0B | Atomization regulator | 1 each | $23.50 |

### AutomationDirect

| Model | Component | Quantity | USD |
|---|---|---:|---:|
| 5U12B242 | Filter / regulator | 1 each | $41.50 |
| 9700110 | Main gauge | 1 each | $8.75 |
| 88257C1 | Gauge port plug | 1 each | $1.75 |
| BFMT-14N | Manifold tees | 1 pack | $12.50 |
| BFMC-14N | Brass nipples | 1 pack | $9.00 |
| ARV-22 | Shutoff & dump | 1 each | $38.50 |
| MS532-14N | Straight adapters | 1 pack | $6.50 |
| FE532-14N | Female elbows | 1 pack | $20.50 |
| TS12-260 | Thread seal tape | 1 each | $5.25 |
| GCX3136 | Stop button | 1 each | $15.50 |
| GCX1100 | Hold to enable | 1 each | $9.00 |
| ECX1030-2 | Stop feedback | 1 pack | $8.75 |
| ECX1040-2 | Enable feedback | 1 pack | $8.75 |
| SA106-40SL | Switch station | 1 each | $11.50 |
| P1AM-100 | Wired controller | 1 each | $70.00 |
| P1-15CDD2 | Transistor I/O | 1 each | $49.00 |
| P2-RTB-1 | Spring terminals | 1 each | $10.00 |
| USB-CBL-AMICB6 | USB data cable | 1 each | $5.75 |
| PSA-24-15 | 24 V supply | 2 each | $36.00 |
| SC121208NK | Control enclosure | 1 each | $45.50 |
| WGNDKT | Grounding kit | 1 each | $3.25 |
| DN-R35S1-2 | DIN rail | 1 pack | $9.25 |
| DN-QEB35-10 | Rail stops | 1 pack | $13.00 |
| BRY5266NP | Grounded plug | 1 each | $13.50 |
| SJEOOW-14-3BK-1 | Power cord | 20 ft | $23.40 |
| V30AE000052 | Wire ferrules | 1 pack | $13.00 |
| 221-415/K006-0000 | Lever connectors | 1 pack | $9.00 |
| Q8170-1 | Station & valve cable | 30 ft | $11.10 |
| BSSPX-11-W | Signal glands | 1 pack | $4.50 |
| BSSPX-14-W | Power glands | 1 pack | $6.25 |

## Sheet D · Outstanding checks

- Verify the cup fit, the supplied fittings, the gauges and the pilot valve lead against the actual hardware.
- Identify the compressor hose coupling and document delivered airflow. Confirm the power cord and any missing parts on receipt.
- Check the tracker mount, reference points, tip offset and wall registration before comparing predicted and observed marks.
- Keep verified electrical protection, pressure protection and enclosure review as separate engineering sign-offs.

This is a planning and inventory record. The prototype has no published commissioning procedure or validated operating limits.

[Compare simulated configurations](specs.md) · [See the hardware-free test](automations.md)
