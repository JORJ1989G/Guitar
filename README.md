# Fretboard Explorer 3D

An interactive, realistic 3D fretboard simulator for learning scales, chords and intervals on stringed instruments. Everything runs in one self-contained web page (`index.html`) built with three.js and the Web Audio API.

- **Live page:** https://jackrosejr.github.io/guitar/ (turn on GitHub Pages: Settings → Pages → Deploy from a branch → `main` / root). It also runs offline: open `index.html` from a local web server; three.js is included in `vendor/`.
- **Author and owner:** Jack Orville Rose Jr. (ManicRules!)
- **Current version:** v20 (2026-12-04)

---

## What it does

| Area | Summary |
|---|---|
| Instruments | 70 instruments in 12 families. **Keyboards:** piano (choose 1–7 octaves C to C, default 2; grand, upright, 88/76/61/49/25 keys). **Harps and zithers:** harp (47-string pedal, 34-string lever), koto. **Harmonicas:** diatonic (Richter, 20 keys), altered-tuned diatonic, chromatic (12- and 16-hole), tremolo, octave, bass, chord, Polyphonia, 4-hole mini. **Guitars and basses:** guitar (acoustic, electric, 7-, 8-string, classical), 12-string, bass, ukulele, baritone guitar, tenor guitar, banjolele, Chapman Stick. **Steel and slide:** lap steel, pedal steel (E9), resonator (Dobro). **Mandolin family and bouzoukis:** mandolin, mandola, octave mandolin, mandocello, Irish bouzouki, Greek bouzouki, cittern. **Latin American:** mejoranera, jarana jarocha, requinto jarocho, tiple (Colombian), bandola andina colombiana, bandola llanera, charango, cavaquinho, cuatro (Venezuelan, Puerto Rican), tres cubano, requinto, vihuela, guitarrón, bajo sexto. **Portuguese violas:** viola amarantina, viola beiroa, viola campaniça, viola da terra, viola toeira. **Folk and world:** timple, banjo, Appalachian dulcimer, saz/bağlama, balalaika (prima, sekunda, alto), domra, Portuguese guitar, sitar, pipa, ruan, biwa. **Fretless lutes:** oud, shamisen, sanshin. **Bowed:** violin, viola, cello, double bass, erhu. **Early music:** Renaissance lute, theorbo, viola da gamba (bass, tenor, treble), Baroque guitar |
| Tunings | At least 20 per instrument build, plus one custom tuning per build |
| Scales | 1,012 scales grouped by type, number of notes, tonic triad, tonic 7th chord and mode family, with search and filters |
| Chords | 44 chord types × 12 roots = 528 chords, with a voicing finder for the exact tuning |
| Intervals | 40 intervals from unison to double octave, with interval shapes on the neck |
| Microtonal | 1,100 microtonal intervals, scales and chords (just intonation, 22 shrutis, EDO steps, Arabic maqamat, Turkish makams, Persian dastgahs, ragas, Greek genera, harmonic series, gamelan, equal temperaments, moment-of-symmetry scales, otonal/utonal and quarter-tone chords) shown on any instrument; sitar frets move onto the scale |
| Sound | Plucked-string synthesis tuned per instrument; bowed synthesis for violin, viola, cello, erhu and viola da gamba; sitar sympathetic strings ring along |
| Practice | Metronome with subdivisions, count-in and tap tempo; speed trainer; drone; four quizzes; study mode; chord progressions; riff recorder; chord and scale finder; practice timer; tab output; saved setups |
| Graphics | Lighting angle, lighting amount and zoom sliders under the instrument; ten quality levels from Potato to Hyper-realistic, plus a 2D black-and-white mode; 30 camera views with an automatic scan |

---

## Using it

1. Open the live page. It starts in **Top down** view on guitar.
2. Pick an instrument, build and tuning in the **Instrument** section (collapsed by default; click to open).
3. Choose **Scales**, **Chords** or **Intervals** under **Explore**, then a key.
4. Click any note token to hear it. Press **Space** to play, **?** for all keyboard shortcuts.

### Keyboard shortcuts

| Key | Action |
|---|---|
| Space | Play or stop (scale, strum or interval) |
| ← → | Previous or next scale, voicing or interval |
| ↑ ↓ | Key up or down a half step |
| 1–5 | Camera views |
| M | Metronome on or off |
| D | Drone on or off |
| T | Hear the tuning |
| L | Left-handed on or off |
| S | Study mode on or off |
| P | Pick-notes chord finder on or off |
| R | Riff recorder on or off |
| F | Full screen |
| ? | Shortcuts panel |
| Esc | Close panels, stop a view scan, end a quiz or note picking, stop sound |

---

## How it's built

