# ManicRulesGuitar 1.0

An offline fretboard, theory, practice and jam app for guitar, bass and more than fifty other string instruments. It runs in any modern browser with no account and no internet connection once it has loaded, and can be installed as an app on Windows, Android and other systems.

**Live site:** <https://jackrosejr.github.io/guitar/> (opens the Beta directly). Every push to `main` is published by the workflow in `.github/workflows/pages.yml` (*Settings → Pages → Source: GitHub Actions*); the run appears under the repository's **Actions** tab and can also be started there by hand.

Official Release 1. Produced by **Jack Orville Rose Jr.**.

Three versions live in this one repository:

* **Beta** (`beta/index.html`, one self-contained file) – the main app: one page of 71 collapsible sections around a fretboard.
* **Original** (`original/`) – the 55-page multi-page version with its own menus, lessons, courses, quizzes, exams and eBooks.
* **Theta** (`theta/index.html`) – a separate 3D fretboard explorer: 70 instruments, 1,012 scales, 528 chords, 40 intervals and 1,100 microtonal tunings on a realistic three.js instrument. Open it from ☰ Menu › Site › Theta. It runs fully offline (three.js is included in `theta/vendor/`). See `theta/README.md`.

## Complete reference (every feature, section, button and option)

This README is the overview. The full lists – every button, list, tick box, slider and text box, with what it does, its choices and which section or window it is in – are in four documents (they are long, so each control list is folded):

| Document | Contents |
|---|---|
| [docs/BETA-SECTIONS.md](docs/BETA-SECTIONS.md) | All 71 Beta sections in order: purpose, what / how / when text, and every control in each |
| [docs/BETA-WINDOWS-AND-LABS.md](docs/BETA-WINDOWS-AND-LABS.md) | Header bar, tools panel, every ☰ Menu item, full-screen areas (Lessons, Games, Drills, Video, Features, Demo, Tools lab) and all settings “labs” and dialogs |
| [docs/EXPORT-JAM-DAW-INSTRUMENTS.md](docs/EXPORT-JAM-DAW-INSTRUMENTS.md) | **Export options** (Export Studio, Export Hub, audio/video, all demos, tab, packages), **Jam Band options**, **Jam Studio (DAW) options**, **instrument options** and sound engines |
| [docs/ORIGINAL-SITE.md](docs/ORIGINAL-SITE.md) | The Original site page by page: capabilities, every control, and the 157-feature master list with where to find each |
| [FEATURES.md](FEATURES.md) | The 200 built-in features, each with What / How / When (also shown by the Beta’s ▶ Demo and in `feature-reference.html`) |

The lists were produced by opening every section, window and page of version 2.42 in a real browser (sections 38–47 again at 2.44) and recording each control, so they describe what the app actually shows. Counts: **71 Beta sections, 6684 controls** in them, plus the controls of 53 settings windows, 55 Original pages and the Jam Studio.

## What the app does

* **Fretboard** – show any scale (182 in the Beta, 1,361 in the Original’s Scales page), chord (315 types), interval, progression or your own marked notes on a fretboard, piano or staff; 55 instrument presets, 1–32 strings, a fret range for every string, any tuning, left-handed, labels as notes / intervals / numerals / solfège, themes, colours and neck designs.
* **Hear it** – scales, chords and patterns played on the audio clock; many sound engines (Tone.js, Wad, ZzFX and others), 469 instrument sounds, an output chain with EQ, reverb, delay and a recorder.
* **Learn** – 2,223 lessons in 41 units, 100 games, finger drills, flash cards, quizzes, tests, exams, courses and 400 eBooks.
* **Jam and compose** – Jam Band backing tracks (101 band setups, 5,846 demos, drum grooves, 1,745 progressions, 100 strumming patterns), a Jam Studio (DAW), Jam Strip and Song Strip, a MIDI / Guitar Pro / Power Tab player with a Chopin library.
* **Export** – MIDI, Guitar Pro, Power Tab, ASCII tab, images, PDF, Word, ZIP, GIF, MP4, FLV, WAV and MP3, study packages, and backups.
* **Work offline and keep your data** – everything is saved on your device; nothing is sent anywhere.

## Where things are in the Beta

