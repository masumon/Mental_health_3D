# Design system

> **From 26 December 2026 the look, layout and sizes are in [new-look.md](new-look.md); what it does not say is in [ui-plan.md](ui-plan.md).** Where sizes, places or words differ, those pages are right, in that order; the reasons and sources here still hold.

**Feeling.** A quiet place that is not in a hurry. Nothing blinks, shouts, counts or rewards.

Where each thing goes and why: [ux-psychology](ux-psychology.md). What changes for a person who cannot read, a child, an older person, a helper: [design for everyone](design-for-everyone.md). This page holds the values.

## Colour

| Token | Dawn | Dusk | Night | For |
|---|---|---|---|---|
| `--bg` | `#eef2eb` | `#2b2839` | `#14232b` | page |
| `--surface` | `#fafbf6` | `#373348` | `#1d3038` | sheets, cards |
| `--surface-2` | `#dfe8e0` | `#453f58` | `#28414a` | quiet buttons |
| `--line` | `#c3d0c7` | `#5f5875` | `#3f5962` | lines, never the only edge of a control |
| `--text` | `#25332f` | `#f4ece7` | `#e6ece5` | text |
| `--dim` | `#4d5c56` | `#cdc2c9` | `#b2c0bb` | second lines, still 4.5 to 1 |
| `--accent` | `#37685b` | `#edc0a4` | `#a9d0bf` | the one main act |
| `--link` | `#295c4f` | `#f2cbb2` | `#b8dacb` | links, focus ring, chosen |
| `--soft` | `#d3e4da` | `#54465c` | `#274a48` | what is being read aloud |
| `--help` on `--help-bg` | `#7d4029` on `#f7e8de` | `#f6c4b0` on `#4a3340` | `#f0c0ac` on `#3b2c2c` | help and danger |

They stand in `src/ui/styles.css`; sky and landscape in `src/world/palettes.ts`. Never write a colour into a component. A new colour needs all three looks, and a line in `tests/unit/design.test.ts`, which works out the contrast.

The look follows the clock until the person chooses. **Red is never used**, not for help either: help is a warm clay colour, always in the same corner. On the 3D (`stage`) the words are light on a dark shade, whichever look is chosen.

## Type

| | Font | Size at 100% | Line |
|---|---|---|---|
| Heading 1 | Baloo Da 2, 600 | 1.95 rem (35 px) | 1.4 |
| Heading 2 | Baloo Da 2, 600 | 1.4 rem | 1.4 |
| Card title | Baloo Da 2, 600 | 1.25 rem | 1.4 |
| Text | Noto Sans Bengali, 400 | 1.125 rem (18 px) | 1.85 |
| Second line | Noto Sans Bengali, 400 | 0.94 rem (15 px), nothing smaller except the words under the dock (0.8 rem) | 1.5 |

Both fonts are bundled. Everything is in `rem`, so it grows with `--scale` to 150%. No italics, no letter spacing, no justified text.

## Size and space

| Token | Value | Use |
|---|---|---|
| `--tap` | 48 px, 64 px when "বড় ও সহজ" is on | the least height of a button |
| main act | 64 px, on the home screen 72 px | one on a screen |
| side margin | 18 px | |
| gap | 8 px in a group of choices, 12 px between cards, 14 px in a section, 30 px between sections | |
| corner | 14 px choice, 22 px card, 26 px sheet, fully round button | |
| widths | text 44 rem, lists 64 rem, buttons 25 rem | |
| steps | 430, 720, 900 px wide; 520 px high for a phone lying down | |

## Movement

0.2 s for a press, 0.6 to 1.1 s for something that arrives, 1.6 s for light. Eased. Nothing flashes, nothing loops except breath, water and the heart of the story. With reduced motion there is none, and the camera stands still.

## Icons

`src/ui/icons.tsx`: 24-unit grid, line 1.8, round ends, no fill except play, next and previous. One meaning each: `phone` help, `together` beside someone, `leaf` calm, `calendar` hide, `heart` how I feel, `book` all topics, `body` body, `show` something to show. Beside every icon stands its word, except hide, comfort and close.

## Other rules

- **People** are stylised, clothed and shown at eye level. A thought is at most 18 letters.
- **Anatomy** uses softened natural colours; honey marks what is spoken of, sage marks what was touched.
- **Sound.** Voice first. Music and nature drop under it. Separate levels, one button for silence.
- **Everything adjustable**, and everything stays on the device.
- **Android.** Status and navigation bars and the splash screen are `#14232b`, the night background. The icon keeps its mark inside the middle 66 of 108 units and has a one-colour version for themed icons.

## Words

Short, spoken Bengali. The person is "আপনি". No "patient", no "suffering from", no "just relax". Never promise. Say what to do before why.
