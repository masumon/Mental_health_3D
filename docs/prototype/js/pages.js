// Every page that is not a 3D stage.
import { PLACE, bn, choice, copy, cover, data, h, icon, memory, save, set, settings, toast, world } from './util.js';
import { figure } from './figure.js';
import { around, bowl, quiet, say } from './sound.js';
import { MAP, REAL, FOR_AGENT } from './notes.js';

const pad = (...kids) => h('div.pad', kids);
const link = (href, pic, text) => h('a', { href }, icon(pic), text);
const danger = () => h('a.card.urgent.row', { href: '#help-danger', style: { display: 'flex' } }, icon('phone'), h('b.grow', 'বুকে ব্যথা, এক পাশ অবশ বা জ্ঞান হারালে'), icon('next'));
const calmNow = (a = 'এখনই শান্ত হতে চাই') => h('a.btn.big.main', { href: '#calm' }, icon('leaf'), a);
const dots = (all) => h('ul.dots', all.map((t) => h('li', t)));
/** Letters that people mix up count as the same when they search. */
const fold = (t) => t.toLowerCase().normalize('NFC').replace(/[ঁ়্]/g, '').replace(/ণ/g, 'ন').replace(/[শষ]/g, 'স').replace(/[ঈ]/g, 'ই').replace(/ী/g, 'ি').replace(/ঊ/g, 'উ').replace(/ূ/g, 'ু').replace(/য়/g, 'য').replace(/[ড়ঢ়]/g, 'র').replace(/\s+/g, ' ').trim();
const open = (list) => list.filter((s) => !s.adult);

/* ---------- start ---------- */
const palm = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})" fill="var(--near)"><path d="M-3 0C0-40 2-70-4-104l7-1c4 34 2 66 0 105z"/>${[-78, -48, -14, 20, 54, 86].map((a) => `<path transform="translate(-1 -104) rotate(${a - 90})" d="M0 0c16-9 34-8 48 5C32 2 16 4 0 0z"/>`).join('')}</g>`;
function landscape() {
  return `<svg viewBox="0 0 520 560" preserveAspectRatio="xMidYMin slice" aria-hidden="true"><defs>
    <linearGradient id="s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--sky-1)"/><stop offset=".55" stop-color="var(--sky-2)"/><stop offset="1" stop-color="var(--sky-3)"/></linearGradient>
    <linearGradient id="w" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--sky-3)"/><stop offset=".5" stop-color="var(--water)"/></linearGradient></defs>
    <rect width="520" height="330" fill="url(#s)"/><circle cx="${world() === 'night' ? 400 : 408}" cy="${world() === 'dusk' ? 250 : 206}" r="${world() === 'night' ? 20 : 34}" fill="var(--sun)"/>
    <g class="cloud" fill="var(--sun)" opacity=".34"><ellipse cx="120" cy="92" rx="66" ry="9"/><ellipse cx="164" cy="104" rx="46" ry="7"/><ellipse cx="430" cy="64" rx="52" ry="7"/></g>
    <path d="M0 262c60-34 120-26 180-6 70-44 160-40 220-4 50-18 90-12 120 2v70H0z" fill="var(--far)"/>
    <path d="M0 292c70-26 130-18 200-2 90-26 190-24 320 2v40H0z" fill="var(--hill)"/>
    <path d="M0 312c90-12 200-10 520 0v24H0z" fill="var(--field)"/>
    ${palm(44, 320, 0.72)}${palm(74, 322, 0.5)}${palm(470, 320, 0.62)}
    <g transform="translate(108 292)" fill="var(--near)"><path d="M0 10L22-6 44 10z"/><path d="M5 10h34v18H5z" opacity=".85"/><path d="M18 16h7v12h-7z" fill="var(--sun)"/></g>
    <rect y="326" width="520" height="234" fill="url(#w)"/>
    <g stroke="var(--sun)" stroke-width="1.6" opacity=".35" stroke-linecap="round"><path d="M350 344h70M372 356h42M364 370h64M60 380h40M210 362h30M430 392h50M140 402h60"/></g>
    <g transform="translate(30 -14)"><g class="boat"><path d="M196 384c26 14 86 14 116-4-10 22-28 28-56 28s-48-6-60-24z" fill="var(--near)"/><path d="M226 384c4-18 42-20 50 0-14 5-36 5-50 0z" fill="var(--field)"/><path d="M296 340l3 0-9 46-3-1z" fill="var(--near)"/><circle cx="292" cy="352" r="6" fill="var(--near)"/><path d="M285 360c8-4 14 0 13 20h-14z" fill="var(--near)"/></g></g>
    <path d="M0 470c60-10 90 6 130 4 80-6 160 20 390 0v90H0z" fill="var(--field)" opacity=".7"/></svg>`;
}
const FACES = [
  ['well', 'ভালো', 'শুনে ভালো লাগল। কেউ কষ্টে থাকলে তাকে বুঝতে চাইলে এগুলো দেখতে পারেন।', [['near', 'কাউকে বুঝতে চাই'], ['stories', 'সব গল্প']]],
  ['soso', 'মাঝামাঝি', 'এমন দিনও থাকে। একটু জিরিয়ে নিতে পারেন, বা দেখতে পারেন কী হচ্ছে।', [['calm', 'একটু শান্ত হই'], ['feel', 'কেমন লাগছে, দেখি']]],
  ['low', 'ভালো না', 'বলতে পেরেছেন, এটাই যথেষ্ট। আপনাকে একা সামলাতে হবে না।', [['calm', 'একটু শান্ত হই'], ['help-talk', 'কারও সঙ্গে কথা বলি'], ['help-alone', 'আর বাঁচতে ইচ্ছে করছে না']]],
];
export async function home(page, _, app) {
  const all = await data('stories'), last = memory.last && all.find((s) => s.id === memory.last.id);
  const door = (href, art, title, line) => h('a.door', { href }, art, h('span', h('b', title), h('span.small.dim', line)), icon('next'));
  const said = h('div.stack', { 'aria-live': 'polite' });
  const faces = h('div.chips', { role: 'group', 'aria-label': 'আজ কেমন আছেন' }, FACES.map(([id, name, text, to]) => h('button.chip.row', { 'data-v': id, 'aria-pressed': 'false', style: { gap: '6px' }, onclick: (e) => {
    const on = e.currentTarget.getAttribute('aria-pressed') === 'true';
    for (const b of faces.children) b.setAttribute('aria-pressed', 'false');
    if (on) return said.replaceChildren();
    e.currentTarget.setAttribute('aria-pressed', 'true');
    said.replaceChildren(h('p', text), h('div.chips', to.map(([a, t]) => h('a.btn', { href: `#${a}` }, t))), h('p.small.dim', 'যা ছুঁলেন, তা কোথাও রাখা হয় না।'));
  } }, icon(id), name)));
  const art = h('span.art', { html: figure(['brain', 'heart']) });
  page.append(h('div.land', { html: landscape() }), h('div.home',
    h('div.hello', h('h1', 'এখানে কোনো তাড়া নেই'), h('p', { style: { fontWeight: 600 } }, 'এখন কেমন আছেন?')),
    h('div.doors', calmNow(),
      last && h('a.btn.line', { href: `#story-${last.id}`, style: { background: 'var(--surface)' } }, icon('play', true), 'আগের গল্পটা চালিয়ে যান'),
      door('#body', art, 'শরীরে কী হচ্ছে', 'ঘুরিয়ে দেখুন, ছুঁয়ে দেখুন'),
      door('#stories', cover(all.findIndex((s) => s.id === 'panic-inside')), 'আমার মতো কেউ', `${bn(open(all).length)}টা গল্প, ভেতর থেকে দেখা`),
      door('#near', cover(all.findIndex((s) => s.id === 'control-at-home')), 'পাশের মানুষের জন্য', 'কাছের কাউকে বুঝতে চাই')),
    danger(),
    h('details.fold.card', h('summary', 'আরও'), h('b', 'আজ কেমন আছেন?'), faces, said, h('div.links',
      link('#feel', 'heart', 'কেমন লাগছে, ছবি দেখে বাছি'), link('#practice', 'well', 'ভালো দিনের চর্চা'), link('#family', 'show', 'বাসায় কাউকে দেখানোর কার্ড'), link('#plan', 'pen', 'আমার নিজের নোট'), link('#poster', 'copy', 'দেয়ালে লাগানোর পাতা'), link('#adults', 'low', 'বড়দের কথা'), link('#sources', 'book', 'সূত্র ও প্রমাণ'), link('#about', 'info', 'পরিচিতি ও লাইসেন্স'), h('button', { onclick: app.welcome }, icon('replay'), 'শুরুর তিনটা কথা আবার'))),
    h('a.card.row', { href: '#notes', style: { display: 'flex' } }, icon('info'), h('span.grow', h('b', 'এটা একটা ডেমো'), h('span.small.dim', { style: { display: 'block' } }, 'কোনটা আসল, কোনটা বোঝানোর জন্য, আর কোন বোতাম কোথায় যায়')), icon('next')),
    h('p.small.dim.center', 'কোনো মনোরোগ বিশেষজ্ঞ বা মনোবিজ্ঞানী এখনো এই অ্যাপ দেখে দেননি। শেখার জন্য দেখুন, চিকিৎসার সিদ্ধান্ত ডাক্তারের সঙ্গে নিন।'),
    foot()));
}
const foot = () => h('footer.foot', h('span', 'Developer: MUMAIN AHMED'), h('span', 'Powered by ', h('a', { href: 'https://www.aboenterprise.com', target: '_blank', rel: 'noreferrer noopener', style: { padding: '8px 2px' } }, 'ABO ENTERPRISE')));

