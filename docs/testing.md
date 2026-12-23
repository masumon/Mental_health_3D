# Testing

| What | Command | Covers |
|---|---|---|
| Types | `npm run typecheck` | all TypeScript, strict |
| Unit and content | `npm test` | 41 tests: every reference exists, every line has a source, no diagnosis, blame or cure words, readable subtitles, adult topics kept apart, the player's clock, voice failures |
| Browser | `npm run e2e` | 17 suites below. Needs a build first |
| Dependencies | `npm audit` | known vulnerabilities |
| APK | `npm run build && npm run apk` | builds, aligns, signs with a debug key and verifies the signature |

Browser suites run one at a time, because 3D without a graphics card needs the whole machine. Two halves can run side by side: `npm run e2e -- lesson story model` in one terminal and the rest in another.

| Suite | Proves |
|---|---|
| `lesson` | play, pause, seek, speed, resume, quiz and end |
| `story` | Rakib's story from content note to end |
| `tension` | Rahima's story: every scene drawn, all three choices |
| `unreality` | Nabila's story: things in the picture are touched and colour returns |
| `sleep` | Sohel's story: what a wife says at the bedside, and a day room that is turned into night by touch |
| `control` | Salma's story: the signs answer, the hide button is in sight, nothing of the visit is stored, and another story's place stays as it was |
| `model` | labels, cutaway and layers, touching a part, focus |
| `body` | "Where does it hurt?" |
| `voice` | recorded file first, then phone voice, then timed words |
| `sound` | calm layers mix, duck under speech and stop |
| `tasks` | breathing, grounding and choices |
| `quiet` | help pages, calls, the hide button |
| `access`, `accessLesson`, `accessWorlds` | axe-core WCAG 2.2 AA rules on every page, in all worlds |
| `reduced` | reduced motion |
| `failure` | no 3D, lost graphics, missing model |
| `offline` | works with no network after the first visit |

## Last full run: 2026-12-22

Types, unit tests, all browser suites, audit and debug APK passed, on Linux with Chromium at phone and desktop sizes and software drawing.

## GitHub Actions

`.github/workflows/check.yml` is written but has never run. On 2026-12-22 GitHub refused to start it: "your account is locked due to a billing issue". The owner settles that in GitHub's billing settings. Until then the Gradle store build is also untested.

## Not tested

Real phones and emulators, Safari, Firefox, TalkBack with a person, frame rate, heat, battery, sound by ear, use by patients or by people who read little. An automated accessibility pass does not prove that people can use it.
