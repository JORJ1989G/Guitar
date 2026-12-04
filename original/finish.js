/* Produced by Jack Orville Rose Jr..
 * ManicRulesGuitar 2.39 – finishing layer (paired with finish.css).
 * Loaded with defer on every page except the Beta. Each feature is a small function in FEATURES; one failing never stops the rest.
 * Storage: everything this file saves uses the prefix "mrg.o." (see KEYS for what the backup covers).
 */
(function () {
    'use strict';
    if (window.__mrgFinish) return;
    window.__mrgFinish = 1;

    var d = document, w = window, me = d.currentScript;
    var VERSION = '2.42', BUILD_DATE = '3 December 2026', BRAND = 'ManicRulesGuitar';
    var NEWS_FOR = '2.39';   // the release the “What’s new” list describes; the list is shown once per NEWS_FOR, not once per version
    var ROOT = new URL('./', (me && me.src) || location.href);          // …/original/
    var SITE = new URL('../', ROOT);                                    // the app folder
    var here = decodeURIComponent(location.pathname);
    var rootPath = decodeURIComponent(ROOT.pathname), sitePath = decodeURIComponent(SITE.pathname);
    var IN_ORIG = here.indexOf(rootPath) === 0;
    var PAGE = IN_ORIG ? here.slice(rootPath.length) : (here.indexOf(sitePath) === 0 ? here.slice(sitePath.length) : here.split('/').pop());
    if (!PAGE || /\/$/.test(PAGE)) PAGE += 'index.html';
    var STANDALONE = /standalone/.test(PAGE);
    var EMBED = false;
    try { EMBED = w.top !== w.self; } catch (e) { EMBED = true; }
    var ST = w.ST || null;
    var SAFE = !!w.__mrgSafe;
    // Pages that are a full-screen tool: they keep their own layout (no breadcrumbs, footer or page-to-page links).
    var APPLIKE = /^(index\.html|fretboard\.html|daw\.html|theory-decks\/(play|daw)\.html)$/.test(PAGE);
    var SUBAPP = /^(theory-decks|theory-cards|cadence-map)\//.test(PAGE);

    // ---------- small helpers ----------
    function $(s, r) { return (r || d).querySelector(s); }
    function $$(s, r) { return Array.prototype.slice.call((r || d).querySelectorAll(s)); }
    function el(tag, cls, text) { var n = d.createElement(tag); if (cls) n.className = cls; if (text != null) n.textContent = text; return n; }
    function on(t, ev, fn, opt) { if (t) t.addEventListener(ev, fn, opt || false); }
    function txt(n) { return ((n && n.textContent) || '').replace(/\s+/g, ' ').trim(); }
    function shown(n) { return !!(n && (n.offsetWidth || n.offsetHeight || n.getClientRects().length)); }
    function href(p) { return new URL(p, ROOT).href; }
    function idle(fn) { (w.requestIdleCallback || function (f) { return setTimeout(f, 60); })(fn, { timeout: 1500 }); }
    function typing(t) { return !!(t && t.closest && t.closest('input,textarea,select,[contenteditable=""],[contenteditable="true"]')); }
    var store = {
        get: function (k, fb) { try { var v = localStorage.getItem('mrg.o.' + k); return v == null ? fb : JSON.parse(v); } catch (e) { return fb; } },
        set: function (k, v) { try { localStorage.setItem('mrg.o.' + k, JSON.stringify(v)); return true; } catch (e) { return false; } },
        del: function (k) { try { localStorage.removeItem('mrg.o.' + k); } catch (e) {} }
    };
    function raw(k, fb) { try { var v = localStorage.getItem(k); return v == null ? fb : JSON.parse(v); } catch (e) { return fb; } }
    // Keys the Original site owns (used by the storage panel and the one-file backup). Other apps on the same address are left alone.
    var KEYS = /^(st_|mrg\.o\.|mrg\.strings$|fl\.coll\.|fb-new-ui-|td-|favoriteScales$|favoriteChords$|pageTheme$|pageFontSize$|customPatterns$|manic_rules_custom_data$|defaultKey$|defaultInstrument$|defaultDisplayMode$|lessons$)/;
    function ownKeys() { var out = []; try { for (var i = 0; i < localStorage.length; i++) { var k = localStorage.key(i); if (KEYS.test(k)) out.push(k); } } catch (e) {} return out.sort(); }

    // Messages. Uses the site's own stack when it is there; adds an optional action button.
    function toast(msg, ms, action, fn) {
        var t;
        if (ST && ST.toast) t = ST.toast(msg, ms || (action ? 9000 : 2800));
        else {
            var dock = d.getElementById('st-toasts');
            if (!dock) { dock = el('div'); dock.id = 'st-toasts'; dock.setAttribute('role', 'status'); dock.setAttribute('aria-live', 'polite'); d.body.appendChild(dock); }
            t = el('button', 'st-toast show', msg); t.type = 'button';
            on(t, 'click', function () { t.remove(); });
            dock.appendChild(t);
            setTimeout(function () { t.remove(); }, ms || (action ? 9000 : 2800));
        }
        if (t && action) {
            t.classList.add('act');
            var b = el('b', '', action);
            t.appendChild(b);
            on(t, 'click', function (e) { if (e.target === b) { e.stopImmediatePropagation(); t.remove(); fn(); } }, true);
        }
        return t;
    }
    function copy(text, label) {
        function ok() { toast((label || 'Text') + ' copied'); }
        function fallback() {
            var ta = el('textarea'); ta.value = text; ta.setAttribute('readonly', ''); ta.style.cssText = 'position:fixed;left:-9999px;top:0';
            d.body.appendChild(ta); ta.select();
            try { d.execCommand('copy'); ok(); } catch (e) { toast('Could not copy. Select the text and copy it by hand.'); }
            ta.remove();
        }
        if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(ok, fallback); else fallback();
    }
    function download(text, name, type) {
        var blob = new Blob([text], { type: type || 'text/plain;charset=utf-8' });
        if (ST && ST.download) ST.download(blob, name);
        else { var a = el('a'); a.href = URL.createObjectURL(blob); a.download = name; d.body.appendChild(a); a.click(); setTimeout(function () { a.remove(); }, 1000); }
    }

    // One dialog for search, help, confirm and panels: focus is trapped, Esc closes, focus returns to the opener.
    var openDialog = null;
    function dialog(title, build, opts) {
        opts = opts || {};
        if (openDialog) openDialog.close();
        var opener = d.activeElement;
        var back = el('div', 'mrg-back');
        var box = el('div', 'mrg-dlg' + (opts.cls ? ' ' + opts.cls : ''));
        box.setAttribute('role', opts.alert ? 'alertdialog' : 'dialog'); box.setAttribute('aria-modal', 'true');
        var head = el('header'), h = el('h2', '', title), x = el('button', 'x', '✕');
        h.id = 'mrg-dlg-t' + Date.now(); box.setAttribute('aria-labelledby', h.id);
        x.type = 'button'; x.setAttribute('aria-label', 'Close'); x.title = 'Close (Esc)';
        head.appendChild(h); head.appendChild(x); box.appendChild(head);
        var body = el('div', 'body'); box.appendChild(body);
        var foot = el('div', 'foot');
        var api = { box: box, body: body, foot: foot, close: close };
        function close() {
            if (!back.isConnected) return;
            back.remove(); d.removeEventListener('keydown', key, true); openDialog = null;
            if (opts.onclose) opts.onclose();
            if (opener && opener.focus && opener.isConnected) opener.focus();
        }
        function key(e) {
            if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); close(); return; }
            if (e.key !== 'Tab') return;
            var f = $$('a[href],button:not([disabled]),input:not([disabled]),select,textarea,[tabindex]:not([tabindex="-1"])', box).filter(shown);
            if (!f.length) return;
            var first = f[0], last = f[f.length - 1];
            if (e.shiftKey && d.activeElement === first) { e.preventDefault(); last.focus(); }
            else if (!e.shiftKey && d.activeElement === last) { e.preventDefault(); first.focus(); }
            else if (!box.contains(d.activeElement)) { e.preventDefault(); first.focus(); }
        }
        on(x, 'click', close);
        on(back, 'mousedown', function (e) { if (e.target === back) close(); });
        d.addEventListener('keydown', key, true);
        build(api);
        if (foot.children.length) box.appendChild(foot);
        back.appendChild(box); d.body.appendChild(back);
        openDialog = api;
        var first = $('[data-first]', box) || $('input,select,textarea', body) || $('button', foot) || x;
        first.focus();
        return api;
    }
    function button(label, cls, fn) { var b = el('button', 'mrg-btn' + (cls ? ' ' + cls : ''), label); b.type = 'button'; if (fn) on(b, 'click', fn); return b; }
    // In-page confirm: the action is named on the button. Returns a promise of true/false.
    function ask(title, lines, yes, danger, extra) {
        return new Promise(function (resolve) {
            var done = false;
            dialog(title, function (api) {
                (lines || []).forEach(function (l) { api.body.appendChild(el('p', '', l)); });
                if (extra) api.body.appendChild(extra);
                var no = button('Cancel', '', function () { api.close(); }); no.setAttribute('data-first', '');
                api.foot.appendChild(no);
                api.foot.appendChild(button(yes, danger ? 'danger' : 'primary', function () { done = true; api.close(); }));
            }, { alert: true, onclose: function () { resolve(done); } });
        });
    }

    // ---------- page list (menu order). From the site menu when present, else a built-in short list ----------
    function pages() {
        var out = [];
        if (ST && ST.NAV) {
            ST.NAV.forEach(function (g) {
                if (g.children) g.children.forEach(function (c) { out.push({ href: c.href, label: c.label, tip: c.tip || '', group: g.label }); });
                else out.push({ href: g.href, label: g.label, tip: g.tip || '', group: '' });
            });
        } else {
            [['index.html', 'Neck Diagram Explorer', 'Play'], ['home.html', 'Home', ''], ['scales.html', 'Scales', 'Explore'], ['chords.html', 'Chords', 'Explore'], ['intervals.html', 'Intervals', 'Explore'],
             ['lessons.html', 'Lessons', 'Learn'], ['courses.html', 'Courses', 'Learn'], ['primer.html', 'Primer', 'Learn'], ['practice.html', 'Practice', 'Learn'], ['theory-decks/index.html', 'Theory Decks', 'Play'],
             ['cadence-map/index.html', 'Cadence Map', 'Play'], ['theory-cards/index.html', 'Theory Cards', 'Explore'], ['favorites.html', 'Favorites', 'My Space'], ['progress.html', 'Progress', 'My Space'],
             ['settings.html', 'Settings', 'My Space'], ['site-map.html', 'Site Map', 'More'], ['about.html', 'About', 'More']].forEach(function (p) { out.push({ href: p[0], label: p[1], tip: '', group: p[2] }); });
        }
        if (!out.some(function (p) { return p.href === 'home.html'; })) out.splice(1, 0, { href: 'home.html', label: 'All tools (home list)', tip: 'Every tool in one searchable list', group: '' });
        return out;
    }
    function pageKey(h) { return decodeURIComponent(h).replace(/[?#].*$/, ''); }
    function current() { var k = PAGE; return pages().filter(function (p) { return pageKey(p.href) === k; })[0] || null; }
    function mainEl() {
        return $('main,[role=main]') || $('body>[class$="-container"]') || $('body>.cp') || $('body>.app-container') || null;
    }

    // Lists are drawn by the page's own script, sometimes after this file runs: wait for the first row.
    function whenThere(sel, fn, tries) { var n = 0; (function go() { if ($(sel)) fn(); else if (++n < (tries || 60)) setTimeout(go, 150); })(); }

    var FEATURES = [];
    function feature(name, when, fn) { FEATURES.push([name, when, fn]); }
    var SHELL = function () { return IN_ORIG && !EMBED; };
    var FULL = function () { return IN_ORIG && !EMBED && !STANDALONE && !APPLIKE; };
    function is(re) { return function () { return IN_ORIG && re.test(PAGE); }; }

    // ---------- preferences applied on every page ----------
    function applyPrefs() {
        var p = store.get('prefs', {});
        d.documentElement.classList.toggle('mrg-calm', !!p.calm);
        d.documentElement.classList.toggle('mrg-big', !!p.big);
        d.body && d.body.classList.toggle('mrg-compact', !!p.compact);
        return p;
    }
    function setPref(k, v) { var p = store.get('prefs', {}); p[k] = v; store.set('prefs', p); applyPrefs(); }
    var THEMES = [['minimal', 'Light'], ['dark-mode', 'Dark'], ['high-contrast', 'High contrast']];
    function theme() { var t = 'minimal'; try { t = (localStorage.getItem('pageTheme') || 'minimal').replace(/^theme-/, ''); } catch (e) {} return t || 'minimal'; }
    function setTheme(name) {
        var root = d.documentElement;
        Array.prototype.slice.call(root.classList).forEach(function (c) { if (c.indexOf('theme-') === 0) root.classList.remove(c); });
        if (name && name !== 'default') root.classList.add('theme-' + name);
        try { localStorage.setItem('pageTheme', name); } catch (e) {}
        var sel = d.getElementById('page-theme'); if (sel) sel.value = name;
        $$('[data-mrg-theme]').forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-mrg-theme') === name)); });
        $$('select[data-mrg-themesel]').forEach(function (s) { s.value = name; });
    }
    var SIZES = ['small', 'medium', 'large', 'extra-large'], SIZE_REM = { small: '0.875rem', medium: '1rem', large: '1.125rem', 'extra-large': '1.25rem' };
    function size() { var s = 'medium'; try { s = localStorage.getItem('pageFontSize') || 'medium'; } catch (e) {} return SIZES.indexOf(s) < 0 ? 'medium' : s; }
    function setSize(s) {
        d.documentElement.style.fontSize = SIZE_REM[s] || '1rem';
        try { localStorage.setItem('pageFontSize', s); } catch (e) {}
        $$('[data-mrg-size]').forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-mrg-size') === s)); });
        $$('select[data-mrg-sizesel]').forEach(function (x) { x.value = s; });
    }
    function seg(label, items, attr, cur, fn) {
        var g = el('div', 'mrg-seg'); g.setAttribute('role', 'group'); g.setAttribute('aria-label', label);
        items.forEach(function (it) {
            var b = el('button', '', it[1]); b.type = 'button'; b.setAttribute(attr, it[0]); b.setAttribute('aria-pressed', String(it[0] === cur));
            if (it[2]) { b.title = it[2]; b.setAttribute('aria-label', it[2]); }
            on(b, 'click', function () { fn(it[0]); });
            g.appendChild(b);
        });
        return g;
    }

    // ============================== SHELL ==============================
    feature('skip link, landmarks and one page heading', SHELL, function () {
        var m = mainEl();
        if (m) {
            if (m.tagName !== 'MAIN' && !m.getAttribute('role')) m.setAttribute('role', 'main');
            if (!m.id) m.id = 'mrg-main';
            if (!m.hasAttribute('tabindex')) m.setAttribute('tabindex', '-1');
            if (!$('.mrg-skip') && !$$('a[href^="#"]').some(function (a) { return /skip/i.test(a.textContent); })) {
                var a = el('a', 'mrg-skip', 'Skip to content'); a.href = '#' + m.id;
                d.body.insertBefore(a, d.body.firstChild);
            }
        }
        // every page has exactly one top-level heading
        if (!$('h1')) {
            var h = el('h1', 'mrg-sr', d.title.replace(/\s+[–-]\s+ManicRulesGuitar$/, '') || BRAND);
            (m || d.body).insertBefore(h, (m || d.body).firstChild);
            // a page that draws its own heading later keeps that one
            var drop = function () { if (h.isConnected && $$('h1').length > 1) h.remove(); };
            setTimeout(drop, 400); setTimeout(drop, 1500); on(w, 'load', function () { setTimeout(drop, 300); });
        }
        var nav = $('header nav:not([aria-label]), .site-header nav:not([aria-label])');
        if (nav) nav.setAttribute('aria-label', SUBAPP ? 'Theory Decks' : 'Main navigation');
        $$('a[target=_blank]').forEach(function (a) { var r = (a.getAttribute('rel') || ''); if (!/noopener/.test(r)) a.setAttribute('rel', (r + ' noopener').trim()); });
    });

    // The ☰ button in page headers looked like a menu but opened the fretboard: give it its real name.
    feature('fretboard button says what it does', SHELL, function () {
        var b = d.getElementById('sidebar-toggle');
        if (!b || !/fretboard\.html/.test(b.getAttribute('onclick') || '')) return;
        b.textContent = 'Fretboard →';
        b.title = 'Open the Neck Diagram Explorer';
        b.setAttribute('aria-label', 'Open the Neck Diagram Explorer');
        b.removeAttribute('aria-expanded');
        b.classList.add('mrg-btn');
        b.style.cssText = 'min-height:36px;padding:6px 12px;border:1px solid rgba(255,255,255,.4);background:transparent;color:#fff;font-weight:700;white-space:nowrap;width:auto';
    });

    feature('theory decks: current page marked in its menu', is(/^theory-decks\//), function () {
        $$('.site-header nav a, .main-app-nav a').forEach(function (a) {
            var same = false;
            try { same = decodeURIComponent(new URL(a.href).pathname) === here; } catch (e) {}
            if (same) a.setAttribute('aria-current', 'page');
            if (txt(a) === 'Release') { a.textContent = 'Release notes'; }
        });
    });

    // 2.42: what the removed start page linked to now lives in the header menu, under More.
    feature('site links in the More menu', SHELL, function () {
        var dd = $$('.st-nav .st-dd').filter(function (x) { return /^\s*More/.test(txt(x.firstChild)); })[0];
        var menu = dd && dd.querySelector('.st-dd-menu');
        if (!menu || menu.querySelector('[data-mrg-site]')) return;
        var hr = el('hr'); hr.setAttribute('data-mrg-site', ''); hr.style.cssText = 'margin:6px 0;border:0;border-top:1px solid var(--mrg-line)'; menu.appendChild(hr);
        [['../beta/index.html', 'Beta version', 'Open the Beta version of ManicRulesGuitar'], ['../theta/index.html', 'Theta – 3D fretboard', 'Open Theta, the 3D fretboard with 70 instruments'], ['../downloads.html', 'Downloads and install', 'Use ManicRulesGuitar offline on any device'],
         ['../ManicRulesGuitar-Guide.pdf', 'Guide (PDF)', 'The how-to guide'], ['../features.html', 'Every Beta feature', 'One button for each feature of the Beta'], ['../privacy.html', 'Privacy', 'What is stored, and where']].forEach(function (l) {
            var a = el('a', 'mrg-plain'); a.href = href(l[0]); a.title = l[1] + ' – ' + l[2]; a.setAttribute('data-mrg-site', '');
            a.appendChild(el('span', 'st-nav-label', l[1])); menu.appendChild(a);
        });
    });

    feature('breadcrumbs', FULL, function () {
        var hdr = $('.top-header, header.site-header, header.topbar, header.masthead');
        if (!hdr || $('.mrg-crumbs')) return;
        var cur = current();
        var nav = el('nav', 'mrg-crumbs'); nav.setAttribute('aria-label', 'Breadcrumb');
        function link(label, to) { var a = el('a', '', label); a.href = href(to); return a; }
        function sep() { var s = el('span', 'sep', '›'); s.setAttribute('aria-hidden', 'true'); return s; }
        nav.appendChild(link(BRAND, 'home.html'));
        var label = cur ? cur.label : d.title.replace(/\s+[–-]\s+ManicRulesGuitar$/, '');
        if (cur && cur.group) { nav.appendChild(sep()); nav.appendChild(el('span', '', cur.group)); }
        if (SUBAPP && !cur) { nav.appendChild(sep()); nav.appendChild(link(PAGE.split('/')[0].replace(/-/g, ' ').replace(/\b\w/g, function (c) { return c.toUpperCase(); }), PAGE.split('/')[0] + '/index.html')); }
        if (PAGE !== 'home.html') { nav.appendChild(sep()); var c = el('span', '', label); c.setAttribute('aria-current', 'page'); nav.appendChild(c); }
        var after = hdr; var next = hdr.nextElementSibling;
        if (next && /main-app-header|practice-subnav/.test(next.className || '')) after = next;
        after.parentNode.insertBefore(nav, after.nextSibling);
    });

    feature('previous and next page', function () { return FULL() && !SUBAPP; }, function () {
        var list = pages().filter(function (p) { return !/^theory-decks\/(play|daw)\.html$|^index\.html$/.test(pageKey(p.href)); });
        var i = -1; list.forEach(function (p, n) { if (pageKey(p.href) === PAGE) i = n; });
        if (i < 0) return;
        var wrap = el('nav', 'mrg-prevnext'); wrap.setAttribute('aria-label', 'Previous and next page');
        function card(p, cls, word) { var a = el('a', cls); a.href = href(p.href); a.appendChild(el('small', '', word)); a.appendChild(el('strong', '', p.label)); a.className = 'mrg-plain ' + cls; return a; }
        if (list[i - 1]) wrap.appendChild(card(list[i - 1], 'prev', '← Previous'));
        if (list[i + 1]) wrap.appendChild(card(list[i + 1], 'next', 'Next →'));
        if (wrap.children.length) d.body.appendChild(wrap);
    });

    feature('footer', function () { return IN_ORIG && !EMBED && !STANDALONE && !APPLIKE; }, function () {
        if ($('.mrg-footer')) return;
        d.body.classList.add('mrg-shell');
        var f = el('footer', 'mrg-footer'); f.setAttribute('aria-label', 'Site footer');
        var inn = el('div', 'mrg-footer-in'); f.appendChild(inn);
        function col(title) { var c = el('div'); c.appendChild(el('h2', '', title)); inn.appendChild(c); return c; }
        function links(c, items) { var ul = el('ul'); items.forEach(function (it) { var li = el('li'); li.appendChild(it); ul.appendChild(li); }); c.appendChild(ul); }
        function a(label, to, tip) { var x = el('a', 'mrg-plain', label); x.href = /^https?:/.test(to) ? to : href(to); if (tip) x.title = tip; return x; }
        function act(label, fn, tip) { var b = el('button', 'mrg-link', label); b.type = 'button'; if (tip) b.title = tip; on(b, 'click', fn); return b; }
        var c1 = col('About');
        var brand = el('p', 'mrg-brand'); brand.innerHTML = 'Manic<span>Rules</span>Guitar'; c1.appendChild(brand);
        c1.appendChild(el('p', 'mrg-ver', 'Version ' + VERSION + ' · Original site · ' + BUILD_DATE));
        c1.appendChild(el('p', 'mrg-ver', 'Produced by Jack Orville Rose Jr.'));
        var st = el('p', 'mrg-status', 'Checking offline copy…'); st.id = 'mrg-offstate'; c1.appendChild(st);
        var c2 = col('This page');
        links(c2, [act('Search (Ctrl+K or /)', function () { palette(); }), act('Keyboard shortcuts (?)', help), act('Copy link to this page', function () { copy(location.href, 'Link'); }), act('Print this page', function () { w.print(); })]);
        var c3 = col('ManicRulesGuitar');
        links(c3, [a('Open the Beta', '../beta/index.html', 'The Beta version of ManicRulesGuitar'), a('Theta – 3D fretboard', '../theta/index.html', 'The 3D fretboard with 70 instruments'), a('Downloads and install', '../downloads.html'), a('Guide (PDF)', '../ManicRulesGuitar-Guide.pdf'), a('Every Beta feature', '../features.html'), a('All tools (home list)', 'home.html'), a('Site map', 'site-map.html'), a('Settings', 'settings.html'),
            act('What’s new in ' + NEWS_FOR, whatsNew), a('Release notes', 'release-notes.html'), a('Privacy', '../privacy.html'), a('Third-party notices', '../THIRD-PARTY-NOTICES.txt'), act('Storage and offline', storagePanel)]);
        var c4 = col('Display');
        c4.appendChild(seg('Theme', THEMES, 'data-mrg-theme', theme(), function (t) { setTheme(t); toast('Theme: ' + THEMES.filter(function (x) { return x[0] === t; })[0][1]); }));
        c4.appendChild(el('br'));
        var sb = el('button', 'mrg-link'); sb.type = 'button'; sb.title = 'Show or hide the six guitar strings along the bottom of the header';
        function strState() { var on = d.documentElement.classList.contains('mrg-strings'); sb.textContent = (on ? '✓ ' : '') + 'Guitar strings on the header'; sb.setAttribute('aria-pressed', on ? 'true' : 'false'); }
        on(sb, 'click', function () { var on2 = d.documentElement.classList.toggle('mrg-strings'); try { localStorage.setItem('mrg.strings', on2 ? '1' : '0'); } catch (e) { /* ignore */ } strState(); });
        strState(); c4.appendChild(el('br')); c4.appendChild(sb); c4.appendChild(el('br'));
        c4.appendChild(seg('Text size', [['small', 'A−', 'Small text'], ['medium', 'A', 'Normal text'], ['large', 'A+', 'Large text'], ['extra-large', 'A++', 'Largest text']], 'data-mrg-size', size(), function (s) { setSize(s); }));
        d.body.appendChild(f);
        updateOffline();
    });

    function updateOffline() {
        var s = d.getElementById('mrg-offstate'); if (!s) return;
        function set(text, cls) { s.textContent = text; s.className = 'mrg-status' + (cls ? ' ' + cls : ''); }
        if (!navigator.onLine) { set('Offline – using the copy saved on this device', 'off'); return; }
        if (!('caches' in w) || !/^https?:$/.test(location.protocol)) { set(location.protocol === 'file:' ? 'Running from files on this device' : 'Online', ''); return; }
        offlineReport().then(function (r) {
            if (!r) set('Online – not saved for offline use yet', '');
            else if (r.ready) set('Saved for offline use', 'ok');
            else set('Online – ' + (r.total - r.failed) + ' of ' + r.total + ' files saved for offline use', '');
        });
    }
    function offlineReport() {
        if (!('caches' in w)) return Promise.resolve(null);
        return caches.keys().then(function (keys) {
            var name = keys.filter(function (k) { return k.indexOf('mrg-guitar-') === 0; }).sort().pop();
            if (!name) return null;
            return caches.open(name).then(function (c) {
                return Promise.all([c.match(new URL('__offline-ready__', SITE).href), c.match(new URL('__offline-report__', SITE).href)]).then(function (m) {
                    if (!m[1]) return { ready: !!m[0], total: 0, failed: 0, name: name };
                    return m[1].json().then(function (j) { return { ready: !!m[0], total: j.total || 0, failed: (j.failed || []).length, name: name, when: j.when }; });
                });
            });
        }).catch(function () { return null; });
    }

    feature('offline and online notices', SHELL, function () {
        var bar = null;
        function show(text, cls, ms) {
            if (bar) bar.remove();
            bar = el('div', 'mrg-bar ' + cls, text); bar.setAttribute('role', 'status');
            d.body.insertBefore(bar, d.body.firstChild);
            if (ms) { var b = bar; setTimeout(function () { b.remove(); }, ms); }
        }
        on(w, 'offline', function () { show('You are offline. Pages saved on this device still work.', ''); updateOffline(); });
        on(w, 'online', function () { show('Back online.', 'ok', 3500); updateOffline(); });
        if (!navigator.onLine) show('You are offline. Pages saved on this device still work.', '');
        on(w, 'st:offlineready', updateOffline);
    });

    feature('update notice', SHELL, function () {
        if (!('serviceWorker' in navigator)) return;
        var had = !!navigator.serviceWorker.controller, told = false;
        on(navigator.serviceWorker, 'controllerchange', function () {
            if (!had) { had = true; return; }
            if (told) return; told = true;
            toast(BRAND + ' was updated.', 15000, 'Reload', function () { location.reload(); });
        });
    });

    feature('back to top', FULL, function () {
        var b = el('button', 'mrg-top', '↑'); b.type = 'button'; b.hidden = true; b.title = 'Back to top'; b.setAttribute('aria-label', 'Back to top');
        on(b, 'click', function () { w.scrollTo({ top: 0, behavior: d.documentElement.classList.contains('mrg-calm') ? 'auto' : 'smooth' }); var m = mainEl(); if (m) m.focus({ preventScroll: true }); });
        d.body.appendChild(b);
        var tick = 0;
        on(w, 'scroll', function () { if (tick) return; tick = requestAnimationFrame(function () { tick = 0; b.hidden = w.scrollY < 900; }); }, { passive: true });
    });

    feature('friendly errors', SHELL, function () {
        var told = false;
        function tell() { if (told) return; told = true; toast('Something went wrong on this page.', 12000, 'Reload', function () { location.reload(); }); }
        on(w, 'error', function (e) {
            if (!e || !e.message || /ResizeObserver|Script error/i.test(e.message)) return;
            if (e.target && e.target !== w) return;                 // a file that failed to load is handled by the page
            tell();
        });
        on(w, 'unhandledrejection', function (e) {
            var m = String((e && e.reason && (e.reason.message || e.reason)) || '');
            if (/AbortError|NotAllowedError|play\(\)|user gesture|interrupted/i.test(m)) return;   // audio and share prompts the user dismissed
            tell();
        });
    });

    feature('prefetch likely next pages', SHELL, function () {
        var seen = {};
        var conn = navigator.connection || {};
        if (conn.saveData) return;
        function go(e) {
            var a = e.target.closest && e.target.closest('.st-nav a[href], .mrg-prevnext a[href], .mrg-crumbs a[href]');
            if (!a || seen[a.href] || !navigator.onLine) return;
            if (a.origin !== location.origin) return;
            seen[a.href] = 1;
            var l = el('link'); l.rel = 'prefetch'; l.href = a.href; d.head.appendChild(l);
        }
        on(d, 'pointerenter', go, { capture: true, passive: true });
        on(d, 'focusin', go, { passive: true });
    });

    feature('recently opened pages', function () { return IN_ORIG && !EMBED && !STANDALONE; }, function () {
        var cur = current();
        if (!cur || /^(home|index)\.html$/.test(PAGE)) return;
        var list = store.get('recent', []).filter(function (r) { return r && r.h !== cur.href; });
        list.unshift({ h: cur.href, l: cur.label, t: Date.now() });
        store.set('recent', list.slice(0, 6));
    });

    // Remember what was last opened in the learning pages, for the Continue card on the home page.
    feature('remember last learning item', is(/^(lessons|courses|coursesquizzes|coursestests|coursesexams|ebooks)\.html$/), function () {
        var kind = { 'lessons.html': 'Lesson', 'courses.html': 'Course', 'coursesquizzes.html': 'Quiz', 'coursestests.html': 'Test', 'coursesexams.html': 'Exam', 'ebooks.html': 'eBook' }[PAGE];
        on(d, 'click', function (e) {
            var b = e.target.closest && e.target.closest('.view-lesson-button,.enroll-button,.stq-start,.ebook-button');
            if (!b) return;
            var row = b.closest('.course-item,.ebook-row,.stq-card,[class*=item],[class*=card],li') || b.parentElement;
            var h = row && row.querySelector('h3'); if (!h) return;
            store.set('last', { kind: kind, title: txt(h).replace(/^\d+\.\s*/, ''), page: PAGE, t: Date.now() });
        }, true);
    });

    // ============================== SEARCH, HELP, PANELS ==============================
    function palette() {
        var list = pages().map(function (p) { return { label: p.label, tip: p.tip, kind: p.group || 'Page', go: href(p.href) }; });
        list.push({ label: 'Beta', tip: 'Open the Beta version', kind: 'Version', go: href('../beta/index.html') },
            { label: 'Theta – 3D fretboard', tip: 'Open Theta, the 3D fretboard', kind: 'Version', go: href('../theta/index.html') },
            { label: 'Guide (PDF)', tip: 'The how-to guide', kind: 'Site', go: href('../ManicRulesGuitar-Guide.pdf') },
            { label: 'All features', tip: 'One button for every Beta feature', kind: 'Site', go: href('../features.html') },
            { label: 'Downloads and install', tip: 'Use ManicRulesGuitar offline', kind: 'Site', go: href('../downloads.html') },
            { label: 'Privacy', tip: 'What is stored, and where', kind: 'Site', go: href('../privacy.html') });
        var acts = [
            { label: 'Keyboard shortcuts', tip: 'Show the help sheet', kind: 'Action', run: help },
            { label: 'Storage and offline', tip: 'Space used and the offline copy', kind: 'Action', run: storagePanel },
            { label: 'What’s new in ' + NEWS_FOR, tip: 'Changes in the last big release', kind: 'Action', run: whatsNew },
            { label: 'Theme: light', tip: '', kind: 'Action', run: function () { setTheme('minimal'); } },
            { label: 'Theme: dark', tip: '', kind: 'Action', run: function () { setTheme('dark-mode'); } },
            { label: 'Theme: high contrast', tip: '', kind: 'Action', run: function () { setTheme('high-contrast'); } },
            { label: 'Copy link to this page', tip: '', kind: 'Action', run: function () { copy(location.href, 'Link'); } }
        ];
        var searches = [['Scales', 'scales.html'], ['Lessons', 'lessons.html'], ['Courses', 'courses.html'], ['Quizzes', 'coursesquizzes.html'], ['eBooks', 'ebooks.html'], ['Intervals', 'intervals.html']];
        dialog('Search ' + BRAND, function (api) {
            api.box.classList.add('mrg-pal');
            var inp = el('input'); inp.type = 'search'; inp.placeholder = 'Type a page, a tool or a word to search for…'; inp.setAttribute('aria-label', 'Search pages and actions');
            inp.setAttribute('role', 'combobox'); inp.setAttribute('aria-expanded', 'true'); inp.setAttribute('aria-controls', 'mrg-pal-list'); inp.setAttribute('autocomplete', 'off');
            var ul = el('ul'); ul.id = 'mrg-pal-list'; ul.setAttribute('role', 'listbox'); ul.setAttribute('aria-label', 'Results');
            var hint = el('p', 'hint'); hint.innerHTML = '<kbd>↑</kbd> <kbd>↓</kbd> to move · <kbd>Enter</kbd> to open · <kbd>Esc</kbd> to close';
            var live = el('p', 'mrg-sr'); live.setAttribute('aria-live', 'polite');
            api.body.appendChild(inp); api.body.appendChild(ul); api.body.appendChild(hint); api.body.appendChild(live);
            var items = [], sel = 0;
            function score(it, q) { var l = it.label.toLowerCase(); if (l === q) return 0; if (l.indexOf(q) === 0) return 1; if (l.indexOf(q) > 0) return 2; if ((it.tip + ' ' + it.kind).toLowerCase().indexOf(q) >= 0) return 3; return -1; }
            function render() {
                var q = inp.value.trim().toLowerCase();
                var pool = list.concat(acts);
                items = !q ? recentFirst(list).slice(0, 9) : pool.map(function (it) { return [score(it, q), it]; }).filter(function (x) { return x[0] >= 0; }).sort(function (a, b) { return a[0] - b[0]; }).map(function (x) { return x[1]; }).slice(0, 9);
                if (q.length > 1) searches.forEach(function (s) { items.push({ label: 'Search ' + s[0] + ' for “' + inp.value.trim() + '”', tip: '', kind: 'Search', go: href(s[1]) + '?q=' + encodeURIComponent(inp.value.trim()) }); });
                ul.innerHTML = ''; sel = 0;
                items.forEach(function (it, i) {
                    var li = el('li'); li.setAttribute('role', 'option'); li.id = 'mrg-pal-' + i; li.setAttribute('aria-selected', String(i === 0));
                    li.appendChild(el('b', '', it.label)); if (it.tip) li.appendChild(el('small', '', it.tip)); li.appendChild(el('i', '', it.kind));
                    on(li, 'click', function () { run(i); }); on(li, 'mousemove', function () { pick(i); });
                    ul.appendChild(li);
                });
                inp.setAttribute('aria-activedescendant', items.length ? 'mrg-pal-0' : '');
                live.textContent = items.length ? items.length + ' results' : 'No results';
                if (!items.length) { var li = el('li', '', 'Nothing matches. Try a page name such as “scales” or “settings”.'); li.style.cursor = 'default'; ul.appendChild(li); }
            }
            function pick(i) { if (!items.length) return; sel = (i + items.length) % items.length; $$('li', ul).forEach(function (li, n) { li.setAttribute('aria-selected', String(n === sel)); if (n === sel) li.scrollIntoView({ block: 'nearest' }); }); inp.setAttribute('aria-activedescendant', 'mrg-pal-' + sel); }
            function run(i) { var it = items[i]; if (!it) return; api.close(); if (it.run) it.run(); else location.href = it.go; }
            on(inp, 'input', render);
            on(inp, 'keydown', function (e) {
                if (e.key === 'ArrowDown') { e.preventDefault(); pick(sel + 1); }
                else if (e.key === 'ArrowUp') { e.preventDefault(); pick(sel - 1); }
                else if (e.key === 'Enter') { e.preventDefault(); run(sel); }
            });
            render();
        });
    }
    function recentFirst(list) {
        var rec = store.get('recent', []).map(function (r) { return r.h; });
        return list.slice().sort(function (a, b) {
            var ia = rec.indexOf(a.go.replace(ROOT.href, '')), ib = rec.indexOf(b.go.replace(ROOT.href, ''));
            return (ia < 0 ? 99 : ia) - (ib < 0 ? 99 : ib);
        });
    }

    var SHORTCUTS = [
        ['Ctrl K', 'Search pages, tools and actions (also /)'], ['?', 'This help sheet'], ['g then h', 'Go to the home list'], ['g then n', 'Go to the Neck Diagram Explorer'],
        ['g then s', 'Go to Scales'], ['g then c', 'Go to Chords'], ['g then i', 'Go to Intervals'], ['g then l', 'Go to Lessons'], ['g then f', 'Go to Favorites'], ['g then p', 'Go to Progress'], ['g then ,', 'Go to Settings'],
        ['t', 'Switch between the light and dark theme'], ['+ / −', 'Larger or smaller text'], ['Esc', 'Close a menu, dialog or lesson; clear a search box'],
        ['↑ ↓ Home End', 'Move inside an open menu'], ['← →', 'Move between menus in the header']
    ];
    function help() {
        dialog('Keyboard shortcuts and help', function (api) {
            api.body.appendChild(el('h3', '', 'Shortcuts (when you are not typing in a box)'));
            var dl = el('dl', 'keys');
            SHORTCUTS.forEach(function (s) {
                var dt = el('dt'); s[0].split(' ').forEach(function (k, i) { if (i) dt.appendChild(d.createTextNode(' ')); if (/^(then|\/)$/.test(k)) dt.appendChild(d.createTextNode(k)); else dt.appendChild(el('kbd', '', k)); });
                dl.appendChild(dt); dl.appendChild(el('dd', '', s[1]));
            });
            api.body.appendChild(dl);
            api.body.appendChild(el('h3', '', 'Good to know'));
            var ul = el('ul');
            ['Everything you save (favorites, progress, notes, settings) stays in this browser on this device. Use Settings › Back up everything to keep a copy.',
             'After one visit the site works without a connection. The footer of each page shows whether the offline copy is complete.',
             'The header menu groups every page: Play, Explore, Learn, My Space and More. The site map lists them all on one page.',
             'If a page ever looks wrong, add ?safe=1 to its address to open it without your saved settings.'].forEach(function (t) { ul.appendChild(el('li', '', t)); });
            api.body.appendChild(ul);
            api.foot.appendChild(button('Copy diagnostics', '', function () { diagnostics().then(function (t) { copy(t, 'Diagnostics'); }); }));
            api.foot.appendChild(button('What’s new', '', whatsNew));
            api.foot.appendChild(button('Close', 'primary', function () { api.close(); }));
        });
    }
    function diagnostics() {
        var lines = [BRAND + ' ' + VERSION + ' (Original site, ' + BUILD_DATE + ')', 'Page: ' + PAGE, 'Address: ' + location.href, 'Browser: ' + navigator.userAgent,
            'Window: ' + w.innerWidth + '×' + w.innerHeight + ' @' + (w.devicePixelRatio || 1) + 'x', 'Online: ' + navigator.onLine, 'Theme: ' + theme() + ', text size: ' + size(), 'Saved items: ' + ownKeys().length + ' keys'];
        var est = navigator.storage && navigator.storage.estimate ? navigator.storage.estimate() : Promise.resolve(null);
        return Promise.all([est.catch(function () { return null; }), offlineReport()]).then(function (r) {
            if (r[0]) lines.push('Storage: ' + Math.round((r[0].usage || 0) / 1048576) + ' MB used of ' + Math.round((r[0].quota || 0) / 1048576) + ' MB');
            lines.push('Offline copy: ' + (r[1] ? (r[1].ready ? 'complete' : (r[1].total - r[1].failed) + ' of ' + r[1].total + ' files') + ' (' + r[1].name + ')' : 'none'));
            return lines.join('\n');
        });
    }
    function bytes(n) { return n > 1048576 ? (n / 1048576).toFixed(1) + ' MB' : n > 1024 ? Math.round(n / 1024) + ' KB' : n + ' bytes'; }
    function storagePanel() {
        dialog('Storage and offline', function (api) {
            var keys = ownKeys(), total = 0;
            keys.forEach(function (k) { try { total += (localStorage.getItem(k) || '').length * 2; } catch (e) {} });
            var dl = el('dl', 'mrg-kv');
            function row(k, v) { dl.appendChild(el('dt', '', k)); var dd = el('dd', '', v); dl.appendChild(dd); return dd; }
            row('Your saved data', keys.length + ' items, about ' + bytes(total));
            var off = row('Offline copy', 'Checking…'), use = row('Browser storage', 'Checking…');
            api.body.appendChild(dl);
            var meter = el('div', 'mrg-meter'), fill = el('i'); meter.appendChild(fill); meter.setAttribute('role', 'img'); api.body.appendChild(meter);
            api.body.appendChild(el('p', 'mrg-help', 'Saved data is kept by this browser for this web address only. Clearing the browser’s site data erases it, so keep a backup file.'));
            offlineReport().then(function (r) { off.textContent = !r ? 'Not saved yet. Open the start page once while online.' : r.ready ? 'Complete – every file is saved on this device.' : (r.total - r.failed) + ' of ' + r.total + ' files saved.'; });
            if (navigator.storage && navigator.storage.estimate) navigator.storage.estimate().then(function (e) {
                var pct = e.quota ? Math.min(100, 100 * e.usage / e.quota) : 0;
                use.textContent = bytes(e.usage || 0) + ' used of ' + bytes(e.quota || 0) + ' (' + pct.toFixed(pct < 10 ? 1 : 0) + '%)';
                fill.style.width = Math.max(1, pct) + '%'; if (pct > 85) fill.className = 'warn';
                meter.setAttribute('aria-label', 'Storage used: ' + Math.round(pct) + ' percent');
            }).catch(function () { use.textContent = 'Not reported by this browser'; });
            else use.textContent = 'Not reported by this browser';
            api.foot.appendChild(button('Save again for offline', '', function () {
                if (!('serviceWorker' in navigator)) { toast('Offline saving is not available in this browser.'); return; }
                navigator.serviceWorker.getRegistration(SITE.href).then(function (reg) {
                    if (!reg || !reg.active) { toast('Open the start page once while online to save the site.'); return; }
                    reg.active.postMessage('mrg-resave'); toast('Saving every file again in the background…', 4000);
                    setTimeout(updateOffline, 15000);
                });
            }));
            api.foot.appendChild(button('Back up everything', '', backupAll));
            api.foot.appendChild(button('Close', 'primary', function () { api.close(); }));
        });
    }
    function backupAll() {
        var data = {}; ownKeys().forEach(function (k) { try { data[k] = localStorage.getItem(k); } catch (e) {} });
        var file = { _backup: { app: BRAND, kind: 'original-site-all', version: VERSION, created: new Date().toISOString(), items: Object.keys(data).length }, data: data };
        download(JSON.stringify(file, null, 1), 'ManicRulesGuitar-original-backup-' + new Date().toISOString().slice(0, 10) + '.json', 'application/json');
        store.set('lastBackup', Date.now());
        toast('Backup saved: ' + Object.keys(data).length + ' items');
    }
    function restoreAll(file) {
        var fr = new FileReader();
        fr.onload = function () {
            var j = null; try { j = JSON.parse(String(fr.result)); } catch (e) {}
            if (!j || !j._backup || j._backup.kind !== 'original-site-all' || !j.data || typeof j.data !== 'object') { toast('That file is not a ManicRulesGuitar “everything” backup.', 6000); return; }
            var keys = Object.keys(j.data).filter(function (k) { return KEYS.test(k) && typeof j.data[k] === 'string'; });
            ask('Restore this backup?', ['The file holds ' + keys.length + ' items saved on ' + new Date(j._backup.created).toLocaleString() + '.', 'Items in the file replace what is saved now. Anything not in the file is kept.'], 'Restore ' + keys.length + ' items').then(function (yes) {
                if (!yes) return;
                var bad = 0; keys.forEach(function (k) { try { localStorage.setItem(k, j.data[k]); } catch (e) { bad++; } });
                toast(bad ? 'Restored with ' + bad + ' items skipped (storage is full).' : 'Backup restored. Reloading…', 4000);
                setTimeout(function () { location.reload(); }, 1200);
            });
        };
        fr.readAsText(file);
    }
    var NEWS = [
        ['Works offline', 'The Original site now opens without a connection after one visit, the same as the Beta.'],
        ['Find anything', 'Press Ctrl+K or / on any page to search pages, tools and actions. Press ? for all shortcuts.'],
        ['One name, one look', 'Every page is called ManicRulesGuitar, uses the same blue header and has square corners throughout.'],
        ['Breadcrumbs, footer and page-to-page links', 'Each page shows where you are, and links to the previous and next page in the menu.'],
        ['Themes and text size everywhere', 'Light, dark or high contrast, and four text sizes, from the footer of any page or from Settings.'],
        ['Better lists', 'Lessons, courses, eBooks, intervals and the site map can be filtered; scales can be sorted; filters are remembered.'],
        ['One-file backup', 'Settings › Back up everything saves all your Original-site data in one file and restores it.'],
        ['Phones', 'Headers fit on one row, filter rows wrap, buttons are easier to tap and overlays fill the screen.']
    ];
    function whatsNew() {
        dialog('What’s new in ' + BRAND + ' ' + NEWS_FOR, function (api) {
            var ul = el('ul');
            NEWS.forEach(function (n) { var li = el('li'); li.appendChild(el('b', '', n[0] + '. ')); li.appendChild(d.createTextNode(n[1])); ul.appendChild(li); });
            api.body.appendChild(ul);
            var p = el('p', 'mrg-help'); p.appendChild(d.createTextNode('The full list of 2.39 changes is in IMPROVEMENTS.md and CHANGELOG.md in the project folder.'));
            api.body.appendChild(p);
            api.foot.appendChild(button('Shortcuts', '', help));
            api.foot.appendChild(button('Got it', 'primary', function () { api.close(); }));
        });
        store.set('seen', NEWS_FOR);
    }

    feature('keyboard shortcuts', SHELL, function () {
        var gAt = 0;
        var GO = { h: 'home.html', n: 'index.html', s: 'scales.html', c: 'chords.html', i: 'intervals.html', l: 'lessons.html', f: 'favorites.html', p: 'progress.html', ',': 'settings.html' };
        // Tool pages have their own single-key shortcuts, so only the modifier and help keys are added there.
        var plain = !APPLIKE && !/^(cadence-map|theory-cards|theory-decks)\//.test(PAGE) && !/^(andalusian|dummy|practice|coursesideas)\.html$/.test(PAGE);
        on(d, 'keydown', function (e) {
            if ((e.ctrlKey || e.metaKey) && !e.altKey && !e.shiftKey && (e.key === 'k' || e.key === 'K')) { e.preventDefault(); palette(); return; }
            if (e.ctrlKey || e.metaKey || e.altKey || typing(e.target) || openDialog) return;
            if (e.key === '?' ) { e.preventDefault(); help(); return; }
            if (!plain) return;
            if (gAt && Date.now() - gAt < 1500 && GO[e.key]) { e.preventDefault(); gAt = 0; location.href = href(GO[e.key]); return; }
            gAt = 0;
            if (e.key === 'g') { gAt = Date.now(); return; }
            if (e.key === '/') { e.preventDefault(); var s = $('main input[type=search], [role=main] input[type=search], .mrg-tools input[type=search]'); if (s && shown(s)) { s.focus(); s.select(); } else palette(); return; }
            if (e.key === 't') { setTheme(theme() === 'dark-mode' ? 'minimal' : 'dark-mode'); toast('Theme: ' + (theme() === 'dark-mode' ? 'Dark' : 'Light')); return; }
            if (e.key === '+' || e.key === '=') { setSize(SIZES[Math.min(3, SIZES.indexOf(size()) + 1)]); return; }
            if (e.key === '-' || e.key === '_') { setSize(SIZES[Math.max(0, SIZES.indexOf(size()) - 1)]); return; }
        });
    });

    // Search boxes: Esc clears them, and a clear button appears while they hold text.
    feature('search boxes clear', SHELL, function () {
        function wire(inp) {
            if (inp.__mrgClear || inp.closest('.mrg-pal')) return; inp.__mrgClear = 1;
            var b = el('button', 'mrg-clear', '✕'); b.type = 'button'; b.hidden = !inp.value; b.title = 'Clear the search'; b.setAttribute('aria-label', 'Clear the search');
            function sync() { b.hidden = !inp.value; }
            on(b, 'click', function () { inp.value = ''; inp.dispatchEvent(new Event('input', { bubbles: true })); inp.dispatchEvent(new Event('change', { bubbles: true })); sync(); inp.focus(); });
            on(inp, 'input', sync);
            if (inp.parentNode) inp.parentNode.insertBefore(b, inp.nextSibling);
        }
        function scan() { $$('input[type=search]').forEach(wire); }
        scan(); watch(scan);
        on(d, 'keydown', function (e) {
            if (e.key !== 'Escape' || openDialog) return;
            var t = e.target;
            if (t && t.tagName === 'INPUT' && /search|text/.test(t.type) && t.value && (t.type === 'search' || /search/i.test(t.id + t.className + (t.placeholder || '')))) {
                e.preventDefault(); t.value = ''; t.dispatchEvent(new Event('input', { bubbles: true })); t.dispatchEvent(new Event('change', { bubbles: true }));
            }
        });
    });

    // One shared observer: features register a callback; it runs at most every 250 ms and never for this file's own edits.
    var watchers = [], watching = false, wt = 0, muted = false;
    function watch(fn) {
        watchers.push(fn);
        if (watching || !d.body) return; watching = true;
        new MutationObserver(function (recs) {
            if (muted) return;
            for (var i = 0; i < recs.length; i++) { var t = recs[i].target; if (t.closest && t.closest('.mrg-back,.mrg-footer,#st-toasts,.mrg-tools,svg')) continue; if (wt) return; wt = setTimeout(run, 250); return; }
        }).observe(d.body, { childList: true, subtree: true });
        function run() { wt = 0; muted = true; watchers.forEach(function (f) { try { f(); } catch (e) {} }); setTimeout(function () { muted = false; }, 0); }
    }

    // Overlays the pages open themselves (lesson, eBook, editor, quiz): Esc closes, focus stays inside and returns to the opener.
    feature('page overlays behave as dialogs', SHELL, function () {
        var SEL = '.lesson-overlay,.ebook-overlay,.editor-overlay,.stq-overlay,.modal-overlay,dialog[open]:not(.mrg-dlg)';
        var active = null, opener = null;
        function find() { return $$(SEL).filter(shown)[0] || null; }
        function check(e) {
            var o = find();
            if (o && o !== active) {
                active = o; opener = e && e.target && e.target.closest ? e.target.closest('button,a,[role=button]') : d.activeElement;
                if (o.tagName !== 'DIALOG') { o.setAttribute('role', 'dialog'); o.setAttribute('aria-modal', 'true'); }
                var h = o.querySelector('h1,h2,h3');
                if (h) { if (!h.id) h.id = 'mrg-ov-' + Date.now(); o.setAttribute('aria-labelledby', h.id); }
                var f = o.querySelector('[class*=close],button,a[href],input,select');
                if (f && !o.contains(d.activeElement)) f.focus();
            } else if (!o && active) {
                active = null;
                if (opener && opener.isConnected && opener.focus) opener.focus();
                opener = null;
            }
        }
        on(d, 'click', function (e) { setTimeout(function () { check(e); }, 60); }, true);
        on(d, 'keydown', function (e) {
            if (openDialog) return;
            var o = find();
            if (e.key === 'Escape') {
                var ld = d.getElementById('lesson-detail');
                var close = (o && o.querySelector('[class*=close]')) || (ld && shown(ld) && ld.querySelector('.ld-close'));
                if (close && !typing(e.target)) { e.preventDefault(); close.click(); setTimeout(check, 60); }
                return;
            }
            if (e.key !== 'Tab' || !o || o.tagName === 'DIALOG') return;
            var f = $$('a[href],button:not([disabled]),input:not([disabled]),select,textarea,[tabindex]:not([tabindex="-1"])', o).filter(shown);
            if (!f.length) return;
            if (e.shiftKey && d.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
            else if (!e.shiftKey && d.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
            else if (!o.contains(d.activeElement)) { e.preventDefault(); f[0].focus(); }
        }, true);
    });

    // Real names for controls that had none, and item names on repeated buttons.
    feature('labels', SHELL, function () {
        var MAP = [
            ['#scale-search', 'Search scales by name'], ['#tone-count-filter', 'Number of notes'], ['.chords-container #scale-filter-select', 'Show chords found in this scale'],
            ['.intervals-container #chord-filter-select', 'Show the intervals of this chord'], ['.intervals-container #scale-filter-select', 'Show the intervals of this scale'],
            ['.bg-color-input', 'Background colour'], ['.font-color-input', 'Text colour'], ['.stq-filterbar input[type=search]', 'Search by title or topic'], ['.stq-filterbar select', 'Level']
        ];
        var MFB = ['Key', 'Instrument and tuning', 'Labels on the notes'];
        function pass() {
            MAP.forEach(function (m) { $$(m[0]).forEach(function (e) { if (!e.getAttribute('aria-label') && !(e.labels && e.labels.length)) e.setAttribute('aria-label', m[1]); }); });
            $$('.mfb-bar').forEach(function (bar) { $$('select', bar).forEach(function (s, i) { if (!s.getAttribute('aria-label') && MFB[i]) { s.setAttribute('aria-label', MFB[i]); s.title = MFB[i]; } }); });
            $$('.st-offline-dot').forEach(function (dot) { dot.setAttribute('role', 'img'); dot.setAttribute('aria-label', dot.title || (navigator.onLine ? 'Online' : 'Offline')); });
            $$('.course-toggle').forEach(function (b) { var more = b.closest('.course-item'); more = more && more.querySelector('.course-more'); if (more) b.setAttribute('aria-expanded', String(!more.hidden)); });
            $$('.home-link-arrow,.home-link-symbol,.hamburger-line').forEach(function (s) { s.setAttribute('aria-hidden', 'true'); });
            // the offline copy used to save as "offllinecodebbase.zip"
            $$('a[href*="offllinecodebbase.zip"]').forEach(function (z) {
                z.setAttribute('download', 'ManicRulesGuitar-Original-offline-copy.zip');
                z.title = 'Download a zip of the Original site (its 1.0.1 release) to keep and open from your own disk';
                if (!z.getAttribute('aria-label') || /offline version/i.test(z.getAttribute('aria-label'))) z.setAttribute('aria-label', 'Download the Original site as a zip file');
            });
        }
        pass(); watch(pass);
        on(d, 'click', function (e) { if (e.target.closest && e.target.closest('.course-toggle')) setTimeout(pass, 0); });
        // Name the item on repeated buttons the moment they are reached, instead of labelling thousands up front.
        on(d, 'focusin', function (e) {
            var b = e.target.closest && e.target.closest('.favorite-button,.interval-favorite-button,.lesson-pdf-button,.view-lesson-button,.course-pdf,.course-toggle,.enroll-button,.stq-start,.stq-pdf,.ebook-button,.hear-scale-button,.hear-chord-button,.view-diagram-button,.learn-button');
            if (!b || b.__mrgNamed) return;
            var row = b.closest('.scale-item,.chord-item,.interval-item,.course-item,.ebook-row,.stq-card,[class*=item],li') || b.parentElement.parentElement;
            var h = row && row.querySelector('h3'); if (!h) return;
            var name = txt(h);
            b.__mrgNamed = 1;
            if (/favorite/.test(b.className)) {
                var set = function () { var onNow = b.getAttribute('aria-pressed') === 'true'; b.setAttribute('aria-label', (onNow ? 'Remove ' : 'Save ') + name + (onNow ? ' from' : ' to') + ' Favorites'); b.title = b.getAttribute('aria-label'); };
                set(); on(b, 'click', function () { setTimeout(set, 0); });
            } else b.setAttribute('aria-label', txt(b) + ': ' + name);
        });
    });

    // ============================== LIST PAGES ==============================
    // A filter row for list pages: search box, optional chips, count (announced), empty state.
    function listTools(o) {
        var host = o.before; if (!host || $('.mrg-tools')) return null;
        var bar = el('div', 'mrg-tools'); bar.setAttribute('role', 'search');
        var id = 'mrg-q';
        var lab = el('label', '', o.label); lab.setAttribute('for', id);
        var inp = el('input'); inp.type = 'search'; inp.id = id; inp.placeholder = o.placeholder || ''; inp.setAttribute('autocomplete', 'off');
        var count = el('span', 'mrg-count'); count.setAttribute('role', 'status'); count.setAttribute('aria-live', 'polite');
        bar.appendChild(lab); bar.appendChild(inp);
        var chip = '';
        if (o.chips) bar.appendChild(seg(o.chipLabel, [['', 'All']].concat(o.chips.map(function (c) { return [c, c]; })), 'data-mrg-chip', '', function (v) { chip = v; $$('[data-mrg-chip]', bar).forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-mrg-chip') === v)); }); apply(); }));
        if (o.extra) o.extra(bar, apply);
        bar.appendChild(count);
        host.parentNode.insertBefore(bar, host);
        var empty = el('div', 'mrg-empty'); empty.hidden = true;
        empty.appendChild(el('h2', '', 'Nothing matches')); var ep = el('p'); empty.appendChild(ep);
        empty.appendChild(button('Clear the filter', 'primary', function () { inp.value = ''; chip = ''; $$('[data-mrg-chip]', bar).forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-mrg-chip') === '')); }); apply(); inp.focus(); }));
        host.parentNode.insertBefore(empty, host.nextSibling);
        function apply() {
            var q = inp.value.trim().toLowerCase(), rows = o.rows(), n = 0;
            rows.forEach(function (r) {
                var ok = (!q || (r.__mrgText || (r.__mrgText = txt(r).toLowerCase())).indexOf(q) >= 0) && (!chip || (o.chipOf && o.chipOf(r) === chip)) && (!o.test || o.test(r));
                r.style.display = ok ? '' : 'none'; if (ok) n++;
            });
            if (o.after) o.after();
            count.textContent = (q || chip || n !== rows.length) ? n + ' of ' + rows.length + ' ' + o.noun : rows.length + ' ' + o.noun;
            empty.hidden = n > 0 || !rows.length;
            ep.textContent = 'No ' + o.noun + ' match “' + inp.value.trim() + '”' + (chip ? ' in ' + chip : '') + '. Check the spelling or try a shorter word.';
            remember();
        }
        function remember() {
            var q = inp.value.trim();
            store.set('f.' + PAGE, { q: q, chip: chip });
            try { var u = new URL(location.href); if (q) u.searchParams.set('q', q); else u.searchParams.delete('q'); history.replaceState(history.state, '', u.pathname + u.search + u.hash); } catch (e) {}
        }
        var t = 0; on(inp, 'input', function () { clearTimeout(t); t = setTimeout(apply, 90); });
        var saved = store.get('f.' + PAGE, {}), fromUrl = '';
        try { fromUrl = new URL(location.href).searchParams.get('q') || ''; } catch (e) {}
        inp.value = fromUrl || saved.q || '';
        if (!fromUrl && saved.chip && o.chips && o.chips.indexOf(saved.chip) >= 0) { chip = saved.chip; $$('[data-mrg-chip]', bar).forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-mrg-chip') === chip)); }); }
        apply();
        return { apply: apply, input: inp, bar: bar };
    }
    function rowOf(h, box) { var n = h; while (n.parentElement && n.parentElement !== box && n.parentElement.querySelectorAll('h3').length === 1) n = n.parentElement; return n; }

    feature('lessons: filter, opened marks, next and previous, resume', is(/^lessons(-standalone)?\.html$/), function () {
        var box = $('.lessons-container'); if (!box) return;
        whenThere('.lessons-container .view-lesson-button', function () { lessons(box); });
    });
    function lessons(box) {
        function heads() { return $$('h3', box).filter(function (h) { return !h.closest('#lesson-detail'); }); }
        var hs = heads(); if (!hs.length) return;
        var rows = hs.map(function (h) { return rowOf(h, box); });
        var viewed = (raw('st_viewed', {}) || {}).lesson || {};
        var unopened = false;
        var tools = listTools({
            before: rows[0], label: 'Find a lesson', placeholder: 'Filter the 50 lessons, for example “pentatonic”', noun: 'lessons', rows: function () { return rows; },
            test: function (r) { return !unopened || !r.__mrgOpened; },
            extra: function (bar, apply) {
                var b = button('Not opened yet', '', function () { unopened = !unopened; b.setAttribute('aria-pressed', String(unopened)); apply(); }); b.setAttribute('aria-pressed', 'false'); b.title = 'Show only lessons you have not opened';
                bar.appendChild(b);
                var last = store.get('last', null);
                if (last && last.page === 'lessons.html') { var r = button('Resume: ' + last.title, 'primary', function () { var row = rows.filter(function (x) { return txt(x.querySelector('h3')).indexOf(last.title) >= 0; })[0]; var v = row && row.querySelector('.view-lesson-button'); if (v) v.click(); }); bar.appendChild(r); }
            }
        });
        function marks() {
            viewed = (raw('st_viewed', {}) || {}).lesson || {};
            rows.forEach(function (r, i) {
                var h = r.querySelector('h3'); h.setAttribute('role', 'heading'); h.setAttribute('aria-level', '2');
                r.__mrgOpened = !!viewed[String(i)];
                var b = h.querySelector('.mrg-badge');
                if (r.__mrgOpened && !b) { b = el('span', 'mrg-badge', 'Opened'); h.appendChild(b); }
            });
        }
        marks();
        // Next / previous inside an open lesson
        function nav() {
            var ld = d.getElementById('lesson-detail'); if (!ld || !shown(ld)) return;
            var title = txt($('.ld-head h2', ld)); var i = -1;
            rows.forEach(function (r, n) { if (txt(r.querySelector('h3')).replace(/Opened$/, '').trim() === title) i = n; });
            var old = $('.mrg-ldnav', ld); if (old) old.remove();
            if (i < 0) return;
            var wrap = el('div', 'mrg-ldnav'); wrap.style.cssText = 'display:flex;justify-content:space-between;gap:8px;margin:14px 0 4px;flex-wrap:wrap';
            function go(n, label) { var b = button(label, '', function () { var v = rows[n].querySelector('.view-lesson-button'); if (v) { v.click(); ld.scrollIntoView({ block: 'start' }); } }); b.disabled = !rows[n]; return b; }
            wrap.appendChild(go(i - 1, '← Previous lesson')); wrap.appendChild(el('span', 'mrg-count', 'Lesson ' + (i + 1) + ' of ' + rows.length)); wrap.appendChild(go(i + 1, 'Next lesson →'));
            ld.appendChild(wrap);
            marks();
        }
        on(d, 'click', function (e) { if (e.target.closest && e.target.closest('.view-lesson-button,.ld-close')) setTimeout(nav, 80); });
        if (tools) nav();
    }

    feature('courses: filter by level and text, progress marks', is(/^courses(-standalone)?\.html$/), function () {
        var list = d.getElementById('course-list'); if (!list) return;
        function rows() { return $$('.course-item', list); }
        function lvl(r) { return txt($('.course-meta span', r)); }
        function marks() {
            rows().forEach(function (r) {
                var h = r.querySelector('h3'); if (!h) return; h.setAttribute('role', 'heading'); h.setAttribute('aria-level', '2');
                var m = txt($$('.course-meta span', r)[1]).match(/(\d+)\s*\/\s*(\d+)/); if (!m || h.querySelector('.mrg-badge')) return;
                if (+m[1] >= +m[2] && +m[2] > 0) h.appendChild(el('span', 'mrg-badge', 'Done'));
                else if (+m[1] > 0) h.appendChild(el('span', 'mrg-badge part', 'In progress'));
            });
        }
        marks();
        var tools = listTools({ before: list, label: 'Find a course', placeholder: 'Filter the 50 courses', noun: 'courses', rows: rows, chips: ['Beginner', 'Intermediate', 'Advanced'], chipLabel: 'Level', chipOf: lvl });
        var seen = rows().length;
        watch(function () { marks(); var n = rows().length; if (n !== seen) { seen = n; if (tools) tools.apply(); } });
        setTimeout(function () { if (tools) tools.apply(); }, 600);
    });

    feature('ebooks: search', is(/^ebooks(-standalone)?\.html$/), function () {
        var list = d.getElementById('ebook-list'); if (!list) return;
        var tools = listTools({
            before: list, label: 'Find an eBook', placeholder: 'Search the 400 titles and descriptions', noun: 'eBooks', rows: function () { return $$('.ebook-row', list); },
            after: function () { $$('.ebook-group', list).forEach(function (g) { g.style.display = $$('.ebook-row', g).some(function (r) { return r.style.display !== 'none'; }) ? '' : 'none'; }); }
        });
        var n = $$('.ebook-row', list).length;
        watch(function () { var m = $$('.ebook-row', list).length; if (m !== n) { n = m; if (tools) tools.apply(); } });
    });

    feature('intervals: quick filter', is(/^(intervals|interval-explorer-standalone)\.html$/), function () {
        whenThere('.interval-item', intervals);
    });
    function intervals() {
        var rows = $$('.interval-item'); if (!rows.length) return;
        rows.forEach(function (r) { var h = r.querySelector('h3'); if (h) { h.setAttribute('role', 'heading'); h.setAttribute('aria-level', '2'); } });
        listTools({ before: rows[0].parentElement, label: 'Find an interval', placeholder: 'Name or symbol, for example “b7” or “perfect”', noun: 'intervals', rows: function () { return $$('.interval-item').filter(function (r) { return !r.hidden; }); } });
    }

    feature('site map: filter', is(/^site-map\.html$/), function () {
        var first = $('.map-section') || $('.map-group'); if (!first) return;
        listTools({
            before: first, label: 'Find a page', placeholder: 'Type part of a page name', noun: 'pages', rows: function () { return $$('.map-group li'); },
            after: function () {
                $$('.map-group').forEach(function (g) { g.style.display = $$('li', g).some(function (l) { return l.style.display !== 'none'; }) ? '' : 'none'; });
                $$('.map-section').forEach(function (s) { s.style.display = $$('.map-group', s).some(function (g) { return g.style.display !== 'none'; }) ? '' : 'none'; });
            }
        });
    });

    // Scales and chords: sort, surprise me, density, remembered filters, loading note, jump to filters.
    feature('scales and chords: tools', is(/^(scales|chords|scale-explorer-standalone|chord-explorer-standalone)\.html$/), function () {
        var isScale = /scale/.test(PAGE), item = isScale ? '.scale-item' : '.chord-item', noun = isScale ? 'scale' : 'chord';
        var box = $(isScale ? '.scales-container' : '.chords-container'); if (!box) return;
        var loading = null;
        if (!$(item)) { loading = el('p', 'mrg-loading', 'Building the ' + noun + ' list'); loading.setAttribute('role', 'status'); box.appendChild(loading); }
        var tries = 0;
        (function ready() {
            var first = $(item);
            if (!first) { if (++tries < 80) setTimeout(ready, 150); else if (loading) loading.remove(); return; }
            if (loading) loading.remove();
            build(first.parentElement);
        })();
        function build(grid) {
            if ($('.mrg-tools')) return;
            var bar = el('div', 'mrg-tools');
            var search = d.getElementById('scale-search'), reset = d.getElementById('clear-filters');
            // remembered search and note-count filter (scales), and ?q= links
            var saved = store.get('f.' + PAGE, {}), fromUrl = '';
            try { fromUrl = new URL(location.href).searchParams.get('q') || ''; } catch (e) {}
            if (search) {
                if (fromUrl || saved.q) { search.value = fromUrl || saved.q; search.dispatchEvent(new Event('input', { bubbles: true })); }
                on(search, 'input', function () {
                    var q = search.value.trim(); var s = store.get('f.' + PAGE, {}); s.q = q; store.set('f.' + PAGE, s);
                    try { var u = new URL(location.href); if (q) u.searchParams.set('q', q); else u.searchParams.delete('q'); history.replaceState(history.state, '', u.pathname + u.search + u.hash); } catch (e) {}
                });
            }
            var tone = d.getElementById('tone-count-filter');
            if (tone) { if (!fromUrl && saved.tone) { tone.value = saved.tone; tone.dispatchEvent(new Event('change', { bubbles: true })); } on(tone, 'change', function () { var s = store.get('f.' + PAGE, {}); s.tone = tone.value; store.set('f.' + PAGE, s); }); }
            if (isScale) {
                var lab = el('label', '', 'Sort'); lab.setAttribute('for', 'mrg-sort');
                var sel = el('select'); sel.id = 'mrg-sort';
                [['', 'Library order'], ['name', 'Name A–Z'], ['notes', 'Fewest notes first'], ['notesd', 'Most notes first']].forEach(function (o) { var op = el('option', '', o[1]); op.value = o[0]; sel.appendChild(op); });
                var order = null;
                function key(n, how) { if (how === 'name') return txt(n.querySelector('.scale-identity') || n.querySelector('h3')).replace(/^Scale ·\s*/, '').toLowerCase(); return txt(n.querySelector('.scale-notes')).split('-').length; }
                function sort() {
                    var how = sel.value, nodes = $$(item, grid);
                    if (!order) order = nodes.slice();
                    var arr = how ? nodes.slice().sort(function (a, b) { var x = key(a, how), y = key(b, how); return how === 'name' ? x.localeCompare(y) : how === 'notesd' ? y - x : x - y; }) : order.filter(function (n) { return n.isConnected; });
                    var frag = d.createDocumentFragment(); arr.forEach(function (n) { frag.appendChild(n); }); grid.appendChild(frag);
                    var s = store.get('f.' + PAGE, {}); s.sort = how; store.set('f.' + PAGE, s);
                }
                on(sel, 'change', sort);
                bar.appendChild(lab); bar.appendChild(sel);
                if (saved.sort) { sel.value = saved.sort; setTimeout(sort, 0); }
            }
            bar.appendChild(button('Surprise me', '', function () {
                var vis = $$(item, grid).filter(function (n) { return n.style.display !== 'none' && !n.hidden; });
                if (!vis.length) { toast('No ' + noun + 's are showing. Clear the filters first.'); return; }
                var n = vis[Math.floor(Math.random() * vis.length)];
                $$('.mrg-hit').forEach(function (x) { x.classList.remove('mrg-hit'); });
                n.classList.add('mrg-hit'); n.scrollIntoView({ block: 'center' });
                var b = n.querySelector('button'); if (b) b.focus({ preventScroll: true });
                toast(txt(n.querySelector('h3')));
            }));
            var dens = button('Compact cards', '', function () { var c = !d.body.classList.contains('mrg-compact'); setPref('compact', c); dens.setAttribute('aria-pressed', String(c)); });
            dens.setAttribute('aria-pressed', String(d.body.classList.contains('mrg-compact'))); dens.title = 'Show less text on each card';
            bar.appendChild(dens);
            var help = el('span', 'mrg-count', 'Tick intervals to show only ' + noun + 's that contain all of them.');
            bar.appendChild(help);
            grid.parentNode.insertBefore(bar, grid);
            // reset button is only active when there is something to reset
            if (reset) {
                var syncReset = function () {
                    var any = (search && search.value) || (tone && tone.value) || $$('input[type=checkbox]', box).some(function (c) { return c.checked; }) || $$('select', box).some(function (s) { return s.id !== 'mrg-sort' && s.selectedIndex > 0; });
                    reset.disabled = !any; reset.title = any ? 'Clear every filter' : 'No filters are set';
                };
                on(box, 'input', syncReset); on(box, 'change', syncReset); on(reset, 'click', function () { setTimeout(function () { syncReset(); var s = store.get('f.' + PAGE, {}); s.q = ''; s.tone = ''; store.set('f.' + PAGE, s); }, 0); });
                reset.textContent = 'Clear filters'; syncReset();
            }
            // announce the count and show an empty state
            var count = d.getElementById('results-count') || $$('p,div,span', box).filter(function (n) { return /^(Showing|Found) /.test(txt(n)) && n.children.length === 0; })[0];
            var empty = el('div', 'mrg-empty'); empty.hidden = true; empty.appendChild(el('h2', '', 'No ' + noun + 's match these filters'));
            empty.appendChild(el('p', '', 'Untick an interval or clear the search to see more.'));
            empty.appendChild(button('Clear filters', 'primary', function () { if (reset) { reset.disabled = false; reset.click(); } }));
            grid.parentNode.insertBefore(empty, grid.nextSibling);
            if (count) {
                count.setAttribute('role', 'status'); count.setAttribute('aria-live', 'polite');
                var sync = function () { empty.hidden = !/^(Showing|Found) 0\b/.test(txt(count)); };
                new MutationObserver(sync).observe(count, { childList: true, characterData: true, subtree: true }); sync();
            }
            // jump back to the filters from far down the list
            var jump = el('button', 'mrg-filters-jump', 'Filters'); jump.type = 'button'; jump.hidden = true; jump.title = 'Back to the filters';
            on(jump, 'click', function () { (search || bar).scrollIntoView({ block: 'center' }); if (search) search.focus({ preventScroll: true }); });
            d.body.appendChild(jump);
            var tk = 0; on(w, 'scroll', function () { if (tk) return; tk = requestAnimationFrame(function () { tk = 0; jump.hidden = w.scrollY < 1400; }); }, { passive: true });
        }
    });

    // Quizzes, tests, exams: remembered filter, ?q= links, heading levels.
    feature('assessments: remembered filter', is(/^(coursesquizzes|coursestests|coursesexams|quizzes-standalone|tests-standalone|exams-standalone)\.html$/), function () {
        var tries = 0;
        (function ready() {
            var inp = $('.stq-filterbar input[type=search]'), sel = $('.stq-filterbar select');
            if (!inp) { if (++tries < 40) setTimeout(ready, 150); return; }
            var saved = store.get('f.' + PAGE, {}), fromUrl = '';
            try { fromUrl = new URL(location.href).searchParams.get('q') || ''; } catch (e) {}
            if (fromUrl || saved.q) { inp.value = fromUrl || saved.q; inp.dispatchEvent(new Event('input', { bubbles: true })); }
            if (sel && !fromUrl && saved.lvl) { sel.value = saved.lvl; sel.dispatchEvent(new Event('change', { bubbles: true })); }
            function keep() { store.set('f.' + PAGE, { q: inp.value.trim(), lvl: sel ? sel.value : '' }); }
            on(inp, 'input', keep); if (sel) on(sel, 'change', keep);
            $$('h3').forEach(function (h) { if (!h.closest('.stq-runner')) { h.setAttribute('role', 'heading'); h.setAttribute('aria-level', '2'); } });
        })();
    });

    feature('return to where you were on list pages', is(/^(scales|chords|lessons|courses|coursesquizzes|coursestests|coursesexams|ebooks|intervals)\.html$/), function () {
        var key = 'mrg.o.y.' + PAGE;
        on(w, 'pagehide', function () { try { sessionStorage.setItem(key, String(w.scrollY)); } catch (e) {} });
        var nav = (performance.getEntriesByType && performance.getEntriesByType('navigation')[0]) || {};
        if (nav.type !== 'back_forward' && nav.type !== 'reload') return;
        var y = 0; try { y = +sessionStorage.getItem(key) || 0; } catch (e) {}
        if (y > 200) setTimeout(function () { if (w.scrollY < 50) w.scrollTo(0, y); }, 700);
    });

    // ============================== PERSONAL PAGES ==============================
    feature('favorites: sort, filter, copy, empty state', is(/^favorites\.html$/), function () {
        var list = d.getElementById('favorites-list'); if (!list) return;
        var h1 = $('.favorites-heading');
        if (h1 && /^\s*⭐/.test(h1.textContent)) {
            h1.textContent = h1.textContent.replace(/^\s*⭐\s*/, '');
            var svg = d.createElementNS('http://www.w3.org/2000/svg', 'svg'); svg.setAttribute('viewBox', '0 0 24 24'); svg.setAttribute('class', 'mrg-ico'); svg.setAttribute('aria-hidden', 'true');
            svg.innerHTML = '<path d="m12 2.5 2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4l-5.9 3.1 1.2-6.5L2.5 9.4l6.6-.9z"/>';
            h1.insertBefore(svg, h1.firstChild);
        }
        var actions = $('.fav-export-actions');
        var bar = el('div', 'mrg-tools'); bar.hidden = true;
        var lab = el('label', '', 'Sort'); lab.setAttribute('for', 'mrg-favsort');
        var sel = el('select'); sel.id = 'mrg-favsort';
        [['', 'Grouped by type'], ['az', 'Name A–Z'], ['za', 'Name Z–A']].forEach(function (o) { var op = el('option', '', o[1]); op.value = o[0]; sel.appendChild(op); });
        var q = el('input'); q.type = 'search'; q.placeholder = 'Filter your favorites'; q.setAttribute('aria-label', 'Filter your favorites');
        var count = el('span', 'mrg-count'); count.setAttribute('role', 'status');
        bar.appendChild(lab); bar.appendChild(sel); bar.appendChild(q);
        bar.appendChild(button('Copy as text', '', function () { var c = cards().filter(function (x) { return x.style.display !== 'none'; }); copy(c.map(function (x) { return '• ' + txt(x.querySelector('h2,h3,h4,strong') || x).replace(/\s*[☆★]\s*$/, ''); }).join('\n'), c.length + ' favorites'); }));
        bar.appendChild(count);
        list.parentNode.insertBefore(bar, list);
        var order = null;
        function cards() { return $$(':scope > *', list).filter(function (c) { return !c.classList.contains('fav-empty') && !/^H[1-6]$/.test(c.tagName); }); }
        function name(c) { return txt(c.querySelector('h2,h3,h4,strong') || c).toLowerCase(); }
        function apply() {
            var cs = cards(); bar.hidden = cs.length < 2;
            var empty = $('.fav-empty', list);
            if (empty && !empty.__mrg) { empty.__mrg = 1; empty.className = 'fav-empty mrg-empty'; empty.textContent = ''; empty.appendChild(el('h2', '', 'No favorites yet'));
                empty.appendChild(el('p', '', 'Press the ☆ on any scale, chord, interval, card, lesson or progression and it is kept here.'));
                var a = el('a', 'mrg-btn primary mrg-plain', 'Browse scales'); a.href = href('scales.html'); empty.appendChild(a); empty.appendChild(d.createTextNode(' '));
                var b = el('a', 'mrg-btn mrg-plain', 'Browse chords'); b.href = href('chords.html'); empty.appendChild(b); }
            if (!cs.length) return;
            if (!order || order.some(function (n) { return !n.isConnected; }) || order.length !== cs.length) order = cs.slice();
            var how = sel.value, arr = how ? cs.slice().sort(function (a, b) { return how === 'az' ? name(a).localeCompare(name(b)) : name(b).localeCompare(name(a)); }) : order;
            muted = true; arr.forEach(function (c) { list.appendChild(c); }); setTimeout(function () { muted = false; }, 0);
            var f = q.value.trim().toLowerCase(), n = 0;
            cs.forEach(function (c) { var ok = !f || txt(c).toLowerCase().indexOf(f) >= 0; c.style.display = ok ? '' : 'none'; if (ok) n++; });
            count.textContent = f ? n + ' of ' + cs.length + ' favorites' : cs.length + ' favorites';
        }
        on(sel, 'change', apply); on(q, 'input', apply);
        apply(); watch(apply); on(w, 'st:favoriteschange', function () { order = null; setTimeout(apply, 50); });
        // export buttons only do something when there is something to export
        if (actions) $$('button', actions).forEach(function (b) { if (/pdf|export/i.test(b.id)) b.title = 'Needs at least one favorite'; });
    });

    feature('progress: getting started, export, reset with undo', is(/^progress\.html$/), function () {
        var secs = d.getElementById('progress-sections'); if (!secs) return;
        var act = raw('st_activity', {}) || {}, viewed = raw('st_viewed', {}) || {}, res = raw('st_quiz_results', []) || [];
        var nothing = !Object.keys(viewed).length && !(res && res.length) && Object.keys((act && act.pages) || {}).length <= 1;
        if (nothing) {
            var box = el('div', 'mrg-welcome');
            box.appendChild(el('h2', '', 'Nothing recorded yet'));
            box.appendChild(el('p', '', 'This page fills in as you use the site: open a lesson, take a quiz or practise for a few minutes and come back.'));
            var row = el('div', 'row');
            [['Open a lesson', 'lessons.html', 'primary'], ['Take a quiz', 'coursesquizzes.html', ''], ['Practice room', 'practice.html', '']].forEach(function (x) { var a = el('a', 'mrg-btn mrg-plain ' + x[2], x[0]); a.href = href(x[1]); row.appendChild(a); });
            box.appendChild(row); secs.parentNode.insertBefore(box, secs);
        }
        function summary(csv) {
            var rows = $$('.progress-card', secs).map(function (c) { return [txt(c.querySelector('h3')), txt(c.querySelector('.progress-stat')), txt(c.querySelector('p'))]; });
            if (csv) return 'Measure,Value,Note\n' + rows.map(function (r) { return r.map(function (x) { return '"' + x.replace(/"/g, '""') + '"'; }).join(','); }).join('\n') + '\n';
            return BRAND + ' progress – ' + new Date().toLocaleDateString() + '\n' + rows.map(function (r) { return r[0] + ': ' + r[1] + (r[2] ? ' (' + r[2] + ')' : ''); }).join('\n');
        }
        var tools = el('div', 'mrg-tools');
        tools.appendChild(el('label', '', 'Share your progress'));
        tools.appendChild(button('Copy summary', '', function () { copy(summary(false), 'Progress summary'); }));
        tools.appendChild(button('Save as CSV', '', function () { download(summary(true), 'ManicRulesGuitar-progress-' + new Date().toISOString().slice(0, 10) + '.csv', 'text/csv;charset=utf-8'); toast('Progress saved as a CSV file'); }));
        secs.parentNode.insertBefore(tools, secs);
        // Reset: in-page confirm that names what is erased, then an Undo for a few seconds.
        var reset = d.getElementById('progress-reset');
        if (reset) on(reset, 'click', function (e) {
            if (reset.__mrgGo) { reset.__mrgGo = 0; return; }
            e.preventDefault(); e.stopImmediatePropagation();
            ask('Reset progress?', ['This erases your activity and streak, the list of opened lessons and viewed items, and every quiz, test and exam result.', 'Favorites, notes and settings are kept.'], 'Reset progress', true).then(function (yes) {
                if (!yes) return;
                var keep = {}; ['st_activity', 'st_viewed', 'st_quiz_results'].forEach(function (k) { try { keep[k] = localStorage.getItem(k); } catch (x) {} });
                var real = w.confirm; w.confirm = function () { return true; };
                reset.__mrgGo = 1; reset.click(); w.confirm = real;
                toast('Progress reset.', 10000, 'Undo', function () { Object.keys(keep).forEach(function (k) { try { if (keep[k] != null) localStorage.setItem(k, keep[k]); } catch (x) {} }); location.reload(); });
            });
        }, true);
    });

    feature('settings: appearance, start page, backup, safer reset', is(/^settings\.html$/), function () {
        var box = $('.settings-container'); if (!box) return;
        var first = $('.settings-section', box); if (!first) return;
        var prefs = store.get('prefs', {});
        function section(title, intro) { var s = el('div', 'settings-section'); s.appendChild(el('h2', '', title)); if (intro) { var p = el('p', 'mrg-help', intro); p.style.marginBottom = '14px'; s.appendChild(p); } return s; }
        function row(s, label, control, help) {
            var r = el('div', 'mrg-set'); var id = 'mrg-set-' + label.toLowerCase().replace(/[^a-z]+/g, '-');
            var l = el('label', '', label); l.setAttribute('for', id); control.id = id; r.appendChild(l); r.appendChild(control); if (help) r.appendChild(el('span', 'mrg-help', help)); s.appendChild(r); return control;
        }
        function select(items, cur) { var s = el('select', 'form-select'); items.forEach(function (it) { var o = el('option', '', it[1]); o.value = it[0]; s.appendChild(o); }); s.value = cur; return s; }
        function check(cur) { var c = el('input'); c.type = 'checkbox'; c.checked = !!cur; c.style.justifySelf = 'start'; return c; }
        var saved = function () { toast('Saved'); };
        // Appearance
        var a = section('Appearance', 'These apply to every page of the Original site, at once.');
        var allThemes = [['minimal', 'Light (default)'], ['dark-mode', 'Dark'], ['high-contrast', 'High contrast'], ['sepia', 'Sepia'], ['night-owl', 'Night owl'], ['ocean', 'Ocean'], ['forest', 'Forest'], ['sunset', 'Sunset'], ['vintage', 'Vintage'], ['pastel', 'Pastel'], ['monochrome', 'Monochrome'], ['retro', 'Retro'], ['neon', 'Neon'], ['cyberpunk', 'Cyberpunk']];
        var ts = row(a, 'Theme', select(allThemes, theme()), 'Colours of the whole site. Light, Dark and High contrast are also in the footer of every page.');
        ts.setAttribute('data-mrg-themesel', ''); on(ts, 'change', function () { setTheme(ts.value); saved(); });
        var ss = row(a, 'Text size', select([['small', 'Small'], ['medium', 'Normal'], ['large', 'Large'], ['extra-large', 'Largest']], size()), 'Makes all text smaller or larger. You can also press + and − on most pages.');
        ss.setAttribute('data-mrg-sizesel', ''); on(ss, 'change', function () { setSize(ss.value); saved(); });
        var cm = row(a, 'Reduce motion', check(prefs.calm), 'Turns off animations and smooth scrolling. Your device’s own “reduce motion” setting is always respected.');
        on(cm, 'change', function () { setPref('calm', cm.checked); saved(); });
        var bg = row(a, 'Larger buttons', check(prefs.big), 'Makes buttons, menus and tick boxes taller so they are easier to press.');
        on(bg, 'change', function () { setPref('big', bg.checked); saved(); });
        var cp = row(a, 'Compact cards', check(prefs.compact), 'Shows less text on each scale and chord card so more fit on screen.');
        on(cp, 'change', function () { setPref('compact', cp.checked); saved(); });
        box.insertBefore(a, first);
        // Start page
        var s2 = section('Start page', 'Where the Original site opens when you come to it from outside (a bookmark, a link or the installed app).');
        var opts = [['', 'Neck Diagram Explorer (default)']].concat(pages().filter(function (p) { return !/^index\.html$|standalone/.test(p.href); }).map(function (p) { return [p.href, (p.group ? p.group + ' › ' : '') + p.label]; }));
        var sp = row(s2, 'Open on', select(opts, store.get('start', '')), 'Links to a specific page always open that page.');
        on(sp, 'change', function () { if (sp.value) store.set('start', sp.value); else store.del('start'); saved(); });
        box.insertBefore(s2, first.nextSibling);
        // Backup of everything
        var s3 = section('Back up everything', 'One file with all data the Original site keeps on this device: favorites, progress, quiz results, notes, custom patterns, saved filters and these settings. The Beta keeps its own backup under Share, export & backup.');
        var rowb = el('div'); rowb.style.cssText = 'display:flex;flex-wrap:wrap;gap:10px;align-items:center';
        rowb.appendChild(button('Save backup file', 'primary', backupAll));
        var fi = el('input'); fi.type = 'file'; fi.accept = 'application/json,.json'; fi.hidden = true; fi.setAttribute('aria-label', 'Backup file to restore');
        on(fi, 'change', function () { if (fi.files && fi.files[0]) restoreAll(fi.files[0]); fi.value = ''; });
        rowb.appendChild(button('Restore from a file…', '', function () { fi.click(); })); rowb.appendChild(fi);
        var lb = store.get('lastBackup', 0);
        rowb.appendChild(el('span', 'mrg-help', lb ? 'Last backup from this device: ' + new Date(lb).toLocaleDateString() + '.' : 'No backup made from this device yet.'));
        s3.appendChild(rowb);
        s3.appendChild(button('Storage and offline…', '', storagePanel)).style.marginTop = '12px';
        box.insertBefore(s3, s2.nextSibling);
        // One-line help for the existing options
        [['default-instrument', 'The instrument and tuning the Neck Diagram Explorer starts with.'], ['default-key', 'The key that is selected when the explorer opens.'], ['default-display-mode', 'What is written on the notes: interval names, note names, Roman numerals, solfège or nothing.']].forEach(function (h) {
            var c = d.getElementById(h[0]); if (c && c.parentElement && !c.parentElement.querySelector('.mrg-help')) c.parentElement.appendChild(el('span', 'mrg-help', h[1]));
        });
        // Factory reset: say exactly what goes, and offer the backup first.
        var fr = d.getElementById('factory-reset');
        if (fr) on(fr, 'click', function (e) {
            if (fr.__mrgGo) { fr.__mrgGo = 0; return; }
            e.preventDefault(); e.stopImmediatePropagation();
            var n = ownKeys().length;
            var extra = button('Save a backup file first', '', backupAll);
            ask('Erase everything and start again?', ['This erases all ' + n + ' items the Original site has saved on this device: favorites, progress, quiz results, notes, custom patterns, defaults and appearance settings.', 'The Beta’s data and the offline copy of the site are not touched. This cannot be undone without a backup file.'], 'Erase ' + n + ' items', true, extra).then(function (yes) {
                if (!yes) return;
                var real = w.confirm; w.confirm = function () { return true; };
                fr.__mrgGo = 1; fr.click(); w.confirm = real;
                ownKeys().forEach(function (k) { if (/^mrg\.o\./.test(k)) try { localStorage.removeItem(k); } catch (x) {} });
            });
        }, true);
    });

    feature('ideas: saved indicator', is(/^coursesideas\.html$/), function () {
        var form = d.getElementById('idea-form'); if (!form) return;
        var note = el('p', 'mrg-help', 'Notes are saved on this device as you type.'); note.setAttribute('role', 'status');
        form.parentNode.insertBefore(note, form);
        var t = 0;
        on(form, 'input', function () { clearTimeout(t); note.textContent = 'Saving…'; t = setTimeout(function () { note.textContent = 'Saved at ' + new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) + ' on this device.'; }, 700); });
    });

    feature('application data: finish the cell being edited before leaving', is(/^data\.html$/), function () {
        function commit() { var a = d.activeElement; if (a && a.isContentEditable) a.blur(); }
        on(w, 'pagehide', commit); on(d, 'visibilitychange', function () { if (d.visibilityState !== 'visible') commit(); });
        function tables() {
            $$('.data-container table').forEach(function (t) {
                $$('thead th', t).forEach(function (th) { if (!th.getAttribute('scope')) th.setAttribute('scope', 'col'); });
                if (!t.caption) { var tab = $('.data-container .tabs .active, .data-container .tabs [aria-selected=true]'); var c = t.createCaption(); c.className = 'mrg-cap'; c.textContent = (tab ? txt(tab) + ' table. ' : '') + 'Cells with a yellow background can be edited; changes save when you leave the cell.'; }
            });
        }
        tables(); watch(tables);
    });

    feature('practice: session log', is(/^practice\.html$/), function () {
        var box = $('.practice-container'), pd = $('.pd'); if (!box || !pd) return;
        var days = (raw('st_activity', {}) || {}).days || {};
        var keys = Object.keys(days).sort().slice(-7);
        var wrap = el('details', 'mrg-toc'); var sum = el('summary', '', 'Your last 7 days on the site'); wrap.appendChild(sum);
        var total = 0, ul = el('ul'); ul.style.cssText = 'list-style:none;margin:8px 0 4px;padding:0';
        keys.forEach(function (k) { var s = +days[k] || 0; total += s; var li = el('li'); li.textContent = new Date(k + 'T12:00:00').toLocaleDateString([], { weekday: 'short', month: 'short', day: 'numeric' }) + ' – ' + (s < 60 ? 'under a minute' : Math.round(s / 60) + ' min'); ul.appendChild(li); });
        if (!keys.length) ul.appendChild(el('li', '', 'No time recorded yet. Time counts while a page of the site is open and visible.'));
        wrap.appendChild(ul);
        var p = el('p', 'mrg-help', 'Total: ' + Math.round(total / 60) + ' minutes. The Progress page has the full picture.'); wrap.appendChild(p);
        pd.parentNode.insertBefore(wrap, pd.nextSibling);
    });

    // ============================== TEXT PAGES ==============================
    feature('on this page list and reading progress', is(/^(about|release-notes|primer|practice|theory-decks\/(about|reference|release-notes))\.html$/), function () {
        var m = mainEl(); if (!m) return;
        var hs = $$('h2', m).filter(function (h) { return shown(h) && !h.closest('.mrg-footer,.mrg-toc,.mrg-tools,.mrg-welcome,.pd,header') && txt(h).length > 1; });
        if (hs.length >= 4) {
            var toc = el('details', 'mrg-toc'); toc.appendChild(el('summary', '', 'On this page (' + hs.length + ' sections)'));
            var ol = el('ol');
            hs.forEach(function (h, i) {
                if (!h.id) h.id = 'sec-' + (i + 1) + '-' + txt(h).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 40);
                var li = el('li'), a = el('a', 'mrg-plain', txt(h)); a.href = '#' + h.id;
                on(a, 'click', function () { var det = h.closest('details'); if (det) det.open = true; var fl = h.closest('.flc'); if (fl && fl.classList.contains('flc-closed')) h.click(); });
                li.appendChild(a); ol.appendChild(li);
            });
            toc.appendChild(ol);
            var h1 = $('h1', m); var anchor = h1 && h1.parentElement !== m ? h1.parentElement : h1;
            if (anchor && anchor.parentNode) anchor.parentNode.insertBefore(toc, anchor.nextSibling); else m.insertBefore(toc, m.firstChild);
        }
        var line = el('div', 'mrg-readline'); line.setAttribute('aria-hidden', 'true'); d.body.appendChild(line);
        var tick = 0;
        on(w, 'scroll', function () { if (tick) return; tick = requestAnimationFrame(function () { tick = 0; var max = d.documentElement.scrollHeight - w.innerHeight; line.style.width = max > 400 ? Math.min(100, 100 * w.scrollY / max) + '%' : '0'; }); }, { passive: true });
    });

    feature('wide tables scroll in their own frame', FULL, function () {
        function wrap() {
            $$('main table, [role=main] table').forEach(function (t) {
                if (t.closest('.mrg-tablewrap,.table-wrap,.data-table-wrap,.data-container,.mrg-dlg')) return;
                var p = t.parentElement, cs = getComputedStyle(p);
                if (/(auto|scroll)/.test(cs.overflowX)) return;
                var wdiv = el('div', 'mrg-tablewrap'); wdiv.setAttribute('tabindex', '0'); wdiv.setAttribute('role', 'region'); wdiv.setAttribute('aria-label', 'Table (scrolls sideways)');
                p.insertBefore(wdiv, t); wdiv.appendChild(t);
            });
        }
        idle(wrap);
    });

    feature('about: version and offline box', is(/^about\.html$/), function () {
        var box = $('.about-container'); if (!box) return;
        var note = el('div', 'mrg-note');
        note.appendChild(el('strong', '', BRAND + ' ' + VERSION));
        note.appendChild(d.createTextNode(' · Original site · built ' + BUILD_DATE + '. '));
        var st = el('span', '', ''); note.appendChild(st);
        note.appendChild(d.createTextNode(' '));
        var b = el('button', 'mrg-link', 'What’s new'); b.type = 'button'; b.style.cssText = 'background:none;border:0;padding:0;color:var(--mrg-acc);text-decoration:underline;cursor:pointer;font:inherit;width:auto;min-height:0'; on(b, 'click', whatsNew); note.appendChild(b);
        var h = $('h1', box); if (h) { h.textContent = 'About ManicRulesGuitar'; h.parentNode.insertBefore(note, h.nextSibling); } else box.insertBefore(note, box.firstChild);
        var intro = el('p', '', 'ManicRulesGuitar is a free, offline fretboard and music-theory workshop. The list below is every feature of the Original site, grouped by page; the Beta has its own list under All features.');
        note.parentNode.insertBefore(intro, note.nextSibling);
        offlineReport().then(function (r) { st.textContent = r && r.ready ? 'Saved for offline use on this device.' : 'Not fully saved for offline use yet.'; });
    });

    feature('release notes: which version this is', is(/^release-notes\.html$/), function () {
        var m = $('main.rn') || mainEl(); if (!m) return;
        var note = el('div', 'mrg-note');
        note.appendChild(el('strong', '', 'You are using ' + BRAND + ' ' + VERSION + '. '));
        note.appendChild(d.createTextNode('The notes below describe the Original site’s own releases (its data and tools are at 1.0.1). '));
        var b = el('button', '', 'See what changed in ' + NEWS_FOR); b.type = 'button'; b.className = 'mrg-btn'; on(b, 'click', whatsNew); note.appendChild(b);
        var h = $('h1', m); if (h) h.parentNode.insertBefore(note, h); else m.insertBefore(note, m.firstChild);
    });

    feature('site map and admin: plain introductions', is(/^(site-map|admin)\.html$/), function () {
        if (PAGE === 'site-map.html') {
            $$('main p, .map-shell p').some(function (p) {
                if (/lists every preserved page/.test(txt(p))) { p.textContent = ''; var a = el('a', '', 'Admin'); a.href = href('admin.html'); p.appendChild(a); p.appendChild(d.createTextNode(' lists every page and file, and lets you choose which pages appear in the menus. Pages hidden from the menus can still be opened from this site map.')); return true; }
                return false;
            });
            var eb = $('.map-eyebrow'); if (eb) eb.textContent = BRAND + ' / Site map';
        } else {
            var m = mainEl(), h = m && $('h1', m); if (!h || $('.mrg-note', m)) return;
            var note = el('div', 'mrg-note');
            note.textContent = 'Admin lists every page and file of the Original site. “Default” shows all pages in the menus; “Custom” shows only the pages you tick. Nothing is deleted either way, and hidden pages stay reachable from the site map.';
            h.parentNode.insertBefore(note, h.nextSibling);
        }
    });

    // ============================== HOME AND START ==============================
    feature('home: welcome, continue, recent, what is new', is(/^home\.html$/), function () {
        var m = d.getElementById('home-content'); if (!m) return;
        var tries = 0;
        (function ready() {
            var search = $('.home-search', m);
            if (!search) { if (++tries < 40) setTimeout(ready, 120); return; }
            if (!$('h1', m) || $('h1.mrg-sr', m)) { var old = $('h1.mrg-sr', m); if (old) old.remove(); var h1 = el('h1', 'mrg-sr', BRAND + ' – all tools'); m.insertBefore(h1, m.firstChild); }
            var act = raw('st_activity', {}) || {}, visits = Object.keys((act && act.pages) || {}).length;
            var frag = d.createDocumentFragment();
            if (visits <= 2 && !store.get('welcomed', 0)) {
                var wbox = el('section', 'mrg-welcome'); wbox.setAttribute('aria-label', 'Welcome');
                wbox.appendChild(el('h2', '', 'Welcome to ' + BRAND));
                wbox.appendChild(el('p', '', 'Three good places to start. Everything works offline and nothing leaves this device.'));
                var row = el('div', 'row');
                [['New to the guitar? Read the Primer', 'primer.html', 'primary'], ['See a scale on the neck', 'fretboard.html', ''], ['Take the first lesson', 'lessons.html', '']].forEach(function (x) { var a = el('a', 'mrg-btn mrg-plain ' + x[2], x[0]); a.href = href(x[1]); row.appendChild(a); });
                row.appendChild(button('Hide this', '', function () { store.set('welcomed', 1); wbox.remove(); }));
                wbox.appendChild(row); frag.appendChild(wbox);
            }
            var last = store.get('last', null), rec = store.get('recent', []);
            if (last || rec.length) {
                var r = el('section', 'mrg-recent'); r.setAttribute('aria-label', 'Continue');
                r.appendChild(el('h2', '', 'Pick up where you left off'));
                var rr = el('div', 'row');
                if (last) { var c = el('a', 'mrg-btn primary mrg-plain', 'Continue: ' + last.kind + ' – ' + last.title); c.href = href(last.page) + '?q=' + encodeURIComponent(last.title); rr.appendChild(c); }
                rec.slice(0, 5).forEach(function (x) { var a = el('a', 'mrg-btn mrg-plain', x.l); a.href = href(x.h); rr.appendChild(a); });
                r.appendChild(rr); frag.appendChild(r);
            }
            m.insertBefore(frag, search);
            // deep link into the home search
            var q = ''; try { q = new URL(location.href).searchParams.get('q') || ''; } catch (e) {}
            var inp = d.getElementById('home-search-input'); if (q && inp) { inp.value = q; inp.dispatchEvent(new Event('input', { bubbles: true })); }
            if (store.get('seen', '') !== NEWS_FOR && visits > 2) setTimeout(function () { if (!openDialog) whatsNew(); }, 900); else if (store.get('seen', '') !== NEWS_FOR) store.set('seen', NEWS_FOR);
        })();
    });

    feature('original start screen', is(/^index\.html$/), function () {
        // chosen start page: only when arriving from outside the Original site, and never for links to a specific view
        var start = store.get('start', '');
        var ref = d.referrer || '';
        if (start && !EMBED && !location.search && !location.hash && ref.indexOf(ROOT.href) !== 0 && !sessionStorage.getItem('mrg.o.started')) {
            try { sessionStorage.setItem('mrg.o.started', '1'); } catch (e) {}
            location.replace(href(start)); return;
        }
        var scr = d.getElementById('entry-screen'), btn = d.getElementById('enter-app');
        if (!scr || !btn || $('.mrg-entry', scr)) return;
        var box = el('div', 'mrg-entry');
        var h = el('p'); h.setAttribute('aria-hidden', 'true'); h.style.cssText = 'margin:0 0 8px;font-size:clamp(28px,6vw,44px);font-weight:700;letter-spacing:-.02em;line-height:1.05;color:var(--mrg-ink)'; h.innerHTML = 'Manic<span style="color:var(--mrg-acc)">Rules</span>Guitar';
        box.appendChild(h);
        box.appendChild(el('p', '', 'The Original site: an interactive neck for scales, chords and intervals, with lessons, courses and quizzes.'));
        var p = el('p'); p.appendChild(d.createTextNode('Enter opens the Neck Diagram Explorer. '));
        var a = el('a', '', 'See every tool'); a.href = href('home.html'); p.appendChild(a); p.appendChild(d.createTextNode(' · '));
        var b = el('a', '', 'Open the Beta'); b.href = href('../beta/index.html'); p.appendChild(b);
        box.appendChild(p);
        scr.insertBefore(box, btn);
        btn.textContent = 'Enter the Neck Diagram Explorer';
        btn.setAttribute('aria-describedby', 'mrg-entry-d'); box.children[1].id = 'mrg-entry-d';
    });

    feature('standalone pages: way back', function () { return IN_ORIG && STANDALONE && !EMBED; }, function () {
        var a = el('a', 'mrg-modebar', ''); a.href = href('home.html'); a.style.left = 'auto'; a.style.right = '12px';
        var s = el('span', 'mrg-mode-a', '← Full site'); s.style.cssText = 'padding:9px 12px;font:700 13px/1.2 system-ui,sans-serif;background:#fff;color:#14213d;border:1px solid #163c7c';
        a.appendChild(s); a.title = 'Open the full ManicRulesGuitar site'; a.setAttribute('aria-label', 'Open the full ManicRulesGuitar site');
        d.body.appendChild(a);
    });

    feature('safe mode notice', function () { return IN_ORIG && SAFE; }, function () {
        var bar = el('div', 'mrg-bar info', 'Safe mode: this page is open without your saved settings, and nothing you change is saved. ');
        var b = el('button', '', 'Leave safe mode'); b.type = 'button';
        on(b, 'click', function () { var u = new URL(location.href); u.searchParams.delete('safe'); location.href = u.href; });
        bar.appendChild(b); d.body.insertBefore(bar, d.body.firstChild);
    });

    // ============================== SITE PAGES (start, downloads, 404, privacy) ==============================
    var installEvt = null;
    on(w, 'beforeinstallprompt', function (e) { e.preventDefault(); installEvt = e; $$('.mrg-install').forEach(function (b) { b.hidden = false; }); });
    function installButton(label) {
        var b = button(label || 'Install as an app', 'primary mrg-install', function () {
            if (!installEvt) return;
            installEvt.prompt(); installEvt.userChoice.then(function (c) { if (c && c.outcome === 'accepted') { b.hidden = true; toast(BRAND + ' is being installed'); } installEvt = null; });
        });
        b.hidden = !installEvt; b.title = 'Adds ManicRulesGuitar to this device so it opens in its own window and works offline';
        return b;
    }
    function rootPage(name) { return function () { return !IN_ORIG && PAGE === name; }; }

    feature('downloads page', rootPage('downloads.html'), function () {
        var ua = navigator.userAgent, plat = /iPhone|iPad|iPod/.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1) ? 'iPhone' : /Android/.test(ua) ? 'Android' : /Windows/.test(ua) ? 'Windows' : /Mac/.test(ua) ? 'Mac' : /Linux/.test(ua) ? 'Linux' : '';
        $$('.grid .card').forEach(function (c) {
            var h = txt($('h3', c));
            if (plat && h.indexOf(plat) >= 0) { c.style.borderTop = '6px solid var(--acc,#1f55ab)'; var t = el('p', '', 'Suggested for this device'); t.style.cssText = 'margin:0 0 6px;font-size:12px;font-weight:700;letter-spacing:.06em;text-transform:uppercase'; c.insertBefore(t, c.firstChild); var firstCard = c.parentNode.firstElementChild; if (firstCard !== c) c.parentNode.insertBefore(c, firstCard.nextSibling); }
        });
        var slot = d.getElementById('mrg-install-slot'); if (slot) slot.appendChild(installButton('Install ' + BRAND + ' now'));
    });

    feature('404 page', rootPage('404.html'), function () {
        var box = $('.nf404 > div') || d.body;
        var base = w.__mrgBase || './';
        var list = [['ManicRulesGuitar (the app)', 'beta/index.html'], ['Original site', 'original/home.html'], ['Lessons', 'beta/index.html#lessons'], ['Games', 'beta/index.html#games'], ['Scales', 'original/scales.html'], ['Chords', 'original/chords.html'], ['All features', 'features.html'], ['Downloads', 'downloads.html'], ['Site map', 'original/site-map.html'], ['Privacy', 'privacy.html']];
        var lab = el('label', '', 'Find a page'); lab.setAttribute('for', 'nfq'); lab.style.cssText = 'display:block;margin:18px 0 6px;font-weight:700';
        var inp = el('input'); inp.type = 'search'; inp.id = 'nfq'; inp.placeholder = 'Type a page name'; inp.style.cssText = 'width:min(360px,90vw);min-height:44px;padding:8px 10px;font-size:16px;border:1px solid #1f55ab';
        var ul = el('ul'); ul.style.cssText = 'list-style:none;margin:12px 0 0;padding:0;display:flex;flex-wrap:wrap;gap:8px;justify-content:center';
        function render() { var q = inp.value.trim().toLowerCase(); ul.innerHTML = ''; list.filter(function (x) { return !q || x[0].toLowerCase().indexOf(q) >= 0; }).forEach(function (x) { var li = el('li'), a = el('a', '', x[0]); a.href = base + x[1]; a.style.cssText = 'display:inline-block;padding:8px 12px;border:1px solid #c4cfdf;background:#fff;color:#14213d;text-decoration:none'; li.appendChild(a); ul.appendChild(li); }); if (!ul.children.length) ul.appendChild(el('li', '', 'No page has that name. Try the start page.')); }
        on(inp, 'input', render); on(inp, 'keydown', function (e) { if (e.key === 'Enter') { var a = $('a', ul); if (a) location.href = a.href; } });
        box.appendChild(lab); box.appendChild(inp); box.appendChild(ul); render();
        var asked = el('p', '', 'Address asked for: ' + location.pathname); asked.style.cssText = 'margin-top:18px;font-size:13px;opacity:.8;overflow-wrap:anywhere'; box.appendChild(asked);
    });

    // ---------- run ----------
    function run() {
        if (!d.body) return;
        ST = w.ST || ST;
        try { applyPrefs(); } catch (e) {}
        FEATURES.forEach(function (f) {
            try { if (f[1]()) f[2](); } catch (e) { if (w.console) console.warn('finish.js: “' + f[0] + '” was skipped:', e); }
        });
    }
    w.MRGFinish = { version: VERSION, palette: palette, help: help, whatsNew: whatsNew, storage: storagePanel, backup: backupAll, diagnostics: diagnostics };
    if (d.readyState === 'loading') on(d, 'DOMContentLoaded', run); else run();
})();