/* ---------- stories ---------- */
const GROUPS = [['mind', 'মন ও ঘুম', 'low-mood'], ['home', 'ঘর, বিয়ে ও মা হওয়া', 'postpartum'], ['work', 'কাজ, টাকা ও সম্পর্ক', 'men'], ['young', 'ছোটরা ও কৈশোর', 'child-fear'], ['loss', 'আঘাত, শোক ও বয়স', 'old-age'], ['habit', 'ফোন, নেশা ও জুয়া', ''], ['mistaken', 'যা বুঝতে ভুল হয়', 'voices'], ['care', 'সাহায্য ও সেরে ওঠা', '']];
const scard = (all, s, words) => h('a.scard', { href: `#story-${s.id}` }, cover(all.indexOf(s)), h('span.stack', { style: { gap: '4px' } }, h('h3', s.title), h('span.small', words ?? (s.feels[0] ? `“${s.feels[0]}”` : s.by)), h('span.meta', h('span', icon('clock'), `${bn(s.min)} মিনিট`), PLACE[s.place] && h('span', icon('body'), PLACE[s.place]))));
/** Six at a time: a long list is work, and the tired see it first. */
function shelf(list, card, step = 6) {
  const box = h('div.stack'), more = h('button.btn.line.wide', { onclick: () => add(true) }, 'আরও দেখি');
  let n = 0;
  const add = (byHand) => {
    const next = list.slice(n, (n += step)).map(card);
    more.before(...next);
    more.hidden = n >= list.length;
    if (byHand) next[0]?.focus?.({ preventScroll: true });
  };
  box.append(more);
  add();
  return box;
}
export async function stories(page, arg, app) {
  const [all, words] = await Promise.all([data('stories'), data('search-words')]);
  const list = open(all), group = GROUPS.find((g) => g[0] === arg);
  if (group) {
    app.title(group[1]);
    const mine = list.filter((s) => s.group === arg);
    return page.append(pad(h('h1', group[1]), h('p.dim', `${bn(mine.length)}টা গল্প`), shelf(mine, (s) => scard(all, s))));
  }
  const out = h('div.stack'), input = h('input', { type: 'search', placeholder: 'যেমন লাগছে, তেমনই লিখুন', 'aria-label': 'গল্প খুঁজুন', enterkeyhint: 'search' });
  const index = list.map((s) => [s, fold([s.title, s.by, ...s.feels, ...(words[s.id] ?? [])].join(' | '))]);
  const tiles = () => [
    h('div.tiles', GROUPS.map(([id, name, face]) => {
      const mine = list.filter((s) => s.group === id), s = mine.find((x) => x.id === face) ?? mine[0];
      return h('a.tile', { href: `#stories-${id}` }, cover(all.indexOf(s)), h('b', name));
    })),
    h('a.btn.line', { href: '#feel' }, icon('heart'), 'কোনটা জানি না, ছবি দেখে বাছি'),
    h('a.btn.line', { href: '#adults' }, 'বড়দের কথা')];
  const draw = () => {
    const q = fold(input.value).split(' ').filter(Boolean);
    if (!q.length) return out.replaceChildren(...tiles());
    const hits = index.map(([s, t]) => [s, q.filter((w) => t.includes(w)).length]).filter(([, n]) => n).sort((a, b) => b[1] - a[1]).map(([s]) => s);
    // Words of someone who may be in danger open the way to people first, before any story.
    const grave = /(^| )(মর(ে|ত|ব|া|ণ|ি)|বাচ(ত|ব|া|ি)|আত্মহ|শেষ কর)/.test(q.join(' '));
    out.replaceChildren(...[
      grave && h('a.card.urgent', { href: '#help-alone' }, h('b', 'আপনি একা নন।'), 'এখনই কারও সঙ্গে কথা বলা যায়।'),
      h('p.dim', { role: 'status' }, hits.length ? `${bn(hits.length)}টা গল্প মিলেছে` : 'কিছু মেলেনি। অন্য কথায় লিখে দেখুন, বা নিচের ছবি থেকে বাছুন।'),
      hits.length ? shelf(hits, (s) => scard(all, s)) : null, ...(hits.length ? [] : tiles())].filter(Boolean));
  };
  input.addEventListener('input', draw);
  page.append(pad(h('h1', 'কার গল্প দেখবেন?'), h('label.search', icon('search'), input), out));
  draw();
}