**Header bar:** Menu, Diagrams, About, Lab, Features, Demo, the six mode tabs (Scales, Chords, Intervals, Progressions, Explore, Quiz) each with a quick key / selection button, Mobile / Desktop switch, Jam Band page, Playback, Header, UX, Export all, Export audio/video, and the area buttons (Studio, MIDI Player, Jam Band, Jam Strip, Jam 5, Song Strip, Lessons, Games, Drills, Video, Library).

**☰ Menu groups and items**

- **Play & jam**: 🎸Jam Band, 🎛Studio (Jam DAW), ▤Jam Strip, ⭐Jam Band 5, ▤Song Strip, 🎵MIDI player
- **Learn**: 📘Lessons, 🎮Games, 🎯Drills, 🎬Video
- **Library & export**: 📚Library, 🗂My library, 📦Export Hub, ⬇Export all demos, 🎞Export audio / video, 🖨Export Studio
- **View**: ↔All frets, ◧Diagrams only, ☰Show all sections, 🎚Controls, 📱Mobile view
- **Settings & help**: 🔊Playback lab, ▭Header options, ✦UX options, 🧰All tools, ⚙Tools lab, ❔Guide, ⓘAbout, 🏠Features, ▶Demo
- **Optional content**: ⚙Turn on Buckethead / Carcassi…
- **Site**: 🏛Original site, 📖Guide (PDF), ⬇Downloads and install, 🗂Every feature (page), 📑Feature reference, 🔒Privacy, ©Notices
- **Fretboard & tab**: 🎸Fretboard, 🎛Controls, 🧭Neck Diagram Explorer, 🎹Piano and staff view, 🎨Neck Designer, 🎼Guitar tab, 🎵Standard notation
- **Learn & explore**: 🃏Theory Decks, 🎶Melodic patterns, ℹ️Information, ✋Chord voicings, ⭕Circle of fifths, ⭐Favourites, 🧰Theory toolkit, 🏋️Drills, flashcards & learning path
- **Practice & play**: ⏱Practice, 🎚Tuner, 🛠Practice tools, 🥁Jam Band, 🎧Song player, 📊Jam Strip, 📚Progression library, 📊Song Strip, 🎚Jam DAW, ⭐Jam Band 5, 🎵Basic MIDI Player
- **Export & share**: 📤Share, export & backup, 📝Tab export, 📦Study packages, 📤Export Hub
- **Settings & sound**: ⚙️Settings, 🔊Sound engines
- **Danger zone**: ↺Reset all

**Keyboard** – a few of the shortcuts: Ctrl+K quick switch, `/` search sections and controls, `?` help, `H` header menu, `G` navigate, `1`–`6` mode tabs, `E` Export Studio, `F` focus mode, `T` theme, `O` expand/collapse sections, Space play/stop, Ctrl+Z / Ctrl+Y undo / redo, Shift+D demo, Shift+H features, Shift+I about, Shift+L lab, Shift+M mute, Shift+P presentation mode. The full list is in the app’s Help (`?`).

### All 71 Beta sections

