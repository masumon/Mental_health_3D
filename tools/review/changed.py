"""Which still pictures changed: compares public/fallback with a saved copy and lists the ones that differ.

  python tools/review/changed.py <saved copy folder> [threshold]

A picture counts as changed when more than `threshold` (default 0.2) per cent of its pixels moved by more than 24
levels: small noise from the GPU is not counted. Writes the list to test-results/changed.txt and prints one line.
"""
import os, sys
from PIL import Image, ImageChops

old, limit = sys.argv[1], float(sys.argv[2]) if len(sys.argv) > 2 else 0.2
root = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
new = os.path.join(root, 'public', 'fallback')
changed = []
for name in sorted(os.listdir(new)):
    a, b = os.path.join(old, name), os.path.join(new, name)
    if not name.endswith('.webp') or not os.path.exists(a):
        continue
    x, y = Image.open(a).convert('L'), Image.open(b).convert('L')
    if x.size != y.size:
        changed.append((name, 100.0)); continue
    d = ImageChops.difference(x, y).point(lambda v: 255 if v > 24 else 0)
    share = 100 * d.histogram()[255] / (x.size[0] * x.size[1])
    if share > limit:
        changed.append((name, round(share, 2)))
out = os.path.join(root, 'test-results', 'changed.txt')
os.makedirs(os.path.dirname(out), exist_ok=True)
with open(out, 'w', encoding='utf8') as f:
    f.write('\n'.join(f'{n}\t{s}' for n, s in sorted(changed, key=lambda c: -c[1])))
print(f'{len(changed)} changed of {len(os.listdir(new))}; list in test-results/changed.txt')
