# Setup and release

## Requirements

Node 22 or later. For the APK: Java 17 or later (Android Studio brings its own; the checks on GitHub use 21). For the review file: Python 3 with `python-docx` and `pillow`, LibreOffice for the PDF.

No environment variables are needed to develop. A signed release reads four, never stored in the repository: `ANDROID_KEYSTORE`, `ANDROID_KEYSTORE_PASSWORD`, `ANDROID_KEY_ALIAS`, `ANDROID_KEY_PASSWORD`.

`npm run doctor` says which of these the PC has. What each job needs beyond them: [needs](needs.md).

## Website

```bash
npm ci && npm test && npm run build
npm run preview
```

`dist/` is plain files with relative addresses: it runs at a domain root or in a folder. Serve over HTTPS. Serve `index.html` and `sw.js` with `Cache-Control: no-cache`; files in `assets/` carry a hash and may be cached for a year.

## APK

**Quick debug build** (Ubuntu 24.04, no Google downloads, targets API 34):

```bash
sudo apt install aapt apksigner zipalign dalvik-exchange libandroid-23-java openjdk-21-jdk-headless
npm run build && npm run apk
```

**Android Studio or Gradle build** (Android SDK 36, targets API 36; the only way on Windows):

Step by step, for Windows: [pc-and-phone-work](pc-and-phone-work.md#3-build-the-apk-in-android-studio).

```bash
npm run build
cd android
./gradlew assembleDebug      # Windows: .\gradlew.bat assembleDebug; bundleRelease with the four variables set
```

To install a debug APK: copy it to the phone, open it, allow installing from that app. A later store version is signed with another key, so the debug one must be removed first.

## Content tools

```bash
npm run content                          # lessons from their sources
npm run stills                           # pictures used when 3D is missing
npm run specs                            # one page per topic
npm run sheets                           # who reads which line, for the voices
npm run register                         # evidence register
python3 tools/review/build.py            # clinical review file
```

The clothed people and the anatomy are already built and in `public/models`. Only to build them again you need the original downloads, which are not in the repository:

```bash
node tools/people/build.mjs <folder>        # MakeHuman: base.obj, default.mhskel, default_weights.mhw, t/*.target
node tools/assets/build-assets.mjs <folder> # BodyParts3D 4.0 pieces
```

## Release checklist

Nothing is released until every box is ticked.

- [ ] Clinical reviewer has filled in and signed the review file; changes made and confirmed
- [ ] Lesson `review` fields and the clinical register name the reviewer and date
- [ ] Helpline numbers and hours read again at their official pages
- [ ] Voice licence and consent recorded, or phone voice accepted
- [ ] Bengali read by an editor
- [ ] APK used on at least one cheap and one recent phone, with TalkBack, offline and at 150% text
- [ ] `npm test`, `npm run e2e` and `npm audit` pass
- [ ] Owner has chosen the code licence, app id, host and store account
- [ ] **The owner has said yes to this version**

**Going back.** Website: serve the previous `dist/`; the offline cache replaces itself because its version comes from the files. APK: a store release cannot be withdrawn from phones, so ship the previous code with a higher version number.

**After release.** There is no tracking. Watch the store's own crash reports, the contact address, and recheck helplines every month.
