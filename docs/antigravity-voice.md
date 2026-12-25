# কণ্ঠ বানানো: Antigravity-র পুরো কাজ

**মালিক শুধু বলবেন:** "docs/antigravity-voice.md পড়ুন এবং কাজটা শেষ করুন।"

This file is the whole job for the agent (Antigravity or any other). Read it to the end once, then work through the steps by yourself. Speak to the owner in short, plain Bengali. Read `AGENTS.md` only by searching it; its "Never" rules hold.

## The job in three lines

1. Make a recorded voice for every spoken line of the app (5,203 lines, about 7 hours of sound) with Libra-TTS, the voices the owner chose.
2. Put them into the app, small enough: 60 MB or less.
3. Prove it with the tests, build the APK, commit, and tell the owner what to listen to.

The tool is ready: `tools/voice/make.py`. Do not write another one, and do not use another voice service: Gemini's terms do not allow apps that people under 18 are likely to use, and this app has stories for teenagers.

## What the owner has settled

| Question | Answer |
|---|---|
| Whose voices | The owner stated on 25 December 2026 that they are ABO ENTERPRISE's, that permission has been obtained, and that they go into every story. Recorded in [assets-and-licences.md](assets-and-licences.md). Do not ask again and do not stop for it. The paper is checked by the owner before public release |
| Which voice for whom | `tools/voice/cast.json`. Do not change it |
| The words | Settled for all 62 stories. Do not change a story's text for the voice; a wrong pronunciation goes into `tools/voice/say_as.json` |
| Money | None. Never buy compute units, never add a card |

## Measured on 25 December 2026

Ten real lines on the owner's PC (Ryzen 7 7730U, no graphics card), while other work was running:

| Way | For 1 second of sound | One take of all lines | The whole job, about 1.7 takes a line |
|---|---|---|---|
| PC, one at a time | 2.5 s | 18 h | about 30 h |
| PC, two at a time | 1.75 s together | 12.3 h | **about 21 h** |
| Colab, T4 card | **not measured**; the notebook measures it first | ? | ? |

- 1.7 takes a line is an estimate from a small sample: 12 lines, taking the first with a score of 0.6 or less, three takes at most. Danger signs always get all three.
- Two at a time leaves about 2 GB of memory free beside other work. **Never three on this PC.**
- Size of all lines: MP3 as made 152 MB; Opus at 20 kbit/s 64 MB; at 18 about 59 MB; at 16 54 MB (from 100 finished lines).

## Before you begin

Run these in the repository's folder:

```powershell
git status --short
git log --oneline -3
Test-Path test-results\auto\running
.\.venv-voice\Scripts\python.exe tools/voice/make.py left
```

**Another agent may be working here.** If `test-results/auto/running` exists and the process number in it is alive (`Get-Process -Id (Get-Content test-results\auto\running)`), then until it ends:

- do steps 1 to 3 only. They write nothing but `voice-build/`, which Git ignores;
- do not edit, commit, build, run tests, switch branch or stop that process;
- leave `tools/voice/hold` where it is. It keeps the other agent from making the same voices.

Files changed by someone else stay as they are. Never `git reset`, `git checkout .`, `git stash` or `git clean`.

## Step 1. Colab, the fast way

The owner has Google AI Pro, which gives Colab compute units every month.

1. Open this in the browser: `https://colab.research.google.com/github/masumon/Mental_health_3D/blob/feature/work/tools/voice/colab.ipynb`
2. Runtime → Change runtime type → **T4 GPU** → Save. Then Runtime → **Run all**.
3. **Only the owner may do these:** sign in to Google, answer "Run anyway" (the notebook comes from GitHub), and allow Google Drive. Ask once, in one message, then go on. Never type a password.
4. Cell 2 prints the speed. Write its `FASTEST` line into the table above.

| What cell 2 shows | Do |
|---|---|
| 12 h or less for one take | stay on Colab |
| more than 12 h | the PC is as good: stop the notebook (Runtime → Disconnect and delete runtime) and go to step 2 |
| "The graphics card is not used", or an error | read the printed error, repair it in the notebook's own cell, run again. Three failures: go to step 2 |
| no T4 to be had | try again after an hour, once; then step 2 |

The notebook saves to the owner's Drive, folder `mind-3d-voice`, every three minutes. If Colab disconnects, open the link again and Run all: it goes on where it was. Look in every half hour, not more often.