/* ---------- a feeling, by picture ---------- */
export async function feel(page) {
  const [all, d] = await Promise.all([data('stories'), data('inside')]);
  const items = open(all).filter((s) => s.feels.length && s.place).flatMap((s) => s.feels.slice(0, 2).map((f) => ({ s, f })));
  const out = h('div');
  let at = 'chest neck';
  const draw = () => out.replaceChildren(shelf(items.filter((x) => at.split(' ').includes(x.s.place)), (x) => h('a.scard', { href: `#story-${x.s.id}` }, cover(all.indexOf(x.s)), h('span.stack', { style: { gap: '2px' } }, h('h3', `“${x.f}”`), h('span.small.dim', x.s.title)))));
  page.append(pad(h('h1', 'কেমন লাগছে?'), h('p', 'যেটা মেলে, সেটা ছুঁন। ভেতরে কী হচ্ছে, কেন হচ্ছে, দেখা যাবে।'),
    h('a.btn.main.wide', { href: '#calm' }, icon('leaf'), 'এখনই হচ্ছে? আগে শান্ত হই'), danger(),
    choice('কোথায় টের পান', [['head face', 'মাথায়'], ['chest neck', 'বুকে, গলায়'], ['belly', 'পেটে'], ['hands', 'হাতে'], ['whole back', 'সারা শরীরে']], at, (v) => ((at = v), draw()), true), out,
    h('h2', 'কোনোটাই মেলে না?'), h('div.card.links', { style: { paddingBlock: '4px' } }, link('#inside', 'body', `শরীরের ${bn(d.signs.length)}টা লক্ষণ থেকে বাছি`), link('#stories', 'search', 'নিজের কথায় লিখে খুঁজি'), link('#help-talk', 'talk', 'কারও সঙ্গে কথা বলি')),
    h('p.small.dim', 'এটা রোগ মাপে না। মিল পেলেই রোগ আছে, এমন নয়। কী হয়েছে, তা ডাক্তার দেখে বলবেন।')));
  draw();
}

/** Every sign in people's own words, then the ways through the body. */
const ADULT_SIGNS = ['desire', 'body-guard'];
export async function insideList(page, _, app) {
  const d = await data('inside');
  const out = h('div.stack'), row = (x) => h('a', { href: `#inside-${x.id}` }, h('span.grow', h('b', x.name), x.words?.[0] && h('span.small.dim', { style: { display: 'block' } }, `“${x.words[0]}”`)), icon('next'));
  let at = memory.group && d.groups.some((g) => g.id === memory.group) ? memory.group : d.groups[0].id;
  const draw = () => out.replaceChildren(h('div.card.links', { style: { paddingBlock: '4px' } }, d.signs.filter((s) => s.group === at && !ADULT_SIGNS.includes(s.id)).map(row)));
  page.append(pad(h('h1', 'আমার ভেতরে কী হচ্ছে?'), h('p', 'যেটা মেলে, সেটা ছুঁন। শরীরের ভেতরে গিয়ে দেখাব।'), danger(),
    choice('কোথায় লাগে', d.groups.map((g) => [g.id, g.name]), at, (v) => ((at = memory.group = v), save(), draw()), true), out,
    d.paths.map((p) => h('details.fold.card', h('summary', p.name), h('div.links', d.journeys.filter((j) => j.group === p.id).map(row)))),
    h('p.small.dim', 'এটা রোগ মাপে না। মিল পেলেই রোগ আছে, এমন নয়। কী হয়েছে, তা ডাক্তার দেখে বলবেন।')));
  draw();
}

/* ---------- calm ---------- */
const PETALS = [-76, -51, -26, 0, 26, 51, 76];
const lotus = (open = 0) => `<svg viewBox="0 0 300 250" aria-hidden="true"><ellipse class="halo" cx="150" cy="150" rx="118" ry="98" fill="var(--soft)" opacity=".55"/>
  ${[...PETALS.keys()].sort((a, b) => Math.abs(PETALS[b]) - Math.abs(PETALS[a])).map((i) => `<path class="petal" data-a="${PETALS[i]}" ${open ? `style="transform:rotate(${PETALS[i]}deg)"` : ''} d="M150 210C118 168 120 108 150 66c30 42 32 102 0 144z" fill="${Math.abs(PETALS[i]) > 40 ? '#d79ab0' : Math.abs(PETALS[i]) > 10 ? '#e6b6c6' : '#f3d3dc'}" stroke="#c4849b" stroke-opacity=".35"/>`).join('')}
  <path d="M40 216c40-16 180-16 220 0-30 18-190 18-220 0z" fill="var(--field)"/><path d="M92 226c36 8 80 8 116 0" stroke="var(--near)" stroke-width="3" fill="none" stroke-linecap="round" opacity=".5"/></svg>`;
