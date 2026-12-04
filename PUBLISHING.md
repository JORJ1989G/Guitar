# Publishing ManicRulesGuitar

## GitHub Pages
1. Create a repository and upload **the contents** of this folder (not the folder itself): `index.html`, `beta/`, `original/`, `sw.js`, `manifest.webmanifest`, icons, `404.html`, `.nojekyll` and the rest.
2. Settings › Pages › Deploy from a branch › `main` / root.
3. Open the address GitHub shows. After one visit the site works offline; large song and MIDI libraries are saved when first opened.
4. Optional: put the `downloads/` folder in the repository so the Get ManicRulesGuitar page can offer the platform packages.

## Any other static host
Upload the same files. HTTPS is required for offline install and the service worker (localhost also works).

## After publishing – check
* Open the site in a private window; open **About › Diagnostics › Run self-test** (Beta, Shift+I).
* Turn off the network and reload: it should still open.
* Open `beta/index.html?safe=1` to confirm factory-settings mode works.

## Updating
Increase the version in `sw.js` (the build does this) and upload all files. Open copies show "ManicRulesGuitar was updated – reload" once the new version has installed.

## Publishing version 2.42 on GitHub Pages
1. Make a backup copy of your current repository (or a branch).
2. Upload the contents of this folder (not the folder itself) to the repository root, replacing existing files. Keep `.nojekyll`.
3. Settings → Pages → Deploy from branch → `main` / root.
4. Old links such as `/lessons.html` redirect to `/original/lessons.html`.
5. Open the site once while online, then reload; the new service worker (`fretlab-site-v16-2380`) replaces the old one.
Your saved data lives in your browser (localStorage on the same address), so it stays as long as the web address stays the same.

## Where it is published (2.39)

The app is the whole of the `JACKROSEJR/guitar` repository (the files sit at the top level). Pushing to `main` publishes it at <https://jackrosejr.github.io/guitar/>. Before pushing: `python3 tools/apply-theme.py`, `python3 tools/make-sw.py`, `python3 tools/check-site.py`, `node tools/test-site.mjs`. GitHub Pages must be switched on once for the repository: Settings → Pages → Deploy from a branch → `main`, folder `/ (root)`.
