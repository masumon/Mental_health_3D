# Architecture

```
content (JSON)  ->  schema check  ->  lesson player  ->  cues  ->  3D engine (anatomy + stage)
                                          |                          |
                                          +-> narration chain        +-> labels, touch, physiology
UI (React): pages, controls, settings     +-> calm sound (Web Audio), ducked under the voice
```

| Folder | Responsibility | Knows about |
|---|---|---|
| `src/content` | Lessons, topics, evidence, anatomy and camera names | nothing |
| `src/lesson` | Schema, the state of the picture at any second, the player | content |
| `src/narration` | Which voice speaks a line, swappable voice packs | content |
| `src/engine` | Anatomy, materials, nerve paths, labels, camera, loop | Three.js |
| `src/stage` | Places and people: figure rig, poses, moods | Three.js |
| `src/world` | The home landscape, breathing guide, generated sound | Three.js, Web Audio |
| `src/ui` | Pages and controls | all of the above |
| `android` | WebView shell, phone voice, back button | the built site |

**The engine is not React.** React says what should be shown; the engine decides how to draw it. A lesson is data: a new topic adds a JSON file, and a new place or person if the story needs one.

**State is computed, not remembered.** `resolve.ts` works out the full picture for any second of a scene, so seeking, replaying and resuming always give the same image.

## Where new things go

One pattern for each kind. If something fits none of these rows, write the new pattern here in the same change.

| New | Files | Registered by | Checked by |
|---|---|---|---|
| **Story** | `tools/content/<id>.source.mjs` (scenes, lines, sources), `tools/content/<id>.meta.json` (`names`, `noFact`) | one entry in `src/content/topics.json`; `npm run content` writes `src/content/lessons/<id>.json` | `tests/unit/content.test.ts` finds it by itself; `tests/e2e/stories/<id>.mjs`; `tests/unit/stories/<id>.test.ts` if it has a rule of its own |
| **Place** | `src/stage/places/<place>.ts`, a function that returns `group, cast, light, shots, marks, update` | its id in `places/ids.ts`, its maker in `places/index.ts`, its sound in `places/sound.ts`, one entry on each line; marks that are only its own in `OWN` in `src/stage/Stage.ts` | types |
| **Person** | one entry in `tools/people/people.mjs`; `tools/people/build.mjs` makes the model | the id in `WHO` in `places/ids.ts` | `npm run e2e -- model`, and by eye |
| **Child or teenager** | a body of their own, built in `tools/people/people.mjs`; `tests/unit/people.test.ts` checks it. Only a grown person without a figure borrows one (`BORROWED` in `src/stage/young.ts`). Always clothed | the same `WHO` | by eye, from every side |
| **Pose** | `src/stage/poses.ts` | its name | by eye |
| **Source** | the end of `src/content/evidence.json`: what it supports, its limits, the day it was opened | its id in the `ev` of a line | content tests; `npm run register` |
| **Body part, nerve or hormone** | names and views in `src/content` (anatomy), drawing in `src/engine`; lines carry sources like a story's. More: [body guide](body-guide.md), [body scene](body-scene.md) | the anatomy list | content tests |
| **Exercise, therapy, first aid** | the words in `src/content`, the page in `src/ui`, a place in `src/stage/places` if it happens somewhere | a route in `src/ui/App.tsx` | its suite in `tests/e2e/run.mjs` |
| **Helpline** | only `src/config/emergency.json`, with the official page and the day it was checked | nothing else | `tests/unit/config.test.ts` |
| **Recorded voice** | `public/voice/`, once it is cleared in writing | `src/content/voice-pack.json`, by line id | `voice` suite |
| **Topic** | its outline in `docs/research/topics.json` | its state in `docs/topics/state.json`; `npm run specs` writes the page | nothing |

Three rules keep it one pattern: **words are data** (no Bengali sentence of a story inside `src/engine` or `src/stage`), **generated files are never edited by hand**, and **a story never needs a change in the player**.

## Voice chain

`recorded file -> Android phone voice (window.MindVoice) -> browser voice (bn-BD first) -> timed words on screen`

`src/content/voice-pack.json` maps a line id to a sound file. Replacing a voice means replacing that file and the recordings; no lesson changes. Subtitles stretch to the length of the recording.

### Android bridge (`window.MindVoice`)

| Method | Does |
|---|---|
| `hasBengali()` | true when the phone has a Bengali voice |
| `speak(id, text, rate, volume, pitch)` | speaks; start, end and error come back as events with the same id |
| `stop()` | silence |

There is no server and no other API.

## Failure and fallback

| When | Then |
|---|---|
| WebGL missing or lost | a still picture for every line (in `public/fallback`; if one is not drawn yet, `public/still.svg`), voice continues, one button to try 3D again |
| Slow phone | lighter models and effects; the picture lowers its own resolution when frames are late |
| No Bengali voice | words appear by themselves |
| Offline | the web app opens from its cache after the first visit; the APK holds everything |
| A lesson file fails | an error page with a retry |
| Tab hidden | drawing, voice and sound stop |

## Limits

Real-time 3D runs in software in the test machine, so frame rate on real phones is **not measured**.