export async function calm(page, _, app) {
  const { steps } = await data('calm');
  const place = memory.last;
  let at = 0, run = false, timer = 0, up = false, spoken = 0;
  const flower = h('div.lotus', { html: lotus() }), body = h('div.calm');
  const pose = (openness, seconds) => {
    flower.style.setProperty('--t', `${seconds}s`);
    for (const p of flower.querySelectorAll('.petal')) p.style.transform = `rotate(${p.dataset.a * (0.28 + 0.72 * openness)}deg) scale(${0.72 + 0.28 * openness})`;
    flower.querySelector('.halo').style.transform = `scale(${0.7 + 0.42 * openness})`;
  };
  const stop = () => {
    clearTimeout(timer);
    run = false;
    quiet();
  };
  const go = (n) => {
    stop();
    at = n;
    draw();
  };
  const turn = (word) => {
    up = !up;
    const s = settings.pace === 0 ? 3.5 : up ? settings.pace : settings.pace * 1.35;
    word.textContent = up ? 'হালকা করে নিন' : 'ধীরে ছাড়ুন';
    pose(up ? 1 : 0.1, s);
    bowl(up ? 392 : 294);
    if (spoken++ < 6) say(word.textContent);
    if (settings.pace) timer = setTimeout(turn, s * 1000, word);
  };
  function draw() {
    const st = steps[at], last = at === steps.length - 1, breath = st.kind === 'breath';
    pose(breath ? 0.1 : 0.55, 2);
    let middle;
    if (breath && run) {
      const word = h('p.breath', { role: 'status' });
      const own = h('button.btn.main', { hidden: settings.pace !== 0, onclick: () => (turn(word), (own.textContent = up ? 'এখন ছাড়ছি' : 'এখন নিচ্ছি')) }, 'এখন নিচ্ছি');
      middle = h('div.stack', { style: { justifyItems: 'center' } }, word, own, h('p.small', 'মাথা ঘুরলে থামুন, স্বাভাবিক শ্বাস নিন।'),
        choice('শ্বাসের গতি', [[4, 'আরামের গতি'], [5, 'আরও ধীর'], [0, 'নিজের গতি']], settings.pace, (v) => {
          set({ pace: v });
          clearTimeout(timer);
          up = false;
          own.hidden = v !== 0;
          own.textContent = 'এখন নিচ্ছি';
          v ? turn(word) : (word.textContent = 'নিজের মতো নিন, নিজের মতো ছাড়ুন');
        }), h('button.btn.line', { onclick: () => (stop(), draw()) }, 'থামান'));
      up = false;
      settings.pace ? turn(word) : (word.textContent = 'নিজের মতো নিন, নিজের মতো ছাড়ুন');
    } else {
      const count = { 'calm-4': 5, 'calm-5': 4, 'calm-6': 3 }[st.id];
      middle = h('div.stack', { style: { justifyItems: 'center' } }, h('h1', { 'aria-live': 'polite' }, st.text), h('p', st.more),
        count && h('div.five', { role: 'group', 'aria-label': 'একটা করে ছুঁন' }, Array.from({ length: count }, (_, i) => h('button', { 'aria-pressed': 'false', 'aria-label': bn(i + 1), onclick: (e) => {
          const b = e.currentTarget, on = b.getAttribute('aria-pressed') !== 'true';
          b.setAttribute('aria-pressed', String(on));
          if (on) bowl(330 + i * 40);
        } }, bn(i + 1)))),
        breath && h('button.btn.big.main', { onclick: () => {
          spoken = 0;
          run = true;
          draw();
        } }, icon('play', true), 'ছন্দ চালান'));
      say(`${st.text}। ${st.more}`);
    }
    const eight = h('div.eight', { role: 'group', 'aria-label': 'ধাপ', style: { width: '100%' } }, steps.map((s, i) => h('button', { 'aria-label': `${bn(i + 1)}: ${s.text}`, 'aria-current': i === at ? 'step' : null, onclick: () => go(i) }, h('i', { style: { '--f': i <= at ? 1 : 0 } }))));
    body.replaceChildren(h('div', { style: { minHeight: '3.2rem' } }, at === 0 && h('a.small', { href: '#help-danger' }, 'বুকে চাপ, তীব্র শ্বাসকষ্ট বা জ্ঞান হারালে আগে জরুরি সাহায্য')),
      h('div.stack', { style: { justifyItems: 'center', alignContent: 'center' } }, flower, middle),
      h('div.stack', { style: { width: '100%' } }, eight, last
        ? [h('a.btn.main', { href: place ? `#story-${place.id}` : '#home' }, place ? 'যেখানে ছিলেন, সেখানে' : 'শেষ করুন'), h('div.two', h('button.btn.line', { onclick: () => go(0) }, 'আবার শুরু'), h('a.btn.line', { href: '#help-talk' }, 'কারও সঙ্গে কথা বলুন')), h('a', { href: '#practice', style: { padding: '10px' } }, 'ভালো দিনের জন্য আরও চর্চা')]
        : h('div.two', h('button.btn.line', { disabled: at === 0, onclick: () => go(at - 1) }, 'আগেরটা'), h('button.btn.main', { onclick: () => go(at + 1) }, breath && !run ? 'এই ধাপ বাদ' : 'পরেরটা'))));
  }
  app.leave(stop);
  app.pause(() => run && (stop(), draw()));
  page.append(body);
  draw();
  around('calm');
}

