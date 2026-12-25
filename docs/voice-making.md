# Making the voice, free, on your own computer

For the owner's PC and the coding agent on it. The tool is `tools/voice/`. It speaks every line of the app with a free model, offline, and prepares the files the app plays. Nothing here costs money or needs an account.

**State, 23 December 2026.** The owner heard two samples made this way (Nina, a woman; Omar, a man) and said both are right, and asked for them to be more natural still. The same evening they heard the polished second pair and said both sound natural: **Nina and Omar, made this way, are the chosen narrators.** Then they chose the children by ear too: **Tuni for the girls** and **Tutul 1 for the boys** ("টুটুল ১ ভালো"). All four voices the stories need are settled. **Not yet allowed in the app**: part 1. The second pair was made on Linux with this model and this clean-up, the takes chosen by hand from the measures; the samples are with the owner, not in this repository. `make.py` has spoken three short children's lines on Linux as a check that it works. It has **not** been run over the app's lines, and is **not tested** on Windows.

**25 December 2026.** Six kinds of voice in one minute: `python tools/voice/make.py samples` writes `voice-build/samples/six.mp3` (woman, man, girl, boy, old woman, old man; the lines are under `samples` in `cast.json`). `make` does it first when the file is not there. The model has no old voice, so `older` in `child.py` makes one from a grown reader: 12% slower, 6 to 7% lower, a little darker, no shaking. Tried on finished lines read by other voices; the six themselves are **not made and not heard yet**.

## 1. Before anything goes into the app

