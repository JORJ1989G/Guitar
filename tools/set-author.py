#!/usr/bin/env python3
"""Adds <meta name="author"> and the credit comment to every real HTML page (idempotent). Run from the repository root."""
import subprocess, re, sys
AUTHOR = 'Jack Orville Rose Jr.'
files = subprocess.check_output(['git', 'ls-files', '*.html'], text=True).split('\n')
n = 0
for f in filter(None, files):
    if f.startswith(('original/vendor/', 'original/tests/', 'theta/')): continue
    s = open(f, encoding='utf-8').read()
    if 'name="author"' in s or '<head' not in s.lower(): continue
    if 'http-equiv="refresh"' in s[:1500]: continue
    m = re.search(r'<meta[^>]+charset[^>]*>', s, re.I)
    tag = '<meta name="author" content="%s">' % AUTHOR
    if m: s = s[:m.end()] + '\n' + tag + s[m.end():]
    else:
        m = re.search(r'<head[^>]*>', s, re.I); s = s[:m.end()] + '\n' + tag + s[m.end():]
    open(f, 'w', encoding='utf-8', newline='').write(s); n += 1
print('author tag added to', n, 'pages')
