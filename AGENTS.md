# Start here

For any coding agent, and any person, who opens this repository. Read this page, then the two or three pages it names for your task. If something here disagrees with the code, the code is right: fix this page in the same change.

> **MUST READ FIRST: [docs/now.md](docs/now.md)**: where the work stands, who is doing what right now, the next items in order, and what to update before you stop. Every agent and developer, every time.

**Since 25 December 2026 the cloud agents have stopped and the agent on the owner's PC does all of it, by the [next-step](.agents/skills/next-step/SKILL.md) skill.** Until then the work was split in two: a cloud agent (Claude Code on the web) writes code, stories and docs and pushes to `feature/work`; a cloud test agent runs the browser suites and the stills (the owner moved these from the PC on 24 December); the agent on the owner's PC builds the APK, looks at the app on a phone, and writes the results. If you are the cloud agent, read **[docs/cloud-agent.md](docs/cloud-agent.md)** next. Both meet in [docs/pc-report.md](docs/pc-report.md).

**Everything on one page, in Bengali: [docs/start-bn.md](docs/start-bn.md)**: the main need, what is written, what is left and in which order, the technology for each job, how to run and build, what to do when something fails.

## When the owner says "নির্দেশনা পড়ুন"

> **Since 25 December 2026** the order of work is [the plan](docs/plan.md), with details in [the older plan](docs/implementation-plan.md), and the short way through it is the [next-step](.agents/skills/next-step/SKILL.md) skill. Follow that skill; the older steps below hold where it is silent.

Those two words are the whole request. Do these steps without asking for a prompt. The same holds for "কাজ শুরু করুন", "চালিয়ে যান" or an empty new chat in this folder.

