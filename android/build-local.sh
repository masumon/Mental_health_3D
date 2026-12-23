#!/usr/bin/env bash
# Debug APK with the Android tools packaged by Debian and Ubuntu, for machines that cannot reach Google's Maven.
#   sudo apt install aapt apksigner zipalign dalvik-exchange libandroid-23-java openjdk-21-jdk-headless
#   npm run build && npm run apk
# It targets API 34, because these tools know no newer attributes. The Play build is the Gradle one, API 36.
set -euo pipefail
cd "$(dirname "$0")"
SDK=${ANDROID_JAR:-/usr/lib/android-sdk/platforms/android-23/android.jar}
SRC=app/src/main
OUT=build/local
VERSION=$(node -p "require('../package.json').version")
CODE=$(node -p "'$VERSION'.split('.').reduce((n, x) => n * 100 + +x, 0)")
APK=build/mind3d-$VERSION-debug.apk
[ -f ../dist/index.html ] || { echo 'Run "npm run build" first.' >&2; exit 1; }

rm -rf "$OUT" && mkdir -p "$OUT"/{gen,classes,stubs,assets/www}
cp -r ../dist/. "$OUT/assets/www/" && rm -f "$OUT/assets/www/sw.js"
sed -e 's/<manifest /<manifest package="io.github.masumon.mentalhealth3d" /' -e '/enableOnBackInvokedCallback/d' -e 's/|density|/|/' "$SRC/AndroidManifest.xml" > "$OUT/AndroidManifest.xml"

# These tools do not know the opening-screen attributes of Android 12.
cp -r "$SRC/res" "$OUT/res" && rm -rf "$OUT/res/values-v31"

aapt package -f -m --auto-add-overlay -M "$OUT/AndroidManifest.xml" -S "$OUT/res" -A "$OUT/assets" -I "$SDK" -J "$OUT/gen" -F "$OUT/app.apk" \
  --min-sdk-version 24 --target-sdk-version 34 --version-code "$CODE" --version-name "$VERSION" --debug-mode -0 arsc -0 glb -0 webp -0 woff2
javac -nowarn -Xlint:-options --release 8 -cp "$SDK" -d "$OUT/stubs" stubs/android/webkit/*.java
javac -nowarn -Xlint:-options --release 8 -cp "$SDK:$OUT/stubs" -d "$OUT/classes" $(find "$SRC/java" "$OUT/gen" -name '*.java')
dalvik-exchange --dex --min-sdk-version=24 --output="$OUT/classes.dex" "$OUT/classes"
(cd "$OUT" && aapt add -k app.apk classes.dex > /dev/null)
zipalign -f -p 4 "$OUT/app.apk" "$OUT/aligned.apk"

# A throwaway debug key. Never use it for a release.
KEY=${ANDROID_DEBUG_KEYSTORE:-build/debug.keystore}
[ -f "$KEY" ] || keytool -genkeypair -keystore "$KEY" -storepass android -keypass android -alias androiddebugkey -dname 'CN=Android Debug,O=Android,C=US' -keyalg RSA -keysize 2048 -validity 10000 2> /dev/null
apksigner sign --ks "$KEY" --ks-pass pass:android --min-sdk-version 24 --out "$APK" "$OUT/aligned.apk"
apksigner verify --min-sdk-version 24 "$APK"
echo "android/$APK $(du -h "$APK" | cut -f1)"
