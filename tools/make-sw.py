#!/usr/bin/env python3
"""Rebuilds the offline file list and cache name in sw.js from the files on disk and version.json.
Run after adding, removing or renaming files:  python3 tools/make-sw.py"""
import json, re
from pathlib import Path
from urllib.parse import quote

ROOT = Path(__file__).resolve().parent.parent
V = json.loads((ROOT / 'version.json').read_text())
# Not saved up front: large libraries (saved when first opened), documents, sources and tools.
LIBS = ['beta/classical-midi.js', 'beta/jbpat.js', 'beta/pg18.js', 'beta/chopin8.js', 'beta/bhcc.js']
SKIP_DIRS = ('tools/', 'analysis/', 'original/tests/', 'original/local-version/', 'downloads/', '.git/')
SKIP_FILES = {'sw.js', '.nojekyll', 'version.json', '.gitattributes', '.editorconfig'}
SKIP_EXT = ('.md', '.pdf', '.xlsx')


def wanted(rel):
    if rel in SKIP_FILES or rel in LIBS or rel.startswith(SKIP_DIRS) or rel.endswith(SKIP_EXT):
        return False
    return True


def main():
    files = sorted(p.relative_to(ROOT).as_posix() for p in ROOT.rglob('*') if p.is_file())
    keep = ['./'] + [quote(f) for f in files if wanted(f)]
    sw = ROOT / 'sw.js'
    s = sw.read_text(encoding='utf-8')
    s, n1 = re.subn(r"const CACHE='[^']*';", "const CACHE='mrg-guitar-v17-%d';" % V['build'], s, count=1)
    s, n2 = re.subn(r'const FILES=\[.*?\];', lambda m: 'const FILES=' + json.dumps(keep) + ';', s, count=1, flags=re.S)
    assert n1 == 1 and n2 == 1, 'sw.js layout changed'
    sw.write_text(s, encoding='utf-8')
    print('sw.js: %d files, cache mrg-guitar-v17-%d' % (len(keep), V['build']))


if __name__ == '__main__':
    main()