/* ---------- practice for good days ---------- */
export async function practice(page, arg, app) {
  const d = await data('practice'), set_ = d.sets.find((x) => x.id === arg);
  if (!set_)
    return page.append(pad(h('h1', d.title), h('p', d.lead), h('div.stack', h('a.door', { href: '#calm' }, h('span.art', { style: { background: 'var(--soft)' }, html: lotus(1) }), h('span', h('b', 'শাপলার সঙ্গে শ্বাস'), h('span.small.dim', 'আস্তে নেওয়া, আরও আস্তে ছাড়া')), icon('next')),
      d.sets.map((x) => h('a.door', { href: `#practice-${x.id}` }, h('span.art', { style: { background: 'var(--soft)', color: 'var(--accent)' } }, (() => {
        const i = icon({ sleep: 'moon', worry: 'pen' }[x.id] ?? x.icon);
        i.style.cssText = 'width:44px;height:44px';
        return i;
      })()), h('span', h('b', x.title), h('span.small.dim', `${bn(x.steps.length)}টা ধাপ`)), icon('next')))), h('p.small.dim', d.warn), h('p.small.dim', d.about)));
  app.title(set_.title);
  let at = 0, timer = 0;
  const body = h('div.calm');
  const stop = () => (clearInterval(timer), quiet());
  function draw() {
    stop();
    const st = set_.steps[at], last = at === set_.steps.length - 1;
    const ring = st.kind === 'squeeze' && h('div.ring', h('div', h('b', { role: 'status', style: { fontSize: '1.15rem' } }, 'তৈরি হলে শুরু')));
    const begin = ring && h('button.btn.main', { onclick: () => {
      stop();
      let t = 0;
      const total = st.hold + st.let, word = ring.querySelector('b');
      begin.hidden = true;
      const tick = () => {
        const tight = t < st.hold;
        const text = t >= total ? 'হয়েছে' : tight ? 'আস্তে শক্ত করুন' : 'এবার ছেড়ে দিন';
        if (word.textContent !== text) {
          word.textContent = text;
          say(text);
          bowl(tight ? 392 : 294);
        }
        ring.style.setProperty('--p', Math.min(1, tight ? t / st.hold : 1 - (t - st.hold) / st.let));
        ring.style.scale = tight ? 0.92 : 1;
        if (t >= total) {
          stop();
          begin.hidden = false;
          begin.textContent = 'আরেকবার';
        }
        t += 0.25;
      };
      tick();
      timer = setInterval(tick, 250);
    } }, 'শুরু');
    say(`${st.text}। ${st.more}`);
    body.replaceChildren(h('p.small.dim', `${bn(at + 1)}/${bn(set_.steps.length)}`), h('div.stack', { style: { justifyItems: 'center', alignContent: 'center' } }, ring, h('h1', { 'aria-live': 'polite' }, st.text), h('p', st.more), begin, set_.id === 'worry' && at === 0 && h('a.btn.line', { href: '#plan' }, icon('pen'), 'নিজের নোট লিখি')),
      h('div.stack', { style: { width: '100%' } }, h('div.eight', { 'aria-hidden': 'true' }, set_.steps.map((_, i) => h('i', { style: { '--f': i <= at ? 1 : 0 } }))),
        last ? [h('a.btn.main', { href: '#home' }, 'আজ এটুকুই'), h('div.two', h('button.btn.line', { onclick: () => ((at = 0), draw()) }, 'আবার শুরু'), h('a.btn.line', { href: '#practice' }, 'আরেকটা চর্চা'))]
          : h('div.two', h('button.btn.line', { disabled: at === 0, onclick: () => (at--, draw()) }, 'আগেরটা'), h('button.btn.main', { onclick: () => (at++, draw()) }, 'পরেরটা'))));
  }
  app.leave(stop);
  page.append(body);
  draw();
}

/* ---------- help ---------- */
const talkOpen = (h24 = (new Date().getUTCHours() + 6) % 24) => h24 >= 15 || h24 < 3;
const call = (x, { main, open: isOpen, detail } = {}) => h(`div.card${main ? '.urgent' : ''}`, h('a.row', { href: `tel:${x.dial}`, style: { textDecoration: 'none', color: 'inherit' } }, icon('phone'), h('span.grow', h('span.num', x.number), h('span', { style: { display: 'block', fontWeight: 600 } }, x.name))),
  h('p.small', detail ?? x.detail, isOpen != null && h('b', isOpen ? ' এখন খোলা।' : ' এখন বন্ধ, বেলা ৩টায় খুলবে।')), x.note && h('p.small', { style: { opacity: 0.85 } }, x.note),
  h('button.btn.line', { style: { justifySelf: 'start', borderColor: 'currentColor' }, onclick: () => copy(x.dial) }, icon('copy'), 'নম্বর কপি'));
