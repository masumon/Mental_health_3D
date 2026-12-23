# মন ও মস্তিষ্ক 3D

মনের কষ্ট ভেতর থেকে কেমন লাগে, শরীরে তখন কী হয়, আর কখন কার কাছে যাওয়া যায়, তা ছোট ছোট বাংলা 3D গল্পে দেখার app। একই code থেকে ওয়েবসাইট ও Android APK হয়।

**নিজের PC-তে চালাতে:** Node.js 22 আর Git লাগবে। VS Code-এর terminal-এ:

```powershell
git clone https://github.com/masumon/Mental_health_3D.git
cd Mental_health_3D
npm ci
npm run dev
```

আগে clone করা থাকলে শুধু `git pull`, তারপর `npm ci`।

**VS Code-এর agent-কে প্রথমে বলুন:** "AGENTS.md পড়ে কাজ শুরু করো।" সেখানে সব নিয়ম, কাজের ধাপ ও ফাইলের ঠিকানা আছে। কোনটার পর কোনটা, আর প্রতি কাজে copy করে বসানোর তৈরি কথা: **[PC-র agent-এর কাজের তালিকা](docs/pc-agent-work-list.md)**। আসল PC আর ফোনে যা যা করতে হবে, তার তালিকা [এখানে](docs/pc-and-phone-work.md)।

**এক command-এ সব পরীক্ষা:** `npm run check`। কোথাও ভুল দেখালে `test-results/check.txt` ফাইলটা agent-কে দিন।

**আপনি কী চেয়েছেন, শেষে কী পাবেন:** [মূল ভিশন](docs/vision.md) · [শেষে কী হাতে আসবে](docs/final-result.md) · [ছবি ও 3D বাস্তব করা](docs/visual-direction.md) · [প্রতি বিষয়ের দৃশ্য](docs/scene-look/README.md) · নকশার নিয়ম: [কোথায় কী, কেন](docs/ux-psychology.md), [সবার জন্য নকশা](docs/design-for-everyone.md), [রং, লেখা, আকৃতি](docs/design-system.md)

কোনো মনোরোগ বিশেষজ্ঞ এখনো এটি দেখেননি। তাঁর দেখা ও মালিকের চূড়ান্ত অনুমতির আগে এটি সবার জন্য ছাড়া হবে না।