- **Single file.** `index.html` holds the markup, styles, data and script. three.js (r170, with OrbitControls and RoomEnvironment) is included in `vendor/three/` so nothing loads from the internet; fonts fall back to system fonts.
- **Geometry.** Fret positions use the equal-temperament rule `x = L × (1 − 2^(−n/12))` from each instrument's real scale length. Instruments whose frets are not one per half step (dulcimer, saz, sitar, biwa, oud's quarter-tone grid) carry a fret map that gives the pitch of each fret in half steps, and every pitch calculation goes through it. Fingerboards, necks, bodies and headstocks are generated meshes; textures (wood grain, inlays, labels) are drawn on canvases at load time.
- **Orientation.** Right-handed by default: lowest string nearest the player (bottom of the top-down view), highest string at the top, matching tab. The left-handed option mirrors the whole instrument.
- **Note spelling.** Every scale and chord is stored as a degree formula (for example `1 2 b3 4 5 6 b7`), so notes are spelled by letter (F major shows B♭, not A♯).
- **Scale library.** Named families are curated by hand. The remaining scales are generated: every 5–8 note scale with no gap wider than a major 3rd and no more than three half steps in a row, each named after its nearest well-known parent scale. The generator is `gen/gen_scales.py` (outputs `gen/lib.json`, which is embedded in the page).
- **Audio.** Plucked notes use Karplus–Strong synthesis with fractional delay for accurate pitch and per-instrument body filters; bowed notes use detuned sawtooth oscillators with vibrato and formant filters. Reference pitch A4 is adjustable (415–466 Hz).
- **Settings** are stored in the browser (`localStorage` keys `fretlab3d.v2` and `fretlab3d.presets`). Nothing leaves the browser.

## Testing

Each release is checked with a headless test harness that loads the page's script against a stand-in for the 3D library and walks every instrument, build and tuning:

- Every note token's pitch equals the open string plus the fret's pitch from the fret map, its spelled name and octave reproduce that pitch, it sits between the correct two frets (exactly on the fret line for fretless instruments) and on its own string, and no fret position is missing. (v13: 657,474 positions across 70 instruments and 2,484 tunings, 0 failures.)
- Every chord voicing uses only chord tones and includes the root. (v12: 108,944 voicings, 0 failures.)
- Microtonal mode: every token is on a target pitch of the chosen item; fretless, slide and moved sitar frets hit it exactly, fixed frets are within the fit setting and report their error, and bends start from the fret below (v13: 59,521 tokens across 58 string instruments, plus piano, harp, koto and harmonicas, 0 failures).
- Every instrument build has at least 20 tunings; all generated geometry is finite (12,915 meshes); slide instruments only give straight-bar voicings; theorbo diapasons are never stopped; sitar frets stay in the chosen thaat; quizzes never ask a microtonal fret.
- All 1,012 scales played in four keys produce the right notes and names. (v11: 275,991 notes, 0 failures.)
- With a capo at frets 2, 5 and 7, every note keeps its exact pitch.
- All 30 camera views produce a valid camera on every instrument.
- Every graphics level, including 2D, builds and renders; tokens never overlap with the overlap guard on.
- The chord finder identifies standard shapes (x32010 = C, x02010 = Am7, 022100 = E).

The harness cannot show the rendered picture, so visual changes still need a look in the browser.

---

## Changelog

Each entry lists **completed tasks**, **updates** (changes to existing behaviour), **corrections** (bugs fixed) and **new features**. Add new entries at the top of this section.

### v20 — 2026-12-04 — Menus scroll reliably

**Corrections**
- Both iPhone menus now scroll to the very last option on every browser. Each phone screen has a fixed height inside its frame (a grid instead of a flex box, which some browsers let grow past the frame), its own scroll area that doesn't hand the scroll on to the page, touch scrolling, and a thin visible scroll indicator so you can see there's more below. On phones the menus still scroll with the page.

**Testing**
- Mouse-wheel scrolling reaches the end of both menus at 1500×950, 1500×700, 1280×720 and 1000×800, and on 820×1180 and 390×844 touch layouts; the last control in each menu sits above the home indicator.

### v19 — 2026-12-04 — Zoom slider, clearer harmonicas, piano octaves, iPhone menus

**New features**
- **Zoom slider** in the bar under the instrument, after the lighting Amount slider: 0.25× to 4×, where 1× is the framing of the current view. It follows scroll and pinch zoom, works in 2D mode, and **Fit** reframes the view.
- **Piano octaves:** a new default piano build, *Piano, C to C (choose the octaves)*, with an **Octaves** slider (1–7) in the Instrument section. It starts at 2 octaves, C3 to C5, with middle C in the centre; more octaves add range evenly below and above (7 octaves = C1 to C8). The 88-, 76-, 61-, 49- and 25-key builds are still in the Build list.
- **Harmonica guide** in the theory panel: how holes are numbered, orange = blow (breathe out), blue = draw (breathe in), how to read tab, the slide button on chromatics, and the harmonica's own key with buttons for 1st, 2nd (cross harp) and 3rd position that set the key.

