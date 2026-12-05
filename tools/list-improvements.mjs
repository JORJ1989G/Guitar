#!/usr/bin/env node
/* Prints the numbered improvement list of page-kit sections (38 onwards) as Markdown, for SECTION-IMPROVEMENTS.md.
 *   node tools/list-improvements.mjs 38 39 40
 * Steps 1-70 are the [description, function] pairs in tools/theme/secN-*.js; 71-100 are the numbered rules in secN-*.css.
 * Exits 1 if a section does not have exactly 100. */
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
const THEME = path.join(path.dirname(fileURLToPath(import.meta.url)), 'theme');
let bad = false;
for (const n of process.argv.slice(2)) {
    const js = fs.readdirSync(THEME).find(f => f.startsWith(`sec${n}-`) && f.endsWith('.js'));
    const css = js.replace(/\.js$/, '.css');
    const src = fs.readFileSync(path.join(THEME, js), 'utf8');
    const title = /Section \d+: (.*?)\. Each step/.exec(src)[1];
    let cfg = null;
    new Function('window', src)({ __mrgKit: c => { cfg = c; } });
    const any = new Proxy(function () {}, { get: (t, k) => (k === Symbol.toPrimitive ? () => '' : any), apply: () => any });
    const K = new Proxy({ cfg, o: {}, G: {} }, { get: (t, k) => (k in t ? t[k] : any) });
    const lines = cfg.steps(K, any).map(s => s[0]);
    const rules = [...fs.readFileSync(path.join(THEME, css), 'utf8').matchAll(/^\/\* (\d+)\. (.*) \*\/$/gm)].map(m => m[2]);
    if (lines.length + rules.length !== 100) { bad = true; console.error(`section ${n}: ${lines.length} steps + ${rules.length} rules`); }
    console.log(`\n# Section ${n} – ${title}\n`);
    lines.concat(rules).forEach((l, i) => console.log(`${i + 1}. ${l}`));
}
process.exit(bad ? 1 : 0);
