#!/usr/bin/env python3
# chiromantia.html este copia pentru descărcare a aplicației: identică cu index.html. Cheia de cache din sw.js (sufixul .u…)
# este sha256 peste ambele pagini, deci se schimbă când se schimbă oricare dintre ele.
# Rulează după orice modificare a index.html (și după uneltele hubului, care calculează cheia doar din index.html):
#   python3 tools/sync-copie.py [director]           # copiază index.html peste chiromantia.html și rescrie cheia
#   python3 tools/sync-copie.py [director] --check   # nu scrie nimic; iese cu 1 dacă ceva nu e la zi
import os, re, sys, hashlib
COPIE = 'chiromantia.html'
args = [a for a in sys.argv[1:] if a != '--check']
d = args[0] if args else os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
rb = lambda n: open(os.path.join(d, n), 'rb').read()
page = rb('index.html')
key = hashlib.sha256(page + page).hexdigest()[:8]  # index.html + copia (identice)
sw, gasit = re.subn(r'^(.*\b\w+\s*=\s*[^\n]*?)\.u[0-9a-f]*(["\'])', lambda m: m.group(1) + '.u' + key + m.group(2),
                    rb('sw.js').decode(), count=1, flags=re.M)
if not gasit:
    sys.exit('sw.js: nu găsesc cheia de cache „….u…”')
new = {COPIE: page, 'sw.js': sw.encode()}
if '--check' in sys.argv:
    stale = [n for n, b in new.items() if not os.path.exists(os.path.join(d, n)) or rb(n) != b]
    print('de refăcut (python3 tools/sync-copie.py): ' + ', '.join(stale) if stale else COPIE + ' și sw.js sunt la zi')
    sys.exit(1 if stale else 0)
for n, b in new.items():
    open(os.path.join(d, n), 'wb').write(b)
print(COPIE, '= index.html · cache .u' + key)