| Question | Answer found on 23 December 2026 |
|---|---|
| The model | [Libra-TTS](https://huggingface.co/Ekam/Libra-TTS), Apache License 2.0, code and model. Commercial and app use allowed; keep its licence text with the app |
| Whose voices are Nina, Omar and the other six? (The children are made from two of those six, Sofia and Jon) | **Not stated.** Its page says the model learnt from more than 9,000 hours of speech made by a larger model that its maker had fine-tuned from Qwen3-TTS. It does not say what that fine-tuning used |
| Does the larger model's maker say? | [Qwen3-TTS CustomVoice](https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-CustomVoice) (Apache 2.0) has nine voices with other names, and no Bengali. Neither its page nor its [technical report](https://arxiv.org/abs/2601.15621) says whose voices they are or that anyone agreed |
| Agreement of the speakers | **Not found anywhere** |

**The risk in one sentence:** a licence covers the model, not a person's voice, so if one of these voices turns out to be a real person who never agreed, the app would have to take it out and could face a complaint.

This repository's rule ([assets and licences](assets-and-licences.md#voice)) asks for licence, the speaker's consent and zero cost in writing. The first and the last are there; the second is not. `make.py pack` refuses to put sound into the app while `cleared` in `tools/voice/cast.json` is `false`. An agent must not set it to `true`; that takes the maker's written answer, or the owner's written decision knowing the risk above, recorded in assets-and-licences.md.

A question the owner can send the maker (the model's page has a Community tab; posting there is public and needs an account):

> Hello, and thank you for Libra-TTS. I am making a free Bengali mental health education app and would like to use the voices Nina and Omar for narration, and Sofia and Jon, changed in pitch and size, for a girl and a boy in the stories. Teenagers may use the app too. Could you tell me where the eight voices come from? Are they fully synthetic, or based on real speakers, and if so, did the speakers agree to their voices being used in apps like this? Thank you.

## 2. Set it up (once)

Needs Python 3.10 or later, about 3 GB of free disk and 8 GB of memory. A graphics card is not needed. In PowerShell, in the repository's folder:

```powershell
py -m venv .venv-voice
.\.venv-voice\Scripts\Activate.ps1
pip install -r tools/voice/requirements.txt
python tools/voice/make.py get
```

On macOS and Linux: `python3 -m venv .venv-voice && source .venv-voice/bin/activate`, then the same last two lines. `get` fetches the model's files (about 1.7 GB) into `voice-build/model`. After that no internet is needed. Git ignores `voice-build/` and `.venv-voice/`; never commit the model.

If PowerShell refuses to activate, use `.\.venv-voice\Scripts\python.exe` in place of `python`.

## 3. Make the lines

```powershell
python tools/voice/make.py list                   # what will be said, by which voice; names a number nobody has spelled out
python tools/voice/make.py try                    # thirteen lines, in voice-build/try: listen to these first
python tools/voice/make.py try --voice boy        # only Tutul; girl is Tuni
python tools/voice/make.py make --only low-mood   # one story
python tools/voice/make.py make                   # everything
python tools/voice/make.py redo lo-outside-3      # other takes of a line that sounds wrong
python tools/voice/make.py pack                   # into the app, only when part 1 is settled
```

`make` can be stopped at any time and goes on where it was. It makes four takes of each line (the same words, read again), cleans them and keeps the best by its measures. `--takes 2` halves the time. `--check` lets a speech recogniser judge the words as well (`pip install -r tools/voice/requirements-check.txt`, about 2 GB more).

**How long:** on a four-core machine without a graphics card, one take needed about three times as long as the sound it made. With all 62 stories and lessons in, there are 5,067 lines, by estimate about seven hours of sound: some 80 to 90 hours of computing for four takes of everything, half that with `--takes 2`. It can run over several nights. One story is about 80 lines: an hour or two. Start with one. All the children's lines together are 38.

When a story's words change, run `make` again: only the changed lines are made. `pack` leaves out a line whose words have changed since, and the phone's own voice reads it instead.

## 4. What makes it sound like a person

1. **Slowness from the reading, never from stretching.** The style asks the model to read slowly; the sound is never slowed afterwards. The pace the owner chose, about 70 words a minute with pauses counted, comes from reading and silence together (`src/narration/pace.ts`).
2. **Pauses by meaning.** Short inside a thought, longer between thoughts, longest before and after a breathing line. A comma gives a small pause and "।" a larger one. `tail` in `cast.json` adds silence after a line by tone; the app adds its own gap (0.6 s in stories, 1.25 s on the calm page).
3. **Breath and hesitation.** The model knows small marks inside a text: `<breath>`, `<short pause>`, `<long pause>`, `<sigh>`. In a trial of 48 takes with marks and 48 without, the marks made the pauses longer (Omar: 1.9 clear pauses a line in place of 1.5) but the words a little less clear to a recogniser (12 to 13 letters in 100 wrong in place of 10). So the tool adds none by itself. Put one in by hand where a line needs it, best just before "ধীরে ছাড়ুন", through `say_as.json`, and listen. Never use `<heavy breath>`, `<sob>`, `<cry>` or `<gasp>` in this app: they can frighten someone who is already struggling to breathe.
4. **Written for the ear.** `say_as.json` holds how a word is spelled for the voice. The words on the screen never change. Helplines are read digit by digit. Spelling a whole line the way it sounds (শাস for শ্বাস, সাহাজ্জ for সাহায্য) was tried and did not help, so ordinary spelling stays; `ভয়ঙ্কর` for `ভয়ংকর` is the one change kept. Words the recogniser still mishears most: প্যানিক, ঢেউ, শ্বাস. Listen to those.
5. **Several takes.** The same line comes out differently each time, like an actor's. The tool drops takes that rush, lose words, stay flat, wander or break off.
6. **Light clean-up** (`polish.py`): softens sharp "s", mends clicks, a little warmth, a soft end, the same loudness for every line (-20 LUFS, peak under -3 dB). No music, and no pitch change for grown people (the children are another matter: part 6); the only "room" is a trace too faint to hear as an echo. On most of the 80 or so takes measured, a machine's quality score rose a little after it, and on a few it did not.

## 5. Tone by scene

`tones` in `cast.json`. `make.py` chooses from what the lesson already says about a line.

| Tone | Where | How it is read |
|---|---|---|
| guide | the story, the body, what helps | calm, slow |
| tender | a companion's words, answers, hope, "আপনি একা নন" | soft, affectionate, slow |
| calming | the calm page and breathing | calm, slow, long silence after |
| inner | thoughts in the head | nearly whispered |
| steady | danger signs, ৯৯৯ | clear and steady, **not** slow or soft, never frightened |
| doctor | the doctor | steady, unhurried |
| talk | people talking to each other | warm, everyday pace |
| child | a child speaking | by mood, line by line: part 6 |

A woman's story is told by Nina, a man's by Omar.

**Who says which line** is written out for every story in [docs/voice](voice/README.md): the line's id, the person, a woman's or a man's voice, how to read it, the words. `npm run sheets` makes the lists again after a story changes, and `tools/voice/speakers.json` with them, which `make.py` reads. Run it before `make`. The lists serve a volunteer reader just as well as a machine.

## 6. Who sounds like whom

The model has eight fixed voices. All are adults; the two children are made from them, below. Nobody real is imitated, and none may be cloned.

Measured on 23 December 2026, two takes each of one line. **Chosen by pitch and clear words, not by ear.** The full list is in `tools/voice/cast.json`.

| For | Voice, and how it reads | Measured | Say plainly |
|---|---|---|---|
| Story, a woman | Nina, calm or tender | about 200 Hz | the owner's choice |
| Story, a man | Omar, calm or gentle | about 110 Hz, the lowest | the owner's choice |
| A mother, an older woman | Maya, warm and gentle; Sofia if Maya is taken | 186 to 199 Hz | Maya's words were less clear in one take of two: use more takes |
| A young woman | Aliya or Sofia | 193 to 214 Hz | |
| An old man, a father | Sam, calm; Bob if Sam is taken | 131 to 136 Hz | a grown man's voice, not a frail one |
| A young man, a teenage boy | Jon, warm | 145 to 166 Hz | sounds grown |
| A girl | `girl`: Sofia, made smaller | 253 to 257 Hz | the owner's choice (Tuni) |
| A boy | `boy`: Jon, made smaller | about 238 Hz | the owner's choice (Tutul 1) |
| Danger signs | the storyteller, "calm and steady" | "নয় নয় নয়" was heard as ৯৯৯ in most takes | check every one by ear |

### The children

Eleven children say or think 38 lines. **No child was recorded, and none may be.** The voices are made in two steps: a grown reader of the model reads in a childlike way, then `tools/voice/child.py` makes the voice smaller. `make.py` does both by itself for everyone whom `speakers.json` calls a girl or a boy.

| | Girl (Tuni) | Boy (Tutul 1) |
|---|---|---|
| Read by | Sofia | Jon |
| Asked for | "a small child…", "shy and curious…", slowly | "a young boy…, very slowly, high voice" |
| Then | everything 1.15 times higher: pitch, resonances and, by as much, speed | resonances (formants) 1.2 times higher; pitch set to a child's, 210 to 236 Hz by mood; 1.06 times longer |
| With | `scipy` | `praat-parselmouth`, the speech program Praat |

- **Why the boy comes from a man.** At eight, girls and boys speak at about the same pitch. The ear tells them apart by the resonances, about a tenth lower in the boy ([Perry, Ohde and Ashmead, 2001](https://quote.ucsd.edu/cogs156/files/2013/03/Perry-et-al.-2011.pdf)). A first boy made from a woman's voice sounded like a girl to the owner. The chosen one lies 10% below Tuni.
- **The mood of each line** is in `child_lines` in `cast.json`: curious, hurt, sad, excited or happy. An agent chose the moods from the words. Listen, and change one where it is wrong. A new child's line needs one; `list` names those without.
- **Keep the numbers.** They are what the owner heard. More than about 1.2 harms the words. If a line sounds false, use `redo` first, then another mood, and only then a number.
- **One size for all ages.** Pakhi is five and Parul twelve, and both get the same girl. To set one apart, copy `girl` under `children`, change `size` a little (nearer 1.1 for an older child), and name it under `people`. Let the owner hear it.
- **Licence.** `praat-parselmouth` is free under GPL-3. It is a tool on the PC only: do not put it, or code from it, into the app.

## 7. Listen, because no machine can

The measures catch missing words, wrong timing, clicks and flat reading. They cannot hear feeling, and nobody has judged these lines but the owner. For every story, a Bangladeshi listener goes through this:

- [ ] it sounds like someone from Bangladesh, and like a person
- [ ] every word is right: medical words, names, numbers, ৯৯৯
- [ ] the calm parts are kind and slow, not sleepy; danger signs are clear
- [ ] no breath or pause sounds like distress
- [ ] people in one scene can be told apart
- [ ] a child sounds like a child, a boy like a boy, and not like a cartoon

Write down the line's id. A wrong word goes into `say_as.json`; a wrong feeling gets `redo`.

## 8. Small on a phone

Files are mono MP3, 24 kHz, 48 kbit/s: 0.36 MB a minute, which every phone and browser plays. Seven hours is about 150 MB in all, one story about 2.5 MB. The website fetches a line only when it is spoken and keeps it for offline use. The APK carries everything, so it grows by the whole size. If that is too much, change `MP3_48` in `make.py` from 48 to 32 for a third less, and listen again: "s" and breath suffer first.

## 9. If these voices are never cleared

The other free path is a volunteer woman and man who read the lines and sign a consent form. They read from the lists in [docs/voice](voice/README.md), one file for each line, named by its id. Their recordings go into the same `voice-pack.json`, so nothing in the app changes. Until either is ready, the phone's own Bengali voice speaks.