export async function help(page, arg, app) {
  const [d, e] = await Promise.all([data('help'), data('emergency')]);
  const at = d.doors[arg], lines = (k) => e.helplines.filter((x) => x.door === k);
  if (!at)
    return page.append(pad(h('h1', d.ask.text), h('div.doors.stack', [['#help-danger', 'phone', 'এখনই বিপদ', 1], ['#help-alone', 'together', d.doors.alone.ask, 1], ['#help-talk', 'talk', 'কারও সঙ্গে কথা বলতে চাই'], ['#help-doctor', 'doctor', 'ডাক্তার দেখাতে চাই'], ['#family', 'show', 'কাছের মানুষকে দেখাতে চাই'], ['#safety', 'door', 'ঘরে বা ফোনে কেউ ভয় দেখায়']].map(([href, pic, t, hot]) => h(`a.card.row${hot ? '.urgent' : ''}`, { href, style: { display: 'flex', gap: '16px', minHeight: '76px', color: hot ? '' : 'inherit' } }, icon(pic), h('b.grow', { style: { font: '600 1.2rem/1.35 var(--head)' } }, t), icon('next')))),
      h('p.small.dim', 'এই অ্যাপ নিজে কাউকে খবর পাঠায় না। ফোনটা আপনাকেই করতে হবে, বা পাশের কাউকে বলতে হবে।')));
  app.title(at.title);
  const E = e.emergency;
  const place = (p) => h('div.card', h('div.row', { style: { alignItems: 'start' } }, icon('doctor'), h('div.grow', h('b', p.name), h('p.small', p.detail))));
  const list = at.list && h('details.fold.card', { open: arg === 'danger' }, h('summary', at.list.title), dots(at.list.items ?? e.dangerSigns.items), at.list.end && h('b', at.list.end));
  page.append(pad(h('h1', at.title), at.lines.slice(arg === 'alone' ? 1 : 0).map((t) => h('p', { style: arg === 'alone' ? { fontSize: '1.15rem', fontWeight: 600 } : null }, t)),
    (arg === 'danger' || arg === 'alone') && call(E, { main: true }),
    (arg === 'talk' || arg === 'alone') && lines('talk').map((x) => call(x, { open: talkOpen(), main: arg === 'talk' })),
    arg === 'alone' && lines('danger').filter((x) => x.dial === '1098').map((x) => call(x, { detail: d.doors.alone.child })),
    arg === 'alone' && place(at.place),
    arg === 'danger' && list,
    arg === 'danger' && lines('danger').map((x) => call(x)),
    arg === 'doctor' && lines('doctor').map((x) => call(x, { main: true })),
    arg === 'doctor' && [list, h('h2', 'কোথায় যাবেন'), shelf(e.places, place, 3)],
    arg === 'alone' && list,
    arg === 'danger' && h('a.btn.line', { href: '#story-first-minutes' }, 'পাশের মানুষ কী করবেন, দেখি'),
    arg === 'doctor' && h('a.btn.line', { href: '#story-first-visit' }, 'প্রথম দিন কী হয়, দেখি'),
    arg === 'talk' && h('a.btn.line', { href: '#help-alone' }, d.doors.alone.ask),
    h('p.small.dim', `নম্বরগুলো ${bn(e.verified.split('-').reverse().join('-'))} তারিখে মূল পাতায় মিলিয়ে দেখা। যাওয়ার বা নির্ভর করার আগে আবার জেনে নিন।`)));
}
export async function safety(page, _, app) {
  const e = await data('emergency');
  page.append(pad(h('h1', 'ঘরে বা ফোনে কেউ ভয় দেখায়'), h('p', 'দোষ আপনার নয়। আগে নিরাপদ জায়গা, তারপর বাকি সব।'), call(e.emergency, { main: true }), e.helplines.filter((x) => x.door === 'danger').map((x) => call(x)),
    h('div.card', h('b', 'এই পাতাটা লুকাতে'), h('p', 'ওপরের ক্যালেন্ডার চিহ্ন ছুঁলেই পাতাটা সাধারণ ক্যালেন্ডার হয়ে যায়। ফিরতে আজকের তারিখে পরপর দুবার ছুঁন।'), h('button.btn.line', { onclick: app.hide }, icon('calendar'), 'এখনই লুকাই')),
    h('div.card.links', { style: { paddingBlock: '4px' } }, link('#story-hurt-at-home', 'book', 'গল্প: ঘরে মার খেলে'), link('#story-online-threat', 'book', 'গল্প: ফোনে ভয় দেখালে')),
    h('p.small.dim', 'ব্রাউজারের ইতিহাসে পাতার নাম থাকতে পারে, সেটা ব্রাউজারেই মুছতে হয়।')));
}

/* ---------- for whoever stands beside ---------- */
export async function near(page) {
  const [all, n] = await Promise.all([data('stories'), data('near')]);
  const items = open(all).filter((s) => n.stories[s.id]).map((s) => ({ s, x: n.stories[s.id] }));
  page.append(pad(h('h1', n.title), h('p', n.lead), h('a.card.urgent.row', { href: '#story-first-minutes', style: { display: 'flex' } }, icon('together'), h('span.grow', h('b', 'এখনই তার খুব খারাপ লাগছে'), h('span.small', { style: { display: 'block' } }, 'পাশে থেকে কী করবেন')), icon('next')),
    shelf(items, ({ s, x }) => h('a.scard', { href: `#story-${s.id}` }, cover(all.indexOf(s)), h('span.stack', { style: { gap: '4px' } }, h('h3', x.sees[0]), x.sees[1] && h('span.small', x.sees[1]), h('span.small.dim', [x.taken, s.title].filter(Boolean).join('। '))))),
    h('div.card.links', { style: { paddingBlock: '4px' } }, link('#poster', 'copy', 'কারও মন ভেঙে গেলে: এক পাতায়'), link('#help', 'phone', 'সাহায্যের নম্বর'))));
}
export async function family(page, _, app) {
  const [all, f] = await Promise.all([data('stories'), data('family')]);
  const ok = open(all).filter((s) => s.feels.length && !f.never.includes(s.id));
  const picked = new Set(), phrases = [...new Set(ok.flatMap((s) => s.feels.slice(0, 2)))];
  const show = h('button.btn.big.main', { disabled: true, onclick: () => card() }, 'এবার দেখান');
  const pick = () => {
    let n = 0;
    const box = h('div.chips'), more = h('button.btn.line.wide', { onclick: () => add() }, 'আরও দেখি');
    const add = () => {
      box.append(...phrases.slice(n, (n += 12)).map((p) => h('button.chip', { 'aria-pressed': String(picked.has(p)), onclick: (e) => {
        picked.has(p) ? picked.delete(p) : picked.size < 4 ? picked.add(p) : toast('চারটা পর্যন্ত বাছা যায়');
        e.currentTarget.setAttribute('aria-pressed', String(picked.has(p)));
        show.disabled = !picked.size;
      } }, p)));
      more.hidden = n >= phrases.length;
    };
    add();
    page.replaceChildren(pad(h('h1', f.pick), h('p', f.warn), box, more, show, h('p.small.dim', 'কী বাছলেন, তা কোথাও রাখা হয় না।')));
  };
  const card = () => (page.replaceChildren(pad(h('div.card', { style: { gap: '16px', padding: '22px 18px' } }, h('h1', { style: { fontSize: '1.45rem' } }, f.say), h('div.chips', [...picked].map((p) => h('span.chip', { style: { background: 'var(--soft)', borderColor: 'transparent' } }, p))), h('p', { style: { fontWeight: 600 } }, f.real), h('h2', f.askTitle), h('div.stack', f.asks.map((a) => h('div.row', icon(a.icon), h('span.grow', a.text)))), h('a.card.urgent', { href: '#story-first-minutes' }, h('b', f.danger.text), h('span', f.danger.link)), h('p.small.dim', f.not)),
    h('button.btn.line', { onclick: pick }, 'বদলাই'))), scrollTo(0, 0));
  pick();
}
export async function poster(page) {
  const [f, e] = await Promise.all([data('family'), data('emergency')]), p = f.poster;
  page.append(pad(h('div.card', { style: { gap: '18px', padding: '26px 20px', border: '2px solid var(--accent)' } }, h('h1.center', p.title), h('div.stack', p.steps.map((s, i) => h('div.row', h('span.num', { style: { width: '1.3em' } }, bn(i + 1)), h('b.grow', s.text)))), h('div.card.urgent.center', h('b', p.danger)),
    h('div.two.center', [e.emergency, ...e.helplines.filter((x) => x.door === 'talk')].map((x) => h('div', h('div.num', { style: { fontSize: '1.2rem', whiteSpace: 'nowrap' } }, x.number), h('div.small', x.name)))), h('p.small.dim.center', `নম্বর মিলিয়ে দেখা ${bn(e.verified.split('-').reverse().join('-'))}`)),
    h('p.small.dim', 'আসল অ্যাপে এখান থেকে ছাপানো যায়। ডেমোতে স্ক্রিনশট নিন।')));
}
export function plan(page) {
  const field = (t) => h('label.stack', { style: { gap: '6px' } }, h('b', t), h('textarea', { rows: 3 }));
  page.append(pad(h('h1', 'আমার নিজের নোট'), h('p', 'ভালো দিনে লিখে রাখলে কঠিন দিনে কাজে লাগে।'), field('কী দেখলে বুঝি চাপ বাড়ছে'), field('আগে কোনটা একটু সাহায্য করেছিল'), field('কষ্ট বাড়লে কাকে ফোন করব'),
    h('button.btn.main', { onclick: () => {
      const text = [...page.querySelectorAll('label')].map((l) => [l.querySelector('b').textContent, l.querySelector('textarea').value.trim()]).filter(([, v]) => v).map(([a, v]) => `${a}:\n${v}`).join('\n\n');
      text ? copy(text) : toast('আগে কিছু লিখুন');
    } }, icon('copy'), 'নোটটা কপি করি'), h('p.small.dim', 'এই লেখা কোথাও রাখা হয় না। পাতা ছাড়লেই মুছে যায়, তাই কপি করে নিরাপদ জায়গায় রাখুন।'), h('p.small', 'এটি চিকিৎসার কাগজ নয়। এখনই বিপদ হলে ', h('a', { href: '#help-danger' }, '৯৯৯'), '।')));
}