**Updates**
- **Harmonicas show only the natural blow and draw notes by default.** A new toggle, *Show bends and overblows (advanced)*, adds the bent and overblown notes.
- The harmonica chart now gives each technique its own row, top to bottom: overblow, blow bends (whole step, half step), blow, draw, draw bends (half, whole, 1½ steps), overdraw. Row names are in plain words, and a key along the bottom explains the colours and tab.
- Harmonicas open in the key of C instead of the first tuning in the list (diatonic used to open on low-low F).
- Note tooltips say "breathe out" or "breathe in" for blow and draw notes.
- **Menus restyled as iPhones:** natural-titanium frame with action, volume and side buttons, black bezel, Dynamic Island, status bar with live clock, signal, Wi-Fi and battery, and a home indicator. Inside: iOS grouped background, white (or dark) inset-grouped cells, hairline separators, blue tint for buttons and selections, green iOS switches, iOS sliders, a search field with magnifier, chevron rows for sections, and the system iOS font where available. All corners stay square. The quiz and shortcut pop-ups use the same frame.

**Corrections**
- Overblows and overdraws no longer share chart rows with half-step bends, and overdraw tab reads −7o instead of 7−o.

### v18 — 2026-12-04 — Authorship notices

**Updates**
- Authorship and copyright for Jack Orville Rose Jr. recorded where it matters, without showing it on the main page: a notice comment at the top of `index.html` and of the script, `author` and `copyright` meta tags in the page head, a one-line credit at the foot of the keyboard-shortcuts panel, an `author` field in exported settings, and a header in `gen/gen_scales.py`.

### v17 — 2026-12-04 — Lighting slider, phone-style menus

**New features**
- **Lighting bar under the instrument** with two sliders: **Angle** swings the key, fill and rim lights together around the instrument (−180° to +180°, in 5° steps), and **Amount** scales all the scene lights from 0% to 200%. A **Reset** button returns to 0° and 100%. Both settings are remembered and included in exported settings.

**Updates**
- **Every menu now looks like a phone.** The controls panel and the theory panel are square-cornered handsets with a black bezel, a status bar (live clock, notch with camera, signal bars, 5G and battery) that stays at the top while you scroll, and a home bar at the bottom. The quiz and keyboard-shortcut pop-ups have the same bezel, notch and home bar.
- Inside the phones: settings-style uppercase section headers, checkboxes are now square toggle switches (green when on), collapsible sections are list rows with a › chevron that turns when opened, sliders have a filled track and a square thumb, drop-downs have a flat arrow, and theory sections sit on cards.
- Side columns widened slightly (344 and 356 px) so the controls keep their width inside the bezel.
- On phones and narrow windows the lighting bar sits directly under the 3D view, and the status and home bars scroll with the page.

### v16 — 2026-12-04 — 100 note-marker improvements, 5 per instrument, instrument dropdown

**Note markers (100)**
1. Sharper labels: 512-pixel textures at Very high graphics and above
2. Enamel face lit from the upper left
3. Three-tone shading: light core, true colour, darker edge
4. Fine enamel hairline rings in the face
5. Inner rim shadow on round tokens
6. Inner edge shading and a lit edge on tiles
7. Highlight crescent on the upper-left rim
8. Shadowed lower-right rim
9. Elliptical specular highlight
10. Soft bounce light along the bottom of the face
11. Dark edge line on light colours so they don't melt into pale wood
12. Out-of-window notes are desaturated
13. Root: gold outer ring
14. Root: dark inner ring
15. Root: 12 watch-bezel ticks
16. Open strings carry a small hollow-circle mark
17. Scale-degree dots (1 to 7) on each note
18. Emphasised chord tones (1–3–5–7) get a white inner ring
19. Tiles get corner marks
20. Chord tokens show a finger-number badge in any label mode
21. Ghost notes: dashed outline
22. Ghost notes: hatched translucent fill
23. 2D black-and-white mode: heavy black outline on every token
24. Sharps and flats drawn raised and smaller
25. Double sharps and double flats handled the same way
26. Tighter letter spacing on multi-letter names (Do, Sol)
27. Text centred on its measured height, not the font box
28. Tinted drop shadow under the lettering
29. Thinner, cleaner contrast outline
30. Better fitting for three- and four-character labels
31. Root names in a heavier weight
32. Octave numbers and second labels in a square pill
33. The pill switches light or dark to suit the token
34. Microtonal ↑ ↓ marks drawn as clean triangles
35. Token body smoothed to 96 segments
36. Rounder 12-point rim profile
37. Domed (convex) face
38. Face smoothed to 96 segments
39. Silver metal bezel round each note
40. Gold bezel on roots
41. The bezel sits higher on roots, matching their taller body
42. Root tokens stand taller
43. Out-of-window tokens sit lower
44. Faces sit correctly on taller and lower bodies
45. Out-of-window notes drop the bezel and the coloured light
46. Enamel bodies glow faintly so they read in dark scenes
47. Glossier clearcoat on active notes
48. Frosted finish on non-voiced chord tones
49. Smoother label edges (alpha to coverage)
50. No flicker between face and body (polygon offset)
51. Active notes draw over faded ones
52. New Coin style
53. Coin: brushed-metal rings
54. Coin: milled edge
55. Coin: semi-metallic face
56. New Glass style with real refraction
57. Glass: brighter highlight
58. Glass: translucent face
59. New Neon style: dark body with glowing rim
60. Neon: triple-layer glow ring
61. Neon: glowing lettering
62. New Paper style: thin card
63. Paper: fibre texture
64. Paper: offset sticker shadow
65. Paper: matte face
66. The Disc style is now called Enamel
67. Coloured light under each active note
68. Contact shadow now stays on the board when a note lifts (it used to rise with it)
69. The shadow spreads as a note lifts
70. The coloured light stays on the board too
71. Contact shadows are stronger on light fingerboards, keys and charts
72. Pop-in with a small twist
73. Shimmer sweeps across a note when it plays
74. Roots sparkle now and then
75. Sparkles are staggered so they don't all flash together
76. Sparkles turn as they flash
77. Notes tilt toward you in low camera angles
78. The tilt grows as the camera drops, up to a limit
79. The whole token top (body, face, bezel) turns to face you, not just the label
80. Tiles turn in quarter steps as a whole
81. Option to keep notes readable when zoomed out (minimum on-screen size)
82. The hover ring takes the note's own colour
83. Toggle: scale-degree dots
84. Toggle: metal bezel
85. Toggle: coloured light under notes
86. Toggle: root sparkle
87. Toggle: tilt toward you
88. Toggle: keep readable when zoomed out
89. Root glow pulses in time with the tempo
90. New Pastel colour scheme
91. New Vivid colour scheme
92. New Earth-tones colour scheme
93. Option to shade higher octaves lighter and lower octaves darker
94. Option for high-contrast lettering
95. Heavier outline in high-contrast mode
96. Scale-degree dots on tiles, along the bottom edge
97. Sparkles are tinted gold
98. Coloured light is brighter under roots
99. Neon notes skip the contact shadow (they glow instead)
100. Glass notes cast a lighter shadow

