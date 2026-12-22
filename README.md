# Note Adventure

A game that teaches a child to read piano notes, played on a real piano or keyboard.
Every note is a bird on the wires. Press its key and it flies free, before Muning the cat gets there.
The phone or tablet listens through its microphone.

This branch, `android-app`, holds the Android app. The website is on the branch `main` and is an older version.

- **Privacy policy:** [PRIVACY.md](PRIVACY.md)

## What is in it

- 120 levels in 15 places, from two notes to both clefs with sharps and flats
- Two hands: exercises that teach each hand to go its own way, then songs with the right hand, the left hand and both
- 141 songs in 11 styles: rock, pop, dance, jazz, Latin, country, sea songs, songs from around the world, Filipino songs, first songs and classics
- A band with drums, bass and chords that plays along when you listen to a song
- My songs: open a MIDI file, play a song once and the game writes it down, or type the notes. It stays on the device
- Nonstop: song after song, a little faster all the time, until a mistake
- Star Sprint: as many notes as possible in 60 seconds
- Daily and weekly quests, stars, gems, badges and ten birds to invite
- A page for grown-ups: notes that need practice, settings, calibration and a backup code

## Files

| Path | What it is |
| --- | --- |
| `index.html`, `style.css`, `js/` | The game. Plain JavaScript, nothing to build |
| `js/songs.js` | The songs. One line of `note:beats` for each, and the chords for the band |
| `js/band.js` | The band: drums, bass and chords, made with Web Audio |
| `js/levels.js` | The places and levels |
| `js/hands.js` | Exercises for two hands |
| `js/midi.js` | Reads a MIDI file and picks one line of notes for each hand |
| `js/detector.js` | Hears which key was pressed, even while earlier ones still ring, or two keys at once |
| `android/` | The Android app. It carries a copy of the game, so it works without internet |
| `android/test/` | Installs the app on an emulator and plays it |
| `store/` | Icon, banner and screenshots for Google Play |
| `PRIVACY.md` | The privacy policy that Google Play links to |

After changing the game, raise the number after `?v=` in `index.html`, so browsers fetch the new files.

## The Android app

Every push to `android-app` that changes the game or the app starts a build under **Actions**.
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

## Where the songs come from

The songs marked `own:1` in `js/songs.js` were written for this game, and their bird bands are made up.
All other melodies are traditional, or by composers whose works are in the public domain.

## Credits

Typeface: Grandstander by Tyler Finck. Clefs, flags, rests and accidentals: outlines from Bravura by Steinberg.
Both are under the SIL Open Font License 1.1, see `licenses/`. The pictures were drawn for this game.
