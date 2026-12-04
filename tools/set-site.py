#!/usr/bin/env python3
"""Sets the web address this copy is published at, everywhere it is written down.
    python3 tools/set-site.py https://jackrosejr.github.io/guitar/
The current address is read from version.json. Changes sitemap.xml, robots.txt, the canonical and sharing tags of
the pages, the website fallback links of the Beta (used by the single-file and Android copies) and the docs.
Afterwards run tools/apply-theme.py and tools/make-sw.py."""
import json, sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
TEXT = ('.html', '.js', '.mjs', '.css', '.xml', '.txt', '.md', '.json', '.py', '.webmanifest')
SKIP = ('.git/', 'original/vendor/', 'engines/', 'original/tests/', 'IMPROVEMENTS.md', 'CHANGELOG.md', 'SECTION-IMPROVEMENTS.md')


def main():
    if len(sys.argv) != 2 or not sys.argv[1].startswith('https://') or not sys.argv[1].endswith('/'):
        sys.exit(__doc__)
    new = sys.argv[1]
    vfile = ROOT / 'version.json'
    v = json.loads(vfile.read_text())
    old = v['site']
    if old == new:
        sys.exit('already ' + new)
    changed = 0
    for p in sorted(ROOT.rglob('*')):
        rel = p.relative_to(ROOT).as_posix()
        if not p.is_file() or p.suffix not in TEXT or rel.startswith(SKIP):
            continue
        s = p.read_bytes().decode('utf-8', 'surrogateescape')
        if old in s:
            p.write_bytes(s.replace(old, new).encode('utf-8', 'surrogateescape'))
            changed += 1
    print('%s -> %s in %d files' % (old, new, changed))


if __name__ == '__main__':
    main()
