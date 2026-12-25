// Every Bengali word the app shows or says, in one list, with a mark where the language may be wrong.
//   node tools/language.mjs                 how many lines and marks in each part
//   node tools/language.mjs pages           the marked lines of one part: pages, help, body, inside, topics, near, native, or a story's id
//   node tools/language.mjs pages --all     every line of it, to be read aloud
// A mark is a doubt, not a verdict, and no mark is no praise: whether a sentence is good Bangladeshi Bengali, only a reader can say.
// What stays on purpose stands in tools/language-ok.json with its reason. Rules: docs/plan.md, "ভাষা".
import { readFileSync, readdirSync } from 'node:fs';
import { pathToFileURL } from 'node:url';

const BN = /[\u0985-\u09b9\u09dc-\u09df]/;
const word = (list) => new RegExp(`(?<![\\p{L}\\p{M}])(?:${list})(?![\\p{L}\\p{M}])`, 'u');
/** Everyday forms take endings: "পাঠের", "স্তরগুলো". */
const stem = (list) => new RegExp(`(?<![\\p{L}\\p{M}])(?:${list})(?:টি|টা|ে|ের|র|গুলো|গুলোর|টির|টার|তে|কে)?(?![\\p{L}\\p{M}])`, 'u');

const LONG = 16; // words in one sentence
const APNI = word('আপনি|আপনার|আপনাকে|আপনারা|আপনাদের');
const TUMI = word('তুমি|তোমার|তোমাকে|তোমরা|তোমাদের');
const TUI = word('তুই|তোর|তোকে|তোরা|তোদের');
/** [name of the mark, what it looks for, what to write instead] */
const MARKS = [
  ['এখানকার শব্দ নয়', stem('জল|স্নান|দিদা|মাসি|পিসি|কাকিমা|নুন|বৌদি|আমন্ত্রিত'), 'পানি, গোসল, নানি, খালা, ফুফু, লবণ, ভাবি'],
  [
    'অনুবাদের গন্ধ',
    /প্রদান কর|মনোযোগ দিন|মনোনিবেশ|নিশ্চিত করুন|সক্ষম হ|এর মাধ্যমে|যার ফলে|পরিলক্ষিত|সম্মুখীন|অনুভূত হয়|সম্পাদন|ব্যবহার করে (?:থাকে|থাকেন)|দ্বারা|এর দরুন|হিসেবে কাজ করে|গ্রহণ করুন|অনুগ্রহ করে/u,
    'আগে ক্রিয়া ঠিক, মুখের কথা',
  ],
  [
    'সাধু বা কঠিন',
    word('এবং|অথবা|কিংবা|অতএব|যদিও|নিমিত্ত|পুনরায়|সহিত|অবলম্বন|প্রতীয়মান|উক্ত|অত্যন্ত|বিদ্যমান|নির্বাচন'),
    'আর, বা, তাই, আবার, খুব, আছে, বাছা',
  ],
  ['এক জিনিসের দুই নাম', stem('পাঠ|বার্তা|সাবটাইটেল|সাবটাইটেলসহ|মডিউল|লেসন'), 'গল্প, ভেতরে, খবর, কথার লেখা'],
  ['এক শব্দের দুই বানান', stem('প্রেসার|ভীতু|কীসে|কীসের|মীম|লাবণী'), 'প্রেশার, ভিতু, কিসে, কিসের, মিম, লাবনী'],
  // A name keeps its own figures: 3D, CC BY 4.0.
  // In the anatomy a layer of skin or gland is a layer. On a page it is a hard word for "further in".
  [
    'পাতায় কঠিন শব্দ',
    { test: (t, where) => where.startsWith('src/ui') && stem('স্তর|দৃশ্য|3D মান|পরীক্ষামূলক|নিয়ন্ত্রণ').test(t) },
    'ভেতরে, ছবি বা ধাপ',
  ],
  ['ইংরেজি সংখ্যা', { test: (t) => /[0-9]/.test(t.replace(/3D|%1\$s|[A-Za-z][A-Za-z .]*[0-9][0-9. ]*/g, '')) }, 'বাংলা অঙ্ক'],
  ['চিহ্ন', /"|\.\.\.|\|| [।,?!]|।।|!!|,,|\p{M}ঃ /u, '“ ”, …, দাঁড়ির আগে ফাঁক নয়'],
  [
    'শিরোনামে বা বোতামে দাঁড়ি',
    { test: (t, _, kind) => kind === 'title' && /[^।]।$/.test(t.trim()) && !/[।?!].*।$/.test(t.trim()) },
    'শিরোনাম আর বোতামে দাঁড়ি নয়',
  ],
  [
    'দাঁড়ি নেই',
    { test: (t, _, kind) => kind === 'line' && t.trim().split(/\s+/).length > 4 && !/[।?!:…”)]$/.test(t.trim()) },
    'পুরো বাক্যে দাঁড়ি',
  ],
  ['সময়ের ফরম্যাট', /[০-৯]\s*(?:মি\.|সে\.|ঘ\.|min|sec)/u, '৫ মিনিট'],
  ['মেশানো সম্বোধন', { test: (t) => [APNI, TUMI, TUI].filter((r) => r.test(t)).length > 1 }, 'এক বাক্যে এক সম্বোধন'],
  [
    'বানান',
    word('কারো|কারোর|আরো|কোন কিছু|এখনো ও|যেকোন|কোনভাবে|সবসময়|ঔষধ|ধরণ|ধরণের|কাউন্সিলর|মস্তিস্ক|রঙ|ব্যাথা|দূর্বল|ভিতরে|ভিতর|উপরে|উপর|নীচে|নীচ'),
    'কারও, আরও, যেকোনো, সব সময়, ওষুধ, ধরন, কাউন্সেলর, রং, ব্যথা, ভেতরে, ওপরে, নিচে',
  ],
];