1. **Read** this page, [start-bn](docs/start-bn.md) and [vision](docs/vision.md).
2. **Fetch.** `git status` first. If the owner has changes of their own, keep them and say so; never discard or overwrite them. Then `git pull`.
3. **Look at the PC:** `npm run doctor`. `npm ci` if packages are missing or `package-lock.json` changed.
4. **Find the place:** the newest entry in [the work log](docs/work-log.md), then the first ☐ in [the work list](docs/pc-agent-work-list.md) (fourteen jobs, in order: 1, 1খ, 1গ, 2 to 9, 9খ, 10, 11).
5. **What it needs:** that job in [needs](docs/needs.md). Ask the owner once, in the fixed form given there, for whatever must be installed, connected or accepted. Meanwhile do the part that works without it.
6. **Say three short lines in Bengali:** what you begin, in which files, what they will be able to see at the end. Then begin; do not wait for an answer.
7. **Work in this round, again and again:** search for something better than what these pages say → picture before → smallest change → picture after, from the same `shot` → [the gate](#the-gate-before-a-tick) → work log → tick → commit → next job.

**Stop only for:** the form in needs; money, accounts, terms, keys, release; or something only the owner's eye, ear or phone can judge. For the last, ask, and go on with what does not hang on the answer.

**Aim at the highest result, not the first that works.** When two free ways exist, try both on one person or one room and keep the better picture that a cheap phone can still carry.

### The gate before a tick

A job is ticked when all five are true:

1. It was **run**, not only written: `npm run check -- quick` is green.
2. It was **seen**: before and after side by side, on a phone shape and a wide one.
3. It meets the job's "শেষ মানে" and the [quality bar](docs/quality-bar.md), and breaks nothing under [Never](#never).
4. Every new fact has a source that was opened; every new file from outside has its licence in [assets](docs/assets-and-licences.md).
5. What was not tested is in [not-tested](docs/not-tested.md), and the work log says where to go on.

### Skills

Short guides for work that comes again. Some agents find them by themselves; if yours does not, open the file.

| When | Skill |
|---|---|
| a check is red | [fix-checks](.agents/skills/fix-checks/SKILL.md) |
| a story, or a line in one | [make-story](.agents/skills/make-story/SKILL.md) |
| a person: child, face, hands, hair, clothes | [make-person](.agents/skills/make-person/SKILL.md) |
| a place | [make-place](.agents/skills/make-place/SKILL.md) |
| a scene that looks false | [polish-scene](.agents/skills/polish-scene/SKILL.md) |
| the body inside | [body](.agents/skills/body/SKILL.md) |
| a phone, the APK, speed | [test-on-phone](.agents/skills/test-on-phone/SKILL.md) |
| 3D that is slow on a phone | [phone-speed](.agents/skills/phone-speed/SKILL.md) |
| a layer, organ or hormone path in the 3D body | [body-layers](.agents/skills/body-layers/SKILL.md) |
| a room drawn as a picture, people still 3D | [plate-scene](.agents/skills/plate-scene/SKILL.md) |
| **the next piece of the plan, end to end** | [next-step](.agents/skills/next-step/SKILL.md) |

Claude Code reads the same files from `.claude/skills`. After changing a skill in `.agents/skills`, run `node tools/skills.mjs`.

## The guides the owner asked for

| Page | Answers |
|---|---|
| [vision](docs/vision.md) (Bengali) | what the owner wants, in his own words, and what we understood by it |
| [final result](docs/final-result.md) (Bengali) | what the finished app is, screen by screen, how to get it on a PC and a phone, how to know it is finished |
| [the new look: colours, layout and sizes, page by page](docs/new-look.md) | first, before any change to how a page looks; it wins over the page below |
| [the plan of every page, button, colour, sound and movement](docs/ui-plan.md) | read the part for the page you change |
| [where each thing goes on a screen, and why](docs/ux-psychology.md) | the psychology behind every button, card and page |
| [design for everyone](docs/design-for-everyone.md) | someone who cannot read, a child, an older person, a helper |
| [design system](docs/design-system.md) | colour, type, shape, movement, web and Android |
| [how people, places and light become real](docs/visual-direction.md) (Bengali) | what looks false, why, and which file puts it right |
| [the inner world](docs/inner-world.md) (Bengali) | how a thought, a feeling, a memory, a dream and an imagined figure each look, so nobody mistakes one for what is really there |
| [the look of each scene](docs/scene-look/README.md) (Bengali) | one page a topic: the place, the light, the faces, what must never share a frame, a ready picture prompt |
| [3D technology](docs/3d-technology.md) (Bengali) | real children, lips, cloth, light and speed: what to use, with its licence |
| [the body guide](docs/body-guide.md) (Bengali) | brain, nerves, hormones, organs and feelings from child to old age: what each does, how it looks and moves, what is sure, simplified or disputed, better free models, the work in order |
| [the living body](docs/body-scene.md) | how a story goes inside a person by one name: nerve, hormone, heart, breath, gut |
| [needs](docs/needs.md) (Bengali) | program, tool, extension, MCP server and skill for each job, why, cost, how to install, how to see whether it is there |
| [requirements](docs/requirements.md) | everything asked for, with its state and where it is answered |

## What this is

**মন ও মস্তিষ্ক 3D**: short 3D stories in Bengali about the mind, the brain and the body, for people in Bangladesh. A person watches someone like them in a place they know, is taken inside that person's body and thoughts, sees what helps, and learns when to see a doctor. One codebase gives a website and an Android APK. No account, no server, no tracking.

**For whom:** people who live with fear, worry, low mood, trauma, addiction or family trouble, the people beside them, and students. Many read little or share a phone.

**State:** sixty-two lessons are written, every planned topic. The first six were run and looked at; the later ones were only read, never run, because the owner runs and tests everything on their own PC ([not-tested](docs/not-tested.md)). Nothing has been reviewed by a clinician and nothing is released. The state of every topic is in [docs/topics](docs/topics/README.md).

## What the owner wants, in their words

> "মূল উদ্দেশ্য এই ধরনের মানুষকে বুঝানো। … লেখা কম, বাস্তব 3D … যাতে মানুষ বুঝতে পারে কেন হয়, কীভাবে হয়, কোনটির জন্য কী দায়ী, কী মনে হয়, পরিবেশ কী রকম ফিল হয়, … মানুষের উপহাস, সঠিক চিকিৎসা।"

So every story shows, in 3D and with few words: why it happens and how, what it feels like inside, what others see and say, what the body, the brain and the hormones do, the part of the family, the doctor and society, what neglect can lead to (never a method of self-harm), the right treatment, how people recover, when to see a doctor and when it is an emergency. All eleven points and where each is answered: [requirements](docs/requirements.md#the-owners-own-words-43).

It is also for people who have no problem themselves (46): whoever watches should come away able to understand, and to notice the person beside them. Every story therefore also shows what someone near can see and say.

## The main focus (49)

The owner's own point, 23 December 2026: a person who can see what is happening inside them, and why, is less afraid of it, and can tell themselves so. Families wave these signs away because nobody has shown them either. So every story answers four things, by picture first:

1. **What happens inside**: brain, nerves, hormones, heart, breath, muscles, gut.
2. **Why**: what set it off, and what each part is trying to do.
3. **How it shows outside**: what the person feels, names, hides or does.
4. **How the family misreads it**, and what they could see instead.

> **Our limit, not the owner's words.** A sign that can also be a physical illness says "see a doctor first" and names the danger signs. Nothing in the app promises that no harm can come. "This is what fear does in the body" is allowed; "you are safe, it is only fear" is not.

Which stories still answer this weakly: [the owner's points](docs/review/five-points.md#the-owners-points).

## The core goal

*This is an agent's summary of what the owner has said. The owner has seen it and has not yet confirmed it; their word replaces it.*

**Nobody should suffer quietly and alone.** For someone in distress the app does five things, in this order:

1. **Lets them in** by what they feel ("বুক ধড়ফড়", "ঘুম আসে না"), without knowing any illness by name.
2. **Calms first.** If it hurts right now: one touch, a soft voice, slow breath, before any story.
3. **Lets them see themselves**: someone like them in 3D, then inside the body and the brain.
4. **Lets them understand**: I am not mad, I am not alone, there is help. Never "you will be cured".
5. **Shows the way**: what to do now, what to show the family, when and where to get help. Beliefs about jinn, evil eye and "madness" are answered without belittling faith.

Every story is held to these five: [how the finished ones do, and what is missing](docs/review/five-points.md).

## Rules the owner set

1. **3D is the lesson.** People understand by watching. As few words as possible, on screen and spoken. Show the outside and the inside of the person.
2. **Real and alive.** People, places, cloth, light and movement look natural and professional. A stiff doll in an empty room is a fault, not a style.
3. **Bangladesh first.** Village and city, food, homes, speech, beliefs, services. International versions come later.
4. **Every topic answers:** what it is, what happens and when, what helps, what does not, the common belief about it, when to see a doctor, and why not to wait.
5. **Calm.** Quiet colours, soft light, comfortable Bengali type, nothing that hurries. The viewer can change light, colour, sound, pace and text size.
6. **Voice.** Natural, warm, clear Bangladeshi Bengali, a woman and a man. Calm and breathing parts go at about 70 words a minute, pauses counted (`src/narration/pace.ts`). Until a voice is cleared in writing, the phone's own voice speaks.
7. **Zero cost.** Only free assets, tools and hosting whose licence allows this use. No paid service, trial or store fee.
8. **No public release** before a qualified mental health professional has reviewed the finished app **and** the owner has then said yes. The expert sees the whole finished app at the end.
9. **Ask the owner first** for: money, new accounts, accepting terms, release keys, a public deployment. Decide the rest yourself and write down why.
10. **For those who are well, too.** Every story also speaks to the parent, wife, husband, brother, friend or teacher who watches: what can be noticed from outside, what to say, what not to say. Nobody in a story is the villain unless they do harm.

The full list, with the state of each: [docs/requirements.md](docs/requirements.md). The owner's original brief, in Bengali: [docs/brief](docs/brief/master-instruction-bn.md).

## When the owner asks for something new (51, 52)

The owner says things as they come to mind and often only in part, and has asked us to fill in the rest. Every new wish goes through five steps before it becomes work:

1. What was said, in their words.
2. What belongs to it that was not said.
3. What the app lacks about it.
4. Check it at an original source. What does not hold is dropped.
5. Give it to whoever holds that part, marked **asked** or **our addition**.

An agent that finds a gap by itself does the same: it adds what belongs to its own part and reports what belongs to another's. What was found this way so far: [additions](docs/research/additions.md). Most lines there are leads, not facts, until a source has been opened.

## Never

- Never call anything clinically reviewed, approved or safe. An AI agent's review is not a clinician's. Every lesson stays `REVIEW REQUIRED` until a named professional signs.
- Never promise a cure, diagnose the viewer, advise on starting, stopping or changing a medicine, or explain a warning sign away as fear.
- Never invent a source, a number, a quotation or a helpline. Read the original page again before a figure is spoken. Phone numbers come only from `src/config/emergency.json`.
- Never show or describe a way of self-harm, and never make a story of someone who wants to die (T24 is a help page).
- Never frame a ceiling fan, a rope or a noose-like cloth, a railing, a railway, deep water, a blade or medicine strips with someone in a very low mood, and never let a metaphor put a rope near a neck. A picture can suggest what the words avoid. Turn the camera to a window, a table, a hand.
- Never show violence, sexual imagery, drugs or their use, gambling sites, or an unclothed person. Children are always clothed.
- Never put adult topics (T12, T18) beside anything a teenager sees.
- Never write blame, "পাগল" about a person, "মানিয়ে নিন", "chemical imbalance", "সেরে যাবে". Never mock faith: prayer and treatment stand side by side.
- Never present invented lines as a real person's words.
- Never claim that alpha, beta or gamma sounds change mood.
- Never copy a real person's voice, and never add a sound, model, picture or font without its licence in [docs/assets-and-licences.md](docs/assets-and-licences.md).
- Never commit secrets, keys, keystores or anyone's personal details. This repository can be read by anyone.
- Never edit `src/content/lessons/*.json`, `docs/topics/T*.md`, `docs/voice/*`, `tools/voice/speakers.json` or `docs/evidence-register.md` by hand: they are generated.
- Never skip a failing test, force-push, or rewrite `main`.
- Never report a check as done if it was not run. Say "not tested".

## Run it

Node 22 or later and Git. The commands are the same in Windows PowerShell, macOS and Linux unless stated.

```powershell
git clone https://github.com/masumon/Mental_health_3D.git
cd Mental_health_3D
npm ci
npm run dev
```

If the folder is there already: `git pull`, then `npm ci`.

Open the address it prints. To see it on a phone on the same Wi-Fi: `npm run dev -- --host`, then open the "Network" address.

| Command | Does |
|---|---|
| **`npm run check`** | everything below in the right order, in one go; writes `test-results/check.txt`. `npm run check -- quick` leaves out the browser suites. **Start with this** |
| `npm run doctor` | what this PC has and lacks, and the next job. Changes nothing |
| `npm run typecheck` | strict TypeScript |
| `npm test` | words, sources, limits, player, voice pace |
| `npm run build` | the website in `dist/` |
| `npm run preview` | serves `dist/` |
| `npm run e2e` | browser tests against `dist/`; `npm run e2e -- tension quiet` runs two suites |
| `npm run content` | lessons from `tools/content/*.source.mjs` |
| `npm run stills -- te-knot-4 te-knot-5` | pictures used when 3D cannot run; `--missing` draws only the new ones, no names draws all |
| `npm run specs` | topic pages in `docs/topics` |
| `npm run sheets` | who says each line, a woman or a man, in `docs/voice` |
| `npm run register` | the evidence register |
| `npm run format` | one style for all code. The first time only as job ১গ, in a commit of its own |

On Windows and macOS the browser tests use the Chrome or Edge that is installed. If neither is found, set `CHROMIUM_PATH` to the browser's file. If PowerShell refuses to run `npm`, use `npm.cmd` or a Command Prompt.

The APK on Windows: `npm run build`, then `cd android`, then `.\gradlew.bat assembleDebug`, or Android Studio. What to install first and what to check after: [docs/pc-and-phone-work.md](docs/pc-and-phone-work.md). (`npm run apk` is a shortcut for Linux only.)

## Where things are

| Path | Holds |
|---|---|
| `tools/content/<story>.source.mjs` | **the stories**: scenes, spoken lines, sources, camera, moods, choices |
| `src/content` | the generated lessons, topic list, evidence, words of the help, calm and body pages |
| `src/config` | helplines (`emergency.json`), business details (`site.config.json`), developer credit (`developer.ts`, fixed on purpose) |
| `src/lesson` | schema, player, and `resolve.ts`, which works out the picture for any second |
| `src/engine` | anatomy, materials, labels, camera, the drawing loop |
| `src/stage` | people, poses and places (`places/*.ts`) |
| `src/world` | the river landscape, breathing guide, generated sound |
| `src/narration` | which voice speaks, and how slowly |
| `src/ui` | pages and controls, `styles.css` |
| `tools/people` | builds the clothed people from the MakeHuman base mesh |
| `tests` | `unit` and `e2e` |
| `tools` | also `doctor.mjs`, `check.mjs`, `stills.mjs`, `docs`, `review`, `assets`, `voice` |
| `docs` | every guide; `.agents/skills` the short ones for repeated work |
| `android` | the app shell |

**Who is changing what now.** Two branches only: `main` holds only what has been tested, and moves only by fast-forward ([rounds](docs/now.md#rounds-to-main)); `feature/work` is where every change goes first. The cloud agent changes code and docs there ([cloud-agent](docs/cloud-agent.md)); the PC agent tests it and reports in [pc-report](docs/pc-report.md). The voice (`docs/voice-making.md`, `tools/voice`) is job 9খ of the work list.

More: [architecture](docs/architecture.md), [decisions](docs/decisions.md).

## Add a story

Every planned topic is written, so testing and polish come first. For a new one, or one [waiting for a reader from that life](docs/how-to-finish.md#1-topics-without-a-story):

1. Enter it in `docs/research/topics.json` and in `docs/topics/state.json`, then `npm run specs`.
2. `git switch -c story/<name>`.
3. Read the topic's page, [making-a-story](docs/making-a-story.md), [content-format](docs/content-format.md) and one finished source, `tools/content/tension.source.mjs`.
4. Read every source you will use at its original page. Enter it in `src/content/evidence.json` with what it supports and its limits.
5. Make the place if none fits, then the script, then `npm run content`.
6. Register the story in the places that `making-a-story.md` lists.
7. Look at every scene on a phone-shaped and a wide window. Hold it to the [quality bar](docs/quality-bar.md).
8. `npm run check -- quick`, then `npm run e2e -- <its suite>`.
9. Set the topic to `done`, `npm run specs`, `npm run sheets`, commit, push the branch, and say what was not tested.

## Before you say it is finished

- [ ] typecheck, tests and build pass; the browser suites you touched pass
- [ ] every changed scene was looked at, not only built
- [ ] every new fact has a source that was opened
- [ ] documents that the change made wrong are corrected
- [ ] what was not tested is written down

## If the owner asks you to test

Work through [docs/not-tested.md](docs/not-tested.md) from the top. Tick what passes with the date, device and commit. For what fails: find the cause, fix it with the smallest change, add a test when one can catch it, and note it there.

## Read next

| For | Read |
|---|---|
| what is wanted, and what is done | [requirements](docs/requirements.md), [roadmap and risks](docs/risks-and-roadmap.md) |
| what is unfinished, and the steps to finish it | [how to finish](docs/how-to-finish.md) |
| what was missing, and is not all placed yet | [gaps](docs/research/gaps.md), [additions](docs/research/additions.md) |
| a topic | [docs/topics](docs/topics/README.md), [research files](docs/research/README.md) |
| how good it must be | [quality bar](docs/quality-bar.md) |
| where new code goes | [architecture](docs/architecture.md#where-new-things-go) |
| which expert looks at what before release | [experts](docs/review/experts.md) |
| the content review so far | [self-review](docs/review/self-review.md), [clinical register](docs/clinical-review-register.md) |
| work only a PC or phone can do | [pc-and-phone-work](docs/pc-and-phone-work.md) |
| making the human-sounding voice free on the PC, and what must be settled before it goes into the app | [voice-making](docs/voice-making.md) |
| tests | [testing](docs/testing.md) |
| **what nobody has run or looked at yet** | [not-tested](docs/not-tested.md) |
