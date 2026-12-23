"""Writes the clinical review file from the app's own content, so the reviewer reads exactly what people hear.

  python3 -m pip install python-docx pillow
  python3 tools/review/build.py docs/review/clinical-review.docx
"""
import io, json, sys
from pathlib import Path
from docx import Document
from docx.enum.section import WD_ORIENT
from docx.enum.table import WD_TABLE_ALIGNMENT
from docx.oxml import OxmlElement
from docx.oxml.ns import qn
from docx.shared import Mm, Pt, RGBColor
from PIL import Image

ROOT = Path(__file__).resolve().parents[2]
C = ROOT / 'src/content'
load = lambda p: json.loads((ROOT / p).read_text('utf8'))
evidence = {s['id']: s for s in load('src/content/evidence.json')['sources']}
order = list(evidence)
FONT, INK, SOFT = 'Noto Sans Bengali', RGBColor(0x1f, 0x2d, 0x33), RGBColor(0x5b, 0x6b, 0x70)
DIGITS = str.maketrans('0123456789', '০১২৩৪৫৬৭৮৯')
bn = lambda v: str(v).translate(DIGITS)
VOICE = {None: 'বর্ণনা', 'inner': 'মনের কথা', 'other': 'সংলাপ', 'companion': 'পাশের মানুষ'}
WHO = {
    'panic-inside': {'mate': 'তানভীর', 'near': 'তানভীর', 'hero': 'রাকিব', 'doctor': 'ডাক্তার', 'beside': 'দোকানের চাচা'},
    'tension': {'near': 'শিউলি', 'by': 'করিম', 'hero': 'রহিমা', 'doctor': 'ডাক্তার', 'guard': 'পাহারাদার'},
    'unreality': {'hero': 'নাবিলা', 'near': 'তিথি', 'friend': 'শিউলি', 'doctor': 'ডাক্তার'},
    'nightmares': {'hero': 'তুলি', 'near': 'মিতু', 'by': 'খালা', 'doctor': 'ডাক্তার'},
    'before-marriage': {'hero': 'তানিয়া', 'near': 'তানিয়ার মা', 'mate': 'আরিফ', 'dress': 'আরিফ', 'aunt': 'খালা', 'doctor': 'ডাক্তার'},
    'sleep-paralysis': {'hero': 'সোহেল', 'near': 'ময়না', 'by': 'দাদি', 'doctor': 'ডাক্তার'},
}
used: set[str] = set()
lines = flagged = 0

doc = Document()
sec = doc.sections[0]
sec.orientation, sec.page_width, sec.page_height = WD_ORIENT.LANDSCAPE, Mm(297), Mm(210)
sec.left_margin = sec.right_margin = Mm(14)
sec.top_margin = sec.bottom_margin = Mm(13)

def font(style, size, bold=False, color=INK):
    s = doc.styles[style]
    s.font.name, s.font.size, s.font.bold, s.font.color.rgb = FONT, Pt(size), bold, color
    r = s.element.get_or_add_rPr()
    f = r.find(qn('w:rFonts'))
    f = f if f is not None else r.insert(0, OxmlElement('w:rFonts')) or r.find(qn('w:rFonts'))
    for k in ('ascii', 'hAnsi', 'cs', 'eastAsia'): f.set(qn(f'w:{k}'), FONT)
    for k in ('asciiTheme', 'hAnsiTheme', 'cstheme', 'eastAsiaTheme'): f.attrib.pop(qn(f'w:{k}'), None)
    z = OxmlElement('w:szCs'); z.set(qn('w:val'), str(int(size * 2))); r.append(z)   # Bengali is a complex script
    if bold: r.append(OxmlElement('w:bCs'))
font('Normal', 10); font('Title', 22, True); font('Heading 1', 16, True); font('Heading 2', 12.5, True)
for st, before in (('Normal', 0), ('Heading 1', 10), ('Heading 2', 10)):
    doc.styles[st].paragraph_format.space_before, doc.styles[st].paragraph_format.space_after = Pt(before), Pt(3)
    doc.styles[st].paragraph_format.line_spacing = 1.25   # room for vowel signs above the line