const ok = JSON.parse(readFileSync('tools/language-ok.json', 'utf8')).lines;
const used = new Set();
export function marks(text, where = '', kind = '') {
  const plain = text
    .replace(/\$\{[^}]*\}/g, 'ক')
    .replace(/\$\{.*/, '')
    .replace(/https?:\S+|#\/\S+/g, '');
  const out = MARKS.filter(([, look]) => look.test(plain, where, kind)).map(([name]) => name);
  for (const s of plain.split(/[।?!]+/)) {
    const n = s.trim().split(/\s+/).length;
    if (n > LONG) out.push(`লম্বা (${n} শব্দ)`);
  }
  const why = ok.find((o) => text.includes(o.has));
  if (why && out.length) {
    used.add(why.has);
    return [];
  }
  return out;
}

/* ---- where the words are ---- */
/** The words in a page's code: what stands in quotes first, then what stands between tags. Comments are blanked so that line numbers hold. */
function fromCode(file) {
  const blank = (m) => m.replace(/[^\n]/g, ' ');
  let code = readFileSync(file, 'utf8')
    .replace(/\/\*[\s\S]*?\*\//g, blank)
    .replace(/(^|[\s;,{(])\/\/[^\n]*/g, blank);
  const rows = [];
  const take = (at, text, kind) => {
    // The table of like letters in pick.ts is no sentence.
    if (BN.test(text) && !/: ,|const /.test(text.replace(/\s+/g, ' ')))
      rows.push([at + text.search(/\S/), text.replace(/\s+/g, ' ').trim(), kind]);
  };
  code = code.replace(/'((?:[^'\\\n]|\\.)*)'|"([^"\n]*)"|`((?:[^`\\]|\\.)*)`/g, (m, a, b, c, at) => {
    const text = a ?? b ?? c;
    if (!BN.test(text)) return m;
    // Quotes inside running words are the reader's, not the program's.
    if (b !== undefined && !/[=(,:?[{]\s*$/.test(code.slice(Math.max(0, at - 20), at))) return m;
    take(at + 1, text);
    return blank(m);
  });
  // Only words that fill their tag alone: `<h2>…</h2>` is a title, `<p>…</p>` a line to read.
  for (const m of code.matchAll(/[^<>{}]+/g)) {
    const open = /<(\w+)[^<>]*>$/.exec(code.slice(Math.max(0, m.index - 300), m.index))?.[1];
    const alone = open && code.startsWith(`</${open}>`, m.index + m[0].length);
    take(m.index, m[0], !alone ? '' : /^(h[1-3]|button|summary|legend|label)$/.test(open) ? 'title' : open === 'p' ? 'line' : '');
  }
  const line = (at) => readFileSync(file, 'utf8').slice(0, at).split('\n').length;
  return rows.sort((a, b) => a[0] - b[0]).map(([at, text, kind]) => ({ where: `${file}:${line(at)}`, text, kind }));
}
function fromJson(file, skip = /^(note|evidence|words|source|sources|licence)$/) {
  const lines = readFileSync(file, 'utf8').split('\n');
  const rows = [];
  let from = 0;
  const walk = (v, key) => {
    if (typeof v === 'string') {
      if (!BN.test(v)) return;
      const q = JSON.stringify(v);
      let i = lines.findIndex((l, n) => n >= from && l.includes(q));
      if (i < 0) i = lines.findIndex((l) => l.includes(q));
      else from = i;
      rows.push({ where: `${file}:${i + 1}`, text: v, kind: /^(title|name|label|button)$/.test(key) ? 'title' : '' });
    } else if (v && typeof v === 'object') for (const [k, x] of Object.entries(v)) if (!skip.test(k)) walk(x, k);
  };
  walk(JSON.parse(lines.join('\n')));
  return rows;
}
async function fromStory(id) {
  const file = `tools/content/${id}.source.mjs`;
  const { default: s } = await import(pathToFileURL(file).href);
  const code = readFileSync(file, 'utf8').split('\n');
  const rows = [];
  const walk = (v) => {
    if (typeof v === 'string') {
      if (BN.test(v)) rows.push({ where: `${file}:${code.findIndex((l) => l.includes(v)) + 1}`, text: v });
    } else if (v && typeof v === 'object')
      for (const [k, x] of Object.entries(v)) if (!/^(ev|evidence|en|stage|icon|revisions)$/.test(k)) walk(x);
  };
  walk(s);
  return rows;
}

const ui = readdirSync('src/ui')
  .filter((f) => /\.tsx?$/.test(f))
  .map((f) => `src/ui/${f}`);
const json = (...names) => names.flatMap((n) => fromJson(`src/content/${n}.json`));
const PARTS = {
  pages: () => [...ui, 'src/content/bodyLayers.ts'].flatMap(fromCode),
  help: () => [...json('help', 'calm', 'practice', 'family'), ...fromJson('src/config/emergency.json')],
  topics: () => json('topics', 'near'),
  body: () => json('anatomy', 'body', 'body-scenes'),
  inside: () => json('inside', 'problems'),
  native: () =>
    ['index.html', 'android/app/src/main/res/values/strings.xml'].flatMap(fromCode).concat(fromJson('public/manifest.webmanifest')),
};
const STORIES = readdirSync('tools/content')
  .filter((f) => f.endsWith('.source.mjs'))
  .map((f) => f.replace('.source.mjs', ''));

const [part, ...rest] = process.argv.slice(2).filter((a) => a !== '--all');
const all = process.argv.includes('--all');
const get = (p) =>
  PARTS[p]
    ? PARTS[p]()
    : STORIES.includes(p)
      ? fromStory(p)
      : Promise.reject(new Error(`${p}: ${Object.keys(PARTS).join(', ')}, or a story's id`));
if (part) {
  let found = 0;
  const kinds = new Set();
  for (const p of [part, ...rest]) {
    let last = '';
    for (const { where, text, kind } of await get(p)) {
      const m = marks(text, where, kind);
      if (m.length) found++;
      for (const x of m) kinds.add(x.replace(/ \(.*/, ''));
      if (!all && !m.length) continue;
      const [file, line] = where.split(/:(?=\d+$)/);
      if (file !== last) console.log(`\n${(last = file)}`);
      console.log(`${line}\t${text}${m.length ? `   ◄ ${m.join(' · ')}` : ''}`);
    }
  }
  console.log(
    `\n${MARKS.filter(([name]) => kinds.has(name))
      .map(([name, , say]) => `${name}: ${say}`)
      .join('\n')}\n\n${found} marked`,
  );
  // The unit tests hold the pages to none.
  if (found && !all) process.exitCode = 1;
} else {
  const sum = {};
  let stories = [0, 0];
  for (const p of [...Object.keys(PARTS), ...STORIES]) {
    const rows = await get(p);
    const n = rows.filter((r) => {
      const m = marks(r.text, r.where, r.kind);
      for (const x of m) sum[x.replace(/ \(.*/, '')] = (sum[x.replace(/ \(.*/, '')] ?? 0) + 1;
      return m.length;
    }).length;
    if (!PARTS[p]) stories = [stories[0] + rows.length, stories[1] + n];
    console.log(`${p.padEnd(20)} ${String(rows.length).padStart(5)} lines ${String(n).padStart(4)} marked`);
  }
  console.log(`\nstories: ${stories[0]} lines, ${stories[1]} marked`);
  for (const [k, n] of Object.entries(sum).sort((a, b) => b[1] - a[1])) console.log(`${String(n).padStart(5)}  ${k}`);
  for (const o of ok) if (!used.has(o.has)) console.log(`tools/language-ok.json: "${o.has}" is no longer needed`);
}
