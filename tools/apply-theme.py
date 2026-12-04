#!/usr/bin/env python3
"""Puts tools/theme/skin.css into the site's pages. Safe to run again after editing the CSS.
The Beta gets it inline (it must stay self-contained); every other page links original/v2.css.
Since 2.39 every page except the Beta and the redirect stubs also gets the finishing layer
(original/finish.css and original/finish.js, marker mrg3), two font preloads, and, on Original pages,
a notice for browsers with JavaScript turned off (marker mrg3n)."""
import base64, os, re, subprocess
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
FONTS = ROOT / 'original/cadence-map/fonts'
WEIGHTS = [('400', 'font-2.ttf'), ('500', 'font-3.ttf'), ('600', 'font-4.ttf'), ('700 900', 'font-5.ttf')]
CSS = (ROOT / 'tools/theme/skin.css').read_text(encoding='utf-8')
OLD_CANVAS = 'var F=\'"Arial Narrow","Liberation Sans Narrow","Nimbus Sans Narrow",Arial,sans-serif\';'
NEW_CANVAS = 'var F=\'"MRG Sans",Roboto,Arial,sans-serif\';'


NOSCRIPT = ('<!--mrg3n--><noscript><p class="mrg-noscript">ManicRulesGuitar needs JavaScript to draw the fretboard, play sound and '
            'save your work. Turn JavaScript on for this site and reload the page.</p></noscript><!--/mrg3n-->')


def faces(src):
    return ''.join(f'@font-face{{font-family:"MRG Sans";font-weight:{w};font-display:swap;src:url({src(f)}) format("truetype")}}\n'
                   for w, f in WEIGHTS)


def main():
    inline = faces(lambda f: 'data:font/ttf;base64,' + base64.b64encode((FONTS / f).read_bytes()).decode()) + CSS
    (ROOT / 'original/v2.css').write_text(faces(lambda f: f'cadence-map/fonts/{f}') + CSS, encoding='utf-8')
    files = subprocess.check_output(['git', 'ls-files', '*.html'], cwd=ROOT, text=True).splitlines()
    done = 0
    for name in files:
        if name.startswith(('downloads/', 'original/tests/', 'theta/')):
            continue
        path = ROOT / name
        html = path.read_bytes().decode('utf-8', 'surrogateescape')
        new = html.replace(OLD_CANVAS, NEW_CANVAS)
        new = re.sub(r'\n?<!--mrg2-->.*?<!--/mrg2-->', '', new, flags=re.S)
        new = re.sub(r'\n?<!--mrg3-->.*?<!--/mrg3-->', '', new, flags=re.S)
        new = re.sub(r'<!--mrg3n-->.*?<!--/mrg3n-->', '', new, flags=re.S)
        if 'http-equiv="refresh"' not in new[:1500]:
            if name != 'beta/index.html':
                href = os.path.relpath(ROOT / 'original/v2.css', path.parent).replace(os.sep, '/')
                block = f'<!--mrg2--><link rel="stylesheet" href="{href}"><!--/mrg2-->'
            else:
                block = f'<!--mrg2--><style id="mrg2">\n{inline}</style><!--/mrg2-->'
            # The first </head> that is followed by <body is the page's own (scripts also contain the text).
            if name == 'beta/index.html':
                theme = ROOT / 'tools/theme'
                extra = ''.join(p.read_text(encoding='utf-8') for p in [theme / 'show-all.css', *sorted(theme.glob('sec*.css'))])
                scripts = ''.join(p.read_text(encoding='utf-8') for p in sorted(theme.glob('sec*.js')))
                block = block.replace('<!--/mrg2-->', f'<style id="mrg-sections">\n{extra}</style><script id="mrg-sections-js">\n{scripts}</script><!--/mrg2-->')
            if name != 'beta/index.html':
                rel = lambda f: os.path.relpath(ROOT / f, path.parent).replace(os.sep, '/').replace(' ', '%20')
                block += ('\n<!--mrg3-->'
                          + ''.join(f'<link rel="preload" as="font" type="font/ttf" crossorigin href="{rel("original/cadence-map/fonts/" + f)}">' for f in ('font-2.ttf', 'font-5.ttf'))
                          + f'<link rel="stylesheet" href="{rel("original/finish.css")}"><script src="{rel("original/finish.js")}" defer></script><!--/mrg3-->')
            m = re.search(r'</head>(?=\s*<body)', new)
            if m:
                new = new[:m.start()] + '\n' + block + new[m.start():]
                if name.startswith('original/'):
                    b = re.compile(r'<body[^>]*>').search(new, m.start())
                    if b:
                        new = new[:b.end()] + NOSCRIPT + new[b.end():]
        if new != html:
            path.write_bytes(new.encode('utf-8', 'surrogateescape'))
            done += 1
    print('pages updated:', done)


if __name__ == '__main__':
    main()
