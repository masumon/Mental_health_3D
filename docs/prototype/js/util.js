// Small helpers: elements, icons, data, settings. Texts from data files are always put in as text, never as HTML.
const ICONS = {
  play: 'M8 5.5v13l11-6.5z', pause: 'M8 5.5v13M16 5.5v13', next: 'M9 5.5l6.500 6.500L9 18.500', prev: 'M14.500 5.500L8 12l6.500 6.500', back: 'M14.500 5.500L8 12l6.500 6.500',
  replay: 'M5 12a7 7 0 1 0 2.200-5.100M5 4v4h4', volume: 'M4 10v4h3l5 4V6L7 10zM15.500 9.500a3.600 3.600 0 0 1 0 5M18 7a7 7 0 0 1 0 10', mute: 'M4 10v4h3l5 4V6L7 10zM16 10l4.500 4.500M20.500 10L16 14.500',
  layers: 'M12 4l8 4.200-8 4.300-8-4.300zM4.500 12.200l7.500 4 7.500-4M4.500 16l7.500 4 7.500-4', reset: 'M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5', plus: 'M12 5v14M5 12h14', minus: 'M5 12h14', close: 'M6 6l12 12M18 6L6 18',
  settings: 'M4 7h9M17 7h3M4 17h3M11 17h9M15 4.800v4.400M9 14.800v4.400', phone: 'M6 4h3l1.600 4.300-2 1.500a12 12 0 0 0 5.600 5.600l1.500-2L20 15v3a2 2 0 0 1-2.200 2A15.800 15.800 0 0 1 4 6.200 2 2 0 0 1 6 4z',
  eye: 'M3 12s3.400-6 9-6 9 6 9 6-3.400 6-9 6-9-6-9-6zM12 14.600a2.600 2.600 0 1 0 0-5.200 2.600 2.600 0 0 0 0 5.200z', calendar: 'M4.500 6h15v13.500h-15zM4.500 10h15M8.500 3.800v4M15.500 3.800v4', leaf: 'M5 19C5 10 10 5 19 5c0 9-5 14-14 14zM5 19l7.500-7.500',
  more: 'M5 12h.01M12 12h.01M19 12h.01', talk: 'M4 5.500h16v10.500h-9L7 19.500V16H4zM8 9.500h8M8 12.500h5', doctor: 'M4.500 19.500v-9L12 5l7.500 5.500v9zM12 10.500v5M9.500 13h5',
  together: 'M8.500 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM16.500 11.500a2.400 2.400 0 1 0 0-4.800 2.400 2.400 0 0 0 0 4.800zM3 19c0-3.400 2.400-5.400 5.500-5.400S14 15.600 14 19M15.500 14c2.900-.3 5.500 1.500 5.500 4.500',
  check: 'M5 12.500l4.500 4.500L19 7.500', home: 'M4 11l8-6.500 8 6.500v8.500h-5.500V14h-5v5.500H4z', heart: 'M12 19.500S4 14.800 4 9.300A4.300 4.300 0 0 1 12 7a4.300 4.300 0 0 1 8 2.300c0 5.500-8 10.200-8 10.200z',
  book: 'M12 6.500C10 5 7 4.800 4 5.300v13c3-.5 6-.3 8 1.200 2-1.500 5-1.700 8-1.200v-13c-3-.5-6-.3-8 1.200zM12 6.500v13', body: 'M12 7.500a2.300 2.300 0 1 0 0-4.600 2.300 2.300 0 0 0 0 4.600zM5.500 10.500c4 1 9 1 13 0M9.500 11v4l-1.500 6M14.500 11v4l1.500 6M9.500 15h5',
  show: 'M7 3.500h10v17H7zM9.500 8h5M9.500 11h5M9.500 14h3', search: 'M10.500 17a6.500 6.500 0 1 0 0-13 6.500 6.500 0 0 0 0 13zM15.500 15.500L20 20', low: 'M12 20.500a8.500 8.500 0 1 0 0-17 8.500 8.500 0 0 0 0 17zM9 10v.4M15 10v.4M8.500 16c1.800-2 5.200-2 7 0',
  moon: 'M19.5 14.2A8 8 0 0 1 9.8 4.5a8 8 0 1 0 9.7 9.7z', well: 'M12 20.500a8.500 8.500 0 1 0 0-17 8.500 8.500 0 0 0 0 17zM9 10v.4M15 10v.4M8.300 14c1.900 2.400 5.500 2.400 7.400 0', soso: 'M12 20.500a8.500 8.500 0 1 0 0-17 8.500 8.500 0 0 0 0 17zM9 10v.4M15 10v.4M8.800 15h6.400',
  clock: 'M12 20.500a8.500 8.500 0 1 0 0-17 8.500 8.500 0 0 0 0 17zM12 7.500V12l3 2', left: 'M9 5L5 9l4 4M5 9h8a6 6 0 0 1 0 12h-2', right: 'M15 5l4 4-4 4M19 9h-8a6 6 0 0 0 0 12h2', door: 'M6 20.500v-17h12v17zM14.500 12v.4M3.500 20.500h17', hide: 'M4 4l16 16M9.500 6.400A9.400 9.400 0 0 1 12 6c5.600 0 9 6 9 6a16 16 0 0 1-2.400 3M6 8a15.500 15.500 0 0 0-3 4s3.400 6 9 6a9 9 0 0 0 3.600-.8',
  copy: 'M9 9h11v11H9zM15 9V4H4v11h5', pen: 'M4 20l1-4L16.500 4.500l3 3L8 19z', list: 'M9 6.500h11M9 12h11M9 17.500h11M4.500 6.500h.01M4.500 12h.01M4.500 17.500h.01', info: 'M12 20.500a8.500 8.500 0 1 0 0-17 8.500 8.500 0 0 0 0 17zM12 11v5M12 8v.2',
};
export function icon(name, fill) {
  const s = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  s.setAttribute('viewBox', '0 0 24 24');
  s.setAttribute('class', 'i');
  s.setAttribute('aria-hidden', 'true');
  if (fill) s.style.fill = 'currentColor';
  const p = document.createElementNS('http://www.w3.org/2000/svg', 'path');
  p.setAttribute('d', ICONS[name] ?? ICONS.info);
  s.append(p);
  return s;
}

