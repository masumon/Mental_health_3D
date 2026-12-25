# Assets, voice and licences

The credits people see are in the app under "পরিচিতি" and in [NOTICE.md](../NOTICE.md).

| Asset | Files | Source | Licence | Commercial use | State |
|---|---|---|---|---|---|
| Brain, heart, bowel, bones, eyes, nose, bladder, skin and the rest | `public/models/brain*.glb`, `body*.glb` | BodyParts3D 4.0 | CC BY 4.0 | yes, with credit | in use |
| Fifty-four people, twenty-five of them children and young people with bodies of their own (`face.webp` and `eye.webp` are their shared skin and eyes) | `public/models/people/*.glb` | MakeHuman base mesh, age targets, cheek targets and expression units (github.com/makehumancommunity/makehuman, `LICENSE.ASSETS.md`; Rakib's 18 movements of the face from commit `a8bc2d54`), clothes, hair | CC0 1.0 | yes | in use |
| One still for every spoken line | `public/fallback/*.webp` | rendered from the two above | CC BY 4.0 applies to anatomy | yes, with credit | in use |
| Lungs (five lobes), womb and ovaries, in `body*.glb` | `public/models/body*.glb` | HuBMAP Human Reference Atlas, 3D Reference Object Library (Visible Human male lung; female uterus, ovaries), [page](https://hubmapconsortium.github.io/ccf/pages/ccf-3d-reference-library.html) | CC BY 4.0 | yes, with credit. **Changed by us:** inner walls taken off, points made fewer, scaled and eased into our rib cage and pelvis, tubes from womb to ovaries drawn by us | in use |
| The whole skin, limb muscles, bones and vessels, liver and other organs (fetched only when the layers are opened) | `public/models/layers*.glb` | BodyParts3D 4.0, by the same human-atlas buffers (commit `1c38bf3`) | CC BY 4.0 | yes, with credit. **Changed by us:** merged, points made fewer, shaded; skin under the cloth taken out | in use |
| The cloth (lungi) in `layers*.glb`; the nerve lines of the whole body | `tools/assets/cloth.mjs`, `src/content/scenes.json` | this project | owner's | yes | in use |
| Thyroid, and the enlarged blood vessel, skin and nerve gap (simplified); pupils and a joining piece of the neck arteries in `body*.glb` | `src/engine/forms.ts`, `tools/assets/reference.mjs` | this project | owner's | yes | in use |
| Places, water, boat, plants | code | this project | owner's | yes | in use |
| River, rain, birds, night, music, heartbeat | code | this project | owner's | yes | in use |
| Fonts | npm packages | Hind Siliguri (`@fontsource/hind-siliguri`) | OFL 1.1 | yes | in use |
| App icon (a water lily), the small pictures for things and places, and the familiar things of a story (`like-*`) | `public/icons/`, `icon-*.png`, `android/app/src/main/res/mipmap-*` | drawn by this repository's own code in Blender (`tools/icons`); the brain and heart in `body.webp` and the heart in `heart.webp` are the BodyParts3D parts above | the project's own; `body.webp` and `heart.webp` CC BY 4.0 | yes | in use |
| The stand-in picture | `public/still.svg` | drawn in this repository as SVG code (commit 6786fcbe) | the project's own | yes | in use |
| Libraries | npm packages | React, Three.js, three-mesh-bvh, Zod | MIT | yes | in use |

Which BodyParts3D pieces make each part, and triangle counts: `tools/assets/build-report.json`.

Better free anatomy models, with licences read at their own pages, are in the [body guide](body-guide.md), §১৪. Only the HuBMAP lungs, womb and ovaries above have been taken.

**Code licence: not chosen.** Until the owner chooses one, all rights are reserved even though the repository can be read by anyone.

## Voice

Status **BLOCKED** for a recorded voice: none may be bundled until its licence, the speaker's consent and zero cost are all in writing. The app speaks with the phone's own Bengali voice.

| Option | Accent | Licence and consent | Cost | Finding |
|---|---|---|---|---|
| Google OpenSLR 37 recordings, or the Piper voice trained on them | Bangladesh | CC BY-SA 4.0 | free | best open choice; could not be downloaded from the build machine, whose network does not allow those two sites |
| AI4Bharat Indic-TTS | probably West Bengal | code and model MIT; training data under IIT Madras's own terms, which allow royalty-free use but do not describe the speakers' consent | free | samples made; **not bundled** |
| Google Cloud Text-to-Speech | believed to be Indian Bengali, to confirm | service terms | Chirp 3 HD $30 per million characters, first million each month free (price page read 2026-12-22) | not possible at zero cost with certainty; needs an account |
| Azure Speech, Bengali (Bangladesh) | Bangladesh | service terms | 500,000 characters a month free; paid price was not shown on the page | needs an account and the owner's approval |
| Hosted voice services with natural Bangladeshi voices | Bangladesh | need the company's written approval for an app that teenagers may use | free plans do not allow use in an app | **not used**; no file of theirs belongs in this repository |
| Libra-TTS (`Ekam/Libra-TTS`), voices Nina and Omar, and a girl and a boy made from its Sofia and Jon | the owner, from Bangladesh, says all four are right | code and model Apache 2.0; **whose voices they are, and that they agreed, is stated nowhere** | free, runs on the owner's PC | the owner's choice on 2026-12-23; **owner granted written permission on 2026-12-24 to bundle generated lines (`calm`, `panic-inside`) for prototype testing**, knowing speaker origin must still be confirmed before any public release. **On 2026-12-25 the owner stated that the voices are those of ABO ENTERPRISE, that permission has been obtained, and that they are to be used in every story.** This is the owner's statement; the paper has not been seen by an agent and stays with the owner, to be checked before public release. [voice-making.md](voice-making.md) |
| A volunteer woman and man | Bangladesh | signed consent form | free | the zero-cost path to a real human voice |
| A Bangladeshi voice artist | Bangladesh | written consent and full rights needed | depends on the artist | most natural; also gives real emotion |

Not used: voices for non-commercial use only, voices with no stated licence, and any copy of a real person's voice.

A voice is accepted only when a Bangladeshi listener finds it natural and calm, the licence covers bundling, and the script has passed the clinical review.
