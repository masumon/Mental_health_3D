# For the cloud agent (Claude Code on the web)

> **সংক্ষেপে, মালিকের জন্য:** কাজ এখন দুই ভাগে। **Cloud agent** code, গল্প, docs, গবেষণা আর ব্রাউজার ছাড়া চলা পরীক্ষা করবে, তারপর `feature/work`-এ push করবে। **PC agent** (মালিকের Windows PC) শুধু `git pull` করে browser test, স্থির ছবি, build আর APK চালাবে, ফল [pc-report.md](pc-report.md)-এ লিখে push করবে। দুজনের কথা হবে এই দুই পাতায়।

Read [AGENTS.md](../AGENTS.md) first. Its rules, its **Never** list and the gate before a tick hold for you in full. This page only says how the work is split between you and the PC, and what to do next.

## Who does what

| | Cloud agent (you) | PC agent (owner's Windows PC) |
|---|---|---|
| Writes | code, stories (`tools/content/*.source.mjs`), places, people specs, tests, docs, research with opened sources | only [pc-report.md](pc-report.md), the generated stills in `public/fallback/`, and models it built |
| Runs | `npm ci`, `npm run typecheck`, `npm test`, `npm run build`, `npm run content`, `npm run specs`, `npm run sheets`, `npm run register` | browser suites (`npm run e2e`), `npm run stills`, `npm run check`, Gradle and the APK, looking at pictures, the phone |
| Pushes to | `feature/work` | `feature/work` only |
| Never | says a browser suite, a picture or the APK passed: you cannot run them. Write "not tested on the PC yet" | changes code beyond a one-line fix it has proved |

`main` holds only what has been tested. Since 2026-12-24 one agent moves it, the cloud test agent, and only by fast-forward, in [rounds](now.md#rounds-to-main). Nobody else pushes to `main`, the PC agent included; never force-push, never rewrite history.

> **Changed by the owner, 2026-12-24:** the browser suites and the stills are run in the cloud now, by one cloud test agent (Chromium draws in software there, so speed and the exact look on a phone still need the PC or a phone). The PC keeps the APK and the phone. Where this page says "the PC runs the suites or the stills", read "the cloud test agent".

## The round

1. `git pull` on `feature/work`. Read the newest part of [pc-report.md](pc-report.md): what passed, what failed and why, with the log lines.
2. Take the first open item from **What to do next** below (or a failure from the report). Read the files involved before you change anything.
3. Make the smallest change. Add a unit test when one can catch the fault.
4. `npm run typecheck && npm test && npm run build` must be green. For content: `npm run content`, then `specs`, `sheets`, `register` as AGENTS.md says.
5. Commit with a message that says what and why. Push to `feature/work`.
6. In [pc-report.md](pc-report.md), under **Waiting for the PC**, add one line per thing the PC must run or look at: the suite names, the stills (`npm run stills -- <ids>`), or "build the APK". Be exact: the PC agent works only from this list.
7. Update [work-log.md](work-log.md) and [not-tested.md](not-tested.md) as AGENTS.md says.

Batch several fixes into one round when they can be tested together: each PC run costs the owner time.

## What the cloud cannot do, and how to get it done

- **WebGL, pictures, browser suites:** no GPU here. Ask the PC through **Waiting for the PC**.
- **People models** (`tools/people/build.mjs <mhdir> <name>`): needs the MakeHuman base mesh, skeleton, weights and targets. They are CC0 ([makehumancommunity/makehuman](https://github.com/makehumancommunity/makehuman), `LICENSE.ASSETS.md`). You may sparse-clone `makehuman/data/3dobjs`, `rigs`, `targets` and flatten the targets as the PC did, or change the specs in `tools/people/people.mjs` and ask the PC to rebuild: write the names under **Waiting for the PC**.
- **Anything that needs the owner** (money, accounts, keys, terms, release, his eye, ear or phone): write it in pc-report under **For the owner**, in Bengali, in the fixed form of [needs](needs.md).

## What to do next, in order

The live, ordered list with who holds what is on **[now.md](now.md)**; take your item there and write your row first. The notes below explain the cloud items.

The state on 2026-12-24: 68 browser suites pass on the PC; jobs 1 and 1খ are almost done. Details: [work-log](work-log.md), newest entry.

1. **Browser suites still failing** (latest list in [pc-report](pc-report.md)):
   - `two-mirrors`: the mark `kapor` lands just off the left edge on a phone (x ≈ -3). The touch framing is `fitMarks` in `src/engine/AnatomyEngine.ts`; find why it stops short here.
   - `hurt-at-home`: after opening `#/lesson/hurt-at-home/hm-close` and pressing start, the test waits for a heading `নিজের মাপে` (the scene title). The app shows scene titles only in `.chapter`, not as a heading. Decide whether the start card should show the scene a deep link opens (better for someone who comes back to one scene), or whether the test is old; change one of them and say why.
   - `voice`: the stand-in Android voice (`window.MindVoice` in `tests/e2e/run.mjs`) is never asked to speak within 20 s with `quality: 'off'`. Check that the lesson plays without 3D (`onReady` in `src/ui/LessonPage.tsx`) and that `AndroidVoice` in `src/narration/voices.ts` is chosen.
   - `child-away`, `ways`, `body`, `after-divorce`: fixes are pushed (hostel `add()`, test words); wait for the PC's result.
2. **Job 3, the children** ([work list](pc-agent-work-list.md#৩-আসল-শিশু-ও-কিশোরের-শরীর)): 25 children now have their own models in `public/models/people/` (built, heights at the WHO median). Remove those 25 names from `BORROWED` in `src/stage/young.ts` (keep `sakib` and `emon`, who have no model yet), check that `Stage.ts` loads `models/people/<name>.glb` for them, then ask the PC for the stills of every lesson that shows a child and for the suites of those lessons.
3. **Job ১গ, formatting**, exactly as the work list says: one commit of its own, nothing else in it.
4. **Job ৪, faces**: the MakeHuman expression units are in the PC's data (`expression-units`): squint → `eye-*-slit`, wide → `eye-*-opened-up`, brow in → `eyebrows-*-inner-up`, brow down → `eyebrows-*-down`, smile → `mouth-corner-puller`, press → `mouth-compression`, jaw → `mouth-open`, round → `mouth-pursing`, spread → `mouth-retraction`. Add them as morph targets in `tools/people/build.mjs`, drive them from the moods in `src/stage/Figure.ts`, then ask the PC to rebuild the people and redraw.
5. Then jobs ৫ to ১১ of the [work list](pc-agent-work-list.md), in its order.

## Rules worth repeating

- Every fact, figure and helpline needs a source you opened. Phone numbers only from `src/config/emergency.json`.
- Never edit the generated files AGENTS.md lists; change the source and run the generator.
- Children are always clothed; no rope, fan, railing, deep water, blade or medicine strips near someone in a very low mood.
- Say "not tested" for anything you did not run.
