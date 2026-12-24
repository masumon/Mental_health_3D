# Testing

| What | Command | Covers |
|---|---|---|
| **Everything, in order** | `npm run check` | all of the below; `-- quick` leaves out the browser. The output goes to `test-results/check.txt` |
| Missing pictures | `npm run stills -- --missing` | one still picture for each spoken line; two unit tests ask for them all |
| Types | `npm run typecheck` | all TypeScript, strict |
| Unit and content | `npm test` | more than 110 tests: every reference exists, every line has a source, no diagnosis, blame or cure words, readable subtitles, adult topics kept apart, the player's clock, voice failures. `design.test.ts`: contrast of all three looks worked out from the style sheet, the search, which story is offered where, the back button |
| Browser | `npm run e2e` | the suites below. Needs a build first |
| Dependencies | `npm audit` | known vulnerabilities |
| APK | Linux: `npm run build && npm run apk`. Windows: `npm run build`, then `.\gradlew.bat assembleDebug` in `android` | builds, aligns, signs with a debug key and verifies the signature |

Browser suites run one at a time, because 3D without a graphics card needs the whole machine. Two halves can run side by side: `npm run e2e -- lesson panic-inside model` in one terminal and the rest in another.

No graphics card (the cloud): put `E2E_SCALE=0.3` in front, for example `E2E_SCALE=0.3 node tests/e2e/run.mjs child-bride`. It draws fewer dots and changes no check, place or wait; the result line then ends with `(drawn at 0.3)`. `child-bride` went from about 200 s to 84 s, and three can run side by side on four cores. Run `reduced` without it, because it compares two pictures.

| Suite | Proves |
|---|---|
| `lesson` | play, pause, seek, speed, resume, quiz and end |
| any story, by its lesson id | its own file in `tests/e2e/stories/`: from the content note through the scenes, with each choice made and each thing touched. `panic-inside` goes to the very end. `control-at-home` also proves that nothing of the visit is stored |
| `model` | labels, cutaway and layers, touching a part, focus |
| `body` | "Where does it hurt?" |
| `voice` | recorded file first, then phone voice, then timed words |
| `sound` | calm layers mix, duck under speech and stop |
| `tasks` | breathing, grounding and choices |
| `quiet` | help pages, calls, the hide button, the way to stand by someone |
| `ways` | the first visit, by feeling, the search, the door for adults, the family card, the phone's back button, taking the traces away |
| `access`, `accessLesson`, `accessWorlds` | axe-core WCAG 2.2 AA rules on every page, in all worlds |
| `reduced` | reduced motion |
| `failure` | no 3D, lost graphics, missing model |
| `offline` | works with no network after the first visit |

## Last runs

What has and has not been run on the current code is kept in one place: [not-tested](not-tested.md).

## GitHub Actions

`.github/workflows/check.yml` is written but has never run. On 2026-12-22 GitHub refused to start it: "your account is locked due to a billing issue". The owner settles that in GitHub's billing settings. Until then the Gradle store build is also untested.

## Not tested

See [not-tested](not-tested.md). An automated accessibility pass does not prove that people can use it.
