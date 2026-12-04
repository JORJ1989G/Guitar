#!/usr/bin/env node
/* Headless smoke test for every page, plus the offline test for both modes.
 *   node tools/test-site.mjs            (needs the "playwright" package and Chrome or Chromium)
 * Environment: PLAYWRIGHT_DIR = folder whose node_modules has playwright (default: resolve normally),
 *              CHROME = path to the browser (default: Playwright's own).
 * Checks per page: no script errors, no failed local files, one <h1>, a main landmark, no sideways scrolling at 375 px.
 * Offline: visit the start page, wait for the offline copy, go offline, then open pages of both modes. */
import { createRequire } from 'module';
import http from 'http';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const require = createRequire(process.env.PLAYWRIGHT_DIR ? path.join(process.env.PLAYWRIGHT_DIR, 'node_modules/') : import.meta.url);
const { chromium } = require('playwright');
const TYPES = { html: 'text/html', js: 'text/javascript', mjs: 'text/javascript', css: 'text/css', json: 'application/json', webmanifest: 'application/manifest+json', png: 'image/png', gif: 'image/gif', ico: 'image/x-icon', ttf: 'font/ttf', woff: 'font/woff', pdf: 'application/pdf', xml: 'application/xml', txt: 'text/plain', svg: 'image/svg+xml' };

const server = http.createServer((req, res) => {
    let p = decodeURIComponent(req.url.split('?')[0]);
    if (p.endsWith('/')) p += 'index.html';
    const file = path.join(ROOT, p);
    if (!file.startsWith(ROOT) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) { res.writeHead(404); res.end('not found'); return; }
    res.writeHead(200, { 'Content-Type': TYPES[file.split('.').pop()] || 'application/octet-stream', 'Cache-Control': 'no-store' });
    fs.createReadStream(file).pipe(res);
});
await new Promise(r => server.listen(0, '127.0.0.1', r));
const base = `http://127.0.0.1:${server.address().port}/`;

function pages(dir = ROOT, out = []) {
    for (const name of fs.readdirSync(dir)) {
        const full = path.join(dir, name), rel = path.relative(ROOT, full).split(path.sep).join('/');
        if (/^(\.git|tools|analysis|original\/tests|original\/vendor|original\/local-version)(\/|$)/.test(rel)) continue;
        if (fs.statSync(full).isDirectory()) pages(full, out);
        else if (name.endsWith('.html') && !fs.readFileSync(full, 'utf8').slice(0, 1500).includes('http-equiv="refresh"')) out.push(rel);
    }
    return out;
}

const browser = await chromium.launch({ executablePath: process.env.CHROME || undefined, args: ['--no-sandbox'] });
let failed = 0;
const fail = (where, what) => { failed++; console.log('FAIL ' + where + ': ' + what); };

for (const [width, height] of [[1280, 800], [375, 740]]) {
    const ctx = await browser.newContext({ viewport: { width, height }, serviceWorkers: 'block' });
    for (const p of pages()) {
        const page = await ctx.newPage(), errors = [];
        page.on('pageerror', e => errors.push(String(e.message).slice(0, 160)));
        page.on('response', r => { if (r.status() >= 400 && r.url().startsWith(base)) errors.push(r.status() + ' ' + r.url().slice(base.length)); });
        page.on('dialog', d => d.dismiss().catch(() => {}));
        try {
            await page.goto(base + p.split('/').map(encodeURIComponent).join('/'), { waitUntil: 'load', timeout: 60000 });
            await page.waitForTimeout(p === 'beta/index.html' ? 3500 : 1200);
            const info = await page.evaluate(() => ({ h1: document.querySelectorAll('h1').length, main: document.querySelectorAll('main,[role=main]').length, over: document.documentElement.scrollWidth - document.documentElement.clientWidth }));
            if (errors.length) fail(p + ' @' + width, [...new Set(errors)].join(' | '));
            if (p.startsWith('original/') && info.h1 !== 1) fail(p + ' @' + width, info.h1 + ' top-level headings');
            if (p.startsWith('original/') && !info.main) fail(p + ' @' + width, 'no main landmark');
            if (width < 600 && info.over > 2) fail(p + ' @' + width, 'scrolls sideways by ' + info.over + ' px');
        } catch (e) { fail(p + ' @' + width, String(e).slice(0, 160)); }
        await page.close();
    }
    await ctx.close();
}

// Offline test
{
    const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 } });
    const page = await ctx.newPage();
    await page.goto(base + 'beta/index.html', { waitUntil: 'load' });
    let ready = false;
    for (let i = 0; i < 180 && !ready; i++) {
        ready = await page.evaluate(async marker => { for (const k of await caches.keys()) if (await (await caches.open(k)).match(marker)) return true; return false; }, base + '__offline-ready__');
        if (!ready) await page.waitForTimeout(1000);
    }
    if (!ready) fail('offline', 'the offline copy was never completed');
    await page.goto(base + 'original/home.html', { waitUntil: 'load' });
    await page.waitForTimeout(2500);
    await ctx.setOffline(true);
    for (const p of ['index.html', 'beta/index.html', 'original/home.html', 'original/index.html', 'original/scales.html', 'original/lessons.html', 'original/settings.html', 'original/theory-decks/index.html', 'original/cadence-map/index.html', 'features.html', 'lessons.html']) {
        const tab = await ctx.newPage(), missing = [];
        tab.on('requestfailed', r => missing.push(r.url().slice(base.length)));
        tab.on('response', r => { if (r.status() >= 400) missing.push(r.status() + ' ' + r.url().slice(base.length)); });
        try { await tab.goto(base + p, { waitUntil: 'load', timeout: 30000 }); await tab.waitForTimeout(1200); }
        catch (e) { fail('offline ' + p, String(e).slice(0, 120)); }
        if (missing.length) fail('offline ' + p, 'not saved: ' + [...new Set(missing)].slice(0, 5).join(', '));
        await tab.close();
    }
    await ctx.close();
}

await browser.close();
server.close();
console.log(failed ? failed + ' problem(s)' : 'test-site: every page and the offline test passed');
process.exit(failed ? 1 : 0);
