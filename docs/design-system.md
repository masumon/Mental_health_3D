# Design system

**Feeling.** A quiet place that is not in a hurry. Nothing blinks, shouts, counts or rewards.

| Token | Dawn | Dusk | Night |
|---|---|---|---|
| Background | `#eef2eb` | `#2b2839` | `#14232b` |
| Text | `#25332f` | `#f4ece7` | `#e6ece5` |
| Accent | `#37685b` | `#edc0a4` | `#a9d0bf` |
| Help | `#7d4029` | `#f6c4b0` | `#f0c0ac` |

Tokens are in `src/ui/styles.css`, light and landscape colours in `src/world/palettes.ts`. The world follows the clock until the person chooses.

- **Type.** Noto Sans Bengali 400 and 600 for reading, Baloo Da 2 600 for headings. Both are bundled. Text grows to 150%.
- **Touch.** Targets are 44 px or larger, controls sit within thumb reach.
- **Contrast.** 4.5:1 for text in all three worlds, checked by tests.
- **Motion.** Slow and eased. Reduced motion stops drifting cameras and figures. No flashing.
- **Red** is never used for help. Help is a warm clay colour, always in the same corner.
- **Anatomy** uses softened natural colours; honey marks what is spoken of, sage marks what was touched.
- **People** are stylised, clothed and shown at eye level. A thought is at most 18 letters.
- **Sound.** Voice first. Music and nature drop under it. Separate levels, one button for silence.
- **Everything adjustable.** World, light, sounds and levels, breathing pace, motion, 3D quality, text size, words, voice speed and level. All stay on the device.

## Words

Short, spoken Bengali. The person is "আপনি". No "patient", no "suffering from", no "just relax". Never promise. Say what to do before why.
