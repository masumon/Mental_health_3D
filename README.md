# মন ও মস্তিষ্ক 3D

Bengali-first 3D lessons on the mind, the brain and the body, for people in Bangladesh. People learn by watching: a story in a familiar place, then a look inside the body, told by a voice. Writing is kept to a few words. One codebase gives a website and an Android APK.

**Status: prototype for review.** Every clinical line is **REVIEW REQUIRED**: no qualified clinician has reviewed it. Not for public release, diagnosis or treatment.

## What works now

| Part | Route | State |
|---|---|---|
| Quiet world (haor, boat, lily), three times of day, own sounds | `#/` | works |
| Panic attack: Rakib's night, 10 scenes | `#/lesson/panic-inside` | works, REVIEW REQUIRED |
| Panic attack in depth: brain and body, 11 scenes | `#/lesson/panic-attack` | works, REVIEW REQUIRED |
| Tension and worry: Rahima's courtyard, 10 scenes | `#/lesson/tension` | works, REVIEW REQUIRED |
| Everything feels unreal: Nabila's glass wall, 10 scenes | `#/lesson/unreality` | works, REVIEW REQUIRED |
| Sleep and sleep paralysis: Sohel's dawn, 10 scenes | `#/lesson/sleep-paralysis` | works, REVIEW REQUIRED |
| Abuse and control at home: Salma's room, 10 scenes, never kept on the phone | `#/lesson/control-at-home` | works, REVIEW REQUIRED |
| Where does it hurt? Touch a 3D body | `#/body` | works, REVIEW REQUIRED |
| Calm steps and paced breathing | `#/calm` | works, REVIEW REQUIRED |
| Help: 999, talk to someone, see a doctor | `#/help` | works, numbers checked 2026-12-22, 16699 on 2026-12-23 |
| Free 3D explorer | `#/explore` | works |
| Quick hide (turns the app into a calendar) | button on every page | works |
| Recorded Bangladeshi voice | [voice](docs/assets-and-licences.md#voice) | BLOCKED: uses the phone's own Bengali voice |
| 28 more topics | [roadmap](docs/risks-and-roadmap.md) | NOT STARTED |

## Run

Node 22 or later.

```bash
npm ci
npm run dev        # http://localhost:5173
npm run build      # static site in dist/
npm test           # content, player and contrast checks
npm run e2e        # browser tests against dist/
npm run apk        # debug APK, see docs/setup-and-release.md
```

## Documents

- [Product requirements](docs/product.md)
- [Architecture](docs/architecture.md) and [decisions](docs/decisions.md)
- [Design system](docs/design-system.md)
- [Lesson and content format](docs/content-format.md)
- [Assets, voice and licences](docs/assets-and-licences.md), [NOTICE](NOTICE.md)
- [Evidence register](docs/evidence-register.md)
- [Clinical review register](docs/clinical-review-register.md) and the [file for the reviewer](docs/review/clinical-review.docx)
- [Tests and results](docs/testing.md)
- [Setup and release](docs/setup-and-release.md)
- [Privacy and security](docs/privacy-and-security.md)
- [Risks, known issues and roadmap](docs/risks-and-roadmap.md)

Developer: [Sumon (@masumon)](https://github.com/masumon). Business details live in `src/config/site.config.json`; the developer credit is code, in `src/config/developer.ts`.