**Five visual improvements on every instrument**
- **All 58 string instruments** (guitars, basses, ukuleles, banjos, mandolin family, bouzoukis, Latin American, Portuguese violas, folk and world, steel and slide, bowed, early music):
  1. Rounded body edges, top and back: cream binding on guitars, mandolins and ukuleles, matching wood on the others.
  2. Sides and back show real wood grain tinted to the finish, instead of flat colour.
  3. A back centre seam stripe on flat- and arched-back bodies.
  4. Tail-end hardware matched to the instrument: endpins with collars on cello, double bass and viola da gamba; ebony end buttons on violin and viola; chrome strap buttons on electrics and basses; bone end pins elsewhere.
  5. Soft shading where the neck meets the body, plus string ends at the tail: brass ball ends on steel strings, tied knots on nylon and gut.
- **Piano:** ivory key-front slips; raised glossy tops on black keys; a gold pinstripe on the fallboard and a key slip in front of the keys; a music desk; a pedal lyre with three brass pedals (stage keyboards get a sustain pedal).
- **Harp:** brass eyelets where every string enters the soundboard; brass bridge pins along the neck; a gold-leaf stripe down the soundboard; a gilded capital with a ball finial on the column; gold ball feet.
- **Koto:** legs at both ends; a red-and-gold brocade panel; an ivory string rest (ryūkaku) and an end cap; burnt-paulownia shading on the top; knotted string ties at the tail.
- **All 9 harmonicas:** side vents at both ends; rolled chrome lips along the front of the covers; rounded comb tine ends; a soft shadow on the chart; the model and key engraved on the cover.

**Updates**
- **The instrument picker is now a dropdown**, grouped by family, with ‹ › buttons to step through all 70 instruments.

### v15 — 2026-12-04 — Always opens on C major, standard guitar

**Corrections**
- The page now opens on the 6-string acoustic guitar in standard tuning, C major scale, every time it loads. Previously it restored the last instrument, tuning, key and scale you used. Your look and practice preferences (token style, size, colours, graphics level, tempo and so on) are still remembered.

### v14 — 2026-12-04 — Fixes, realistic harmonica, C major default

**Corrections**
- **Page error** "createRadialGradient … non-finite": the balalaika and domra soundhole size was computed from a body width those shapes don't have. Every instrument, build and tuning is now checked for non-finite canvas drawing.
- **Piano showed nothing:** the grand piano's case and lid were built over the keyboard instead of behind it.
- **Sitar notes were tiny dots:** the fingerboard was 3.4 cm wide; it is now a realistic 6–7 cm, so tokens are readable (also in Microtonal mode).
- **Sideways letters on tokens** (most visible on the harmonica): the "face the camera" turn used each token's offset from an overhead camera; it now uses the viewing direction and stays upright when looking down.

**Updates**
- The app now opens in **C major** (scales, chords and intervals start on C). Saved settings are moved to C major once; Microtonal mode is left as it was.
- Harmonicas open in view 21 ("Strings at the bridge, grazing").

**New features**
- **Hyper-realistic harmonica:** pearwood comb with tines and chambers, brass reed plates with visible blow and draw reeds and their slots, pillow-shaped polished chrome covers with engraved hole numbers, nails, and a printed tab chart with row labels.
- **Reed highlights:** every note in the set lights its reed and hole edge, orange for exhale (blow reed, upper plate) and blue for inhale (draw reed, lower plate). Tokens carry a matching orange or blue ring.

