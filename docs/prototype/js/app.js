// The frame: the way in, the top and bottom bars, going back, hiding the page, settings and the first three questions.
import { apply, choice, h, icon, memory, modal, reset, save, set, settings, toast, world } from './util.js';
import { around, bengali, heart, quiet, say } from './sound.js';
import * as P from './pages.js';
import { bodyPage, insidePage } from './body-page.js';
import { storyDoor } from './story.js';

const page = document.getElementById('page'), top = document.getElementById('top'), bar = document.getElementById('bar'), root = document.getElementById('app');

/** Every address, its name, the way in the bottom bar it belongs to, and where "back" goes when there is nothing behind. */
export const ROUTES = {
  home: { fn: P.home, name: '', tab: 'home' },
  body: { fn: bodyPage, name: 'শরীর', tab: 'body', up: 'home' },
  inside: { fn: (p, arg, app) => (arg ? insidePage(p, arg, app) : P.insideList(p, arg, app)), name: 'আমার ভেতরে কী হচ্ছে?', tab: 'body', up: (arg) => (arg ? 'inside' : 'body') },
  feel: { fn: P.feel, name: 'কেমন লাগছে?', tab: 'home', up: 'home' },
  stories: { fn: P.stories, name: 'গল্প', tab: 'stories', up: (arg) => (arg ? 'stories' : 'home') },
  story: { fn: storyDoor, name: 'গল্প', tab: 'stories', up: 'stories' },
  calm: { fn: P.calm, name: 'শান্ত হই', tab: 'calm', up: 'home' },
  practice: { fn: P.practice, name: 'চর্চা', tab: 'calm', up: (arg) => (arg ? 'practice' : 'calm') },
  help: { fn: P.help, name: 'সাহায্য', tab: null, up: (arg) => (arg ? 'help' : 'home') },
  near: { fn: P.near, name: 'পাশের মানুষের জন্য', tab: 'home', up: 'home' },
  family: { fn: P.family, name: 'আমার কথাটা দেখাই', tab: 'home', up: 'home' },
  poster: { fn: P.poster, name: 'দেয়ালের পাতা', tab: 'home', up: 'home' },
  plan: { fn: P.plan, name: 'আমার নিজের নোট', tab: 'calm', up: 'home' },
  adults: { fn: P.adults, name: 'বড়দের কথা', tab: 'stories', up: 'stories' },
  safety: { fn: P.safety, name: 'নিরাপদ থাকা', tab: null, up: 'help' },
  sources: { fn: P.sources, name: 'সূত্র ও প্রমাণ', tab: 'home', up: 'about' },
  about: { fn: P.about, name: 'পরিচিতি', tab: 'home', up: 'home' },
  notes: { fn: P.notes, name: 'এই ডেমো নিয়ে', tab: 'home', up: 'home' },
  calendar: { fn: P.calendar, name: '', tab: null, up: 'home' },
};
const parse = (hash) => {
  const [name, ...rest] = hash.replace(/^#/, '').split('-');
  return ROUTES[name] ? { name, arg: rest.join('-') } : { name: 'home', arg: '' };
};

let leaves = [], pauses = [], here = null, turn = 0;
/** Pages already walked through. The browser's own back button works as well. */
const trail = [];
export const app = {
  adult: false,
  go: (to) => (location.hash = `#${to}`),
  again: () => show(true),
  title: (t) => {
    const el = top.querySelector('.name');
    if (el) el.textContent = t;
  },
  /** Runs once when the page is left. */
  leave: (fn) => leaves.push(fn),
  /** Runs when something opens over the page. */
  pause: (fn) => pauses.push(fn),
  /** The dark stage under a clear top bar. */
  stagePage: (on) => root.classList.toggle('over', on),
  /** The same, and without the bottom bar: nothing else asks for attention while a story runs. */
  immerse: (on) => {
    root.classList.toggle('over', on);
    bar.hidden = on;
  },
  back() {
    const up = ROUTES[here.name].up;
    if (trail.length > 1) {
      trail.pop();
      const to = trail.pop();
      return location.replace(to || '#home');
    }
    app.go(typeof up === 'function' ? up(here.arg) : up ?? 'home');
  },
  hide() {
    quiet();
    hidden = location.hash || '#home';
    location.replace('#calendar');
  },
  show() {
    const to = hidden || '#home';
    hidden = '';
    location.replace(to);
  },
};
let hidden = '';

function bars(r) {
  const secret = here.name === 'calendar';
  top.hidden = secret;
  bar.hidden = secret;
  top.replaceChildren(
    here.name === 'home' ? h('span', { style: { width: '8px' } }) : h('button.ic', { 'aria-label': 'পেছনে', onclick: app.back }, icon('back')),
    h('div.name', r.name),
    h('button.ic', { 'aria-label': 'পাতা লুকান', title: 'পাতা লুকান', onclick: app.hide }, icon('calendar')),
    h('button.ic', { 'aria-label': 'আরামের সেটিংস', title: 'আরামের সেটিংস', onclick: () => settingsSheet() }, icon('settings')),
    here.name === 'help' && !here.arg ? null : h('a.helpbtn', { href: '#help' }, 'সাহায্য'),
  );
  [...top.childNodes].forEach((n) => n.nodeType === 3 && n.remove());
  if (!bar.children.length)
    bar.append(...[['home', 'home', 'শুরু'], ['body', 'body', 'শরীর'], ['stories', 'book', 'গল্প'], ['calm', 'leaf', 'শান্ত হই']].map(([id, pic, name]) =>
      h('a', { href: `#${id}`, 'data-id': id, onclick: (e) => {
        if (location.hash === `#${id}`) e.preventDefault(), scrollTo({ top: 0, behavior: settings.still ? 'auto' : 'smooth' });
      } }, h('span.pill', icon(pic)), name)));
  for (const a of bar.children) a.dataset.id === r.tab ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current');
}

async function show(same) {
  const me = ++turn;
  for (const fn of leaves.splice(0)) try {
    fn();
  } catch (e) {
    console.warn(e);
  }
  pauses = [];
  quiet();
  heart(0);
  document.querySelectorAll('.veil').forEach((v) => v.remove());
  here = parse(location.hash);
  if (!same && here.name !== 'calendar') {
    const now = location.hash || '#home';
    if (trail.at(-1) !== now) trail.push(now);
    if (trail.length > 60) trail.shift();
  }
  const r = ROUTES[here.name];
  root.classList.remove('over');
  bars(r);
  document.title = here.name === 'calendar' ? 'ক্যালেন্ডার' : 'মন ও মস্তিষ্ক 3D ডেমো';
  const box = h('div', { style: { display: 'contents' } });
  page.replaceChildren(box);
  scrollTo(0, 0);
  around(here.name === 'calm' ? 'calm' : here.name === 'home' ? 'home' : null);
  try {
    await r.fn(box, here.arg, app);
  } catch (e) {
    console.error(e);
    if (me !== turn) return;
    // One broken page never takes the way out with it.
    root.classList.remove('over');
    box.replaceChildren(h('div.pad', h('h1', 'এই পাতাটা আনা গেল না'), h('p', 'ইন্টারনেট দেখে আবার চেষ্টা করুন।'), h('button.btn.main', { onclick: () => show(true) }, icon('replay'), 'আবার চেষ্টা'), h('a.btn.line', { href: '#home' }, 'শুরুর পাতা')));
  }
  if (me !== turn) return;
  const head = page.querySelector('.pad h1'), name = top.querySelector('.name');
  if (head) {
    const eye = new IntersectionObserver(([e]) => name.classList.toggle('twin', e.isIntersecting), { rootMargin: '-50px 0px 0px' });
    name.classList.add('twin');
    eye.observe(head);
    app.leave(() => eye.disconnect());
  }
  if (!same) page.focus({ preventScroll: true });
}
addEventListener('hashchange', () => show());

/* ---------- settings ---------- */
export function settingsSheet() {
  for (const fn of pauses) fn();
  const flip = (name, key, note, on = (v) => set({ [key]: v })) => {
    const b = h('button.switch', { role: 'switch', 'aria-checked': String(!!settings[key]), onclick: () => (on(!settings[key]), b.setAttribute('aria-checked', String(!!settings[key]))) }, h('span', name, note && h('span.small.dim', { style: { display: 'block' } }, note)), h('i'));
    return b;
  };
  const part = (name, ...kids) => h('fieldset', h('legend', name), kids);
  const voiceNote = () => (bengali() ? 'ডেমোতে ফোনের নিজের কণ্ঠ। আসল অ্যাপে রেকর্ড করা কণ্ঠ।' : 'এই ফোনে বা ব্রাউজারে বাংলা কণ্ঠ পাওয়া যায়নি। কথাগুলো লেখা থাকবে।');
  const body = h('div.stack',
    part('কোন আলো?', choice('কোন আলো', [['auto', 'সময়ের সঙ্গে'], ['dawn', 'ভোর'], ['dusk', 'গোধূলি'], ['night', 'রাত']], settings.world, (v) => set({ world: v }))),
    part('পর্দার উজ্জ্বলতা', choice('উজ্জ্বলতা', [[1, 'পুরো'], [0.85, 'একটু কম'], [0.7, 'কম'], [0.55, 'খুব কম']], settings.light, (v) => set({ light: v }))),
    part('লেখার আকার', choice('লেখার আকার', [[1, 'সাধারণ'], [1.15, 'বড়'], [1.3, 'আরও বড়'], [1.5, 'সবচেয়ে বড়']], settings.text, (v) => set({ text: v })), flip('বড় ও সহজ', 'easy', 'বোতাম আর লেখা বড় হয়')),
    part('শব্দ', flip('কণ্ঠ', 'voice', voiceNote(), (v) => {
      set({ voice: v });
      if (v && !say('এখানে কোনো তাড়া নেই।')) toast('বাংলা কণ্ঠ পাওয়া যায়নি।');
    }), flip('পেছনের নরম শব্দ', 'nature', 'পাতায় বৃষ্টি, দূরের সুর', (v) => (set({ nature: v }), around())), flip('হৃৎস্পন্দনের শব্দ', 'heart')),
    part('গল্পের গতি', choice('গতি', [[0.75, 'ধীর'], [0.9, 'আরামের'], [1.15, 'একটু দ্রুত']], settings.speed, (v) => set({ speed: v })), flip('প্রতিটা ধাপের শেষে থামুক', 'stops')),
    part('নড়াচড়া', flip('ছবি নড়বে', 'motion', 'মাথা ঘুরলে বন্ধ রাখুন')),
    part('গোপনীয়তা', flip('কোথায় থেমেছি, মনে রাখুক', 'keep', 'শুধু এই ফোনে। বড়দের আর ঘরের কথার গল্প কখনো রাখা হয় না।'),
      h('button.btn.line', { onclick: () => {
        Object.assign(memory, { seen: true, last: null, group: null });
        reset();
        save();
        shut();
        toast('সব মুছে আগের মতো হয়েছে');
      } }, icon('reset'), 'সব মুছে আগের মতো করুন')));
  const shut = modal('আরামের সেটিংস', body);
}

/* ---------- the first time ---------- */
function welcome() {
  const done = (to) => {
    memory.seen = true;
    save();
    shut();
    if (to) app.go(to);
  };
  const box = h('div.stack', { style: { paddingBottom: '6px' } });
  const one = () => box.replaceChildren(h('h1', 'এখানে কোনো তাড়া নেই।'), h('p', 'কিছু ভুল হবে না। যখন খুশি থামা যায়।'),
    h('button.btn.big.main', { onclick: () => done('calm') }, icon('leaf'), 'এখন অস্থির লাগছে'),
    h('button.btn.big', { onclick: () => {
      set({ voice: true });
      if (!bengali()) toast('এই ফোনে বাংলা কণ্ঠ পাওয়া যায়নি। কথাগুলো লেখা থাকবে।');
      two();
    } }, icon('volume'), 'কণ্ঠসহ দেখি'),
    h('button.btn.big.line', { onclick: () => (set({ voice: false }), two()) }, icon('eye'), 'চুপচাপ দেখি'), h('button.btn.wide', { style: { background: 'none' }, onclick: () => done() }, 'বাদ দিই'));
  const two = () => {
    const size = (easy, name) => h('button.card', { 'aria-pressed': String(settings.easy === easy), style: { textAlign: 'center', justifyItems: 'center', borderWidth: '2px', borderColor: settings.easy === easy ? 'var(--accent)' : '' }, onclick: () => (set({ easy }), two()) }, h('span', { style: { font: `600 ${easy ? 2.6 : 1.6}rem/1.2 var(--head)` } }, 'অ'), h('b', name));
    box.replaceChildren(h('h1', 'কীভাবে দেখতে আরাম লাগে?'), h('div.two', size(false, 'সাধারণ'), size(true, 'বড় ও সহজ')),
      h('b', 'কোন আলো ভালো লাগে?'), choice('কোন আলো', [['auto', 'সময়ের সঙ্গে'], ['dawn', 'ভোর'], ['dusk', 'গোধূলি'], ['night', 'রাত']], settings.world, (v) => set({ world: v })),
      h('button.btn.big.main', { onclick: three }, 'এটাই ভালো'), h('button.btn.wide', { style: { background: 'none' }, onclick: () => done() }, 'বাদ দিই'));
    box.querySelector('button').focus({ preventScroll: true });
  };
  const three = () => {
    box.replaceChildren(h('h1', 'এটা শুধু আপনার জন্য।'),
      h('div.stack', [['calendar', 'কেউ কাছে এলে ওপরের ক্যালেন্ডার চিহ্ন ছুঁন। পাতাটা সাধারণ ক্যালেন্ডার হয়ে যাবে।'], ['replay', 'ফিরতে চাইলে আজকের তারিখে পরপর দুবার ছুঁন।'], ['hide', 'কী দেখলেন, তা এই ফোন থেকে কোথাও যায় না। কোনো অ্যাকাউন্টও লাগে না।']].map(([i, t]) => h('div.row', icon(i), h('p.grow', t)))),
      h('button.btn.big.main', { onclick: () => done() }, 'এবার দেখি'));
    box.querySelector('button').focus({ preventScroll: true });
  };
  one();
  const shut = modal('শুরু', box, { plain: true });
}
export { welcome };

/* ---------- start ---------- */
apply();
setInterval(() => settings.world === 'auto' && document.documentElement.dataset.world !== world() && apply(), 60000);
document.addEventListener('visibilitychange', () => document.hidden && pauses.forEach((fn) => fn()));
app.settings = settingsSheet;
app.welcome = welcome;
show().then(() => {
  if (!memory.seen && here.name === 'home') welcome();
});
