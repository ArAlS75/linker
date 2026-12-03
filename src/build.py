"""Builds ../app.js from the template app.src.js and intro.js.

Engine, colour functions, the brand palette picker and the logo paths are cut from
Gradient Studio's app.js and pasted in at the /*@...@*/ markers.

Usage:  python3 src/build.py path/to/gradient-studio/app.js
"""
import re, sys, pathlib

here = pathlib.Path(__file__).resolve().parent
if len(sys.argv) < 2:
    sys.exit('usage: python3 src/build.py path/to/gradient-studio/app.js')
src = pathlib.Path(sys.argv[1]).read_text(encoding='utf-8').split('\n')

def between(start, end):
    i = next(k for k, l in enumerate(src) if l.startswith(start))
    j = next(k for k, l in enumerate(src) if k > i and l.startswith(end))
    return '\n'.join(src[i:j]).rstrip()

engine = between('const vertex=', 'function oklch')
color = between('function oklch', 'let renderer')
picker = between('function shades(h)', '/* ---------- colour presets')
m = re.search(r'const INTRO_A=(\[.*?\]);', '\n'.join(src), re.S)
logo = 'const LOGO_D=' + m.group(1) + ';'

t = (here / 'app.src.js').read_text(encoding='utf-8')
intro = (here / 'intro.js').read_text(encoding='utf-8')
for k, v in [('/*@INTRO@*/', intro), ('/*@LOGO@*/', logo), ('/*@ENGINE@*/', engine),
             ('/*@COLOR@*/', color), ('/*@PICKER@*/', picker)]:
    assert t.count(k) == 1, k
    t = t.replace(k, v)
(here.parent / 'app.js').write_text(t, encoding='utf-8')
print('app.js:', len(t), 'chars')