---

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
| Nightmares: Tuli's endless stairs, 10 scenes | `#/lesson/nightmares` | works, REVIEW REQUIRED |
| Work stress and anger: a day of heat, one pot, and a child who hears only the shout, 10 scenes | `#/lesson/anger` | written, not yet run or seen, REVIEW REQUIRED |
| Forgetting and memory: Farhana in the kitchen, and the library in her head, 10 scenes | `#/lesson/memory` | written, not run yet, REVIEW REQUIRED |
| Pressure on men: four men, one sentence, and the sack nobody sees, 10 scenes | `#/lesson/men` | written, not yet run or seen, REVIEW REQUIRED |
| Forgetting and memory: Farhana in the kitchen, and the library in her head, 10 scenes | `#/lesson/memory` | written, not yet run or seen, REVIEW REQUIRED |
| Before marriage: Tania and Arif, two rooms and one wall, 11 scenes | `#/lesson/before-marriage` | works, REVIEW REQUIRED |
| First year of marriage: Tania's kitchen, five jars with no names, 10 scenes | `#/lesson/first-year` | written, not run yet, REVIEW REQUIRED |
| Low mood and depression: Jamila's yard and Imran's room, 10 scenes | `#/lesson/low-mood` | works, REVIEW REQUIRED |
| Thoughts that prick and doing it again (OCD): Naim at the tap, 10 scenes | `#/lesson/ocd` | built, REVIEW REQUIRED |
| After trauma: Hasan's junction, 10 scenes | `#/lesson/after-trauma` | written, not run yet, REVIEW REQUIRED |
| Caught between mother and wife: Anis's yard, 11 scenes | `#/lesson/caught-between` | written, not run yet, REVIEW REQUIRED |
| Children far away, menopause: Hasina's veranda, 10 scenes | `#/lesson/children-away` | written, not run yet, REVIEW REQUIRED |
| Childlessness and pregnancy loss: Shahida's quilt, 10 scenes | `#/lesson/childless` | written, not run yet, REVIEW REQUIRED |
| After flood and cyclone: Sufia's yard, 10 scenes | `#/lesson/after-flood` | written, not run yet, REVIEW REQUIRED |
| Pregnancy: Nazma, rain on a tin roof and the bowl under the leak, 11 scenes | `#/lesson/pregnancy` | written, not run yet, REVIEW REQUIRED |
| After a birth: Rozina, Rafiq and a lamp that shines only on the baby, 10 scenes | `#/lesson/postpartum` | written, not run yet, REVIEW REQUIRED |
| Small children's fear and anger: Tuni's room, 12 scenes | `#/lesson/child-fear` | written, not run yet, REVIEW REQUIRED |
| The first visit: behind the counsellor's and the psychiatrist's door, 9 scenes | `#/lesson/first-visit` | written, not run yet, REVIEW REQUIRED |
| The first few minutes beside someone in distress, 11 scenes | `#/lesson/first-minutes` | written, not run yet, REVIEW REQUIRED |
| When to see a doctor, and when it cannot wait, 9 scenes | `#/lesson/when-to-go` | written, not run yet, REVIEW REQUIRED |
| What happens in each kind of treatment, 11 scenes | `#/lesson/therapies` | written, not run yet, REVIEW REQUIRED |
| Old age and loneliness: Grandfather's yard, 10 scenes | `#/lesson/old-age` | written, not run yet, REVIEW REQUIRED |
| Coming back from drugs: Shafiq at the bus stand, 10 scenes | `#/lesson/coming-back` | written, not run yet, REVIEW REQUIRED |
| States called "possession", and fits that look like epilepsy: Rehana's yard, 10 scenes | `#/lesson/jinn-or-fit` | written, not run yet, REVIEW REQUIRED |
| Very high, very low (bipolar): Tanvir, and a fan that sticks at five and at nought, 10 scenes | `#/lesson/bipolar` | written, not run yet, REVIEW REQUIRED |
| Exams and bullying: Arko's blank page and the school field, 10 scenes | `#/lesson/exam-bullying` | written, not run yet, REVIEW REQUIRED |
| Online gambling: Babul in his shop after closing time, 10 scenes | `#/lesson/gambling` | written, not run yet, REVIEW REQUIRED |
| Pain with normal reports, and the fear of serious illness: Karim, a thick file, and a radio stuck at its loudest, 10 scenes | `#/lesson/body-pain` | written, not run yet, REVIEW REQUIRED |
| Autism as a way a child develops, and what a crowded bus does to it: Ayan's pinwheel, 10 scenes | `#/lesson/autism` | written, not run yet, REVIEW REQUIRED |
| A breakup: the light of Shaon's phone, 10 scenes | `#/lesson/breakup` | written, not run yet, REVIEW REQUIRED |
| A child made a wife: Shefali's school bag and the kitchen where everyone is older, 10 scenes | `#/lesson/child-bride` | written, not run yet, REVIEW REQUIRED |
| Hearing what nobody else hears, and the word people throw: Badol's phone shop, 11 scenes | `#/lesson/voices` | written, not run yet, REVIEW REQUIRED |
| Epilepsy, a fit is not a jinn: Sajib falls at the tiffin break, 10 scenes | `#/lesson/epilepsy` | written, not run yet, REVIEW REQUIRED |
| Marriage and sexual health (18+, behind the adults' door): two empty chairs, 10 scenes | `#/lesson/marriage-health` | written, not run yet, REVIEW REQUIRED |
| Shame and the cycle around pornography (18+, behind the adults' door): a wooden wheel with four rooms, 10 scenes | `#/lesson/shame-cycle` | written, not run yet, REVIEW REQUIRED |
| A man hurt and humiliated at home: Faruk's room, 11 scenes, hides like Salma's | `#/lesson/hurt-at-home` | written, not run yet, REVIEW REQUIRED |
| Zohra after a loss, 10 scenes | `#/lesson/grief` | written, not run yet, REVIEW REQUIRED |
| distress about food and the body, at a family meal in a village house: the pebbles on Zara's plate, 10 scenes | `#/lesson/food-and-body` | written, not run yet, REVIEW REQUIRED |
| ADHD in a village classroom, for the girl, her teacher and her father: Lamia's kite, 10 scenes | `#/lesson/adhd` | written, not run yet, REVIEW REQUIRED |
| A child far from home: Parul on a kitchen floor, Yusuf in a hostel, two quilts under one moon, 10 scenes | `#/lesson/child-away` | written, not run yet, REVIEW REQUIRED |
| Attraction, dopamine, cortisol: one message at the end of a path of light, and four small lamps of her own life, 10 scenes | `#/lesson/attraction` | written, not yet run or seen, REVIEW REQUIRED |
| The strong fear of one thing: Tithi, an interview on the ninth floor, and a lift that seems to shrink, 10 scenes | `#/lesson/phobia` | written, not run yet, REVIEW REQUIRED |
| Fear in front of people: Nusrat, the class and the eyes, 10 scenes | `#/lesson/all-eyes` | written, not run yet, REVIEW REQUIRED |
| Threatened with a picture online: the cold wind in Lina's window, 10 scenes | `#/lesson/online-threat` | written, not run yet, REVIEW REQUIRED |
| Slow to learn, late to talk: Roton counts seeds and gets stuck at three, 10 scenes | `#/lesson/slow-learning` | written, not run yet, REVIEW REQUIRED |
| Things to practise by yourself, 11 scenes | `#/lesson/practice` | written, not run yet, REVIEW REQUIRED |
| What each person can do, and what mockery does, 11 scenes | `#/lesson/who-helps` | written, not run yet, REVIEW REQUIRED |
| How getting better really goes, 10 scenes | `#/lesson/recovery` | written, not run yet, REVIEW REQUIRED |
| Feelings that arrive at full strength, then emptiness: the nor'wester in Sabbir's yard, 10 scenes | `#/lesson/storm-inside` | written, not run yet, REVIEW REQUIRED |
| After divorce or separation: Mousumi's room with half its things gone, 11 scenes | `#/lesson/after-divorce` | written, not run yet, REVIEW REQUIRED |
| Silent at school, or words that stick: Toya, Samir and the paper birds, 10 scenes | `#/lesson/quiet-child` | written, not run yet, REVIEW REQUIRED |
| A husband marries again, seen by all four sides: Sajeda, Kajol, Motin and ten-year-old Jhuma, one yard with two doors, 10 scenes | `#/lesson/two-homes` | written, not run yet, REVIEW REQUIRED |
| Phone and games: Sakib, the mosquito net and the doors, 10 scenes | `#/lesson/one-more` | written, not run yet, REVIEW REQUIRED |
| Growing up: Raju and Meem, two mirrors and a boat, 10 scenes | `#/lesson/two-mirrors` | written, not run yet, REVIEW REQUIRED |
| Where does it hurt? Touch a 3D body | `#/body` | works, REVIEW REQUIRED |
| Calm steps and paced breathing | `#/calm` | works, REVIEW REQUIRED |
| Practice for good days: letting muscles go, time for worry, before sleep, one small task | `#/practice` | written, not run yet, REVIEW REQUIRED |
| Help: 999, talk to someone, see a doctor | `#/help` | works, numbers checked 2026-12-22, 16699 on 2026-12-23 |
| Free 3D explorer | `#/explore` | works |
| Quick hide (turns the app into a calendar) | button on every page | works |
| Recorded Bangladeshi voice | [voice](docs/assets-and-licences.md#voice) | BLOCKED: uses the phone's own Bengali voice |
| All other topics | [docs/topics](docs/topics/README.md) | each has a builder on its own branch; all are listed on the home page |
| The one who cares for everyone: Halima and the tea that goes cold, 10 scenes | `#/lesson/carer` | written, not run yet, REVIEW REQUIRED |
| Everybody asks about the body: Hashem the tailor and the shutter of his shop, 10 scenes | `#/lesson/long-illness` | written, not run yet, REVIEW REQUIRED |
| The wife who stays: Asma, her husband in Riyadh, and two clocks, 10 scenes | `#/lesson/wife-left-home` | written, not run yet, REVIEW REQUIRED |

## Run

Node 22 or later.

```bash
npm ci
npm run dev        # http://localhost:5173
npm run build      # static site in dist/
npm run check      # everything the PC has to check, in order; writes test-results/check.txt
npm test           # content, player and contrast checks
npm run e2e        # browser tests against dist/
npm run apk        # debug APK, see docs/setup-and-release.md
```

## Documents

- **[AGENTS.md](AGENTS.md): start here**, for people and for coding agents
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

Developer: [Sumon (@masumon)](https://github.com/masumon). Business details live in `src/config/site.config.json`; the developer credit is code, in `src/config/developer.ts`.
