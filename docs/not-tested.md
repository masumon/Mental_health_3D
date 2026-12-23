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
| 2026-12-23 | `childless` | read only, not run | its browser suite `childless`, sound, a phone |
| 2026-12-23 | `memory` | read only, not run | its browser suite `memory`, sound, a phone; its still pictures; two new places, the kitchen and the library in the head |
| 2026-12-23 | `after-flood` | read only, not run | its browser suite `after-flood`, sound, a phone; its still pictures; the new yard under the embankment |
| 2026-12-23 | `pregnancy` | read only, not run | its browser suite `pregnancy`, sound, a phone; its still pictures. Look at: her hand on the belly, the quilts, the light in the belly, the bowl and its drops, the van at the door, all six things within reach of a finger on a phone; the danger signs by an obstetrician |
| 2026-12-23 | `postpartum` | read only, not run | its browser suite `postpartum`, sound, a phone; see "Look here first: postpartum"; its still pictures; the urgent and medicine lines by a psychiatrist |
| 2026-12-23 | `child-fear` | read only, not run | its browser suite `child-fear`, sound, a phone; its 50 still pictures. Look at: Tuni's proportions and her clothes at the neck, her feet hanging from the bed, the shirt's shadow, father's torch beam, the bird and the guard at phone size; the shadow scene by a child psychologist |
| 2026-12-23 | `bipolar` | read only, not run | types, unit tests, build, its browser suite `bipolar`, sound, a phone; its 53 still pictures (`npm run stills -- --missing`). Look at: the regulator's six numbers and its pointer (0 to 5 must match the line), the papers around the fan and on the floor, whether they pass through the lamp or a face, the fan at nought really stopped, all five touch spots inside `steady` on a tall phone, and that the mess in `panic-inside` and `ocd` looks as before |
| 2026-12-23 | `body-pain` | read only, not run | types, unit tests, build, its browser suite `body-pain`, sound, a phone; its 49 still pictures (`npm run stills -- --missing`). Look at: the radio and its rings by Karim, the thick file on the floor and in his lap (it must not cut through his hands or knees), that the worry threads are off in this story and still there in `tension`, that the radio in `campus` looks as before, and all five touch spots inside `turn` on a tall phone |
