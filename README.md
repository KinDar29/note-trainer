# Note Adventure

A game that teaches a child to read piano notes, played on a real piano or keyboard.
Every note is a bird on the wires. Press its key and it flies free, before Muning the cat gets there.
The phone or tablet listens through its microphone.

- **Play in the browser:** https://kindar29.github.io/note-trainer/
- **Android app (APK):** https://kindar29.github.io/note-trainer/download/note-adventure.apk
- **Privacy policy:** https://kindar29.github.io/note-trainer/privacy.html

## What is in it

- 64 levels in 8 places, from two notes to both clefs with sharps and flats
- 54 songs, all in the public domain: nursery songs, Filipino songs, carols, folk songs and classics
- Nonstop: song after song, a little faster all the time, until a mistake
- Star Sprint: as many notes as possible in 60 seconds
- Daily quests, stars, gems, badges and ten birds to invite
- A page for grown-ups: notes that need practice, settings, calibration and a backup code

## Files

| Path | What it is |
| --- | --- |
| `index.html`, `style.css`, `js/` | The game. Plain JavaScript, nothing to build |
| `js/songs.js` | The songs. One line of `note:beats` for each |
| `js/levels.js` | The places and levels |
| `js/detector.js` | Hears which key was pressed, even while earlier ones still ring |
| `android/` | The Android app. It carries a copy of the game, so it works without internet |
| `android/test/` | Installs the app on an emulator and plays it |
| `store/` | Icon, banner and screenshots for Google Play |
| `privacy.html` | The privacy policy that Google Play links to |

After changing the game, raise the number after `?v=` in `index.html`, so browsers fetch the new files.

## The Android app

Every push to `main` that changes the game or the app starts a build under **Actions**.
It installs the app on Android 8, 11, 14, 15 (tablet) and 16, plays it, and keeps the files and pictures under *Artifacts*.

To build it yourself (JDK 17 and the Android SDK):

```
cd android
./gradlew assembleRelease bundleRelease
```

For a new version, raise `versionCode` by 1 and change `versionName` in `android/app/build.gradle.kts`.

The signing key is not in this repository and must never be added to it. Without it the release files come out unsigned.
To let GitHub sign them, add these under *Settings > Secrets and variables > Actions*:
`NOTE_KEYSTORE_BASE64` (the key file as base64), `NOTE_KEYSTORE_PASSWORD` and `NOTE_KEY_ALIAS`.

## Credits

Typeface: Grandstander by Tyler Finck. Clefs, flags, rests and accidentals: outlines from Bravura by Steinberg.
Both are under the SIL Open Font License 1.1, see `licenses/`. The pictures were drawn for this game.
