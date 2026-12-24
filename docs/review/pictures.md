# What looks wrong in the still pictures

> **সংক্ষেপে:** ক্লাউডের পরীক্ষা-agent ৩১টা গল্পের স্থির ছবি চোখে দেখে যা ভুল পেয়েছেন, গল্প আর দৃশ্য ধরে। যে গল্প হাতে নিচ্ছেন, তার সারি আগে পড়ুন। আগে নিরাপত্তা, তারপর দেখতে ভাঙা জিনিস। ঠিক করলে সারিটা মুছুন।

Looked at on 2026-12-24 by the cloud test agent, on contact sheets of the stills drawn on 2026-12-24 02:06. A contact sheet is small: open the still before you change anything. The other 31 stories are not looked at yet; they are looked at after the one full redraw.

**Nothing to do for the blue-green patch, streak or oval ring** (`low-mood`, `postpartum`, `bipolar`, `before-marriage`, `voices`, `one-more`, and over the girl's mouth in `food-and-body`). It was the shader fault fixed in `4d2dae9f`; only the old pictures still show it. Seven of the worst were drawn again from `f6799e9` (`lo-act-1`, `lo-belief-3`, `fb-close-3`, `fb-belief-4`, `pp-lamp-3`, `pp-urgent-1`, `pp-urgent-5`) and all seven are clean. **Until the redraw, a phone without 3D still shows an oval like a noose in `pp-urgent-1/4/5`, `pp-close-*` and `pp-lamp-3`: no release with the old pictures.**

## Safety first: take these out of the frame

| Story | Scene | What is in view |
|---|---|---|
| `bipolar` | `bi-onset-4`, `bi-thoughts-2`, `bi-thoughts-5`, `bi-close-4`, `bi-steady-1` | ceiling fan over a person in distress |
| `children-away` | `ca-heat-2` | ceiling fan |
| `children-away` | `ca-rooms-2` | a crack on the wall shaped like a ring |
| `low-mood` | `lo-onset-7`, `lo-belief-4`, `lo-thoughts-1/2`, `lo-outside-5` | a small oval drawn on the wall beside his head |
| `low-mood` | `lo-close-3` | he stands by a balcony railing |
| `postpartum` | `atur`, on the wall right of the window (`pp-urgent-*`) | a red cord loop hanging from a nail |
| `after-flood` | `af-brain-4`, `af-close-5` | open deep water |
| `voices` | `vo-close-3`, `vo-steps-3` | a strip of pills on the table |
| `anger` | `an-road-1`, `an-road-3` | hanging straps in the bus; ordinary, a note only |

## Looks broken or fake

| Story | Scene | What |
|---|---|---|
| `after-flood` | `af-bag-1`, `af-belief-4`, `af-close-4`, `af-neighbour-4/5/6`, `af-son-2` | a bamboo post goes through the son's neck |
| `after-flood` | `af-inside-2`, `af-son-2/3` | the standing son's legs sink into the platform |
| `after-flood` | `af-belief-3`, `af-onset-2` | an empty field, nobody |
| `after-divorce` | `tl-body-1` | the face is out of focus |
| `after-trauma` | `at-road-3/9`, `at-belief-1/5`, `at-outside-5` | the main person or the friend out of focus |
| `after-trauma` | `at-road-2/6` | an empty field |
| `anger` | `an-home-3/4`, `an-close-2` | the child has no visible hands (old body, look again after the redraw) |
| `anger` | `an-line-3`, `an-work-1`, `an-steps-1` | the main person out of focus |
| `anger` | `an-pot-4` | head cut off |
| `breakup` | `br-morning-3` | a flat red petal over the friend's beard |
| `breakup` | `br-belief-6`, `br-outside-3/4` | friend out of focus; face too bright |
| `child-bride` | `sf-close-6`, `sf-thoughts-1` | the girl out of focus |
| `children-away` | `ca-onset-2` | flat white ovals |
| `exam-bullying` | `eb-recall-2/3` | a sheet of paper crosses the brain |
| `food-and-body` | `fb-body-1`, `fb-outside-2`, `fb-thoughts-2` | only wall and the top of a head |
| `gambling` | `gm-close-2`, `gm-onset-5`, `gm-wife-1` | faces out of focus |
| `gambling` | `gm-knock-1/2/3` | nothing to see |
| `gambling` | `gm-steps-3` | heads cut off |
| `grief` | `gr-silence-1` | a bare wall |
| `hurt-at-home` | `hm-close-1`, `hm-onset-3` | half the picture is a dark wall |
| `hurt-at-home` | `hm-family-7` | head cut off |
| `men` | `mn-onset-5`, `mn-close-2`, `mn-sack-3/4` | head cut off; hands apart from the arms |
| `men` | `mn-doctor-2` | one eye looks wrong |
| `old-age` | `oa-belief-3`, `oa-body-1/6`, `oa-close-1`, `oa-day-2` | cloth pokes through the kurta |
| `old-age` | `oa-windows-7` | out of focus |
| `one-more` | `om-close-6`, `om-night-2` | the boy's legs go through the blanket |
| `one-more` | `om-doors-1/2/3/6` | the same blurred back of a head four times |
| `online-threat` | `ot-outside-3`, `ot-thoughts-2` | only a wall |
| `postpartum` | `pp-lamp-3` | the father's face out of focus while he is the one to see |
| `pregnancy` | `pr-belief-4`, `pr-danger-5` | the camera is inside a head |
| `pregnancy` | `pr-onset-2` | the sari pokes through the quilt |
| `storm-inside` | `ji-burst-6`, `ji-thoughts-2` | only a blurred wall and the top of a head |
| `voices` | `vo-belief-4` | only a wall |
| `wife-left-home` | `wl-night-4` | nothing to see |

No safety object was seen in: `storm-inside`, `first-year`, `exam-bullying`, `child-bride`, `childless`, `control-at-home`, `hurt-at-home`, `online-threat`, `shame-cycle`, `gambling`, `breakup`, `old-age`, `pregnancy`, `caught-between`.