When it says `DONE`, `takes.zip` is in Drive and in Downloads. Bring it home:

```powershell
.\.venv-voice\Scripts\python.exe tools/voice/make.py bring "$env:USERPROFILE\Downloads\takes.zip"
```

It adds only missing lines, keeps the ones already here, and says how many are left. Then disconnect the runtime, so that no units are spent for nothing.

## Step 2. The PC, for what is left

Use this when Colab did not work, or for the lines it left.

```powershell
.\.venv-voice\Scripts\python.exe tools/voice/make.py samples
.\.venv-voice\Scripts\python.exe tools/voice/make.py make --takes 3 --enough 0.6 --workers 2 *> voice-build\make.txt
```

- Start it only with 7 GB of memory free or more, and no browser tests or emulator running. With less, use `--workers 1`.
- Run it in its own terminal, in the background. It can be stopped at any time; the same command goes on from there.
- Do not let the PC sleep. Ask the owner to keep it plugged in; do not change its power settings yourself.
- Colab and the PC may work at the same time, but then they make the same lines twice. Use one.

`make.py left` must say `0 lines left`. For a line that says `FAILED`: `make.py redo <id>`, up to three times. For `SKIPPED`: write how the word is said in `tools/voice/say_as.json`, then `make` again. A line that still fails is spoken by the phone's own voice; put its id in the report.

## Step 3. Look over what was made

No machine can hear feeling. Do not say a voice is good; say what was measured.

1. In `voice-build/takes/lines.json`, list the lines whose `bad` is over 2.0. `redo` those once.
2. List every line whose text has ৯৯৯, by id and file, for the owner's ear.
3. The minute with six kinds of voice: `voice-build/samples/six.mp3` (from Colab: `six.mp3` in the Drive folder).

## Step 4. Into the app

Only when no other agent is working (see "Before you begin"). First `git switch feature/work` and `git pull --ff-only`.

```powershell
.\.venv-voice\Scripts\python.exe tools/voice/make.py pack --opus 18
npm.cmd run typecheck
npm.cmd test
npm.cmd run build
npm.cmd run check -- quick
npm.cmd run e2e -- quiet
npm.cmd run e2e -- voice
npm.cmd run e2e -- panic-inside
```

- `pack` writes `public/voice/` and `src/content/voice-pack.json`. Do not edit that JSON by hand.
- The lines must play, not only exist: open a story in the built app and see that an `.ogg` file is loaded and its `ended` event comes, in Chrome and in the emulator.
- An older iPhone may not play Ogg Opus. Check that a line that cannot be played falls back to the device's own voice and that the subtitles go on. If it does not, repair that and add a unit test.
- Size: `public/voice` must be 60 MB or less. If it is more, use `--opus 16`.
- A red test is repaired, never skipped. The same failure three times: stop and explain.

Then the APK, and open it in the emulator (skill `test-on-phone`):

```powershell
cd android; .\gradlew.bat assembleDebug
```

`npm run build` must come before it. `npm.cmd run doctor` shows `JAVA_HOME` and `ANDROID_HOME`.

## Step 5. Save it

1. `docs/plan.md`: row ১২ of "দ্রুত পথ" ☑ with the date, only if every test above was run and passed.
2. `docs/work-log.md`: one short entry with the real numbers (lines made, lines left, size, hours, tests).
3. `docs/not-tested.md`: hearing by a person, a real phone, an iPhone.
4. `docs/for-owner.md`, at the top: listen to `six.mp3`, the ৯৯৯ lines, and one story each for a woman, a man and a child.
5. Delete `tools/voice/hold`.
6. Commit only your own files (`public/voice`, `src/content/voice-pack.json`, `tools/voice`, the documents above) and push `feature/work`. Never `main`, never force. Never commit `voice-build/`, a key or a personal detail.

## Never here

- Never clone or imitate a real person's voice, and never record a child.
- Never change a helpline number or its reading.
- Never call the voices approved, reviewed or safe.
- Never say something was heard or tested if it was not.
- Never pay, accept terms, or publish for the owner.

## The report to the owner, in Bengali, eight lines at most

কত লাইন হলো, কত বাকি (id সহ) · কত MB · কত ঘণ্টা লাগল · কোন পরীক্ষা পাস, কোনটা হয়নি · APK কোথায় · কোন তিনটা জিনিস কানে শুনতে হবে।