### v13 — 2026-12-04 — Piano, harp, koto and harmonicas

**New features**
- **Piano** with 88 keys (grand with open lid, gold plate and strings; upright) and 76-, 61-, 49- and 25-key keyboards. Keys go down when played. Its 21 "tunings" are temperaments and reference pitches: equal temperament, stretched tuning, A = 415/432/442/444/466, Pythagorean, just intonation in C, G, F and D, five meantones, Werckmeister III, Kirnberger III, Vallotti and Young II. You hear the temperament; notes keep their names, and hover shows each key's offset in cents. Chords play near middle C.
- **Harp**: 47-string concert pedal harp (gold column, 7 pedals) and 34-string lever harp, shown lying on its side so every string is visible from above. Red C strings and dark F strings as on a real harp. 20 pedal settings (all 15 major keys, three harmonic minors, melodic minor, whole-tone).
- **Koto**: 13 strings on movable bridges, string 13 nearest the player. 20 tunings: hira-jōshi and four other Japanese pentatonic layouts at four pitches.
- **Harmonicas** (new family), each laid out on a tab chart with blow, draw and bend rows and harmonica tab under every note:
  - Diatonic (Richter) in 20 keys from low-low F to high A, with every draw and blow bend and the overblows and overdraws.
  - Altered-tuned diatonic: Paddy Richter, Country, Melody Maker, Natural minor, Harmonic minor, Diminished, Augmented and Solo tuning (in C, G and A).
  - Chromatic, 12-hole and 16-hole, with slide notes: solo tuning in all 12 keys plus tenor, low and high models.
  - Tremolo and octave-tuned (24-hole East Asian layout) in 12 major and 8 minor keys; the tremolo's second reed is detuned for the warble.
  - Bass harmonica, chord harmonica (48 chords), Polyphonia and a 4-hole mini.

**Updates**
- Non-fretted instruments show one token per key, string or reed; chord mode shows every chord tone and the Strum button plays the chord. Capo, voicing finder and fret window are switched off for them. Microtonal mode works on them (nearest key, string or reed within the fit setting).

**Approximations to know about**
- Bass, chord and Polyphonia harmonicas exist in one layout each, so they have one tuning; their ranges and the chord harmonica's chord order are approximate. Tremolo and octave layouts follow one common East Asian 24-hole pattern.
- Koto layouts other than hira-jōshi are simplified pentatonic patterns.
- The harp is drawn lying on its side for the top-down view; a real harp stands upright.

### v12 — 2026-12-04 — Microtonal library, 12 folk instruments, scan bar moved

**Completed tasks**
- Moved the view-scan bar out of the 3D view: it now sits in a strip under it.
- Added 12 instruments, each with at least 20 tunings, plus new builds of the Cuban tres and charango.
- Added a Microtonal mode with 1,100 intervals, scales and chords that show on every instrument's neck.

**New features**
- **Instruments:** mejoranera (5 strings in 4 courses, tied frets, por veinticinco and por seis), jarana jarocha (1-2-2-2-1, three sizes), requinto jarocho (4- and 5-string), timple (humped back, 5- and 4-string), Colombian tiple (triple courses with the middle string an octave low; tunings in D, C and B♭), bandola andina colombiana (16, 12 and 18 strings), bandola llanera (7 tied frets or modern 21), and a new *Portuguese violas* family: amarantina (two heart-shaped soundholes), beiroa (5 double courses plus 2 open requintas from the neck heel), campaniça (10 or historic 12 strings), viola da terra (12 and 15 strings, two brass-coloured strings, heart soundholes) and toeira (3-3-2-2-2, horizontal oval soundhole, wooden leaves by the bridge).
- **Cuban tres:** nylon-conversion build. **Charango:** armadillo-shell back and metal-strung builds.
- **Microtonal mode** (fourth tab under Explore): 411 intervals, 344 scales and 345 chords in 34 groups, searchable and filterable. On fretless instruments every note sits at its exact position; on fixed frets a token shows the nearest fret within a *Fret fit* setting (5–50¢) and its error in cents, and hollow tokens show notes reached by bending; slide instruments place the bar exactly; the sitar's movable frets are moved onto the chosen scale. Playback, hover details, legend and the info panel all work in cents.
- New wood (cedar), strings (brass) and soundhole styles.

**Approximations to know about**
- Mejoranera "Peralta" and "25 por requintilla" tunings, and jarana tunings other than por cuatro, are not included because I could not confirm their notes.
- The bandola andina is given the bandurria-style tuning (G♯ C♯ F♯ B E A); the viola beiroa tunings (current tuning after the Lisbon guitar, and the historic ré-si-sol-ré-lá-ré) and requinta pitches, and the second campaniça tuning, are reconstructions from partial sources.
- Maqamat and dastgahs use 24-tone equal quarter tones and makams use 53-comma steps, which are notation systems; performers inflect these intervals. Gamelan scales are one measured example each.

