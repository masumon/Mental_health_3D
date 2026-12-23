# What nobody has run or looked at yet

The honest list. The code is written on a machine without a graphics card, a speaker, a phone or Google's downloads; testing, running and building are done by the owner on a real PC. Every merge updates this page. How to do each job: [pc-and-phone-work](pc-and-phone-work.md).

When something passes, write the date, device and commit beside it. When it fails, fix it or open an issue and link it.

## Checked on the build machine (Linux, software drawing)

| What | Last time | On |
|---|---|---|
| TypeScript, unit tests, `npm run build` | every push to `main` | the pushed commit |
| Browser suites, all | 2026-12-22 | `7e51c83`, **older than the current code** |
| Home, help and credits pages looked at, phone and wide | 2026-12-23 | current words |
| Debug APK built with Debian's tools | 2026-12-22 | `7e51c83` |

## Not run

- [ ] **`npm run e2e` on the current code.** The words of the help, the alarm lines and the start notice have changed since, so a suite may fail on an old sentence rather than on a fault
- [ ] Anything on Windows or macOS: `npm ci`, tests, build, browser suites with the installed Chrome or Edge
- [ ] The Gradle build, in Android Studio or with `gradlew`. `android/app/build.gradle` has only been read, never executed
- [ ] The app on any phone or emulator, and Android's own Bengali voice through `MindVoice`
- [ ] GitHub Actions: the account is locked for billing, only its owner can settle that
- [ ] Safari, iPhone, Firefox

## Not looked at

- [ ] All six stories played from start to end by a person, at the calm pace, with sound
- [ ] Movement between poses and scene changes in real time (only still pictures were looked at)
- [ ] Rebuilt people from every side while they move: hair edge, cloth through cloth, hands on things
- [ ] The new "এখনই সাহায্য" button on the picture, at 150% text and on a phone held sideways
- [ ] Start page and end page of each story after the text changes
- [ ] TalkBack with a person

## Not heard

- [ ] The voice, its pace, and words said wrongly
- [ ] Every sound and the music

## Not measured

- [ ] Frames a second, first picture, heat, battery, on any real device

## Not judged by an expert

- [ ] Everything clinical: [register](clinical-review-register.md), [self-review](review/self-review.md)
- [ ] The Bengali, by an editor

## Merged from story and design branches

| Merged | What | Checked before the merge | Left for the PC |
|---|---|---|---|
| 2026-12-23 | `before-marriage` (Tania and Arif) | types, unit tests, build, all 49 still pictures looked at | its browser suite `before-marriage`, sound, a phone; the law lines by a lawyer |
| 2026-12-23 | `control-at-home` (Salma) | types, unit tests, build | its browser suite `control-at-home`, sound, a phone; the law and safety lines by a lawyer and a women's support organisation |
| 2026-12-23 | `low-mood` | types, unit tests, build | its browser suite `low-mood`, sound, a phone |
| 2026-12-23 | `ocd` | types, unit tests, build | its browser suite `ocd`, sound, a phone; the lines on prayer and faith by a religious scholar |
| 2026-12-23 | `after-trauma` | read only, not run | its browser suite `after-trauma`, sound, a phone; its 47 still pictures; hearing by someone who has lived through a crash |
| 2026-12-23 | `children-away` | read only, not run | its browser suite `children-away`, sound, a phone; its 49 still pictures; the medical lines by a gynaecologist |
| 2026-12-23 | `postpartum` | read only: **types, tests, build and pictures were not run** (owner's wish) | everything: see "Look here first" below |

### Look here first: `postpartum`

New code that nobody has seen drawn. `npm run check`, then open `#/lesson/postpartum`, and look at these:

| Look at | Where | If it is wrong |
|---|---|---|
| The baby lies in the arms, no hand goes through it, its face is up | `pp-body-2`, `pp-lamp-2` (Rafiq), `pp-onset-3` (standing) | `ARMS` in `src/stage/places/atur.ts` (feet, head, which way it faces) and `HOLDING` in `src/stage/poses.ts` |
| At first the lamp holds only the baby; after four touches it holds the mother too | `pp-lamp`, the touch | `hole`, `BEAM` and `mask` in `atur.ts`. With low quality there are no shadows, and only the cone of light shows it |
| Najma asleep under the quilt, her head on the pillow | `pp-lamp-3`, `pp-close-1` | `LIE`, `PILLOW` and `spread` in `atur.ts` |
| Rafiq in the corner is not inside the wall or the table | `pp-father-1` | the `far` entry in `cast` |
| The four things can be touched on an upright phone and are not under the panel | `pp-lamp` | the `touch` shot in `atur.ts` |
| Faces are not lost in the dark | every night scene | `light` in `atur.ts`: `fill` first |

`low-mood`: 19 of its pictures are in `public/fallback`; `npm run stills -- --missing` draws the rest, and all of `postpartum`.