/** h('a.btn.main', { href: '#calm', onclick }, icon('leaf'), 'শান্ত হই') */
export function h(tag, props, ...kids) {
  const [name, ...cls] = tag.split('.');
  const el = document.createElement(name || 'div');
  if (cls.length) el.className = cls.join(' ');
  if (name === 'button') el.type = 'button';
  if (props && (props instanceof Node || typeof props !== 'object' || Array.isArray(props))) {
    kids.unshift(props);
    props = null;
  }
  for (const [k, v] of Object.entries(props ?? {})) {
    if (v == null || v === false) continue;
    if (k.startsWith('on')) el.addEventListener(k.slice(2), v);
    else if (k === 'style' && typeof v === 'object') for (const [a, b] of Object.entries(v)) a.startsWith('--') ? el.style.setProperty(a, b) : (el.style[a] = b);
    else if (k === 'html') el.innerHTML = v; // only for drawings written in this code
    else el.setAttribute(k, v === true ? '' : v);
  }
  for (const kid of kids.flat(9)) if (kid != null && kid !== false) el.append(kid);
  return el;
}
export const bn = (n) => String(n).replace(/\d/g, (d) => '০১২৩৪৫৬৭৮৯'[d]);

const kept = new Map();
export const data = (name) => {
  if (!kept.has(name))
    kept.set(name, fetch(`./data/${name}.json`).then((r) => {
      if (!r.ok) throw new Error(`${name}: ${r.status}`);
      return r.json();
    }).catch((e) => {
      kept.delete(name);
      throw e;
    }));
  return kept.get(name);
};

/* ---------- settings: on this phone only ---------- */
const KEY = 'mind3d-prototype';
const DEFAULTS = {
  world: 'auto', light: 1, voice: false, nature: true, heart: true, speed: 0.9, pace: 4, text: 1, easy: false, motion: true, stops: false, sex: 'man', keep: true,
};
const read = () => {
  try {
    return JSON.parse(localStorage.getItem(KEY) ?? '{}');
  } catch {
    return {};
  }
};
const store = read();
export const settings = { ...DEFAULTS, ...store.settings };
/** What is remembered besides the choices: whether the first page was seen, and the story left half-way. */
export const memory = { seen: false, last: null, group: null, ...store.memory };
export const save = () => {
  try {
    localStorage.setItem(KEY, JSON.stringify({ settings, memory: settings.keep ? memory : { seen: memory.seen } }));
  } catch {
    /* a private window: everything lasts for this visit */
  }
};
const hears = new Set();
export const onSettings = (fn) => (hears.add(fn), () => hears.delete(fn));
const calm = matchMedia('(prefers-reduced-motion: reduce)');
const dark = matchMedia('(prefers-color-scheme: dark)');
Object.defineProperty(settings, 'still', { get: () => !settings.motion || calm.matches, enumerable: false });
export function world() {
  if (settings.world !== 'auto') return settings.world;
  const forced = document.documentElement.dataset.theme;
  if (forced === 'dark') return 'night';
  const hour = new Date().getHours();
  if (forced !== 'light' && (dark.matches || hour >= 19 || hour < 5)) return 'night';
  return hour >= 17 && forced !== 'light' ? 'dusk' : 'dawn';
}
export function apply() {
  const d = document.documentElement;
  d.dataset.world = world();
  d.dataset.easy = settings.easy ? '1' : '';
  d.dataset.still = settings.still ? '1' : '';
  d.style.setProperty('--scale', String(Math.max(settings.text, settings.easy ? 1.2 : 1)));
  const dim = document.getElementById('dim');
  if (dim) dim.style.opacity = String((1 - settings.light) * 0.9);
}
export function set(patch) {
  Object.assign(settings, patch);
  save();
  apply();
  for (const fn of hears) fn(patch);
}
export const reset = () => set({ ...DEFAULTS });
dark.addEventListener('change', apply);
new MutationObserver(apply).observe(document.documentElement, { attributeFilter: ['data-theme'] });

