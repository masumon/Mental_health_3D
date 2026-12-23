# মন ও মস্তিষ্ক 3D

মনের কষ্ট ভেতর থেকে কেমন লাগে, শরীরে তখন কী হয়, আর কখন কার কাছে যাওয়া যায়, তা ছোট ছোট বাংলা 3D গল্পে দেখার app। একই code থেকে ওয়েবসাইট ও Android APK হয়।

**[সব এক পাতায়: মূল চাহিদা, কী আছে, কী বাকি, কীভাবে চালাবেন](docs/start-bn.md)**

**নিজের PC-তে চালাতে:** Node.js 22 বা তার বেশি, আর Git লাগবে। VS Code-এর terminal-এ:

```powershell
git clone https://github.com/masumon/Mental_health_3D.git
cd Mental_health_3D
npm ci
npm run dev
```

আগে clone করা থাকলে শুধু `git pull`, তারপর `npm ci`।

**VS Code-এর agent-কে শুধু বলুন:** "নির্দেশনা পড়ুন"। কী পড়বে, PC-তে কী নেই, কোন কাজ আগে, সব সে নিজে ধরবে। কিছু বসানো লাগলে আপনাকে জানাবে। নিজে শুরু না করলে তৈরি কথা আছে: [কাজের তালিকা](docs/pc-agent-work-list.md)।

**এক command-এ সব পরীক্ষা:** `npm run check`। কোথাও ভুল দেখালে `test-results/check.txt` ফাইলটা agent-কে দিন।

**আপনি কী চেয়েছেন, শেষে কী পাবেন:** [মূল ভিশন](docs/vision.md) · [শেষে কী হাতে আসবে](docs/final-result.md) · [ছবি ও 3D বাস্তব করা](docs/visual-direction.md) · [প্রতি বিষয়ের দৃশ্য](docs/scene-look/README.md) · নকশার নিয়ম: [কোথায় কী, কেন](docs/ux-psychology.md), [সবার জন্য নকশা](docs/design-for-everyone.md), [রং, লেখা, আকৃতি](docs/design-system.md)

কোনো মনোরোগ বিশেষজ্ঞ এখনো এটি দেখেননি। তাঁর দেখা ও মালিকের চূড়ান্ত অনুমতির আগে এটি সবার জন্য ছাড়া হবে না।

---

Bengali-first 3D lessons on the mind, the brain and the body, for people in Bangladesh. People learn by watching: a story in a familiar place, then a look inside the body, told by a voice. Writing is kept to a few words. One codebase gives a website and an Android APK.

**Status: prototype for review.** Every clinical line is **REVIEW REQUIRED**: no qualified clinician has reviewed it. Not for public release, diagnosis or treatment.

## What is in it

| Part | Route |
|---|---|
| Home: a quiet river world, three times of day, own sounds | `#/` |
| How does it feel? The way in without the name of an illness | `#/feel` |
| Where does it hurt? Touch a 3D body; what happens inside | `#/body`, `#/inside` |
| 62 lessons: stories, and help and recovery | `#/topics`, `#/lesson/<id>` |
| Someone near me | `#/near`, `#/family` |
| Calm now; practice for good days | `#/calm`, `#/practice` |
| Help: 999, talk to someone, which doctor | `#/help`, `#/help/alone`, `#/help/doctor` |
| Free 3D explorer; poster | `#/explore`, `#/poster` |
| Quick hide: the app turns into a calendar | button on every page |
| Voice | the phone's own Bengali voice, until a recorded one is [cleared](docs/assets-and-licences.md#voice) |

**How far it was checked.** The first six stories, the body, calm, help and explorer pages were run and looked at. Everything after them was read, not run. No real phone yet. The exact list: [not-tested](docs/not-tested.md). Every story with its link: [topics](docs/topics/README.md).

## Run

Node 22 or later.

```bash
npm ci
npm run doctor     # what this PC has and lacks
npm run dev        # http://localhost:5173
npm run build      # static site in dist/
npm run check      # everything the PC has to check, in order; writes test-results/check.txt
npm test           # content, player and contrast checks
npm run e2e        # browser tests against dist/
npm run apk        # debug APK, Linux only. Windows: cd android, then .\gradlew.bat assembleDebug
```

## Documents

- **[AGENTS.md](AGENTS.md): start here**, for coding agents; **[start-bn](docs/start-bn.md)** for people, in Bengali
- [Program, tool and skill for each job](docs/needs.md), [work list](docs/pc-agent-work-list.md), [work log](docs/work-log.md)
- [Requirements and their state](docs/requirements.md), [every topic](docs/topics/README.md), [research files](docs/research/README.md), [quality bar](docs/quality-bar.md)
- [What nobody has run yet](docs/not-tested.md), [how to finish what is unfinished](docs/how-to-finish.md)
- [Work for a real PC or phone](docs/pc-and-phone-work.md)
- [Content review so far](docs/review/self-review.md) (not by a clinician)
- [Product rules](docs/product.md)
- [Architecture](docs/architecture.md) and [decisions](docs/decisions.md)
- [Design system](docs/design-system.md)
- [Lesson and content format](docs/content-format.md)
- [Assets, voice and licences](docs/assets-and-licences.md), [NOTICE](NOTICE.md)
- [Evidence register](docs/evidence-register.md)
- [Which expert should look at what, before release](docs/review/experts.md)
- [Clinical review register](docs/clinical-review-register.md) and the [file for the reviewer](docs/review/clinical-review.docx)
- [Tests and results](docs/testing.md)
- [Setup and release](docs/setup-and-release.md)
- [Privacy and security](docs/privacy-and-security.md)
- [Risks, known issues and roadmap](docs/risks-and-roadmap.md)

Developer: [MUMAIN AHMED](https://github.com/masumon). Powered by [ABO ENTERPRISE](https://www.aboenterprise.com). Business details live in `src/config/site.config.json`; the developer credit is code, in `src/config/developer.ts`.