/* ---------- for grown-ups ---------- */
export async function adults(page, _, app) {
  const [all, e, d] = await Promise.all([data('stories'), data('emergency'), data('inside')]);
  const draw = (is) => {
    if (is === 'adult') return page.replaceChildren(pad(h('h1', 'বড়দের কথা'), h('p', 'লজ্জার কিছু নেই। এখানে যা দেখবেন, তা কেউ জানবে না।'), all.filter((s) => s.adult).map((s) => scard(all, s, s.by)), h('div.card.links', { style: { paddingBlock: '4px' } }, d.signs.filter((s) => ADULT_SIGNS.includes(s.id)).map((s) => link(`#inside-${s.id}`, 'body', s.name)), link('#help-doctor', 'doctor', 'ডাক্তার দেখাতে চাই'))));
    if (is === 'young') return page.replaceChildren(pad(h('h1', 'এই অংশটা বড়দের'), h('p', 'এগুলো আপনার জন্য খোলা আছে।'), shelf(all.filter((s) => s.group === 'young'), (s) => scard(all, s), 4), call(e.helplines.find((x) => x.dial === '1098'), { detail: 'কেউ কষ্ট দিলে, ভয় দেখালে বা জোর করলে। ২৪ ঘণ্টা, বিনা খরচে।' }), h('button.btn.line', { onclick: () => draw() }, 'ভুল চেপেছি')));
    page.replaceChildren(pad(h('h1', 'আপনার বয়স কত?'), h('p', 'সামনের কথাগুলো শুধু বড়দের জন্য।'), h('div.two', h('button.btn', { onclick: () => ((app.adult = true), draw('adult')) }, '১৮ বা তার বেশি'), h('button.btn', { onclick: () => draw('young') }, '১৮-র কম')), h('p.small.dim', 'উত্তরটা কোথাও রাখা হয় না। আমরা যাচাই করতে পারি না, তাই সত্যিটা বলবেন।')));
  };
  draw(app.adult ? 'adult' : '');
}

/* ---------- the page that looks like a calendar ---------- */
const MONTHS = ['জানুয়ারি', 'ফেব্রুয়ারি', 'মার্চ', 'এপ্রিল', 'মে', 'জুন', 'জুলাই', 'আগস্ট', 'সেপ্টেম্বর', 'অক্টোবর', 'নভেম্বর', 'ডিসেম্বর'];
const BANGLA = ['বৈশাখ', 'জ্যৈষ্ঠ', 'আষাঢ়', 'শ্রাবণ', 'ভাদ্র', 'আশ্বিন', 'কার্তিক', 'অগ্রহায়ণ', 'পৌষ', 'মাঘ', 'ফাল্গুন', 'চৈত্র'];
/** The calendar used in Bangladesh since 2019: the year starts on 14 April. */
export function banglaDate(d) {
  const y = d.getFullYear(), start = Date.UTC(y, 3, 14), today = Date.UTC(y, d.getMonth(), d.getDate()), first = today >= start ? y : y - 1, leap = (n) => (n % 4 === 0 && n % 100 !== 0) || n % 400 === 0;
  let left = Math.round((today - Date.UTC(first, 3, 14)) / 86400000), m = 0;
  const len = [31, 31, 31, 31, 31, 31, 30, 30, 30, 30, leap(first + 1) ? 30 : 29, 30];
  while (left >= len[m]) left -= len[m++];
  return `${bn(left + 1)} ${BANGLA[m]} ${bn(first - 593)}`;
}
export function calendar(page, _, app) {
  const now = new Date();
  let y = now.getFullYear(), m = now.getMonth(), last = -1e9;
  const draw = () => {
    const mine = y === now.getFullYear() && m === now.getMonth(), n = new Date(y, m + 1, 0).getDate();
    const move = (by) => {
      const d = new Date(y, m + by, 1);
      [y, m] = [d.getFullYear(), d.getMonth()];
      draw();
    };
    page.replaceChildren(pad(h('div', { style: { paddingTop: '18px' } }, h('h1', `${bn(now.getDate())} ${MONTHS[now.getMonth()]}`), h('p.dim', banglaDate(now))),
      h('div.row', h('button.ic', { 'aria-label': 'আগের মাস', onclick: () => move(-1) }, icon('prev')), h('h2.grow.center', `${MONTHS[m]} ${bn(y)}`), h('button.ic', { 'aria-label': 'পরের মাস', onclick: () => move(1) }, icon('next'))),
      h('div.cal', ['রবি', 'সোম', 'মঙ্গল', 'বুধ', 'বৃহঃ', 'শুক্র', 'শনি'].map((d) => h('b.small', d)), Array.from({ length: new Date(y, m, 1).getDay() }, () => h('i')),
        Array.from({ length: n }, (_, i) => (mine && i + 1 === now.getDate() ? h('button.today', { 'aria-current': 'date', onclick: () => {
          const t = performance.now();
          if (t - last < 700) app.show();
          last = t;
        } }, bn(i + 1)) : h('span', bn(i + 1)))))));
  };
  draw();
}

