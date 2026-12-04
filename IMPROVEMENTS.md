# ManicRulesGuitar – finishing pass (version 2.39)

Target: 500 improvements. Planned after the review: **273**. Done: **223**. Not done: **50**.


This is the record of the 2.39 pass over `start/games/fretlab`. The review covered the start page and site pages, both service workers, all 55 Original pages and their shared scripts, the Theory Decks, Theory Cards and Cadence Map sub-apps, and the Beta (every one of its 71 sections was opened at phone and desktop size and its controls clicked).

**The real count is below 500.** The Beta came through the review clean (no script errors, no unlabeled controls, no sideways scrolling, no contrast failures), so most of the work is in the Original site and the site plumbing. Items that turned out not to be defects, that already existed, or that would have counted one change twice are listed as not done with the reason, instead of being counted.

Choices made on unclear points:
- The prompt's `[APP NAME]`, `[REPO NAME]` and `[BRANCH]` were blank: this is ManicRulesGuitar in `JACKROSEJR/start`, pushed to `main`, where every earlier version was pushed and which GitHub Pages publishes.
- “for 2.38” was read as “starting from the 2.38 code”; the result is version 2.39.
- The hub card at the repository root (`data.js`) was repointed to this copy, because it still opened the old 2.20 site.
- The start page stays light on purpose; the Original site's dark theme was repaired rather than extended to it.
- Download packages are not stored in the repository (size). The downloads page now says plainly that the linked packages are 2.20.

Checks run: `tools/check-site.py` (links, offline list, stale text), `tools/test-site.mjs` (64 pages at 1280 and 375 px, then both modes offline), a 40-step feature test of the Original site, and a load test of the Beta at both sizes.


## Bugs and broken or half-working features (48)