def para(where, text, soft=False, bold=False, size=None):
    p = where.add_paragraph() if not (hasattr(where, 'paragraphs') and len(where.paragraphs) == 1 and not where.paragraphs[0].runs and hasattr(where, '_tc')) else where.paragraphs[0]
    r = p.add_run(text); r.bold = bold
    if bold: r._r.get_or_add_rPr().append(OxmlElement('w:bCs'))
    if soft: r.font.color.rgb = SOFT
    if size:
        r.font.size = Pt(size); z = OxmlElement('w:szCs'); z.set(qn('w:val'), str(int(size * 2))); r._r.get_or_add_rPr().append(z)
    return p

def shade(cell, hex_):
    s = OxmlElement('w:shd'); s.set(qn('w:val'), 'clear'); s.set(qn('w:fill'), hex_); cell._tc.get_or_add_tcPr().append(s)

def table(widths, heads):
    t = doc.add_table(rows=1, cols=len(widths)); t.style = 'Table Grid'; t.autofit = False; t.alignment = WD_TABLE_ALIGNMENT.CENTER
    for c, w, h in zip(t.rows[0].cells, widths, heads): c.width = Mm(w); para(c, h, bold=True, size=9); shade(c, 'E4EEEA')
    r = OxmlElement('w:tblHeader'); r.set(qn('w:val'), 'true'); t.rows[0]._tr.get_or_add_trPr().append(r)
    for g, w in zip(t._tbl.tblGrid.findall(qn('w:gridCol')), widths): g.set(qn('w:w'), str(int(w * 56.7)))
    m = OxmlElement('w:tblCellMar')
    for side, v in (('top', 70), ('left', 90), ('bottom', 50), ('right', 90)):
        e = OxmlElement(f'w:{side}'); e.set(qn('w:w'), str(v)); e.set(qn('w:type'), 'dxa'); m.append(e)
    t._tbl.tblPr.append(m)
    return t

def row(t):
    r = t.add_row(); k = OxmlElement('w:cantSplit'); r._tr.get_or_add_trPr().append(k)
    for c, w in zip(r.cells, WIDTHS[id(t)]): c.width = Mm(w)
    return r.cells
WIDTHS: dict[int, list[int]] = {}
def grid(widths, heads):
    t = table(widths, heads); WIDTHS[id(t)] = widths; keep.append(t); return t
keep: list = []   # keeps each table alive, so its id stays its own

def picture(cell, still):
    f = ROOT / f'public/fallback/{still}.webp'
    if not f.exists(): return
    im = Image.open(f).convert('RGB'); im.thumbnail((420, 420)); b = io.BytesIO(); im.save(b, 'JPEG', quality=80); b.seek(0)
    cell.paragraphs[0].add_run().add_picture(b, width=Mm(36))

def refs(cell, ids):
    global flagged
    if not ids: para(cell, 'সূত্র নেই। গল্পের কথা বা পরামর্শ, আপনার বিচার দরকার।', size=8); shade(cell, 'FFF3D6'); flagged += 1; return
    used.update(ids); para(cell, ', '.join(f'[{bn(order.index(i) + 1)}] {evidence[i]["org"]}' for i in ids), soft=True, size=8)

def verdict(cell): para(cell, '☐ ঠিক আছে   ☐ বদলাতে হবে   ☐ বাদ', size=9); para(cell, 'মন্তব্য:', soft=True, size=8); cell.add_paragraph()

def says(t, id_, text, ids, who='', still=None):
    global lines
    lines += 1
    c = row(t)
    if still: picture(c[0], still)
    para(c[1], text, size=11); para(c[1], f'{id_}{", " + who if who else ""}', soft=True, size=8)
    refs(c[2], ids); verdict(c[3])

HEADS = ['দৃশ্য', 'যা শোনা যায়', 'সূত্র', 'আপনার মতামত']
COLS = [40, 112, 47, 68]