| # | Section | Id | Controls |
|---|---|---|---|
| 1 | [Fretboard](docs/BETA-SECTIONS.md#section-1) | `sec_boardCard` | 317 |
| 2 | [Controls](docs/BETA-SECTIONS.md#section-2) | `sec_controls` | 49 |
| 3 | [Neck Diagram Explorer – all patterns, sets, slideshow, exportC Major (Ionian)](docs/BETA-SECTIONS.md#section-3) | `nde` | 208 |
| 4 | [Theory Decks – flash cards, quiz, deal gamesChord · Triad · browse](docs/BETA-SECTIONS.md#section-4) | `tdecks` | 76 |
| 5 | [Piano and staff view](docs/BETA-SECTIONS.md#section-5) | `sec_alt` | 55 |
| 6 | [Neck Designer – markers, labels, colours, strings, frets, board, hardware](docs/BETA-SECTIONS.md#section-6) | `designer` | 231 |
| 7 | [Melodic patterns](docs/BETA-SECTIONS.md#section-7) | `melody` | 107 |
| 8 | [Practice – metronome, drone, backing band](docs/BETA-SECTIONS.md#section-8) | `sec_practice` | 92 |
| 9 | [Information](docs/BETA-SECTIONS.md#section-9) | `sec_info` | 84 |
| 10 | [Chord voicings](docs/BETA-SECTIONS.md#section-10) | `sec_voicings` | 24 |
| 11 | [Circle of fifths](docs/BETA-SECTIONS.md#section-11) | `fifths` | 54 |
| 12 | [Favourites](docs/BETA-SECTIONS.md#section-12) | `sec_favs` | 21 |
| 13 | [Tuner](docs/BETA-SECTIONS.md#section-13) | `sec_tuner` | 31 |
| 14 | [Settings](docs/BETA-SECTIONS.md#section-14) | `settings` | 228 |
| 15 | [Guitar tab – animated, follows your instrument](docs/BETA-SECTIONS.md#section-15) | `tabsec` | 53 |
| 16 | [Share, export & backup](docs/BETA-SECTIONS.md#section-16) | `tools` | 76 |
| 17 | [Standard notation – scale, interval, chord and melody, animated](docs/BETA-SECTIONS.md#section-17) | `notation` | 58 |
| 18 | [Theory toolkit – calculators, finders & references](docs/BETA-SECTIONS.md#section-18) | `toolkit` | 135 |
| 19 | [Sound engines – Tone.js, Wad, ZzFX and more](docs/BETA-SECTIONS.md#section-19) | `engines` | 85 |
| 20 | [Drills, flashcards & learning path](docs/BETA-SECTIONS.md#section-20) | `drills` | 84 |
| 21 | [Practice tools – timers, routines, journal, strum editor, tone generator](docs/BETA-SECTIONS.md#section-21) | `ptools` | 107 |
| 22 | [Jam Band – backing tracks to play along with](docs/BETA-SECTIONS.md#section-22) | `jamband` | 530 |
| 23 | [Song player – open MIDI, Guitar Pro and Power Tab files, or the Chopin library](docs/BETA-SECTIONS.md#section-23) | `songs8` | 220 |
| 24 | [Jam Strip – chord and beat dashes](docs/BETA-SECTIONS.md#section-24) | `jamstrip` | 109 |
| 25 | [Progression library – 1,745 progressions plus your own, export to MIDI, Guitar Pro and Power Tab](docs/BETA-SECTIONS.md#section-25) | `prog9` | 896 |
| 26 | [Tab export – ASCII, MIDI, Guitar Pro, Power Tab](docs/BETA-SECTIONS.md#section-26) | `tabx8` | 116 |
| 27 | [Song Strip – chord and beat dashes for your songs](docs/BETA-SECTIONS.md#section-27) | `songstrip` | 66 |
| 28 | [Study packages – clean PDF with related intervals, chords and scales](docs/BETA-SECTIONS.md#section-28) | `pkg8` | 48 |
| 29 | [Jam DAW – edit demo jams and demo songs](docs/BETA-SECTIONS.md#section-29) | `jamdaw` | 316 |
| 30 | [Jam Band 5 – 100 improvements](docs/BETA-SECTIONS.md#section-30) | `jamband5` | 565 |
| 31 | [Export Hub – every instrument, every format](docs/BETA-SECTIONS.md#section-31) | `exporthub` | 111 |
| 32 | [Library – every ported page](docs/BETA-SECTIONS.md#section-32) | `pg_hub` | 38 |
| 33 | [Neck Diagram Explorer – Export Studio](docs/BETA-SECTIONS.md#section-33) | `pg_nde2` | 123 |
| 34 | [Site Map](docs/BETA-SECTIONS.md#section-34) | `pg_sitemap` | 69 |
| 35 | [In-depth Testing](docs/BETA-SECTIONS.md#section-35) | `pg_testing` | 73 |
| 36 | [About](docs/BETA-SECTIONS.md#section-36) | `pg_about` | 77 |
| 37 | [Release Notes](docs/BETA-SECTIONS.md#section-37) | `pg_relnotes` | 79 |
| 38 | [Home](docs/BETA-SECTIONS.md#section-38) | `pg_home` | 71 |
| 39 | [Admin](docs/BETA-SECTIONS.md#section-39) | `pg_admin` | 80 |
| 40 | [Theory Decks Release Notes](docs/BETA-SECTIONS.md#section-40) | `pg_tdrel` | 84 |
| 41 | [Theory Decks Settings](docs/BETA-SECTIONS.md#section-41) | `pg_tdset` | 81 |
| 42 | [Theory Decks Author](docs/BETA-SECTIONS.md#section-42) | `pg_tdauth` | 95 |
| 43 | [Theory Decks About](docs/BETA-SECTIONS.md#section-43) | `pg_tdabout` | 77 |
| 44 | [Neck Diagram Explorer (original)](docs/BETA-SECTIONS.md#section-44) | `pg_fretboard` | 94 |
| 45 | [Pattern Studio](docs/BETA-SECTIONS.md#section-45) | `pg_daw` | 95 |
| 46 | [Theory Decks Home](docs/BETA-SECTIONS.md#section-46) | `pg_tdhome` | 85 |
| 47 | [Andalusian Cadence](docs/BETA-SECTIONS.md#section-47) | `pg_andalusian` | 84 |
| 48 | [Cadence Map](docs/BETA-SECTIONS.md#section-48) | `pg_cadmap` | 4 |
| 49 | [Practice Decks](docs/BETA-SECTIONS.md#section-49) | `pg_tdplay` | 4 |
| 50 | [Theory Decks DAW](docs/BETA-SECTIONS.md#section-50) | `pg_tddaw` | 4 |
| 51 | [Theory Reference](docs/BETA-SECTIONS.md#section-51) | `pg_tdref` | 4 |
| 52 | [Theory Decks Fretboard](docs/BETA-SECTIONS.md#section-52) | `pg_tdfret` | 4 |
| 53 | [Chord Progressions](docs/BETA-SECTIONS.md#section-53) | `pg_prog` | 4 |
| 54 | [Scales](docs/BETA-SECTIONS.md#section-54) | `pg_scales` | 4 |
| 55 | [Chords](docs/BETA-SECTIONS.md#section-55) | `pg_chords` | 4 |
| 56 | [Intervals](docs/BETA-SECTIONS.md#section-56) | `pg_intervals` | 4 |
| 57 | [Theory Cards](docs/BETA-SECTIONS.md#section-57) | `pg_tcards` | 4 |
| 58 | [Application Data](docs/BETA-SECTIONS.md#section-58) | `pg_appdata` | 4 |
| 59 | [Lessons](docs/BETA-SECTIONS.md#section-59) | `pg_lessons` | 4 |
| 60 | [Courses](docs/BETA-SECTIONS.md#section-60) | `pg_courses` | 4 |
| 61 | [Quizzes](docs/BETA-SECTIONS.md#section-61) | `pg_quizzes` | 4 |
| 62 | [Tests](docs/BETA-SECTIONS.md#section-62) | `pg_tests` | 4 |
| 63 | [Exams](docs/BETA-SECTIONS.md#section-63) | `pg_exams` | 4 |
| 64 | [Practice](docs/BETA-SECTIONS.md#section-64) | `pg_practice` | 4 |
| 65 | [Primer](docs/BETA-SECTIONS.md#section-65) | `pg_primer` | 4 |
| 66 | [eBooks (PDF)](docs/BETA-SECTIONS.md#section-66) | `pg_ebooks` | 4 |
| 67 | [Ideas & Notes](docs/BETA-SECTIONS.md#section-67) | `pg_ideas` | 4 |
| 68 | [Favorites](docs/BETA-SECTIONS.md#section-68) | `pg_favs` | 4 |
| 69 | [Progress](docs/BETA-SECTIONS.md#section-69) | `pg_progress` | 4 |
| 70 | [Settings](docs/BETA-SECTIONS.md#section-70) | `pg_settings` | 4 |
| 71 | [Basic MIDI Player – MIDI, Guitar Pro and Power Tab files and playlists](docs/BETA-SECTIONS.md#section-71) | `midiplayer` | 21 |

Sections 32–70 are Original-site pages shown inside the Beta; they work like the pages in [docs/ORIGINAL-SITE.md](docs/ORIGINAL-SITE.md).

## Jam Band, DAW, export and instruments in short

* **Jam Band** (section `jamband`, ☰ Menu › Play & jam): choose or type chords, pick a band setup (101) or demo (5,846), set tempo, time signature, key and length, then switch each of 13 parts (Guitar 1–3, Keyboard 1–3, Bass 1–2, Drums, Melody 1–3, Solo) on or off with its own sound, pattern, level and effects; save your settings, export audio / video / MIDI. Details: [docs/EXPORT-JAM-DAW-INSTRUMENTS.md](docs/EXPORT-JAM-DAW-INSTRUMENTS.md#jam-band-options).
* **Jam Studio (DAW)** (☰ Menu › Studio): toolbar (play, BPM, beats, key, count-in, loop, undo / redo, zoom, export), browser tabs (Demos, Patterns, Songs, Chords, Bands), an arrangement with mute / solo per track, a chord inspector (root, quality of 82 types, bass, pattern), and a mixer / piano roll / lab. Details: [docs/EXPORT-JAM-DAW-INSTRUMENTS.md](docs/EXPORT-JAM-DAW-INSTRUMENTS.md#jam-studio-jam-daw-options).
* **Export:** Export Studio (E), Export Hub, Export all demos, Export audio / video (WAV, MP3, MP4, FLV), Tab export, Study packages, Jam Strip video / GIF. Details: [docs/EXPORT-JAM-DAW-INSTRUMENTS.md](docs/EXPORT-JAM-DAW-INSTRUMENTS.md#export-options).
* **Instruments:** 55 fretboard presets with tunings; 1–32 strings; per-string fret ranges; 469 playback sounds. Details: [docs/EXPORT-JAM-DAW-INSTRUMENTS.md](docs/EXPORT-JAM-DAW-INSTRUMENTS.md#instrument-options).



## Publish on GitHub Pages

1. Create a repository and upload everything in this folder, including the hidden `.nojekyll` file.
2. In *Settings → Pages*, choose **Deploy from a branch**, branch `main`, folder `/ (root)`.
3. Open `https://<user>.github.io/<repo>/`. After one visit both modes are saved for offline use (the large song and MIDI libraries are saved when first opened).
   The footer of any Original page (and *Storage and offline* there) says **Saved for offline use** when it's done.

No build step is needed. Any static host works the same way (Netlify, Cloudflare Pages, your own server).

## Downloads for other platforms

`downloads.html` offers installing the site as an app (2.39) and links to the last packaged builds, which are version 2.20 and live on the previous site (`jorj2026.github.io/fretlab/downloads/`). The download builder (`tools/build-downloads.py`) and the desktop and Android wrappers are still in the old repository; packages for later versions are built from there against this folder and are not stored in this repository:

| File | What it is |
|---|---|
| `ManicRulesGuitar-2.20-Windows.zip` | `ManicRulesGuitar.exe` (x64) and `ManicRulesGuitar-arm64.exe`, `install-windows.bat` and the site |
| `ManicRulesGuitar-2.20-Mac.zip` | `ManicRulesGuitar.app` for Apple Silicon and Intel, plus `install-mac.command` |
| `ManicRulesGuitar-2.20-Linux.zip` | x86-64 and ARM64 programs plus `install-linux.sh` for a menu entry |
| `ManicRulesGuitar-2.20-Android-Project.zip` | Android Studio project (no INTERNET permission) with the Beta built in |
| `ManicRulesGuitar-2.20-Beta.html` | The Beta as one HTML file that opens straight from disk |
| `ManicRulesGuitar-JamBand-DAW.html` | The Jam Band page and DAW as one HTML file |

The desktop apps serve the bundled site on `127.0.0.1` only, open your browser, and quit a few minutes after the last
tab is closed. Their source is in `desktop/` (Go, standard library only); the Android project is in `android/`
(run `android/prepare-assets.sh` once before building from the repository).
iPhone and iPad: open the site in Safari, then choose *Share → Add to Home Screen*.

## Run locally without installing

* Beta: open `beta/index.html` directly.
* Both modes: run `python3 -m http.server 8000` in this folder, then open `http://localhost:8000/`.

## Notes

* The Guitar Pro (`.gp5`, format 5.00) and Power Tab (`.ptb`, Power Tab Editor 1.7) files are written from the published
  file layouts and checked with independent readers. They have not been opened in Guitar Pro or Power Tab Editor here.
  Power Tab files open at that program's default tempo.
* The MIDI library holds 79 Chopin piano pieces. When a piece is played on the neck:
  * notes outside the instrument's range move to the nearest playable octave;
  * the right and left hands become separate treble and bass parts;
  * notes beyond the number of strings are left out.

## Help

`ManicRulesGuitar-Guide.pdf` (in this folder, and linked from the start page and the Beta's ❔ Guide button) explains every feature, with screenshots and installation steps for each platform (Part 1 shows the current screens; Part 2 is the earlier full manual, whose screenshots and the old ManicRulesGuitar name predate this update).

## Fonts

Roboto is included under the SIL Open Font License (`Roboto-OFL.txt`).

## Licence

ManicRulesGuitar was produced by Jack Orville Rose Jr. (see `AUTHORS.md`; this is a credit, not a copyright registration).
It is free software, released under the **GNU General Public License v3.0 or later** (see `LICENSE`).
Copyright (C) 2026 the ManicRulesGuitar authors. You may use, study, share and change it, as long as copies and changes stay
under the same licence. It comes with no warranty. Bundled third-party libraries and the Roboto font keep their own
licences – see `THIRD-PARTY-NOTICES.txt`.

## Launch notes (10.4)
* In the Beta press **Shift+I** for About: privacy, licences, diagnostics, self-test, backup and reset.
* `beta/index.html?safe=1` starts with factory settings and does not read or write saved data.
* See `PUBLISHING.md`, `LAUNCH-CHECKLIST.md`, `CHANGELOG.md`, `privacy.html` and `THIRD-PARTY-NOTICES.txt`.
* **10.5:** the 🧪 Lab (header button or **Shift+L**) has 44 extra theory, sound and practice tools; `beta/index.html?lab=ivec` opens a tool directly.
* **10.6:** a guided demo (▶ Demo in the header, **Shift+D**, or `beta/index.html?demo=1`) walks through every section, mode, tool and Lab tool with what / how / when text; `?kiosk=1` loops it for a display; `FEATURES.md` and `feature-reference.html` hold the same text (now 200 features, including the search box, Export dropdown, demo picker and Export all).
* **10.7:** 100 polishes (touch targets, safe areas, accessibility, data safety, small behaviours – listed in the Beta's About › Polish & preferences) and a features landing page: `features.html` on the site and `beta/index.html?home=1` (or **Shift+H**) in the app, with one button per feature; `?feature=<id>` opens one feature directly.
* **10.8:** the default volume is 30% lower (56%, was 80%; anyone still on the old default is lowered once). Export Studio › Page now has **Diagrams per page**, **Diagram size** and an **Auto** orientation, alongside paper size and portrait/landscape.
* **10.9:** scale/interval/lesson playback is scheduled on the audio clock (even timing); 2,123 more lessons (214 in 41 units, including one on every interval, chord type, scale and chord progression); a **Finger drill** (🖐 Drill, `beta/index.html#drill`) with random 8-measure patterns of fingers 1–4.

## Working on the site (2.39)

Live address: <https://jackrosejr.github.io/guitar/> (this repository, published by GitHub Pages).

| Do this | With |
|---|---|
| Change the shared look of the Original pages and the Beta | edit `tools/theme/skin.css`, then `python3 tools/apply-theme.py` |
| Change a Beta section layer | edit `tools/theme/secNN-*.css/.js`, then `python3 tools/apply-theme.py` |
| Change the Original site's shell (skip link, breadcrumbs, footer, search, shortcuts, list tools, settings additions) | edit `original/finish.css` and `original/finish.js`; `apply-theme.py` keeps the tags on every page |
| Add, remove or rename any file | `python3 tools/make-sw.py` (rebuilds the offline file list and cache name in `sw.js`) |
| Release a new version | `python3 tools/bump-version.py 2.42` (changes only version strings), add a CHANGELOG entry, then `apply-theme.py` and `make-sw.py` |
| Check before publishing | `python3 tools/check-site.py` (links, offline list, stale addresses), then `node tools/test-site.mjs` (every page in a headless browser, plus the offline test) |

Two service workers: `sw.js` (this folder) saves every file up front; `original/sw.js` is network-first for the Original pages and falls back to the saved copies when offline. `IMPROVEMENTS.md` lists what the 2.39 finishing pass changed and where.