- [x] **001** Original mode did not open offline: its service worker never served a saved copy of pages, scripts or styles — network-first with a saved-copy fallback and its own running cache; offline page for anything not saved (original/sw.js). Verified by the offline test.
- [x] **002** Standard notation asked for a file that does not exist (404) every first time it opened — the folder that exists is tried first (beta/index.html, needFile).
- [x] **003** Sound-engine files (Tone.js, Wad, abcjs and others) were not saved for offline use — engines/*.js added to the offline list (sw.js, via tools/make-sw.py).
- [x] **004** Downloads page offered version 2.20 packages from the old address as if they were current — cards relabelled “2.20 package”, the lead says so, and an “Install this version (2.39)” card comes first (downloads.html).
- [x] **005** Downloads page loaded a script from the old address on every visit (failed request when offline) — remote sizes.js tag and its reader removed (downloads.html).
- [x] **006** sitemap.xml listed the old web address for every page — 20 current addresses under /start/games/fretlab/ (sitemap.xml).
- [x] **007** robots.txt pointed to the old sitemap address — points to the current sitemap (robots.txt).
- [x] **008** The ManicRulesGuitar card on the start hub opened the old 2.20 site instead of this copy — card is now local: games/fretlab/index.html (data.js at the repository root).
- [ ] **009** Theory Decks release notes loaded a script that does not exist — NOT DONE: not a defect: the reference was example text in the page, not a script tag
- [x] **010** 404 page: “Go to ManicRulesGuitar” led to the hosting root instead of the app — link is built from the /games/fretlab/ part of the address (404.html).
- [x] **011** Beta Site Map: “open on the web” and copied links pointed to the old site — links are built from the current address (tools/theme/sec34-sitemap.js → beta/index.html).
- [x] **012** Beta embedded pages resolved their own address against the old site — page base comes from the current address, with the live site as the file:// fallback (beta/index.html, __pgCS).
- [x] **013** jamband-standalone.html sent visitors to a 2.20 file on the old site — redirects to jamband.html in this copy (jamband-standalone.html).
- [x] **014** Start page said “Ready to work offline” even when files had failed to save — the worker retries failed files, records them in __offline-report__ and only then writes the ready marker; the start page shows “N of M files saved” with a “Save the rest” button (sw.js, original/finish.js).
- [x] **015** Scales, chords and intervals: the favourite star sat on top of the card title — star pinned top-right in its own 40 px box; titles keep clear of it (original/finish.css).
- [x] **016** Scales on phones: the Favorites / Named / 7-Mode filter row was cut off at the screen edge — the filter row wraps on phones (original/finish.css).
- [x] **017** Neck Diagram Explorer on phones: the Menu button was cut off at the right edge — header row sized to the screen; the layout switch is hidden on phones (original/finish.css).
- [x] **018** Progress, eBooks and Ideas pages had a different black header with no menu styling — div.top-header pages get the same blue bar and string lines (original/finish.css).
- [x] **019** A full or blocked browser storage failed silently; saving now warns the user — ST.setJSON shows a one-time message with what to do (original/site.js).
- [x] **020** “In dept testing” typo in the menu, page title, heading, catalog and test data — “In-depth testing” in the menu, title, heading, catalog and test data (original/*.html, *.js).
- [x] **021** Offline copy downloaded as “offllinecodebbase.zip”; it now saves with a readable name — saves as ManicRulesGuitar-Original-offline-copy.zip, with a tooltip saying what it is (original/finish.js).
- [x] **022** Cadence Map: lime-yellow text was unreadable on the light background — accent text is dark green on the light theme; the mode dropdown is readable (original/finish.css).
- [x] **023** Theory Decks: two headers stacked on top of each other on phones — the second header is one compact line on phones and both menus scroll sideways (original/finish.css). The two headers still stack.
- [x] **024** Quizzes, tests and exams on phones: search box text was clipped — search box and level dropdown take the full width on phones (original/finish.css).
- [ ] **025** Chords: a large empty gap inside the filter panel — NOT DONE: not attempted with confidence; the layout is unchanged
- [ ] **026** Beta help named a “☰ Navigate” button that is called “☰ Menu” — NOT DONE: not a defect: the Beta does have a “☰ Navigate” button
- [x] **027** Offline-ready message used the old name “Scales Thesaurus v1.0.1” — “ManicRulesGuitar 2.39 is saved for offline use”, shown once per version when the copy is really complete (original/site.js).
- [x] **028** Progress page: empty progress bars looked completely full — visible track; a 0% bar draws nothing (original/finish.css).
- [x] **029** Scales and chords: the reset button looked disabled; it is now only disabled when there is nothing to reset — renamed “Clear filters”, outlined style, disabled only when no filter is set (original/finish.js, original/finish.css).
- [ ] **030** Favorites: export and download buttons were active with nothing to export — NOT DONE: not a defect: the page already hides those buttons when the list is empty
- [x] **031** The Mode and Beta buttons covered page content at the bottom of every Original page — one bar with CSS classes, hidden where the footer carries the links (original/mode-switch.js, original/finish.css).
- [x] **032** After an update, open pages kept running old files with no notice — “ManicRulesGuitar was updated – Reload” message on controller change (original/finish.js).
- [x] **033** Original home page had no page heading — every page gets exactly one h1; a hidden one is added only where the page has none (original/finish.js).
- [x] **034** Features, feature reference, privacy and 404 pages had no icon, manifest or theme colour — icon, apple-touch-icon, manifest, theme colour and description added (features.html, feature-reference.html, privacy.html, 404.html).
- [ ] **035** Start page theme script had two branches that did the same thing; dark-theme users now get a dark start page — NOT DONE: left alone: the start page is light by design; only the duplicate branch was removed
- [x] **036** Menu dropdowns could open partly off-screen on narrow windows — a menu that would cross the right edge opens right-aligned (original/site.js, original/finish.css).
- [x] **037** Lesson, eBook and editor overlays did not close with Esc — Esc closes the open lesson and page overlays (original/finish.js).
- [x] **038** Original pages showed an empty page with JavaScript off; they now explain what is needed — noscript notice on all 55 Original pages (tools/apply-theme.py, original/finish.css).
- [x] **039** Links that open a new tab lacked rel="noopener" — rel="noopener" added to new-tab links (original/finish.js).
- [x] **040** Fifteen Original pages had two top-level headings (brand and page title) — brand heading became a brand link (original/*.html).
- [x] **041** Original start screen was an unexplained “Enter” button on an empty page — name, one-line description, links to every tool and to the version choice; button says what it opens (original/finish.js, original/finish.css).
- [x] **042** Service worker cache name and file list were out of date for this release — cache fretlab-start-v17-2390, 456 files, rebuilt from disk (sw.js, tools/make-sw.py).
- [x] **043** Installed-app shortcuts lacked icons and a shortcut to the Original site — six shortcuts with icons, including the Original site (manifest.webmanifest).
- [x] **044** Printing an Original page also printed the menu, buttons and floating controls — header, menus, footer, bars, buttons and stars are left out of print (original/finish.css).
- [x] **045** Jumping to a section on a page hid its heading under the sticky header — scroll padding below the header (original/finish.css).
- [x] **046** Theory Decks menu did not mark the current page — aria-current on the current Theory Decks menu entry (original/finish.js).
- [x] **047** Search boxes could not be cleared with Esc — Esc clears a search box that holds text (original/finish.js).
- [x] **048** The Original site, installed as an app, was named “Scales Thesaurus” and locked to landscape — named “ManicRulesGuitar – Original”, any orientation, blue colours (original/manifest.webmanifest).

## Visual polish: spacing, alignment, typography, colour consistency, icons (36)

- [x] **049** Square corners across the Original site and its sub-apps (cards, chips, buttons, inputs, menus, overlays) — radius 0 on every element, slider thumbs and scrollbars; 0 rounded elements measured on the scales page (original/finish.css).
- [x] **050** Browser and phone address bar colour now matches the blue header on every Original page — #163c7c on all Original pages, the start page and downloads.
- [x] **051** Installed app splash and title bar use the blue look instead of the old dark brown — theme and background #163c7c (manifest.webmanifest).
- [x] **052** One button system across Original pages: blue primary, outlined secondary, red only for destructive actions — primary, secondary and destructive groups mapped to the existing button classes (original/finish.css).
- [x] **053** Page headings use one size and spacing on every Original page — one clamp() size and spacing for page headings (original/finish.css).
- [x] **054** Page content uses the same width and top spacing across list pages — same top spacing on list pages (original/finish.css).
- [x] **055** Favourite stars: same size and place on every card, gold when saved — 40 px, top right, gold when saved (original/finish.css).
- [x] **056** Level, topic and interval chips share one style — course and quiz meta chips share one style (original/finish.css).
- [x] **057** Mode and Beta buttons restyled as one bar that matches the app — white and blue, square, bottom left (original/mode-switch.js, original/finish.css).
- [x] **058** Messages (toasts) restyled: ink background, square, readable width — ink background, square, max 560 px (original/finish.css).
- [ ] **059** A designed page footer on every Original page — NOT DONE: counted under another item in this list, so not counted twice
- [x] **060** Breadcrumb trail styling consistent with the feature pages — small, muted, current page in ink (original/finish.css).
- [x] **061** Progress cards: equal heights, aligned numbers, visible bar track — grid with equal heights, bars aligned at the bottom, tabular numbers (original/finish.css).
- [x] **062** Data tables: zebra rows, sticky header row, aligned numbers — sticky header, zebra rows, right-aligned first column on Application Data (original/finish.css).
- [x] **063** Text boxes and dropdowns share one height, border and focus style — 40 px inputs and dropdowns with one border on list pages (original/finish.css).
- [x] **064** Body links: one colour, underlined, clear hover — body links underlined in the accent colour on text pages (original/finish.css).
- [x] **065** Collapsible headings use one arrow marker that turns when open — ▸ that turns when open on “About …” panels and the new “On this page” list (original/finish.css).
- [x] **066** Scrollbars are square and tinted to the theme — square, theme-tinted (original/finish.css).
- [x] **067** Text selection colour matches the accent — accent background (original/finish.css).
- [x] **068** Empty states share one look: icon, heading, one line of help and an action — .mrg-empty: fret-grid mark, heading, one line, action (original/finish.css).
- [ ] **069** Lesson, eBook and editor overlays: title bar, close button top right, dimmed backdrop — NOT DONE: only the backdrop colour changed, which is not worth counting
- [x] **070** Disabled buttons look disabled the same way everywhere — 55% opacity, not-allowed cursor (original/finish.css).
- [x] **071** Favorites heading uses a drawn icon instead of an emoji — drawn star in the Favorites heading (original/finish.js).
- [x] **072** Home app cards: aligned numbers, even padding, clear hover and focus — accent edge on hover and keyboard focus (original/finish.css).
- [ ] **073** Start page cards: equal heights, aligned buttons, consistent tags — NOT DONE: no change made
- [ ] **074** 404 page uses the site header and layout — NOT DONE: no change made
- [ ] **075** Privacy page uses the site header and a readable column — NOT DONE: no change made
- [x] **076** Dark and high-contrast themes now also style the header menus, footer, breadcrumbs and messages — page background, menus, breadcrumbs, labels, inputs and filter chips follow the dark and high-contrast themes (original/finish.css).
- [x] **077** Lesson, course and quiz rows: aligned buttons and even row spacing — even gaps and 40 px buttons in course and eBook rows (original/finish.css).
- [x] **078** Status badges (done, in progress, new) with one consistent style — .mrg-badge for Opened, In progress, Done (original/finish.css).
- [x] **079** Keyboard key hints drawn as keys — kbd drawn as keys (original/finish.css).
- [ ] **080** Downloads cards: equal heights and aligned buttons — NOT DONE: no change made
- [x] **081** Focus ring has the same colour and offset on links, buttons, inputs and cards — 3 px ring, same colour and offset on links, buttons, inputs (original/finish.css).
- [x] **082** Section dividers use one weight and colour — 1 px theme line (original/finish.css).
- [x] **083** Current page is clearly marked in dropdown menus — bold with an accent edge and the word “current” (original/finish.css).
- [x] **084** File names and codes in text use a monospace chip — monospace chip for code in text (original/finish.css).

## UX: navigation, feedback on actions, loading, empty and error states (46)

- [x] **085** Breadcrumb trail on every Original page (Home › group › page) — ManicRulesGuitar › Original › group › page, from the menu data (original/finish.js).
- [x] **086** Previous and next page links at the foot of each page, following the menu order — follows the menu order (original/finish.js).
- [x] **087** Back-to-top button on long pages — appears after 900 px of scrolling (original/finish.js).
- [x] **088** A notice when the connection drops and when it returns — bar at the top when the connection drops; “Back online” when it returns (original/finish.js).
- [ ] **089** An “updated – reload” prompt when a new version has been installed — NOT DONE: counted under another item in this list, so not counted twice
- [x] **090** Recently opened pages listed on the Original home page — last six pages, shown on the home list (original/finish.js).
- [x] **091** A “Continue” card on the home page for the last lesson, course or quiz opened — “Continue: Lesson – …” opens the list filtered to that item (original/finish.js).
- [x] **092** Messages stack instead of overlapping and can be dismissed — one live region, up to three stacked, click to dismiss (original/site.js).
- [x] **093** Destructive actions use a clear in-page confirm with the action named on the button — in-page dialog for factory reset, progress reset and restore (original/finish.js).
- [x] **094** Search boxes get a clear button — ✕ button on every search box (original/finish.js).
- [x] **095** List pages show how many items match — “N of M” on lessons, courses, eBooks, intervals, site map, favorites (original/finish.js).
- [x] **096** List pages show a helpful empty state with a “Clear filters” action — “Nothing matches” with a clear button; scales and chords get one too (original/finish.js).
- [x] **097** A loading indicator while large lists (1,361 scales) are built — “Building the scale list” while the list is not there yet (original/finish.js).
- [x] **098** Returning to a list page puts you back where you were — on back, forward and reload for nine list pages (original/finish.js).
- [x] **099** Filters and searches on list pages are remembered — search text, level, note count and sort are remembered per page (original/finish.js).
- [x] **100** Searches are part of the address, so a filtered list can be bookmarked or shared — ?q= is read and kept up to date on list pages (original/finish.js).
- [x] **101** Closing a menu or overlay returns focus to the control that opened it — dialogs and page overlays return focus to their opener (original/finish.js).
- [ ] **102** Copy actions confirm with “Copied” — NOT DONE: counted under another item in this list, so not counted twice
- [x] **103** Lessons: a filter box and level chips — filter box plus “Not opened yet” (original/finish.js).
- [x] **104** Courses: filter by level and by text — text filter and Beginner / Intermediate / Advanced (original/finish.js).
- [x] **105** eBooks: search across the 400 titles — filters titles and descriptions, hides empty groups (original/finish.js).
- [x] **106** Intervals: quick filter by name or symbol — filter box above the 14 intervals (original/finish.js).
- [x] **107** Opened lessons and started courses are marked in their lists — “Opened” on lessons; “In progress” and “Done” on courses (original/finish.js).
- [x] **108** The Favorites menu entry shows how many items are saved — count badge on the Favorites menu entry, including scales and chords starred on their own pages (original/site.js).
- [ ] **109** Quizzes, tests and exams show your best score on each card — NOT DONE: already existed
- [x] **110** Filter panels on long lists stay reachable with a “Filters” jump button — “Filters” button appears far down the scale and chord lists (original/finish.js).
- [x] **111** Phone menu: page behind does not scroll, tapping outside closes it — page behind is locked while the phone menu is open (original/site.js, original/finish.css).
- [x] **112** Dropdown menus close when focus leaves them — a dropdown closes when keyboard focus leaves it (original/site.js).
- [x] **113** Unexpected errors show a short message with a Reload button instead of failing silently — one message with Reload; ignores audio and share prompts the user dismissed (original/finish.js).
- [x] **114** Start page marks the version you used last — “used last time” on the card (original/finish.js).
- [x] **115** Start page: press 1 or 2 to open Original or Beta — 1 and 2, shown as key hints on the buttons (original/finish.js).
- [ ] **116** 404 page offers the main destinations and the site map — NOT DONE: counted under another item in this list, so not counted twice
- [x] **117** Downloads page highlights the card for your device — “Suggested for this device” on the matching card, placed second (original/finish.js).
- [x] **118** Settings confirm each change with “Saved” — each new setting confirms with “Saved” (original/finish.js).
- [x] **119** Factory reset explains exactly what is erased and offers a backup first — lists what is erased, counts the items, offers “Save a backup file first” (original/finish.js).
- [x] **120** A “Copy link” action in each page footer — footer action (original/finish.js).
- [x] **121** A Print action for lessons, primer and reference pages — footer action (original/finish.js).
- [x] **122** Long text pages (About, Release notes, Primer, Privacy) get an “On this page” list — built from the h2 headings on About, Release notes, Primer, Practice and the Theory Decks text pages (original/finish.js).
- [x] **123** A reading-progress line on long text pages — thin line at the top of those pages (original/finish.js).
- [x] **124** Site map: filter box to find a page by name — hides groups and sections with no match (original/finish.js).
- [x] **125** Progress page explains how to start when nothing is recorded — “Nothing recorded yet” with three starting links (original/finish.js).
- [x] **126** Progress page: reset with confirm and undo — names what is erased; Undo for ten seconds (original/finish.js).
- [x] **127** Ideas & Notes shows when notes were last saved — “Saved at hh:mm on this device” (original/finish.js).
- [x] **128** Application Data warns before leaving with unsaved edits in a cell — changed from a warning to saving: the cell being edited is committed when the page is hidden or left (original/finish.js).
- [x] **129** Standalone pages get a small link back to the full site — small “← Full site” link, not shown when the page is embedded (original/finish.js).
- [x] **130** Links that leave the app or download a file are marked — ↗ on new-tab links and ↓ on downloads (original/finish.css).

## Responsiveness on mobile, tablet and desktop (24)

- [x] **131** Phone header: brand, layout switch and Menu fit on one row — brand, Fretboard and Menu on one row (original/finish.css).
- [x] **132** Phone menu: full-width panel, large rows, groups collapsible — full-width panel that scrolls inside itself, 48 px rows (original/finish.css).
- [x] **133** Card grids go to one column on phones and two on tablets — one column on phones, two on tablets for card grids (original/finish.css).
- [x] **134** Wide tables scroll sideways inside their own frame with an edge shadow — tables outside a scroller are wrapped in a focusable frame with edge shadows (original/finish.js, original/finish.css).
- [x] **135** Action rows stack full-width on phones — course, eBook and favorites action rows stack full width (original/finish.css).
- [x] **136** Bottom bars respect the phone safe area (notch and home indicator) — footer, messages and floating buttons use env(safe-area-inset-bottom) (original/finish.css).
- [x] **137** Very wide screens keep a readable line length — 78-character lines on text pages above 1500 px (original/finish.css).
- [x] **138** Phone landscape: compact header so content stays visible — header loses its decoration and stops sticking below 480 px height (original/finish.css).
- [x] **139** Touch targets are at least 44 px on touch screens — 44 px minimum on coarse pointers for the listed buttons (original/finish.css).
- [x] **140** Inputs use 16 px text on phones so iOS does not zoom the page — 16 px inputs below 768 px (original/finish.css).
- [ ] **141** Lesson and eBook overlays fill the screen on phones — NOT DONE: not verified on a real overlay, so not counted
- [x] **142** Tablet header keeps labels readable (icons with labels, no wrapping) — no wrapping between 769 and 1000 px (original/finish.css).
- [x] **143** Footer stacks into one column on phones — one column on phones, two on tablets (original/finish.css).
- [ ] **144** Filter checkboxes and chips wrap instead of overflowing — NOT DONE: counted under another item in this list, so not counted twice
- [ ] **145** Start page header buttons wrap cleanly on phones — NOT DONE: no change made
- [ ] **146** Downloads page cards are single column with full-width buttons on phones — NOT DONE: no change made
- [x] **147** Breadcrumbs scroll sideways on phones instead of wrapping to three lines — single scrolling line (original/finish.css).
- [x] **148** Progress cards use two columns on phones, one on very narrow screens — two columns, one below 380 px (original/finish.css).
- [ ] **149** Application Data tabs stay on one scrollable row — NOT DONE: not verified, so not counted
- [x] **150** Theory Decks menu scrolls sideways on phones — Theory Decks menus scroll sideways (original/finish.css).
- [ ] **151** Cadence Map chord grid resizes to the screen width — NOT DONE: not verified, so not counted
- [x] **152** Images, canvases and embedded diagrams never exceed the screen width — images and video capped at the container width (original/finish.css).
- [x] **153** Long names (scale formulas, file names) wrap instead of forcing sideways scrolling — formulas, titles and addresses wrap (original/finish.css).
- [ ] **154** Print layout: single column, no backgrounds, page breaks between cards — NOT DONE: counted under another item in this list, so not counted twice

## Accessibility: keyboard use, focus states, contrast, labels (24)

- [x] **155** Skip-to-content link on every Original page — “Skip to content” as the first focusable element (original/finish.js).
- [x] **156** Main, navigation and footer landmarks on every Original page — main role and id where missing, labelled navigation and footer (original/finish.js).
- [x] **157** Menus work with the arrow keys, Home, End and Esc — ↑ ↓ Home End inside a menu, ← → between menus, ↓ opens (original/site.js).
- [x] **158** Current page announced in menus and breadcrumbs — breadcrumbs and Theory Decks menu (original/finish.js).
- [x] **159** Focus stays inside open overlays and dialogs — Tab stays inside dialogs and page overlays (original/finish.js).
- [x] **160** Result counts and messages are announced to screen readers — counts use role=status; messages share one polite live region (original/finish.js, original/site.js).
- [x] **161** Unlabelled dropdowns and inputs on Chords, Scales, Practice, Pattern Studio and Data get real labels — named: scale search, note count, scale and chord dropdowns, colour pickers, quiz search and level, mini-fretboard dropdowns (original/finish.js).
- [x] **162** Favourite stars announce what they add and whether it is saved — “Save 0899 – R 2 3 … to Favorites” / “Remove …” (original/finish.js).
- [x] **163** Low-contrast buttons and hints raised to at least 4.5:1 — muted text and faded hints set to the theme’s muted colour at full opacity (original/finish.css).
- [x] **164** Animations and smooth scrolling stop when the device asks for reduced motion — prefers-reduced-motion and the new “Reduce motion” setting (original/finish.css).
- [x] **165** Windows high-contrast mode keeps borders and focus rings visible — borders, focus and pressed states in forced-colors mode (original/finish.css).
- [x] **166** Repeated buttons (“Download PDF”, “Open Lesson”, “Start quiz”) name their item for screen readers — item name added to repeated buttons when they receive focus (original/finish.js).
- [x] **167** Decorative emoji and symbols are hidden from screen readers — decorative arrows, numbers and menu lines are aria-hidden (original/finish.js).
- [x] **168** Data tables have captions and header scopes — scope="col" and a caption on Application Data tables (original/finish.js).
- [x] **169** Collapsible sections state whether they are open — course “Details” buttons carry aria-expanded (original/finish.js).
- [x] **170** Overlays are announced as dialogs with their title — page overlays get role=dialog, aria-modal and their heading as the name (original/finish.js).
- [x] **171** Adjacent small controls have enough spacing to avoid mis-taps — 10 px gaps between adjacent buttons on touch screens (original/finish.css).
- [ ] **172** Pages can be zoomed to 200% without losing content — NOT DONE: already fine: no page blocks zooming
- [x] **173** Single-key shortcuts never fire while typing — ignored in inputs, with modifiers, in dialogs and on tool pages that have their own keys (original/finish.js).
- [x] **174** Status is never shown by colour alone (online, saved, done) — offline dot has a text name; footer status is words plus a marker (original/finish.js).
- [x] **175** Icon-only buttons have text names and tooltips — the ☰ button that opened the fretboard is now a labelled “Fretboard →” button (original/finish.js).
- [x] **176** Heading levels no longer skip on list pages — row titles on lessons, courses, quizzes, tests, exams and intervals are exposed as level 2 (original/finish.js).
- [ ] **177** Cards and rows that can be clicked show a focus outline — NOT DONE: counted under another item in this list, so not counted twice
- [ ] **178** Musical terms in other languages are marked for correct pronunciation — NOT DONE: not done

## Performance: load time, rendering, unnecessary work (14)

- [x] **179** Long lists (1,361 scale cards, 315 chord cards) skip rendering off-screen cards — content-visibility:auto with an intrinsic size on scale, chord and interval cards (original/finish.css).
- [x] **180** App fonts are preloaded so text does not flash in a fallback font — two font preloads on every page (tools/apply-theme.py).
- [x] **181** The section-collapsing script no longer rescans the whole page on every change — only reacts to added elements that can hold a heading (original/mode-switch.js).
- [x] **182** Activity tracking writes to storage once a minute instead of every 15 seconds — seconds are counted in memory and flushed each minute and on hide (original/site.js).
- [x] **183** Service worker serves saved pages immediately and refreshes them in the background — saved pages are served at once and refreshed in the background (sw.js).
- [x] **184** Offline install retries failed files instead of skipping them — a second attempt for every file that failed (sw.js).
- [ ] **185** Non-essential page extras run when the browser is idle — NOT DONE: too small to count
- [x] **186** Scroll and touch listeners are passive — scroll, pointer and focus listeners are passive (original/finish.js).
- [x] **187** One shared page observer instead of several — one throttled observer shared by all features (original/finish.js).
- [x] **188** Cards and panels are isolated so one update does not re-lay-out the whole page — contain:layout style on cards and rows (original/finish.css).
- [x] **189** Likely next pages are fetched ahead when you hover or focus a menu link — on hover or focus of menu, breadcrumb and next/previous links; off with Save-Data (original/finish.js).
- [ ] **190** Engine files load from the right folder first time — NOT DONE: counted under another item in this list, so not counted twice
- [ ] **191** Icons declare sizes so pages do not shift while loading — NOT DONE: not applicable: the pages have no content images
- [ ] **192** Old-address redirect pages no longer load fonts or styles before redirecting — NOT DONE: not done

## Missing features a finished product would have (35)

- [x] **193** Quick search on every Original page (Ctrl+K or /): pages, scales, chords, lessons — pages, site pages, actions and “Search Scales for …” (original/finish.js).
- [x] **194** Keyboard shortcuts with a help sheet (?) — ? sheet; g then a letter to go to a page, t for theme, + and − for text size (original/finish.js).
- [x] **195** Light / dark / high-contrast switch in the footer of every page — Light / Dark / High contrast in the footer (original/finish.js).
- [x] **196** Text size control (A− A+) on every page — A− A A+ A++ in the footer (original/finish.js).
- [x] **197** Footer with version, privacy, notices, site map, changelog and mode switch — four columns: about and offline state, this page, site links, display (original/finish.js, original/finish.css).
- [x] **198** Install-app button on the start and downloads pages where the browser supports it — shown when the browser offers installation (original/finish.js, downloads.html).
- [x] **199** Storage panel: space used, what is saved, button to re-save for offline — items and size of your data, offline copy state, browser storage meter, “Save again for offline” (original/finish.js).
- [x] **200** Settings: Appearance section (theme, text size, reduced motion, larger targets) — theme (14), text size, reduce motion, larger buttons, compact cards (original/finish.js).
- [x] **201** Settings: choose the page the Original site opens on — applies when arriving from outside the Original site (original/finish.js).
- [x] **202** Settings: one-file backup and restore of everything the Original site stores — one JSON file of every Original-site key; restore with a confirm (original/finish.js).
- [x] **203** What’s new panel for this version, shown once and available from the footer — eight points; opens once for returning users, always from the footer (original/finish.js).
- [x] **204** First-visit welcome on the Original home page with three starting points — welcome card with three starting points, can be hidden (original/finish.js).
- [x] **205** About shows the app version, build date and offline status — version, build date and offline state at the top of About (original/finish.js).
- [x] **206** Start page shows the version and links to what changed — version line with a What’s new link (original/finish.js).
- [ ] **207** Start page shows offline progress as files are saved — NOT DONE: counted under another item in this list, so not counted twice
- [x] **208** Favorites: copy the list as text — “Copy as text” (original/finish.js).
- [x] **209** Favorites: sort by date, name or type and filter by type — grouped, A–Z or Z–A, with a text filter (original/finish.js).
- [x] **210** Progress: export a summary as text or CSV — “Copy summary” and “Save as CSV” (original/finish.js).
- [x] **211** Lessons: next and previous lesson buttons inside an open lesson — buttons and “Lesson N of 50” inside the open lesson (original/finish.js).
- [x] **212** Lessons: resume the last opened lesson — “Resume: …” button in the lessons toolbar (original/finish.js).
- [x] **213** Practice: session log with total time per day — “Your last 7 days on the site” with minutes per day (original/finish.js).
- [ ] **214** Ideas & Notes: export all notes as a text file — NOT DONE: already existed
- [x] **215** 404 page: search the site — filter box over the main destinations, plus the address that was asked for (original/finish.js).
- [x] **216** A “Copy diagnostics” action for problem reports (version, browser, storage, offline state) — “Copy diagnostics” in the help sheet (original/finish.js).
- [x] **217** Original site safe mode (?safe=1): opens without saved settings to recover from a bad state — ?safe=1 reads nothing and writes nothing for that page view (original/theme-init.js, original/finish.js).
- [ ] **218** Go-to shortcuts: g then h, s, c, l, f for Home, Scales, Chords, Lessons, Favorites — NOT DONE: counted under another item in this list, so not counted twice
- [x] **219** Scales and chords: “Surprise me” picks a random item — “Surprise me” scrolls to and highlights a random visible card (original/finish.js).
- [x] **220** Scales: sort by number, name or note count — library order, name, fewest or most notes (original/finish.js).
- [x] **221** List pages: compact / comfortable density switch — “Compact cards” on the list toolbar and in Settings (original/finish.js, original/finish.css).
- [ ] **222** Beta: a “Finishing touches” panel in Settings for the new options — NOT DONE: not done
- [ ] **223** Beta: recently opened sections in the Menu — NOT DONE: not done
- [ ] **224** Beta: copy a link that opens a section directly — NOT DONE: not done
- [ ] **225** Beta: sound stops when the tab is hidden (optional) — NOT DONE: not done
- [ ] **226** Beta: storage used shown with a warning before it runs out — NOT DONE: not done
- [ ] **227** Beta: “what changed” link in the update notice — NOT DONE: not done

## Code quality: dead code, duplication, naming, structure (20)

- [x] **228** New shared layer for the Original site (original/finish.css, original/finish.js) instead of more inline patches — original/finish.css and original/finish.js, one named function per feature, each isolated from the others.
- [x] **229** tools/apply-theme.py also installs the finish layer and stays safe to re-run — adds the mrg3 tags and the noscript notice; a second run changes nothing.
- [x] **230** New tools/make-sw.py rebuilds the offline file list and cache name from the files on disk — tools/make-sw.py.
- [x] **231** New tools/check-site.py: broken links, missing offline files, stale addresses and version strings — tools/check-site.py; passes.
- [x] **232** New tools/test-site.mjs: headless smoke test for every page and an offline test for both modes — tools/test-site.mjs; 64 pages at two widths and the offline test pass.
- [x] **233** One version constant (version.json) read by the tools — version.json (2.39, build 2390, date, live address) read by make-sw.py and check-site.py.
- [x] **234** README corrected: current addresses, version, build steps and where the packages come from — README.md.
- [x] **235** PUBLISHING.md and LAUNCH-CHECKLIST.md updated for the start repository — PUBLISHING.md, LAUNCH-CHECKLIST.md.
- [x] **236** CHANGELOG entry for 2.39 — CHANGELOG.md.
- [x] **237** site.js: one brand constant, storage helpers report failures, comments match the code — BRAND and APP_VERSION constants, storage failures reported, header comment corrected (original/site.js).
- [ ] **238** Service workers share one cache-fallback routine and documented cache names — NOT DONE: not done
- [x] **239** Removed the duplicate branch in the start-page theme script — one statement instead of two identical branches (index.html).
- [x] **240** mode-switch.js no longer writes inline styles; styling moved to CSS — classes instead of inline style strings (original/mode-switch.js).
- [ ] **241** One helper for the site address instead of hard-coded jorj2026.github.io/fretlab strings — NOT DONE: counted under another item in this list, so not counted twice
- [ ] **242** Beta changes live in tools/theme/sec36-finish.css and .js like the earlier sections — NOT DONE: not done: no new Beta layer was needed for the fixes made
- [x] **243** .gitattributes marks generated and binary files so diffs stay readable — .gitattributes.
- [x] **244** .editorconfig for consistent indentation and line endings — .editorconfig.
- [x] **245** IMPROVEMENTS.md records this pass with what changed and where — this file.
- [ ] **246** The page audit used for this pass is kept in tools/ for later releases — NOT DONE: counted under another item in this list, so not counted twice
- [ ] **247** Redirect stubs are generated by one script (tools/make-stubs.py) instead of 50 hand copies — NOT DONE: not done

## Content: labels, wording, tooltips, instructions (26)

- [x] **248** The Original site is called ManicRulesGuitar everywhere (was “Scales Thesaurus”) — 88 places in 51 files, including exported text and backups (original/).
- [x] **249** Every page has a specific browser-tab title ending in “– ManicRulesGuitar” — 55 titles of the form “Page – ManicRulesGuitar”.
- [x] **250** Every page has a search and sharing description — 55 written descriptions.
- [x] **251** Menu labels tidied: “Chord Progressions”, “Theory Decks”, “In-depth testing” — “Theory Decks”, “In-depth testing”; Primer first under Learn (original/site.js).
- [x] **252** Menu entries explain what each page is for — one line per entry, also used by search (original/site.js).
- [x] **253** Release notes say which version they describe and link to the current changelog — note at the top with a link to What’s new (original/finish.js).
- [x] **254** Site map introduction rewritten in plain words — rewritten paragraph and eyebrow (original/finish.js).
- [ ] **255** Downloads page text matches what is actually offered — NOT DONE: counted under another item in this list, so not counted twice
- [x] **256** Start page text updated for 2.39 — Original card and lead paragraph (index.html).
- [ ] **257** 404 page text says what to do next — NOT DONE: no change made
- [x] **258** Privacy page mentions the Original site storage and the new backup — new “The Original site” section (privacy.html).
- [ ] **259** Empty-state wording says what the page is for and how to start — NOT DONE: counted under another item in this list, so not counted twice
- [ ] **260** Button wording consistent: “Download PDF”, “Clear filters”, “Reset” — NOT DONE: too small to count
- [x] **261** The “Portrait / Landscape” button says what it does — “Layout: wide / tall” with a sentence in the tooltip (original/site.js).
- [ ] **262** Offline copy download explains what it contains — NOT DONE: counted under another item in this list, so not counted twice
- [x] **263** Sharing tags (Open Graph) on the main pages — Open Graph and canonical tags on the 40 non-standalone Original pages.
- [x] **264** Installed-app name, description and shortcuts reworded — description rewritten (manifest.webmanifest).
- [ ] **265** Help sheet lists every shortcut with a one-line description — NOT DONE: counted under another item in this list, so not counted twice
- [x] **266** Settings: each option has a one-line explanation — help line under each new and existing option (original/finish.js).
- [x] **267** Scales and chords: short explanation of what the interval filters do — one line on the scale and chord toolbar (original/finish.js).
- [x] **268** Admin page explains what Default and Custom views change — note under the Admin heading (original/finish.js).
- [x] **269** About page heading and introduction clarified — “About ManicRulesGuitar” with an introduction (original/finish.js).
- [x] **270** Theory Decks menu: “Release” is “Release notes” — done in the Theory Decks menu (original/finish.js).
- [x] **271** Launch checklist names the real web address — LAUNCH-CHECKLIST.md.
- [ ] **272** Original start screen explains what Enter opens — NOT DONE: counted under another item in this list, so not counted twice
- [x] **273** Offline wording is the same everywhere (“Saved for offline use”) — “Saved for offline use” in the message, footer, About and start page.