def lesson(name):
    d = load(f'src/content/lessons/{name}.json')
    doc.add_page_break()
    doc.add_heading(f'{d["title"]}: {d["subtitle"]}', 1)
    para(doc, f'কার জন্য: {d["audience"]}। সময়: প্রায় {bn(round(d["duration"] / 60))} মিনিট। সংস্করণ {bn(d["version"])}। অবস্থা: REVIEW REQUIRED।')
    para(doc, f'শুরুর কথা: {d["contentNote"]}'); para(doc, f'সীমা: {d["disclaimer"]}')
    for n, s in enumerate(d['scenes'], 1):
        doc.add_heading(f'{bn(n)}. {s["title"]}', 2)
        t = grid(COLS, HEADS)
        for g in s['segments']:
            who = VOICE[g.get('voice')]
            if g.get('who') in WHO.get(name, {}): who += f', {WHO[name][g["who"]]}'
            says(t, g['id'], g['text'], g['evidence'], who, g['id'])
        if s.get('note'): says(t, f'{s["id"]}-note', s['note'], [], 'পর্দার ছোট লেখা')
        i = s.get('interaction')
        if i:
            says(t, f'{s["id"]}-ask', i['prompt'], [], 'ছোঁয়ার কাজ')
            for k, o in enumerate(i.get('options', []), 1):
                fit = {True: ' (ভালো উত্তর)', False: ' (কষ্ট বাড়ায়)'}.get(o.get('fits'), '')
                says(t, f'{s["id"]}-reply-{k}', f'"{o["text"]}"{fit}\nউত্তরে: {o["reply"]}', o.get('evidence', []), 'বেছে নিলে')
            for k in ('success', 'done'):
                if i.get(k): says(t, f'{s["id"]}-done', i[k], [], 'শেষ হলে')
    doc.add_heading('শেষের পাতা', 2)
    t = grid(COLS, HEADS)
    for k, x in enumerate(d['summary'], 1): says(t, f'{name}-sum-{k}', x['text'], x.get('evidence', []), 'মনে রাখার কথা', x.get('still'))
    for q in d['checks']:
        opts = '\n'.join(f'{"✓" if k == q["answer"] else "·"} {o}' for k, o in enumerate(q['options']))
        says(t, f'{name}-{q["id"]}', f'{q["question"]}\n{opts}\n{q["explain"]}', q['evidence'], 'কতটা বুঝলাম')
    for k in d['keyTerms']: says(t, f'{name}-{k["en"]}', f'{k["term"]} ({k["en"]}): {k["meaning"]}', k['evidence'], 'শব্দের মানে')

# ---------- first page
doc.add_heading('মন ও মস্তিষ্ক 3D: বিশেষজ্ঞের পর্যালোচনা', 0)
para(doc, 'এই app এখনো প্রকাশ করা হয়নি। কোনো বিশেষজ্ঞ এর কথা বা দৃশ্য দেখেননি। আপনার মতামত আর তারপর মালিকের অনুমতি ছাড়া এটি মানুষের হাতে যাবে না।', bold=True)
para(doc, 'app কী করে: বাংলাদেশের মানুষকে 3D দৃশ্য আর বাংলা কণ্ঠে মনের কষ্ট বুঝতে সাহায্য করে। রোগ নির্ণয় করে না, চিকিৎসা দেয় না, সারিয়ে তোলার কথা বলে না।')
para(doc, 'কীভাবে দেখবেন')
for x in ('আগে app বা ওয়েবের পাতায় রাকিব, রহিমা, নাবিলা আর সোহেলের গল্প একবার করে দেখুন, তারপর এই ফাইল।', 'প্রতিটি কথার পাশে একটা ঘর আছে। ঠিক থাকলে টিক দিন। বদলাতে হলে আপনার ভাষায় লিখুন।', 'হলুদ ঘর মানে কথাটার পেছনে সূত্র নেই। সেগুলো আগে দেখুন।', 'রাকিব, তানভীর, মিতু, খালা, চাচা, রহিমা, শিউলি, করিম, নাবিলা, তিথি, তানিয়া ও আরিফ বানানো চরিত্র। কোনো আসল মানুষের কথা এখানে নেই।'):
    doc.add_paragraph(style='List Bullet').add_run(x)
summary = para(doc, ''); doc.add_heading('আগে এই প্রশ্নগুলো', 1)
qs = json.loads((Path(__file__).parent / 'questions.json').read_text('utf8'))
t = grid([14, 125, 48, 80], ['', 'প্রশ্ন', 'কোথায়', 'আপনার উত্তর'])
for q in qs:
    c = row(t); para(c[0], bn(q['id'][1:]), bold=True); para(c[1], q['ask']); para(c[2], q['where'], soft=True, size=8); c[3].add_paragraph(); c[3].add_paragraph()

lesson('panic-inside')
lesson('tension')
lesson('unreality')
lesson('sleep-paralysis')
lesson('nightmares')
lesson('before-marriage')

