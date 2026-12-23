# Work that needs a real PC or phone

The app was built on a machine with no graphics card, speaker, phone or Google downloads. These jobs could not be done there. For each: do it, write the result with the date, device and version at the bottom, and open an issue or fix what fails.

## 1. Set up the PC (Windows)

1. Install [Git](https://git-scm.com/downloads), [Node.js 22 or later](https://nodejs.org), [VS Code](https://code.visualstudio.com) and Chrome. All are free.
2. In VS Code's terminal, run the four commands in [AGENTS.md](../AGENTS.md#run-it).
3. `npm run check`. It runs types, build, missing pictures, tests and browser suites in the right order and writes `test-results/check.txt`. Give that file to the coding agent if anything fails.

`npm run e2e` has never been run on Windows. If a suite fails there and not on Linux, suspect the browser first (see `launch()` in `tests/e2e/lib.mjs`).

## 2. See it with a real graphics card

`npm run dev`, open every story in Chrome at full width, then press F12 and choose a phone in the device bar. Watch for: jerks when a scene changes, flicker where surfaces meet, faces cut by the frame, dark or burnt-out places, hands through things. Compare with the [quality bar](quality-bar.md).

## 3. Build the APK in Android Studio

1. Install [Android Studio](https://developer.android.com/studio). Let it install SDK Platform 36 when it asks. Accepting Google's licence is the owner's to do.
2. `npm run build` first. The app packs what is in `dist/`.
3. Open the **`android`** folder, not the root. Let it sync; it downloads Gradle 9.9.4 and the Android plugin the first time.
4. **Build > Build APK(s)**. The file is `android/app/build/outputs/apk/debug/app-debug.apk`.
5. Without opening Android Studio, in PowerShell from the root:

   ```powershell
   $env:JAVA_HOME = "C:\Program Files\Android\Android Studio\jbr"
   $env:ANDROID_HOME = "$env:LOCALAPPDATA\Android\Sdk"
   npm run build
   cd android
   .\gradlew.bat assembleDebug
   ```

   Those are Android Studio's usual folders. If yours differ, change the first two lines.
6. After any change to the web code, run `npm run build` again before building the APK.

This Gradle build has never been run. Only a debug build made with Debian's tools has.

## 4. Run it on real phones

At least one cheap phone (3 GB of memory or less) and one newer one, Android 7 or later.

1. On the phone: Settings > About phone, tap "Build number" seven times, then switch on **USB debugging**.
2. Connect it and press **Run** in Android Studio, or copy the APK over and open it.
3. Go through:
   - [ ] opens in Bengali, nothing cut off, status bar and notch do not cover buttons
   - [ ] each story from start to end, upright and sideways
   - [ ] the phone's Bengali voice speaks; if it has none, words appear
   - [ ] Back goes one step back, and does not close the app from inside a story
   - [ ] a phone call, or switching apps, stops the voice, and the story continues after
   - [ ] the hide button shows the calendar at once and silence with it
   - [ ] a helpline button opens the dialler with the right number. **Do not make the call.**
   - [ ] aeroplane mode: everything still works
   - [ ] text at the largest size; TalkBack on, home page and one story

## 5. Voice

On the phone: Settings > Accessibility (or System) > Text-to-speech, choose Google's engine and install Bengali (Bangladesh). Then listen to one whole story and the calm page.

- [ ] sounds like Bangladesh, words are right, names and numbers too; 999 is said "নয় নয় নয়"
- [ ] calm parts feel slow and kind, not sleepy or broken; stories do not drag
- [ ] nothing is cut off at the end of a sentence

The pace is in `src/narration/pace.ts`. Write down any word it says wrongly, with the line.

More human voices can be made free on the PC: [voice-making.md](voice-making.md). Making and hearing them is fine now; putting them into the app waits for part 1 of that page.

## 6. Sound

With the phone's speaker, then with headphones, at a low and a middle level: each place, rain, river, birds, music, the breathing page.

- [ ] nothing startles, hums, clicks or tires the ear; no seam in the loops
- [ ] the sound sinks under the voice

Levels were set by measurement only; nobody has listened.

## 7. Speed, heat and battery on a cheap phone

1. Connect by USB, open `chrome://inspect` in Chrome on the PC, choose the app, open **Performance**, and record 20 seconds of each story, scene changes included.
2. Write down: seconds to the first picture, usual and lowest frames a second, longest freeze.
3. Play stories for 15 minutes. Write down battery lost and whether the phone is hot to hold.

If it is below the target in the [quality bar](quality-bar.md), lower the work for the "low" quality level first (`src/engine/types.ts`, `src/stage/Stage.ts`), not the picture for everyone.

## 8. Other browsers

Safari on an iPhone and Firefox on the PC: open the home page, one story, the help page.

## 9. With people

Only after the clinical review: five or more people who read little, in the village and in the city. Ask them to tell the story back. Do not ask about their own illness, and do not write down names.

## 10. The website

`npm run build` makes the whole site in `dist/`; it is plain files and works from any folder of any web host. `npm run preview` shows it on the PC. Do not put it on a public address before the clinical review and the owner's yes.

## Results

| Date | What | Device, version, commit | Result |
|---|---|---|---|
| | | | nothing recorded yet |