### v11 — 2026-12-03 — 37 more instruments

**Completed tasks**
- Added 37 instruments with their own bodies, necks, headstocks, frets and sounds, each with at least 20 tunings (or 20 per build where a build changes the tuning set).

**New features**
- **Steel and slide:** lap steel (6-string and frying-pan builds) with C6, A6, E6 and open tunings; 10-string pedal steel in E9 whose 20 tunings are the open tuning plus the A, B and C pedals and the four knee levers alone and in common combinations (Emmons setup); resonator guitar (Dobro) in square-neck lap style and round-neck builds, with chrome cover plate, spider bridge and screened sound holes. Slide instruments show a chrome bar instead of a fingertip, put note tokens on the fret line, use painted fret lines and raised strings, and the chord finder only gives shapes a straight bar can play.
- **Double bass** (4- and 5-string), fretless, in fourths, plus solo and fifths tunings.
- **Baritone guitar**, **tenor guitar**, **mandocello**, **banjolele**, **Chapman Stick** (10-string Classic, Matched Reciprocal, Baritone Melody and Deep Baritone Melody layouts with the bass strings in the middle).
- **Appalachian dulcimer** with diatonic frets including the 6½ and 13½ frets (fret labels show 6½ and 13½), a 4-string doubled-melody build and a traditional build without the 6½ fret. Tunings name the mode they give (D A d: D Mixolydian from open, and so on).
- **Irish bouzouki**, **Greek bouzouki** (tetrachordo and trichordo, octave pairs, staved bowl back), **cittern**.
- **Saz / bağlama** (long and short neck) with tied frets at microtonal positions and the eight common düzens. A new *Show microtonal frets* option shows notes between the half steps as purple tokens marked ↑ or ↓.
- **Balalaika** (prima, sekunda, alto) with a triangular body, **domra** (3- and 4-string).
- **Charango**, **cavaquinho**, **cuatro** (Venezuelan and Puerto Rican), **tres cubano**, **requinto**, **vihuela**, **guitarrón** (fretless), **bajo sexto**, each with its courses and octave pairs.
- **Portuguese guitar** (Lisbon and Coimbra, 12 strings in six courses).
- **Sitar** with arched brass frets, a gourd bowl, a second resonator under the neck and 13 sympathetic strings. Its 20 tunings are the ten thaats at Sa = C♯ and D; each sets both the movable frets and the sympathetic strings, which ring quietly when you play a matching note.
- **Pipa** (tall ivory frets on the neck, bamboo frets on the body), **ruan**, **biwa**.
- **Oud** (fretless, quarter-tone grid, single low course), **shamisen** and **sanshin** in honchōshi, niagari and sansagari at several pitches, on skin-covered square bodies (snakeskin for sanshin).
- **Erhu**: two strings, bowed, no fingerboard, hexagonal snakeskin drum.
- **Renaissance lute**, **theorbo** (14 courses: six on the fingerboard and eight unfretted diapasons on an extended neck with a second pegbox), **viola da gamba** (bass, tenor, treble; tied gut frets and bowed), **Baroque guitar** (re-entrant and with bourdons).
- Instrument buttons are grouped under eight family headings.
- New parts: bent-back pegboxes, bowl backs with staves, rectangular, square, triangular and hexagonal bodies, tied gut frets, tall frets, arched frets, paulownia and snakeskin tops, gut strings.

**Updates**
- The bow now appears for any instrument whose sound is bowed (so the fretted viola da gamba gets one and the plucked oud and double bass do not).
- The capo is disabled where it does not apply (slide, fretless, fret-mapped and diapason instruments).
- Hover details show fractional semitones for fretless notes and mark microtonal notes.

**Corrections**
- Two tests were fixed: the capo test now uses the capo position the app actually allows on short-necked instruments, and the settings round-trip test no longer assumes 120 BPM (the Surprise me feature changes the tempo).

**Approximations to know about**
- Saz fret positions follow a common 17-per-octave layout; individual makers place the microtonal frets slightly differently.
- Biwa frets are shown as a simple pentatonic-style set; real biwa frets differ by school and are pressed between frets to bend pitch.
- Where an instrument has fewer than 20 established tunings, the list is filled with the standard tuning moved by half steps and named that way (for example "Standard, a whole step down").
- Sitar string layout (main string, drones, chikari) is simplified to seven strings on the fingerboard.

### v10 — 2026-12-03 — Graphics levels, 2D mode, view scan and 20 more features

**Completed tasks**
- Added 10 graphics levels and a 2D black-and-white mode.
- Made note tokens smaller and stopped them overlapping.
- Reduced the glare on headstocks in Player view.
- Added a "Scan all views" option to the views dropdown.
- Built and tested 20 more features (listed below).

