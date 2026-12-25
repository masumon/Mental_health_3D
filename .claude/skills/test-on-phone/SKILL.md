---
name: test-on-phone
description: 'Puts the app on an Android phone, or on the emulator when no phone is there, and measures it: APK, speed, heat, battery, offline, TalkBack, Bengali voice. Use for jobs 2, 8 and 9 of the work list, or when asked for an APK.'
---

# Test on a phone

Pages: [PC and phone work](../../../docs/pc-and-phone-work.md) has each step and list; what to install: [needs](../../../docs/needs.md).

1. Quick look, no APK: `npm run dev -- --host`, open the Network address on the phone.
2. APK: `npm run build`, then `.\gradlew.bat assembleDebug` in `android`, with `JAVA_HOME` and `ANDROID_HOME` as `npm run doctor` shows them.
3. `adb devices`, then `adb install -r android/app/build/outputs/apk/debug/app-debug.apk`. The owner allows it on the phone.
4. Go through §4 to §7 of that page. Let the owner say what they see and hear; write their words down.
5. Do not call a helpline. Check only that the dialler opens with the right number.
6. If it is slow: fewer shadows, smaller textures, fewer people far away. Faces and hands last.

## No phone: the emulator

The owner's phone is away (25 December 2026) and the owner has said to use the emulator on this PC. Building the debug APK and installing it there needs no further yes.

1. `adb devices`. An `emulator-…` line marked `device` is ready: use it. Otherwise `emulator -list-avds` (in `$env:ANDROID_HOME\emulator` when it is not on the path) and take one that exists. No name shown: look in Android Studio, Device Manager. A new system image has a licence: the owner's.
2. Start it so that the terminal stays free: `Start-Process "$env:ANDROID_HOME\emulator\emulator.exe" -ArgumentList '-avd','<name>','-gpu','host'`. Wait until `adb shell getprop sys.boot_completed` gives `1`.
3. Install with the serial that `adb devices` shows: `adb -s emulator-5554 install -r android/app/build/outputs/apk/debug/app-debug.apk`.
4. Open a scene, then `chrome://inspect` in the PC's Chrome, `inspect` under the app, and in its console `__engine.stats()`.
5. In the same console see what draws: `(g => g.getParameter(g.getExtension('WEBGL_debug_renderer_info').UNMASKED_RENDERER_WEBGL))(document.createElement('canvas').getContext('webgl2'))`. "SwiftShader" or "llvmpipe" is software: write that beside the number.
6. Write "emulator", the AVD's name and the date beside every number. Compare only with numbers from the same AVD.
7. TalkBack: `adb shell settings put secure enabled_accessibility_services com.google.android.marvin.talkback/com.google.android.marvin.talkback.TalkBackService`, then `accessibility_enabled 1` and `touch_exploration_enabled 1` the same way. `python tools/talkback.py sheet h n n p540,1570 t` swipes, touches and double-taps; the green box is where TalkBack is. Afterwards delete the first setting and put the other two to 0. Do not run it beside a build or the browser suites.

The emulator cannot settle real speed, heat, battery, how the Bengali voice sounds, or how touch feels. Those lines wait in [not-tested, "ফোন হাতে এলে"](../../../docs/not-tested.md#ফোন-হাতে-এলে).

A debug APK is for the owner's own phone. A release key and sharing it with others are the owner's to decide.

**Done when** the numbers, the phone's model or "emulator", and the date are in [not-tested](../../../docs/not-tested.md).
