#!/usr/bin/env python3
"""Moves every visible version string to a new version, safely.
    python3 tools/bump-version.py 2.42
Only version strings are changed: a number is left alone when it is part of a longer number or a number list
(the Beta holds data such as a key profile value 2.39 and the note frequency 82.41).
Afterwards run tools/apply-theme.py, tools/make-sw.py and tools/check-site.py."""
import json, re, sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent


def edit(rel, fn):
    p = ROOT / rel
    old = p.read_bytes().decode('utf-8', 'surrogateescape')
    new = fn(old)
    if new == old:
        sys.exit('nothing changed in ' + rel + ' - is the current version right?')
    p.write_bytes(new.encode('utf-8', 'surrogateescape'))


def main():
    if len(sys.argv) != 2 or not re.fullmatch(r'\d+\.\d+', sys.argv[1]):
        sys.exit(__doc__)
    new = sys.argv[1]
    vfile = ROOT / 'version.json'
    v = json.loads(vfile.read_text())
    old = v['version']
    if old == new:
        sys.exit('already at ' + new)
    only_version = re.compile(r'(?<![\d.,])' + re.escape(old) + r'(?!\d)')

    def beta(s):
        s, n = only_version.subn(new, s)
        code = re.search(r'versionCode (\d+)', s)
        if code:
            s = s.replace(code.group(0), 'versionCode %d' % (int(code.group(1)) + 1), 1)
        print('beta/index.html: %d version strings' % n)
        return s

    edit('beta/index.html', beta)
    edit('downloads.html', lambda s: only_version.sub(new, s))
    edit('original/site.js', lambda s: s.replace("var APP_VERSION = '%s';" % old, "var APP_VERSION = '%s';" % new))
    edit('original/finish.js', lambda s: s.replace("var VERSION = '%s'," % old, "var VERSION = '%s'," % new))
    # The README heading carries the version (older READMEs had two other headings; all three are handled).
    edit('README.md', lambda s: s.replace('# ManicRulesGuitar %s\n' % old, '# ManicRulesGuitar %s\n' % new, 1)
         .replace('ManicRulesGuitar %s – Original + Beta' % old, 'ManicRulesGuitar %s – Original + Beta' % new)
         .replace('**New Beta – ManicRulesGuitar %s**' % old, '**New Beta – ManicRulesGuitar %s**' % new))
    edit('PUBLISHING.md', lambda s: s.replace('## Publishing version %s on GitHub Pages' % old, '## Publishing version %s on GitHub Pages' % new))
    major, minor = new.split('.')
    import datetime
    today = datetime.date.today()
    v.update(version=new, build=int(major) * 1000 + int(minor) * 10, date=today.isoformat())
    # the Original site's footer shows the build date
    f = ROOT / 'original/finish.js'            # written directly: two releases on one day leave the date unchanged
    f.write_text(re.sub(r"BUILD_DATE = '[^']*'", "BUILD_DATE = '%d %s'" % (today.day, today.strftime('%B %Y')), f.read_text(encoding='utf-8'), count=1), encoding='utf-8')
    vfile.write_text(json.dumps(v, indent=2) + '\n')
    print('version.json: %s -> %s (build %d). Add a CHANGELOG entry, then rebuild.' % (old, new, v['build']))


if __name__ == '__main__':
    main()