/* ---------- pictures from the sheets ---------- */
export function cover(index, props) {
  const col = index % 8, row = (index / 8) | 0;
  return h('div.pic', { ...props, style: { backgroundImage: 'url(./img/covers.webp)', backgroundSize: '800% auto', backgroundPosition: `${(col / 7) * 100}% ${(row / 7) * 100}%` } });
}
/** Picture `i` of a story's own sheet: four in a row. */
export function still(id, i, count) {
  const rows = Math.ceil(count / 4), col = i % 4, row = (i / 4) | 0;
  return h('div.pic', { style: { backgroundImage: `url(./img/stories/${id}.webp)`, backgroundSize: `400% ${rows * 100}%`, backgroundPosition: `${(col / 3) * 100}% ${rows > 1 ? (row / (rows - 1)) * 100 : 0}%` } });
}

let timer = 0;
export function toast(text) {
  const t = document.getElementById('toast');
  t.textContent = text;
  t.classList.add('on');
  clearTimeout(timer);
  timer = setTimeout(() => t.classList.remove('on'), 3200);
}
export async function copy(text) {
  try {
    await navigator.clipboard.writeText(text);
    toast('কপি হয়েছে');
  } catch {
    toast('কপি হয়নি। লেখাটা চেপে ধরে বেছে নিন।');
  }
}

/** A sheet from below. Returns a function that closes it. */
export function modal(title, body, { onclose, plain } = {}) {
  const before = document.activeElement;
  const shut = () => {
    veil.remove();
    removeEventListener('keydown', key);
    before?.focus?.({ preventScroll: true });
    onclose?.();
  };
  const key = (e) => {
    if (e.key === 'Escape') shut();
    if (e.key !== 'Tab') return;
    const all = [...veil.querySelectorAll('button, a[href], input, textarea, summary')].filter((x) => x.offsetParent);
    const edge = e.shiftKey ? all[0] : all.at(-1);
    if (document.activeElement === edge) {
      e.preventDefault();
      (e.shiftKey ? all.at(-1) : all[0]).focus();
    }
  };
  const close = h('button.ic', { 'aria-label': 'বন্ধ করুন', onclick: () => shut() }, icon('close'));
  const veil = h('div.veil', { onclick: (e) => e.target === veil && !plain && shut() },
    h('div.modal', { role: 'dialog', 'aria-modal': 'true', 'aria-label': title }, !plain && h('div.row', h('h2.grow', title), close), body));
  document.body.append(veil);
  addEventListener('keydown', key);
  (plain ? veil.querySelector('button, a') : close)?.focus({ preventScroll: true });
  shut.el = veil;
  return shut;
}
export const pressed = (group, value) => {
  for (const b of group.children) b.setAttribute('aria-pressed', String(b.dataset.v === String(value)));
};
/** One choice out of a few, as chips. */
export function choice(legend, options, value, onpick, scroll) {
  const box = h(`div.chips${scroll ? '.scrollx' : ''}`, { role: 'group', 'aria-label': legend }, options.map(([v, label]) =>
    h('button.chip', { 'data-v': String(v), 'aria-pressed': String(v === value), onclick: () => (pressed(box, v), onpick(v)) }, label)));
  return box;
}

/** Where in the body a story is felt. */
export const PLACE = { head: 'মাথায়', face: 'মুখে', neck: 'ঘাড়ে, গলায়', chest: 'বুকে', belly: 'পেটে', back: 'পিঠে', hands: 'হাতে', whole: 'সারা শরীরে' };