**Updates**
- **Graphics levels** (Look of the notes → Graphics): 1 Potato, 2 Very low, 3 Low, 4 Medium-low, 5 Medium, 6 Medium-high, 7 High (default), 8 Very high, 9 Ultra, 10 Hyper-realistic. Levels change render resolution (0.5× up to 2.5× supersampling), shadow quality (off, 512 to 4096), reflections, clear-coat gloss, wood surface relief, glow halos, contact shadows and how much animation is allowed (Potato turns animation off).
- **2D black and white**: a flat, straight-down orthographic view in greyscale with pan and zoom (no orbit), the neck laid horizontally.
- **Note size**: default dot size reduced from 2× to 1.7×, and a new "Keep notes from overlapping" option (on by default) caps every token so neighbouring tokens never touch; the larger size settings still apply wherever there is room.
- **Lighting**: overall exposure lowered by about 15%, key light by 20% and rim light by 35%. Headstock faces, chrome and gold hardware and the signature are less glossy, so the headstock no longer flares in Player view. The lights themselves are unchanged.
- **Scan all views**: the views dropdown has "▶ Scan all 30 views, one by one". It shows each view for the number of seconds set in the box next to the dropdown (1–120, default 4) and stops after the last view, when you click the 3D view, press Esc, or press Stop on the banner.
- Saved settings with the old 2× dot size are moved to the new default once.

**New features**
1. **Chord finder**: pick notes on the neck (P) and see every chord they form, exact matches first, with slash chords for the bass note.
2. **Scale finder**: the same picked notes list every scale that contains them; click to open one.
3. **Relative and parallel jumps**: one-click relative major/minor and parallel major/minor.
4. **Next mode, same notes**: step to the next mode of the current scale family without changing the notes.
5. **Scale position boxes**: five-fret boxes starting on each scale note of the lowest string; click to set the fret window.
6. **Practice timer and stats**: session time, notes played and quiz accuracy.
7. **Surprise me**: a random scale, chord or interval with a concrete practice goal, tempo and position.
8. **Riff recorder** (R): records the notes you click with their timing, plays them back with animation and shows them as tab with a Copy button.
9. **Playback patterns**: straight, in 3rds, groups of 3 or groups of 4.
10. **Reverb amount** control.
11. **Tone** control (darker to brighter).
12. **Note + interval labels**: note name with its interval underneath.
13. **Strings shown**: hide or show individual strings.
14. **Copy and paste settings**: move or share a setup as text.
15. **Common tones in progressions**: notes shared with the previous chord get a white ring.
16. **Inversion filter** for chord voicings: root position, 1st, 2nd or 3rd inversion.
17. **String-set filter** for chord voicings: any group of three or four adjacent strings.
18. **Tap tempo**.
19. **Metronome subdivisions** (eighths, triplets, sixteenths) and a **count-in** before playback.
20. **Name-the-note quiz**: one position lights up; pick its name from twelve choices.

**Testing**
- Every graphics level and the 2D mode built and rendered on guitar, banjo, violin and cello.
- No overlapping tokens on guitar, 12-string, mandolin or bass even at the 4× size setting.
- The chord finder named x32010 as C, x02010 as Am7 and 022100 as E.
- Voicing filters returned only shapes on the chosen strings with the chosen bass note.
- Regression suites unchanged: 196,140 note positions, 19,957 voicings, 275,991 scale notes and all 30 views with 0 failures.

### v9 — 2026-12-03 — 20 new practice and theory features

**Completed tasks**
- Built and tested 20 new features (listed below).
- Started this README to track tasks, updates, corrections and features.

**New features**
1. **Metronome**: accented clicks, seven time signatures (2/4, 3/4, 4/4, 5/4, 6/8, 7/8, 12/8) and a beat light in the title card.
2. **Capo**: frets 1–12 on fretted instruments, drawn on the neck; notes, voicings and tab all follow it.
3. **Left-handed instrument**: mirrors the instrument, with labels, signature and camera views corrected.
4. **Chords in this scale**: triads and 7th chords on every degree of any 7-note scale, with Roman numerals; click one to open it in Chords mode.
5. **Chord progressions**: 10 progressions (pop, I–IV–V, ii–V–I, rhythm changes, 12-bar blues, minor pop, Andalusian, minor ii–V–i, Pachelbel, vi–IV–I–V) played in the current key, one bar per chord, with voicings that move to the nearest shape.
6. **Interval ear quiz** with score, streak and best streak.
7. **Chord ear quiz** across nine chord qualities.
8. **Find-the-note quiz**: name a note and string, click it on the neck.
9. **Scale comparison**: overlay a second scale; shared notes, notes only in the main scale (orange rings) and notes only in the comparison scale (blue rings), with a summary table.
10. **Circle of fifths**: clickable major and relative-minor rings with key signatures.
11. **Piano keyboard**: two octaves showing the current notes in their colours; click to hear and light up matching notes on the neck.
12. **Reference pitch**: A4 from 415 to 466 Hz.
13. **Drone**: a sustained root (or root and 5th) that follows key changes.
14. **Saved setups**: save, load and delete named setups in the browser.
15. **Tab**: tab for the current scale run, chord voicing or interval, with a Copy button.
16. **Keyboard shortcuts** and a shortcuts panel.
17. **Full screen** button.
18. **Speed trainer**: raises the tempo by a set amount every few bars (metronome) or every loop (playback), up to a set maximum.
19. **Study mode**: note names stay hidden until you click each token.
20. **Custom tuning editor**: turn any tuning into your own and adjust each string up or down a half step at a time.

