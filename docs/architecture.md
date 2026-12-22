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
| WebGL missing or lost | a still picture for every line (101 in `public/fallback`), voice continues, one button to try 3D again |
| Slow phone | lighter models and effects; the picture lowers its own resolution when frames are late |
| No Bengali voice | words appear by themselves |
| Offline | the web app opens from its cache after the first visit; the APK holds everything |
| A lesson file fails | an error page with a retry |
| Tab hidden | drawing, voice and sound stop |

## Limits

Real-time 3D runs in software in the test machine, so frame rate on real phones is **not measured**.
