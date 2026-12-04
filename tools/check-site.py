#!/usr/bin/env python3
"""Static checks before publishing. Exits 1 if anything is wrong.
  - every local href/src in every page points at a file that exists
  - every file listed in sw.js exists, and sw.js carries the cache name for version.json
  - no old web address and no old product name is left in the pages and scripts
  - every Original page carries the finishing layer"""
import json, os, re, sys
from pathlib import Path
from urllib.parse import unquote

ROOT = Path(__file__).resolve().parent.parent
V = json.loads((ROOT / 'version.json').read_text())
problems = []


def pages():
    for p in sorted(ROOT.rglob('*.html')):
        rel = p.relative_to(ROOT).as_posix()
        if rel.startswith(('.git/', 'original/tests/')):
            continue
        yield p, rel


def links():
    pat = re.compile(r'(?:href|src)\s*=\s*["\']([^"\'#?]+)(?:[#?][^"\']*)?["\']')
    for p, rel in pages():
        if p.stat().st_size > 3_000_000:      # the Beta builds most of its markup in script
            continue
        text = p.read_text(encoding='utf-8', errors='replace')
        text = re.sub(r'<(code|pre)\b.*?</\1>', '', text, flags=re.S)
        for u in set(pat.findall(text)):
            u = u.strip()
            if not u or re.match(r'^(https?:|data:|mailto:|javascript:|blob:|tel:|//|about:)', u) or any(c in u for c in '${}+<\''):
                continue
            if not (p.parent / unquote(u)).resolve().exists():
                problems.append(f'{rel}: missing {u}')


def worker():
    s = (ROOT / 'sw.js').read_text(encoding='utf-8')
    name = re.search(r"const CACHE='([^']*)'", s).group(1)
    if not name.endswith(str(V['build'])):
        problems.append(f'sw.js cache name {name} does not match build {V["build"]}: run tools/make-sw.py')
    for f in json.loads(re.search(r'const FILES=(\[.*?\]);', s, re.S).group(1)):
        if f != './' and not (ROOT / unquote(f)).exists():
            problems.append(f'sw.js lists a missing file: {f}')


def stale():
    old = re.compile(r'jorj2026\.github\.io/fretlab(?!/downloads/)|Scales Thesaurus')
    for p in sorted(ROOT.rglob('*')):
        rel = p.relative_to(ROOT).as_posix()
        if not p.is_file() or p.suffix not in ('.html', '.js', '.css', '.xml', '.txt', '.webmanifest') or rel.startswith(('.git/', 'tools/', 'original/tests/', 'original/vendor/', 'beta/')) and rel != 'beta/index.html':
            continue
        if p.stat().st_size > 9_000_000:
            continue
        for m in old.finditer(p.read_text(encoding='utf-8', errors='replace')):
            problems.append(f'{rel}: stale text “{m.group(0)}”')
            break


def layer():
    for p, rel in pages():
        if not rel.startswith('original/'):
            continue
        head = p.read_text(encoding='utf-8', errors='replace')
        if 'http-equiv="refresh"' in head[:1500]:
            continue
        if 'finish.js' not in head or 'finish.css' not in head:
            problems.append(f'{rel}: finishing layer missing: run tools/apply-theme.py')


def data():
    """Numbers in the Beta that look like version numbers must never be touched by a version bump."""
    beta = (ROOT / 'beta/index.html').read_text(encoding='utf-8', errors='replace')
    for must in ('KMAJ10=[6.35,2.23,3.48,2.33,4.38,4.09,2.52,5.19,2.39,3.66,2.29,2.88]', "'E2', 82.41"):
        if must not in beta:
            problems.append('beta/index.html: data changed by a version bump, expected ' + must)
    title = re.search(r'<title>ManicRulesGuitar ([\d.]+)', beta)
    if not title or title.group(1) != V['version']:
        problems.append('beta/index.html: title version does not match version.json')


for check in (links, worker, stale, layer, data):
    check()
print('\n'.join(problems) if problems else 'check-site: all good (version %s)' % V['version'])
sys.exit(1 if problems else 0)
