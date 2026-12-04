> Development happens here as of version 2.20 (copied from [JORJ2026/fretlab](https://github.com/JORJ2026/fretlab) commit 3576f40). Theme tools are in `tools/`. The Android and desktop wrappers, download builder and download packages remain in the old repository.

# ManicRulesGuitar 2.42 – Original + Beta

An offline fretboard app for guitar, bass, banjo, mandolin, ukulele, violin, viola and cello. Opening the site goes straight to the
Beta (since 2.42 there is no “which version?” start page; the Beta’s ☰ Menu has a **Site** group and the Original
site’s **More** menu links to the other version, the guide, downloads and privacy). The two versions:

* **Original** – the full original site (`original/`), with its Navigate menu, Controls, Export Studio, lessons, courses and quizzes.
* **New Beta – ManicRulesGuitar 2.42** (`beta/index.html`, one self-contained file):
  * **Lessons mode**: 2,223 interactive guitar lessons in 41 units, from absolute basics to advanced, in a separate uncluttered view (`beta/index.html#lessons`, or `#lesson-12` for one lesson);
  * **Video mode**: animates the current scale, chord, interval, progression, marked notes, quiz question or song with a title, and exports GIF, MP4 or FLV (16:9, square or vertical);
  * **Game mode**: 100 games for notes, intervals, chords, scales, modes, keys and ear training (`beta/index.html#games`);
  * **My library**: make your own scales, chords, progressions, strumming patterns and drum grooves; they appear in the menus;
  * **Strings & ranges**: 1 to 32 strings, and a first/last fret for each string;
  * **End on root chord** after a scale;
  * videos with sound (MP4 and FLV);
  * the fretboard is the only section shown at first; every other section starts collapsed, with a Menu button at the top right, a search box for sections and controls (`/`), and a Tools panel with a button for every section;
  * an Export dropdown on the fretboard with every export, and an Open position button (frets 0–5);
  * a searchable demo picker in the Jam Band, a "Nylon guitar only" option, and all 1,346 demo songs reviewed and re-arranged (proper bass, varied lead sounds, full song forms);
  * Export all demos & patterns also exports scales, chords, intervals and progressions, can add drums to every demo and edits tempo, time signature, length, key, tracks and instruments for the batch;
  * a mobile view with a one-tap Mobile / Desktop switch;
  * Roboto typeface built in;
  * a ■ Stop button that appears whenever anything is playing;
  * 59 drum grooves (50 new: rock, funk, hip-hop, Latin, Afro-Caribbean, jazz, 6/8, metal…) and 1,745 progressions;
  * opens MIDI, Guitar Pro (3, 4, 5, 6 and 7/8) and Power Tab 1.7 files, plays them on the neck and converts between formats;
  * progressions in 18 categories (Andalusian, flamenco, blues, jazz chains, modal and more) that export to MIDI, Guitar Pro and Power Tab;
  * 100 strumming patterns with a metronome and count-in;
  * a tab under the diagram that follows the position you choose;
  * a calm, simple view with a one-octave tab under the diagram;
  * 13 instruments, including a fretless view for violin, viola and cello;
  * PDF study packages with the related intervals, chords and scales;
  * tab export to ASCII, MIDI, Guitar Pro 5 and Power Tab;
  * a Chopin MIDI library that plays on the neck in treble and bass parts.

The site works without an internet connection. The large song and MIDI libraries are saved for offline use the first time you open them.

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

## Launch notes (10.4)
* In the Beta press **Shift+I** for About: privacy, licences, diagnostics, self-test, backup and reset.
* `beta/index.html?safe=1` starts with factory settings and does not read or write saved data.
* See `PUBLISHING.md`, `LAUNCH-CHECKLIST.md`, `CHANGELOG.md`, `privacy.html` and `THIRD-PARTY-NOTICES.txt`.
* **10.5:** the 🧪 Lab (header button or **Shift+L**) has 44 extra theory, sound and practice tools; `beta/index.html?lab=ivec` opens a tool directly.
* **10.6:** a guided demo (▶ Demo in the header, **Shift+D**, or `beta/index.html?demo=1`) walks through every section, mode, tool and Lab tool with what / how / when text; `?kiosk=1` loops it for a display; `FEATURES.md` and `feature-reference.html` hold the same text (now 200 features, including the search box, Export dropdown, demo picker and Export all).
* **10.7:** 100 polishes (touch targets, safe areas, accessibility, data safety, small behaviours – listed in the Beta's About › Polish & preferences) and a features landing page: `features.html` on the site and `beta/index.html?home=1` (or **Shift+H**) in the app, with one button per feature; `?feature=<id>` opens one feature directly.
* **10.8:** the default volume is 30% lower (56%, was 80%; anyone still on the old default is lowered once). Export Studio › Page now has **Diagrams per page**, **Diagram size** and an **Auto** orientation, alongside paper size and portrait/landscape.
* **10.9:** scale/interval/lesson playback is scheduled on the audio clock (even timing); 2,123 more lessons (214 in 41 units, including one on every interval, chord type, scale and chord progression); a **Finger drill** (🖐 Drill, `beta/index.html#drill`) with random 8-measure patterns of fingers 1–4.

## Licence

ManicRulesGuitar is free software, released under the **GNU General Public License v3.0 or later** (see `LICENSE`).
Copyright (C) 2026 the ManicRulesGuitar authors. You may use, study, share and change it, as long as copies and changes stay
under the same licence. It comes with no warranty. Bundled third-party libraries and the Roboto font keep their own
licences – see `THIRD-PARTY-NOTICES.txt`.

## Working on the site (2.39)

Live address: <https://jackrosejr.github.io/guitar/> (this folder of the `start` repository, published by GitHub Pages).

| Do this | With |
|---|---|
| Change the shared look of the Original pages and the Beta | edit `tools/theme/skin.css`, then `python3 tools/apply-theme.py` |
| Change a Beta section layer | edit `tools/theme/secNN-*.css/.js`, then `python3 tools/apply-theme.py` |
| Change the Original site's shell (skip link, breadcrumbs, footer, search, shortcuts, list tools, settings additions) | edit `original/finish.css` and `original/finish.js`; `apply-theme.py` keeps the tags on every page |
| Add, remove or rename any file | `python3 tools/make-sw.py` (rebuilds the offline file list and cache name in `sw.js`) |
| Release a new version | `python3 tools/bump-version.py 2.42` (changes only version strings), add a CHANGELOG entry, then `apply-theme.py` and `make-sw.py` |
| Check before publishing | `python3 tools/check-site.py` (links, offline list, stale addresses), then `node tools/test-site.mjs` (every page in a headless browser, plus the offline test) |

Two service workers: `sw.js` (this folder) saves every file up front; `original/sw.js` is network-first for the Original pages and falls back to the saved copies when offline. `IMPROVEMENTS.md` lists what the 2.39 finishing pass changed and where.