/* ---------- papers ---------- */
export async function sources(page) {
  const all = await data('sources');
  const row = ([org, title, year, url, says]) => h('div.card', h('a', { href: url, target: '_blank', rel: 'noreferrer noopener' }, h('b', title)), h('p.small.dim', [org, year].filter(Boolean).join(', ')), h('p.small', says));
  const input = h('input', { type: 'search', placeholder: 'প্রতিষ্ঠান বা বিষয় লিখুন', 'aria-label': 'সূত্র খুঁজুন' }), out = h('div');
  const draw = () => {
    const q = fold(input.value), hits = q ? all.filter((x) => fold(x.join(' ')).includes(q)) : all;
    out.replaceChildren(h('p.dim', { role: 'status' }, `${bn(hits.length)}টা সূত্র`), shelf(hits, row, 12));
  };
  input.addEventListener('input', draw);
  page.append(pad(h('h1', 'সূত্র ও প্রমাণ'), h('p', 'অ্যাপের মূল তালিকা থেকে নেওয়া।'), h('label.search', icon('search'), input), out));
  draw();
}
export function about(page) {
  page.append(pad(h('h1', 'মন ও মস্তিষ্ক 3D'), h('p', 'মানসিক স্বাস্থ্য ও মস্তিষ্ককে দেখে, শুনে, ঘুরিয়ে বুঝুন।'),
    h('div.card', h('h2', 'কতটা ভরসা করবেন'), h('p', 'চরিত্র আর সংলাপ বানানো, কোনো আসল মানুষের কথা নয়। এটি চিকিৎসা দেয় না, রোগ নির্ণয় করে না, আর চিকিৎসকের বিকল্প নয়।'), h('p', 'কোনো মনোরোগ বিশেষজ্ঞ বা মনোবিজ্ঞানী এখনো এই অ্যাপ দেখে দেননি।'), h('a', { href: '#sources' }, 'সূত্রের পাতা')),
    h('div.card', h('h2', 'গোপনীয়তা'), h('p', 'অ্যাকাউন্ট লাগে না। শুধু পছন্দগুলো আর কোন গল্পে থেমেছিলেন, এই ফোনে থাকে। সেটিংস থেকে সব মুছে ফেলা যায়।')),
    h('div.card.small', h('h2', 'লাইসেন্স ও কৃতজ্ঞতা'), dots(['3D anatomy: BodyParts3D, © The Database Center for Life Science licensed under CC Attribution 4.0 International. অংশগুলো একত্র, সরল ও রং করা হয়েছে।', 'ফুসফুস, জরায়ু ও ডিম্বাশয়: HuBMAP Human Reference Atlas, CC BY 4.0, বদলানো হয়েছে।', 'মানুষের 3D মডেল: MakeHuman, CC0 1.0। পোশাক, ভঙ্গি ও রং এই প্রকল্পে বদলানো।', 'ফন্ট: Noto Sans Bengali ও Baloo Da 2, SIL Open Font License 1.1।', '3D ইঞ্জিন: three.js, MIT License।', 'স্নায়ুপথ, হরমোনের রেখা, গল্পের দৃশ্য ও পরিবেশের শব্দ এই প্রকল্পের নিজস্ব।'])),
    h('div.card.links', { style: { paddingBlock: '4px' } }, link('#sources', 'book', 'সূত্র ও প্রমাণ'), link('#poster', 'copy', 'দেয়ালে লাগানোর পাতা'), link('#family', 'show', 'আমার কথাটা দেখাই'), link('#notes', 'info', 'এই ডেমো নিয়ে')), foot()));
}
export function notes(page) {
  page.append(pad(h('h1', 'এই ডেমো নিয়ে'), h('p', 'এটা অ্যাপটা কেমন হবে তার নমুনা, আসল অ্যাপ নয়। চেহারা, পথ আর আচরণ এখান থেকেই মিলিয়ে নিন।'),
    REAL.map(([t, list]) => h('div.card', h('h2', t), dots(list))),
    h('h2', 'কোন বোতাম কোথায় যায়'), MAP.map((m) => h('details.fold.card', h('summary', m.name), h('p.small.dim', m.app ? `আসল অ্যাপে: ${m.app}` : 'আসল অ্যাপে নতুন'), h('div.scroll', h('table', h('tbody', m.rows.map(([a, b]) => h('tr', h('th', a), h('td', b)))))), m.states && h('p.small', h('b', 'অবস্থা: '), m.states), m.hash && h('a', { href: `#${m.hash}` }, 'পাতাটা খুলি'))),
    h('div.card', h('h2', 'Antigravity-কে যা বলবেন'), h('pre', FOR_AGENT), h('button.btn.main', { onclick: () => copy(FOR_AGENT) }, icon('copy'), 'কপি করি'))));
}
