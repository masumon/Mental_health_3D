"""One picture a story: every still of it in a grid, in test-results/contact, so a whole story is seen at a glance.

  python tools/review/contact.py .
"""
import json, sys, glob, os
from PIL import Image, ImageDraw
root = sys.argv[1]; out = os.path.join(root, 'test-results', 'contact')
os.makedirs(out, exist_ok=True)
for f in sorted(glob.glob(os.path.join(root, 'src/content/lessons/*.json'))):
    l = json.load(open(f, encoding='utf8'))
    pics = [p for s in l['scenes'] for g in s['segments'] if os.path.exists(p := os.path.join(root, 'public/fallback', g['id'] + '.webp'))]
    if not pics: print('none', l['id']); continue
    S, cols = 200, 8; rows = (len(pics) + cols - 1) // cols
    sheet = Image.new('RGB', (cols * S, rows * (S + 16)), '#14232b'); d = ImageDraw.Draw(sheet)
    for i, p in enumerate(pics):
        im = Image.open(p).convert('RGB'); im.thumbnail((S, S)); x, y = (i % cols) * S, (i // cols) * (S + 16)
        sheet.paste(im, (x, y)); d.text((x + 3, y + S + 2), os.path.basename(p)[:-5], fill='#f2f4ec')
    sheet.save(os.path.join(out, l['id'] + '.jpg'), quality=72)
print('done', len(glob.glob(os.path.join(out, '*.jpg'))))
