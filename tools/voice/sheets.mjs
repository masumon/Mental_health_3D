// Writes who says every line of the app, for the people or the machine that will read it aloud.
//   npm run sheets
// It only reads text files and writes text files:
//   docs/voice/<story>.csv      one list for each story: line id, who speaks, a woman's or a man's voice, how, the words
//   docs/voice/README.md        what is in each list, counted
//   tools/voice/speakers.json   the same choice for make.py
import { mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';

const read = (p) => readFileSync(p, 'utf8'), json = (p) => JSON.parse(read(p));
/** Source text with every indented line joined to the one before, so that a search does not depend on where the formatter breaks a line. */
const source = (p) => read(p).replace(/\n[ \t]+/g, ' ');
const PLACES = 'src/stage/places', LESSONS = 'src/content/lessons', OUT = 'docs/voice';
const URGENT = /৯৯৯|দেরি নয়|দেরি না করে|জরুরি/;

/* ---- the people: a woman, a man, a girl or a boy ---- */
// A child with a body of their own says how tall they are; a teenager as tall as a grown-up (1.55 m) is read in a grown-up's voice.
const sex = Object.fromEntries([...source('tools/people/people.mjs').matchAll(/(\w+): \{ (?:tall: ([\d.]+), )?sex: '(female|male)', age: \{([^}]*)\}/g)]
  .map(([, id, tall, born, age]) => [id, age.includes('child') && !(+tall >= 1.55) ? (born === 'female' ? 'girl' : 'boy') : born === 'female' ? 'woman' : 'man']));
for (const m of source('src/stage/young.ts').matchAll(/(\w+): \{ from: '(\w+)', look: \{ (?:young: \{ size: ([\d.]+))?/g)) {
  const grown = sex[m[2]]; if (!grown) throw new Error(`${m[1]} borrows ${m[2]}, who is not in people.mjs`);
  sex[m[1]] = +(m[3] ?? 1) < 0.9 ? (grown === 'woman' ? 'girl' : 'boy') : grown;
}

/* ---- who stands where: read from the source of each place ---- */
const makers = [...source(`${PLACES}/index.ts`).matchAll(/import \{ (.+?) \} from '\.\/(\w+)'/g)].flatMap((m) => m[1].split(', ').map((id) => [id, m[2]]));
const castOf = {};
for (const [id, file] of makers) {
  let text; try { text = source(`${PLACES}/${file}.ts`); } catch { continue; }
  // A file that makes two places tells them apart by a true or false; what is true comes first in its lists.
  const how = text.match(new RegExp(`export const ${id}\\b[^\\n]*= \\w+\\((true|false)\\)`))?.[1];
  const own = how ? null : text.indexOf(`export const ${id}`), next = own === null ? -1 : text.indexOf('\nexport const ', own + 5);
  const part = own === null || own < 0 ? text : text.slice(own, next < 0 ? undefined : next);
  const lists = part.split(/(?=id: 'hero', who:)/).slice(1), list = lists.length > 1 && how === 'false' ? lists[1] : lists[0] ?? part;
  const named = (q) => { const two = q.match(/\? '(\w+)' : '(\w+)'/); return two ? two[how === 'false' ? 2 : 1] : q.match(/^'(\w+)'/)?.[1]; };
  castOf[id] = Object.fromEntries([...list.matchAll(/id: '(\w+)', who: (.+?), at:/g)].map((m) => [m[1], named(m[2]) ?? named(text.match(new RegExp(`const ${m[2]} = (.+?);`))?.[1] ?? '')]));
}

/** Voices of people who are heard and not seen, or whom two places share. */
const HEARD = {
  'marriage-health': { near: 'woman', aunt: 'woman', friend: 'man', doctor: 'man' },
  'shame-cycle': { mate: 'man', friend: 'man', doctor: 'man' },
  'wife-left-home': { abroad: 'man', para: 'woman' },
  'old-age': { son: 'man' }, 'one-more': { bhai: 'boy' },
};

/* ---- the lines ---- */
const NAME = { woman: 'নারী', man: 'পুরুষ', girl: 'নারী (ছোট মেয়ের কথা, হালকা গলায়)', boy: 'নারী (ছোট ছেলের কথা, হালকা গলায়)' };
const TONE = { guide: 'শান্ত, ধীরে', tender: 'মমতা নিয়ে, ধীরে', calming: 'খুব শান্ত, পরে লম্বা থামা', inner: 'মনের কথা, প্রায় ফিসফিস', steady: 'স্পষ্ট ও স্থির, ভয় নয়', doctor: 'ডাক্তারের স্থির গলা', talk: 'স্বাভাবিক কথা, উষ্ণ', child: 'শিশুর মতো সহজ' };
const problems = [], speakers = { note: 'Made by tools/voice/sheets.mjs from the stories, the places and the people. Do not edit by hand.', sex, hero: {}, lines: {} };

function story(d) {
  const rows = [], casting = d.casting ?? {}, seen = {};
  const at = (place) => ({ ...castOf[place], ...Object.fromEntries(Object.entries(casting[place] ?? {}).filter(([, v]) => v)) });
  for (const s of d.scenes) { const h = at(s.state.stage?.place).hero; if (h) seen[h] = (seen[h] ?? 0) + s.segments.length; }
  const hero = Object.entries(seen).sort((a, b) => b[1] - a[1])[0]?.[0], tells = ['man', 'boy'].includes(sex[hero]) ? 'man' : 'woman';
  if (hero) speakers.hero[d.id] = hero;
  const add = (scene, id, who, voice, tone, text) => rows.push([scene, id, who, NAME[voice], TONE[URGENT.test(text) ? 'steady' : tone], text]);
  for (const s of d.scenes) {
    let place = s.state.stage?.place;
    for (const g of s.segments) {
      place = g.cue?.stage?.place ?? place;
      if (!g.who && g.voice !== 'inner') { add(s.title, g.id, 'যিনি গল্প বলেন', tells, g.voice === 'companion' ? 'tender' : 'guide', g.text); continue; }
      const here = at(place), role = g.who ?? 'hero', person = here[role] ?? (role === 'hero' ? hero : undefined), voice = HEARD[d.id]?.[role] ?? sex[person];
      if (!voice && g.who) { problems.push(`${d.id} ${g.id}: nobody is known as "${role}" in ${place}`); continue; }
      if (person) speakers.lines[g.id] = person;
      else if (voice) speakers.lines[g.id] = voice;
      const child = voice === 'girl' || voice === 'boy';
      add(s.title, g.id, `${role === 'hero' ? 'গল্পের মানুষ' : role}${person ? ` (${person})` : ''}`, voice ?? tells, g.voice === 'inner' ? 'inner' : child ? 'child' : role === 'doctor' ? 'doctor' : g.voice === 'companion' ? 'tender' : 'talk', g.text);
    }
    const t = s.interaction; if (!t) continue;
    const say = (part, text, tone) => text && add(s.title, `${s.id}-${part}`, 'যিনি গল্প বলেন', tells, tone, text);
    say('ask', t.prompt, 'guide'); say('done', t.done ?? t.success, 'tender');
    (t.options ?? []).forEach((o, i) => { if (['recognise', 'say'].includes(t.type)) say(`opt-${i + 1}`, o.text, 'guide'); say(`reply-${i + 1}`, o.reply, 'tender'); });
    (t.spots ?? []).forEach((o, i) => say(`reply-${i + 1}`, o.reply, 'tender'));
  }
  return rows;
}

const one = (scene, id, tone, text) => [scene, id, 'অ্যাপের গলা', NAME.woman, TONE[URGENT.test(text) ? 'steady' : tone], text];
const lists = [];
{
  const calm = json('src/content/calm.json').steps.flatMap((s) => [['a', s.text], ['b', s.more]].filter(([, t]) => t).map(([k, t]) => one('শান্ত হওয়ার ধাপ', `${s.id}-${k}`, 'calming', t)));
  lists.push(['calm', 'শান্ত হওয়ার পাতা ও শ্বাস', [...calm, one('শ্বাস', 'breath-in', 'calming', 'হালকা করে নিন'), one('শ্বাস', 'breath-out', 'calming', 'ধীরে ছাড়ুন')]]);
  const h = json('src/content/help.json');
  lists.push(['help', 'সাহায্যের পাতা', [one('শুরু', h.ask.id, 'calming', h.ask.text), ...Object.entries(h.doors).flatMap(([door, d]) => d.lines.map((t, i) => one(d.title, `help-${door}-${i + 1}`, door === 'danger' ? 'steady' : 'tender', t)))]]);
  const b = json('src/content/body.json');
  lists.push(['body', '"কোথায় কষ্ট?" ও শরীরের অংশ', [one('শুরু', b.ask.id, 'guide', b.ask.text), ...b.spots.flatMap((s) => s.lines.map((t, i) => one(s.name ?? s.title ?? s.id, `where-${s.id}-${i + 1}`, 'guide', t))), ...json('src/content/anatomy.json').parts.map((p) => one('শরীরের অংশ', `part-${p.id}`, 'guide', `${p.name}। ${p.info}`))]]);
}
const stories = readdirSync(LESSONS).filter((f) => f.endsWith('.json')).sort().map((f) => json(`${LESSONS}/${f}`));
for (const d of stories) lists.push([d.id, d.title, story(d)]);
if (problems.length) { console.error(problems.join('\n')); process.exit(1); }

/* ---- write them ---- */
mkdirSync(OUT, { recursive: true });
const cell = (v) => (/[",\n]/.test(v) ? `"${v.replaceAll('"', '""')}"` : v), bn = (n) => String(n).replace(/\d/g, (c) => '০১২৩৪৫৬৭৮৯'[c]);
const HEAD = ['ক্রম', 'দৃশ্য', 'লাইনের id', 'কে বলছে', 'কোন গলা', 'কীভাবে', 'কথা'], count = [];
for (const [id, title, rows] of lists) {
  // The mark at the start lets Excel read Bengali.
  writeFileSync(`${OUT}/${id}.csv`, `\ufeff${[HEAD, ...rows.map((r, i) => [String(i + 1), ...r])].map((r) => r.map(cell).join(',')).join('\n')}\n`);
  const men = rows.filter((r) => r[3] === NAME.man).length; count.push([id, title, rows.length - men, men]);
}
const sum = (i) => count.reduce((n, c) => n + c[i], 0);
writeFileSync(`${OUT}/README.md`, `# কোন কথা কার গলায়

প্রতিটা গল্পের আলাদা তালিকা। ফাইল Excel বা Google Sheets-এ খোলে। বানায় \`npm run sheets\`, হাতে বদলাবেন না: গল্পের লেখা বদলালে আবার চালান।

**এখন অ্যাপে কোনো রেকর্ড করা গলা নেই।** ফোনের নিজের বাংলা গলা পড়ে। এই তালিকা তৈরি রাখা, যাতে অনুমতি পাওয়া গলা বা একজন নারী ও একজন পুরুষ পাঠক পেলেই কাজ শুরু হয়। কী আগে মেটাতে হবে: [voice-making](../voice-making.md)।

- **লাইনের id:** রেকর্ড করা ফাইলের নাম এটাই হবে, যেমন \`pa-onset-1.mp3\`।
- **কোন গলা:** নারীর গল্প নারী বলেন, পুরুষের গল্প পুরুষ। গল্পের ভেতরে যে মানুষ কথা বলে, তার নিজের গলা।
- **ছোটদের কথা:** কোনো শিশুর গলা রেকর্ড করা হবে না। একজন নারী হালকা গলায় পড়বেন, নকল না করে।
- **গতি:** মিনিটে প্রায় ৭০ শব্দ, থামাসহ। বিপদের কথা ধীরে টানবেন না, স্পষ্ট করে।

সব মিলিয়ে ${bn(sum(2) + sum(3))}টি লাইন: নারীর গলায় ${bn(sum(2))}, পুরুষের গলায় ${bn(sum(3))}।

| তালিকা | বিষয় | নারী | পুরুষ |
|---|---|---|---|
${count.map(([id, title, f, m]) => `| [\`${id}\`](${id}.csv) | ${title} | ${bn(f)} | ${bn(m)} |`).join('\n')}
`);
writeFileSync('tools/voice/speakers.json', `${JSON.stringify(speakers, null, 1)}\n`);
console.log(`${lists.length} lists, ${sum(2)} lines for a woman, ${sum(3)} for a man`);
