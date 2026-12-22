# Privacy and security

**Data.** No account, no analytics, no advertising, no server. Two things stay on the device: settings (`mind3d.settings.v2`) and the last lesson and scene (`mind3d.place.v1`), which is never kept for a lesson marked sensitive. What a person touches in a lesson is not stored.

**Hiding.** One button turns the app into a calendar, stops all sound and changes the page title. It does not erase the browser's history; someone at risk should use a private window. In the APK the recent-apps picture is switched off where Android allows it.

**Voice.** Some browsers speak through their maker's online service, so lesson lines may be sent there. They are our words, never the person's. The APK uses the phone's own engine, which follows that engine's settings.

**Web.** A content security policy allows only the app's own files. No third-party script, font or image. The site needs HTTPS.

**Android.** One permission, `INTERNET`, which WebView needs for its local https address; the app refuses every request that is not one of its own files. No backup, no clear-text traffic. Links and phone numbers open outside the app.

**Repository.** No keys or passwords. The release key stays with the owner and is read from the environment.

**Threats considered**

| Threat | Answer |
|---|---|
| Someone at home sees the screen | hide button, no notifications, no sensitive resume |
| Someone relies on the app in an emergency | 999 one tap away, warnings spoken in the lesson, "not a substitute" text |
| A wrong or closed helpline | numbers in one file with the date checked; recheck before each release |
| Tampered copy of the APK | publish only under the owner's key and show the checksum |
| Unsafe dependency | few packages, locked versions, `npm audit` before release |
