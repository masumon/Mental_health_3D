---
name: test-on-phone
description: 'Puts the app on a real Android phone and measures it: APK, speed, heat, battery, offline, TalkBack, Bengali voice. Use for jobs 2, 8 and 9 of the work list, or when asked for an APK.'
---

# Test on a phone

Pages: [PC and phone work](../../../docs/pc-and-phone-work.md) has each step and list; what to install: [needs](../../../docs/needs.md).

1. Quick look, no APK: `npm run dev -- --host`, open the Network address on the phone.
2. APK: `npm run build`, then `.\gradlew.bat assembleDebug` in `android`, with `JAVA_HOME` and `ANDROID_HOME` as `npm run doctor` shows them.
3. `adb devices`, then `adb install -r android/app/build/outputs/apk/debug/app-debug.apk`. The owner allows it on the phone.
4. Go through §4 to §7 of that page. Let the owner say what they see and hear; write their words down.
5. Do not call a helpline. Check only that the dialler opens with the right number.
6. If it is slow: fewer shadows, smaller textures, fewer people far away. Faces and hands last.

A debug APK is for the owner's own phone. A release key and sharing it with others are the owner's to decide.

**Done when** the numbers, the phone's model and the date are in [not-tested](../../../docs/not-tested.md).
