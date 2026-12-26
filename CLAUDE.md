# মন ও মস্তিষ্ক 3D

Short 3D stories in Bengali about mind, brain and body, for people in Bangladesh. One codebase: website and Android APK. React 19, TypeScript, Vite, Three.js. No account, server or tracking. Zero cost.

**Aim:** the person is living 3D, outside and inside (brain, organs, hormones, layer by layer); the room may be a picture or video. Few words. Real, calm, smooth on a phone. Answer the owner in short, plain Bengali.

**To work:** use the `next-step` skill (`/next-step`). It also answers "নির্দেশনা পড়ুন", "কাজ শুরু করুন" and "চালিয়ে যান". One row of "দ্রুত পথ" in `docs/plan.md` a chat, then `/clear`.

**Real phone: the hold ended on 26 December 2026**, the owner asked for it; the next paragraph applies. (If the owner puts it on hold again: until the owner asks, do not touch a real phone, even if `adb devices` shows one. Skip its lines, write them in `docs/not-tested.md`, and carry on with all other work. Never stop, wait or ask because of the phone; a row whose only open lines are phone lines counts as done for going on to the next one. Where the emulator is needed, name its serial. The next paragraph applies again only after the owner asks.)

**The phone is here (the owner, 25 December 2026, evening):** when `adb devices` shows a real phone, test on it and leave the emulator off. Always name the serial (`adb -s <serial>`), install with `-r` so that its data stays, put back every setting you change, and look at no other app. Only TalkBack stays on the emulator: `tools/talkback.py` can touch no real screen. No phone connected: use the emulator, never wait; mark a step ◐ when only its real-phone lines are left (`docs/not-tested.md`, "ফোন হাতে এলে"). Emulator numbers are not phone numbers.

**Better is welcome (the owner, 25 December 2026):** without asking, use a better technology or plan than the one written, and fix or improve any gap, as long as the aim above holds. Show it is better (before and after), and write it into the plan and `docs/work-log.md`. "Never", zero cost and "Ask the owner first" below still hold; a new navigation or overall look is shown to the owner as pictures.

## Where things are

| Need | Place |
|---|---|
| order of work, what counts as done | `docs/plan.md`, only the current part; it names what to look up in `docs/implementation-plan.md` |
| final look, layout and sizes | `docs/new-look.md` |
| behaviour it does not cover | `docs/prototype/` |
| rules, commands and folders in full | `AGENTS.md`, search it, do not read it whole |
| stories (edit these, then `npm run content`) | `tools/content/<story>.source.mjs` |
| people and places; body and drawing; pages | `src/stage`; `src/engine`; `src/ui` |
| what nobody has tested | `docs/not-tested.md` |

## Commands

`npm run dev` · `npm run typecheck` · `npm test` · `npm run build` · `npm run check -- quick` · `npm run e2e -- <suite>` · `npm run stills -- <line id>` · `npm run doctor` (what this PC has)

PowerShell refuses `npm`: use `npm.cmd`. APK: `npm run build`, then in `android` `.\gradlew.bat assembleDebug`.

## Spend few tokens

Search before reading, and read only the lines needed. Long output goes to `test-results/`; read the errors. No subagents, no new plugin or MCP server (a better free library is fine, with its licence noted). Three failures on one thing: stop and explain.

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

## Ask the owner first

Money, accounts, accepting terms, release keys, public release, a new recorded voice. Free programs a step needs may be installed; check first and use what is there.