**Updates**
- Plucked-note playback now supports velocity (used for softer off-beat strums).
- The pick animation queues strokes, so several strums in a row each show the pick.
- Stopping a progression restores the key you started in.

### v8 — 2026-12-03 — Collapsed instrument panel, ornate headstocks

**Updates**
- Instrument, build and tuning controls are grouped into one collapsible section, closed by default, with a one-line summary.
- Headstocks on guitar, 12-string, bass, ukulele and mandolin redesigned: split crown, three-peak classical crown, mandolin notch with ears, ukulele crown and Fender-style asymmetric shapes; abalone border and fleur-de-lis inlays with pearl vines; cream binding; tulip, keystone, knob, elephant-ear and oval tuner buttons; gold or chrome hardware with gear housings and hex nuts; bell-shaped truss rod covers.

### v7 — 2026-12-03 — Scale library

**New features**
- 1,012 scales: the 38 originals plus 974 new ones, including the modes of melodic minor, harmonic minor, harmonic major, double harmonic, Neapolitan major and minor and Hungarian major; Persian, Enigmatic, pentatonic, hexatonic, bebop, Spanish eight-tone and Messiaen families; and a systematic set of 5–8 note scales.
- Search, grouping (type, number of notes, tonic triad, tonic 7th chord, mode family) and filters; mode-family buttons in the theory panel.

**Corrections**
- Fixed mode names in the generated library that were attached to the wrong rotation (blues scale mode 2 is Major blues; Hirajoshi mode 4 is In; dominant pentatonic mode 4 is Minor 6 pentatonic).
- Removed a duplicate family that repeated the melodic minor modes.
- Improved enharmonic spelling (for example Phrygian hexatonic uses ♭6, Man Gong uses ♭6, Locrian-type scales use ♭5).

### v6 — 2026-12-03 — Views

**Updates**
- Default view is now **Top down**.

**New features**
- 25 additional camera views in a dropdown next to **Whole instrument**.

### v5 — 2026-12-03 — Dot size

**Updates**
- Note dots are twice their previous size by default.

**New features**
- Dot size slider (0.5×–4×) and quick buttons (1×, 1.5×, 2×, 3×).

### v4 — 2026-12-03 — Signature

**New features**
- Gold-inlay "ManicRules!" script signature on every headstock (and on the pegbox side of violin, viola and cello).

### v3 — 2026-12-03 — Note mapping correction

**Corrections**
- The instrument was built mirror-image (a left-handed layout), which put notes on the wrong strings compared with a right-handed instrument or chord chart. Strings, tuners, banjo 5th-string peg, pickguards and knobs were moved to their correct sides.
- Added the automated position, pitch and name checks described under Testing.

### v2 — 2026-12-03 — Chords, intervals and 100 visual upgrades

**Updates**
- Default view angled like a player's view; guitar set as the default instrument (saved settings were reset once).

**New features**
- Chords mode: 44 chord types × 12 roots with a voicing finder, barre, muted-string and open-string markers, finger numbers, strum and arpeggio.
- Intervals mode: 40 intervals with interval-shape arcs.
- 100 marker and animation upgrades (listed in the app under "What's new"): bevelled tokens, labels that face the viewer, contact shadows, glowing roots, signature-note rings, pop-in animations, ripples, flashes, floating names, fingertips, standing-wave string vibration, pick and bow animations, playhead and trail, fret window shading and more.

**Corrections**
- Notes outside the fret window no longer wash out to white.
- Fixed a crash when an old pick animation referred to a string that no longer existed after switching instruments.
- Voicing list now puts standard open chords first (for example x32010 for C on guitar).

### v1 — 2026-12-03 — First release

**New features**
- 3D instruments: guitar, 12-string, bass, ukulele, banjo, mandolin, violin, viola and cello, with builds and 20 tunings each.
- Keys, 38 scales and modes, interval colours and labels (notes, intervals, degrees, solfège).
- Fret window, intervals-shown filter, sound for every instrument, scale playback and "Hear tuning".

---

## Keeping this file up to date

For every change:

1. Add a new version entry at the top of the Changelog with the date.
2. Sort items under **Completed tasks**, **Updates**, **Corrections** and **New features**.
3. Update the summary table and shortcuts if they changed.
4. Record test results (positions checked, failures) under Testing.

---

## Copyright

Copyright © 2026 Jack Orville Rose Jr. (ManicRules!). All rights reserved.

Fretboard Explorer 3D — its code, data, generated scale library and artwork — was created by Jack Orville Rose Jr. No part of it may be copied, modified or redistributed without the author's written permission. Third-party libraries it loads (three.js, MIT licence) and fonts (IBM Plex Sans Condensed and Yellowtail, SIL Open Font Licence) remain under their own licences.