# ---------- shared pages
doc.add_page_break(); doc.add_heading('সব পাঠের সঙ্গে থাকা পাতা', 1)
doc.add_heading('শান্ত হওয়ার পাতা', 2); t = grid(COLS, HEADS)
for s in load('src/content/calm.json')['steps']: says(t, s['id'], f'{s["text"]}\n{s["more"]}', s['evidence'], '')
says(t, 'calm-dizzy', 'মাথা ঘুরলে থামুন, স্বাভাবিক শ্বাস নিন।', ['meuret-ritz-2010'], 'শ্বাসের সময় পর্দায়')
doc.add_heading('কোথায় কষ্ট?', 2); t = grid(COLS, HEADS)
body = load('src/content/body.json')
for s in body['spots']:
    for k, x in enumerate(s['lines'], 1): says(t, f'where-{s["id"]}-{k}', x, s['evidence'], s['name'], s['still'] if k == 1 else None)
doc.add_heading('সাহায্যের পাতা', 2); t = grid(COLS, HEADS)
h, em = load('src/content/help.json'), load('src/config/emergency.json')
for name, d in h['doors'].items():
    for k, x in enumerate(d['lines'], 1): says(t, f'help-{name}-{k}', x, d['evidence'], d.get('ask', d['title']))
    if d.get('list'): says(t, f'help-{name}-list', d['list']['title'] + '\n' + '\n'.join('· ' + x for x in d['list'].get('items', em['dangerSigns']['items'])) + ('\n' + d['list']['end'] if d['list'].get('end') else ''), em['dangerSigns']['evidence'] if name == 'danger' else [], 'তালিকা')
for x in [em['emergency'], *em['helplines']]: says(t, x['dial'], f'{x["name"]}: {x["number"]}\n{x["detail"]} {x.get("note", "")}', [x['evidence']], f'নম্বর, {bn(em["verified"])} তারিখে মেলানো')
for x in em['places']: says(t, 'place', f'{x["name"]}\n{x["detail"]}', [x['evidence']], 'ঠিকানা')

lesson('panic-attack')

# ---------- sources and decision
doc.add_page_break(); doc.add_heading('সূত্রের তালিকা', 1)
t = grid([12, 105, 85, 65], ['', 'সূত্র', 'যা সমর্থন করে', 'সীমাবদ্ধতা'])
for i in order:
    if i not in used: continue
    s = evidence[i]; c = row(t); para(c[0], bn(order.index(i) + 1)); para(c[1], f'{s["org"]}: {s["title"]}{" (" + s["year"] + ")" if s["year"] else ""}', size=9); para(c[1], s['url'], soft=True, size=7.5)
    para(c[2], s['supports'], size=9); para(c[3], s['limits'] or '', size=9)
doc.add_page_break(); doc.add_heading('সিদ্ধান্ত', 1)
para(doc, 'এই অংশ শুধু পর্যালোচক নিজে পূরণ করবেন।', soft=True)
t = grid([70, 197], ['বিষয়', 'পর্যালোচকের লেখা'])
for x in ('রাকিবের গল্প', 'রহিমার গল্প', 'নাবিলার গল্প', 'সোহেলের গল্প', 'আরও গভীরে (প্যানিকের সময় মস্তিষ্ক ও শরীর)', 'শান্ত হওয়ার পাতা, কোথায় কষ্ট?, সাহায্যের পাতা'):
    c = row(t); para(c[0], x, bold=True); para(c[1], '☐ প্রকাশের উপযুক্ত   ☐ লেখা বদলের পর উপযুক্ত   ☐ এখনো উপযুক্ত নয়'); c[1].add_paragraph()
for x in ('সবচেয়ে জরুরি তিনটি বদল', 'নাম ও পেশা', 'যোগ্যতা ও নিবন্ধন', 'স্বার্থের সংঘাত আছে কি না', 'তারিখ', 'স্বাক্ষর'):
    c = row(t); para(c[0], x, bold=True); [c[1].add_paragraph() for _ in range(3 if 'বদল' in x else 1)]
summary.add_run(f'মোট {bn(lines)}টি কথা, {bn(flagged)}টির পেছনে সূত্র নেই, {bn(len(used))}টি সূত্র, আর আগে উত্তর দেওয়ার মতো {bn(len(qs))}টি প্রশ্ন।').bold = True
doc.core_properties.title, doc.core_properties.author = 'মন ও মস্তিষ্ক 3D: বিশেষজ্ঞের পর্যালোচনা', 'মন ও মস্তিষ্ক 3D'
out = Path(sys.argv[1] if len(sys.argv) > 1 else ROOT / 'docs/review/clinical-review.docx'); out.parent.mkdir(parents=True, exist_ok=True); doc.save(out)
print(out, lines, 'lines', flagged, 'without a source', len(used), 'sources')
