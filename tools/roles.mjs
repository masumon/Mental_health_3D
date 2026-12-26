// The whole app as other people meet it, after `npm run build`: small and lying phones, large words, and the roles of docs/ui-plan.md, part 7.
// node tools/roles.mjs fit [small|lying|large|easy|wide-words ...]  every page: cut words, small or covered buttons, no name, sideways scroll
// node tools/roles.mjs role [1 2 3 ...]                      what each role must be able to do, done by touch
// It finds what a machine can find. It does not prove what a real person understands or feels. Role 7 is TalkBack: tools/talkback.py.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { freemem } from 'node:os';
import { PHONE, launch, ready, serve } from '../tests/e2e/lib.mjs';

const [what = 'fit', ...pick] = process.argv.slice(2);
const site = await serve();
const browser = await launch();
mkdirSync('test-results/roles', { recursive: true });
const size = (width, height) => ({ ...PHONE, viewport: { width, height }, deviceScaleFactor: 1 });
const START = /শুরু করুন|এখান থেকে দেখুন/;

async function open(hash, { device = size(360, 640), settings = {}, fresh = false } = {}) {
  // This PC is somebody's desk. Five pages at a time, in three runs at once, left 0.8 GB free on 2026-12-25; now two, and a page waits for room.
  for (let i = 0; i < 30 && freemem() < 3e9; i++) await new Promise((ok) => setTimeout(ok, 2000));
  const ctx = await browser.newContext(device);
  ctx.setDefaultTimeout(20000);
  const page = await ctx.newPage();
  page.errors = [];
  page.on('pageerror', (e) => page.errors.push(e.message));
  await page.addInitScript(
    ([s, f]) => {
      if (sessionStorage.getItem('roles')) return;
      sessionStorage.setItem('roles', '1');
      if (!f) localStorage.setItem('mind3d.settings.v2', JSON.stringify({ quality: 'lite', muted: true, ...s }));
    },
    [settings, fresh],
  );
  await page.goto(site.url + hash);
  await page.locator('main').first().waitFor();
  return page;
}

/** Everything on the page that a finger or an eye would trip over. */
const look = () => {
  const out = [];
  const short = (e) =>
    `${e.tagName.toLowerCase()}${typeof e.className === 'string' && e.className ? '.' + e.className.trim().split(/\s+/).join('.') : ''} "${(e.getAttribute('aria-label') || e.innerText || e.closest('label')?.innerText || '').replace(/\s+/g, ' ').slice(0, 28)}"`;
  const top = [...document.querySelectorAll('dialog[open]')].pop() ?? document.body;
  const seen = (e) =>
    e.checkVisibility({ opacityProperty: true, visibilityProperty: true }) && !e.closest('.sr, .skip, [aria-hidden="true"], .label3d');
  const wide = document.documentElement.scrollWidth - innerWidth;
  if (wide > 0) out.push(`sideways ${wide}px`);
  // Words: cut by a box that hides what does not fit, or past the edge of the screen.
  for (const e of top.querySelectorAll('*')) {
    if (![...e.childNodes].some((n) => n.nodeType === 3 && n.data.trim()) || !seen(e)) continue;
    // Its own words only: a child with words is looked at by itself, and one meant for screen readers alone is not seen at all.
    const boxes = [...e.childNodes]
      .filter((n) => n.nodeType === 3 && n.data.trim())
      .flatMap((n) => {
        const range = document.createRange();
        range.selectNodeContents(n);
        return [...range.getClientRects()];
      })
      .filter((b) => b.width);
    if (!boxes.length) continue;
    const r = {
      left: Math.min(...boxes.map((b) => b.left)),
      right: Math.max(...boxes.map((b) => b.right)),
      top: Math.min(...boxes.map((b) => b.top)),
      bottom: Math.max(...boxes.map((b) => b.bottom)),
    };
    let rolls = false;
    for (let b = e; b && b !== document.documentElement; b = b.parentElement) {
      const s = getComputedStyle(b);
      const box = b.getBoundingClientRect();
      if (/auto|scroll/.test(s.overflowX)) rolls = true;
      // Left out whole is a choice; cut in the middle is a fault.
      if (/hidden|clip/.test(s.overflowY) && (r.top >= box.bottom - 2 || r.bottom <= box.top + 2)) break;
      if (/hidden|clip/.test(s.overflowX) && !rolls && (r.right > box.right + 2 || r.left < box.left - 2))
        out.push(`cut across ${short(e)}`);
      if (/auto|scroll/.test(s.overflowY)) break;
      if (/hidden|clip/.test(s.overflowY) && b !== document.body && (r.bottom > box.bottom + 6 || r.top < box.top - 6))
        out.push(`cut down ${short(e)}`);
    }
    if (!rolls && (r.right > innerWidth + 1 || r.left < -1)) out.push(`past the edge ${short(e)}`);
  }
  const touch = [...top.querySelectorAll('button, a[href], summary, input, select, textarea, [role=tab]')].filter(seen);
  for (const e of touch) {
    const hit = e.matches('input[type=radio], input[type=checkbox]') ? (e.closest('label') ?? e) : e;
    hit.scrollIntoView({ block: 'center', inline: 'center', behavior: 'instant' });
    const r = hit.getBoundingClientRect();
    if (!r.width || !r.height) continue;
    const inline = getComputedStyle(e).display === 'inline';
    // A touch zone may be larger than what is drawn (::before, ::after): what counts is where the finger is answered.
    const mine = (x, y) => {
      const t = document.elementFromPoint(x, y);
      return t && (hit.contains(t) || (t.contains(hit) === false && t.closest('label') === hit));
    };
    const cx = r.left + r.width / 2;
    const cy = r.top + r.height / 2;
    if (r.height < 47.5 && !inline && !(mine(cx, cy - 23) && mine(cx, cy + 23))) out.push(`low ${Math.round(r.height)}px ${short(e)}`);
    // The dots of a story or a practice are narrower; the arrows beside them do the same and are whole.
    // In the frame of the top bar 44 wide and 48 high is enough.
    if (r.width < 47.5 && !inline && !e.closest('.steps, .dots') && !(mine(cx - 23, cy) && mine(cx + 23, cy)))
      out.push(`narrow ${Math.round(r.width)}px ${short(e)}`);
    if (!e.disabled && !inline && !mine(cx, cy)) {
      const t = document.elementFromPoint(cx, cy);
      out.push(`covered ${short(e)} by ${t ? short(t) : 'the edge of the screen'}`);
    }
    if (!(
      e.getAttribute('aria-label') ||
      e.getAttribute('aria-labelledby') ||
      e.innerText?.trim() ||
      e.closest('label')?.innerText.trim() ||
      e.labels?.length ||
      e.querySelector('img[alt]:not([alt=""])')
    ))
      out.push(`no name ${short(e)}`);
  }
  // Buttons that lie on one another.
  for (let i = 0; i < touch.length; i++)
    for (let k = i + 1; k < touch.length; k++) {
      const [a, b] = [touch[i], touch[k]];
      if (a.contains(b) || b.contains(a) || a.matches('input') || b.matches('input')) continue;
      if (!!a.closest('main') !== !!b.closest('main')) continue;
      const p = a.getBoundingClientRect();
      const q = b.getBoundingClientRect();
      const x = Math.min(p.right, q.right) - Math.max(p.left, q.left);
      const y = Math.min(p.bottom, q.bottom) - Math.max(p.top, q.top);
      if (x <= 3 || y <= 3) continue;
      // Only what is really in sight at that place: a list that rolls under a button is not lying on it.
      const there = document.elementsFromPoint(Math.max(p.left, q.left) + x / 2, Math.max(p.top, q.top) + y / 2);
      if (there.includes(a) && there.includes(b)) out.push(`on one another ${short(a)} + ${short(b)}`);
    }
  scrollTo(0, 0);
  return [...new Set(out)];
};
const unfold = (p) => p.evaluate(() => document.querySelectorAll('details').forEach((d) => (d.open = true)));
const settle = (p, ms = 700) => p.waitForTimeout(ms);

const PLAIN =
  `#/ #/feel #/near #/topics #/topics/care #/adults #/family #/family/tension #/plan #/poster #/explore #/body #/body/of-tension #/inside #/calm
  #/practice #/practice/breath #/practice/muscle #/help #/help/danger #/help/talk #/help/doctor #/help/alone #/sources #/about #/calendar #/nowhere #/lesson/tension`.split(
    /\s+/,
  );
const button = (p, name) => p.getByRole('button', { name, exact: typeof name === 'string' });
/** Pages that need a touch or two before they are there. */
const DEEP = {
  'story playing': async (o) => {
    const p = await open('#/lesson/tension', o);
    await button(p, START).click();
    await ready(p);
    return p;
  },
  'story question': async (o) => {
    const p = await open('#/lesson/panic-attack', o);
    await button(p, START).click();
    await ready(p);
    await p.locator('.steps button').nth(1).click({ force: true });
    await p.locator('.ask').waitFor({ timeout: 90000 });
    return p;
  },
  'story sheet': async (o) => {
    const p = await DEEP['story playing'](o);
    await button(p, 'আরও').click();
    return p;
  },
  'story end': async (o) => {
    const p = await DEEP['story playing'](o);
    await p.locator('.steps button').last().click({ force: true });
    await settle(p, 900);
    await button(p, 'পরের ধাপ').click();
    await p.getByRole('heading', { name: 'আজ এটুকুই যথেষ্ট' }).waitFor();
    return p;
  },
  settings: async (o) => {
    const p = await open('#/', o);
    await button(p, 'আরাম').click();
    return p;
  },
  'welcome 1': (o) => open('#/', { ...o, fresh: true }),
  'welcome 2': async (o) => {
    const p = await open('#/', { ...o, fresh: true });
    await button(p, 'চুপচাপ দেখুন').click();
    if (o.settings?.easy) await button(p, 'বড় ও সহজ').click();
    return p;
  },
  'welcome 3': async (o) => {
    const p = await DEEP['welcome 2'](o);
    await button(p, 'এটাই ভালো').click();
    return p;
  },
  adults: async (o) => {
    const p = await open('#/adults', o);
    await button(p, /১৮ বা তার বেশি/).click();
    return p;
  },
};
const SHAPES = {
  small: { device: size(360, 640) },
  lying: { device: size(640, 360) },
  large: { device: size(360, 640), settings: { textScale: 1.5 } },
  easy: { device: size(360, 640), settings: { textScale: 1.5, easy: true } },
  'lying-large': { device: size(640, 360), settings: { textScale: 1.5 } },
};

/** Where the time goes, so that a slow part is seen. */
const took = [];
async function fit() {
  const shapes = pick.filter((n) => SHAPES[n]);
  const only = pick.filter((n) => !SHAPES[n]).join(' ');
  // The slow ones first, so that nothing long is left for the end.
  const jobs = (shapes.length ? shapes : Object.keys(SHAPES)).flatMap((shape) =>
    [...Object.keys(DEEP), ...PLAIN].filter((n) => !only || n === only).map((name) => [shape, name]),
  );
  if (!jobs.length) return [`STUCK nothing is called "${only}"`];
  const found = [];
  const work = async () => {
    for (let job; (job = jobs.shift());) {
      const [shape, name] = job;
      const began = Date.now();
      let p;
      try {
        p = DEEP[name] ? await DEEP[name](SHAPES[shape]) : await open(name, SHAPES[shape]);
        await settle(p);
        await p.screenshot({ path: `test-results/roles/${shape}-${name.replace(/[#/ ]+/g, '_')}.png` });
        await unfold(p);
        await settle(p, 300);
        for (const f of await p.evaluate(look)) found.push(`${shape} | ${name} | ${f}`);
        for (const e of p.errors) found.push(`${shape} | ${name} | error ${e}`);
      } catch (e) {
        found.push(`${shape} | ${name} | STUCK ${String(e.message).split('\n')[0]}`);
        await p?.screenshot({ path: `test-results/roles/stuck-${shape}.png` }).catch(() => {});
      }
      for (const c of browser.contexts()) if (p && c === p.context()) await c.close();
      took.push([Date.now() - began, `${shape} ${name}`]);
    }
  };
  await Promise.all(Array.from({ length: 2 }, work));
  return found.sort();
}

// ---- The roles. Each does its task by touch, by what the screen shows. A line that comes back is a place where that person is stopped.
const NEW = { fresh: true };
const box = async (l) => (await l.boundingBox()) ?? { x: 0, y: 0, width: 0, height: 0 };
const tap = async (p, l, dx = 0) => {
  await l.scrollIntoViewIfNeeded();
  const b = await box(l);
  await p.touchscreen.tap(b.x + b.width / 2 + dx, b.y + b.height / 2);
  await settle(p, 450);
};
/** The largest thing to touch that is in sight now. */
const largest = async (p) => {
  const i = await p.evaluate(() => {
    let best = -1;
    let size = 0;
    [...document.querySelectorAll('button, a[href]')].forEach((e, n) => {
      const r = e.getBoundingClientRect();
      const strong = e.matches('.btn:not(.quiet, .bare), .icon.main') ? 4 : 1;
      const t = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2);
      if (!t || !e.contains(t) || r.width * r.height * strong <= size) return;
      size = r.width * r.height * strong;
      best = n;
    });
    return best;
  });
  return p.locator('button, a[href]').nth(i);
};
const at = (p) => p.evaluate(() => location.hash || '#/');
const inSight = async (p, l) => {
  const b = await l.boundingBox().catch(() => null);
  return !!b && b.y >= 0 && b.y + b.height <= p.viewportSize().height;
};
const ADULT = ['marriage-health', 'shame-cycle'];
/** Words that no page may say to anyone. A real person's harsh words inside a story are the story's own matter and are read by hand. */
// "পাগল হয়ে যাচ্ছি" is the person's own fear, quoted in a source note; it names nobody.
const NEVER = /পাগল(?! হয়ে যাচ্ছি)|মানিয়ে নিন|সেরে যাবে|কেমিক্যাল ইমব্যালান্স|গ্যারান্টি|আপনার দোষ/;

/** Several at once, each in a page of its own that is closed after it. */
const each = async (list, look, n = 2) => {
  const left = [...list];
  await Promise.all(
    Array.from({ length: n }, async () => {
      for (let x; (x = left.shift()) !== undefined;) await look(x);
    }),
  );
};
/** Every page is opened once, and what roles 9, 11 and 12 ask of it is read together. */
let read;
const facts = () =>
  (read ??= (async () => {
    const all = new Map();
    await each(PLAIN, async (hash) => {
      const p = await open(hash);
      await settle(p, 300);
      const seen = await p.evaluate(() => {
        const inSight = (e) => e.checkVisibility({ visibilityProperty: true }) && !e.closest('details:not([open])');
        return {
          h1: [...document.querySelectorAll('h1')].filter(inSight).length,
          full: [...document.querySelectorAll('main .btn:not(.quiet, .bare, [aria-pressed]), main .call-card.main')]
            .filter(inSight)
            .map((e) => e.innerText.replace(/\s+/g, ' ').slice(0, 24)),
        };
      });
      await unfold(p);
      const rest = await p.evaluate(() => ({
        links: [...document.querySelectorAll('a[href]')].map((a) => a.getAttribute('href')),
        words: document.querySelector('main').innerText,
      }));
      all.set(hash, { ...seen, ...rest });
      await p.context().close();
    });
    return all;
  })());

const ROLES = {
  async 1(bad) {
    // Words are turned into grey bars: only pictures, marks and places are left.
    const cover = (p) =>
      p.addStyleTag({
        content:
          '*:not(svg, svg *) { color: transparent !important; text-shadow: none !important; } ::placeholder { color: transparent !important; }',
      });
    const p = await open('#/', { fresh: true });
    for (const [page, hash] of [
      ['welcome', ''],
      ['home', '#/'],
      ['topics', '#/topics'],
      ['help', '#/help'],
      ['danger', '#/help/danger'],
      ['calm', '#/calm'],
      ['story', '#/lesson/tension'],
    ]) {
      const q = page === 'welcome' ? p : await open(hash);
      const bare = await q.evaluate(() =>
        [...document.querySelectorAll('main a[href], main button, .top a, .top button')]
          .filter(
            (e) =>
              e.checkVisibility({ visibilityProperty: true }) &&
              e.getBoundingClientRect().top < innerHeight &&
              !e.closest('details:not([open]), .dots'),
          )
          .filter((e) => ![...e.querySelectorAll('svg, img, i')].some((x) => x.getBoundingClientRect().width > 0) && !e.closest('.pairs'))
          .map((e) => e.innerText.replace(/\s+/g, ' ').slice(0, 30)),
      );
      for (const b of bare) bad(page, `no picture on "${b}"`);
      await q
        .locator('.hear')
        .first()
        .waitFor({ timeout: 5000 })
        .catch(() => {}); // a page that is still coming is not a silent one
      if (page !== 'topics' && !(await q.locator('.hear').count())) bad(page, 'nothing to listen to');
      await cover(q).catch(() => {});
      await q.screenshot({ path: `test-results/roles/covered-${page}.png` });
      await q.context().close();
    }
    const h = await open('#/');
    await tap(h, h.locator('.sos'));
    await tap(h, h.locator('.doors a').first());
    if (!(await inSight(h, h.locator('a[href="tel:999"]').first()))) bad('help', '999 is not in sight after two touches');
  },
  async 2(bad) {
    const p = await open('#/', { settings: {} });
    await tap(p, button(p, 'আরাম'));
    const large = p.locator('dialog input[name="textScale"]').last();
    await tap(p, large.locator('xpath=ancestor::label'));
    const scale = await p.evaluate(() => getComputedStyle(document.documentElement).getPropertyValue('--scale'));
    if (Number(scale) < 1.5) bad('settings', `words did not grow (${scale})`);
    await p.keyboard.press('Escape');
    // The sheet takes its own step off the history; an address opened in the same instant would be undone by it.
    await settle(p, 400);
    await p.goto(`${site.url}#/lesson/tension`);
    await tap(p, button(p, START));
    await ready(p);
    const pause = button(p, 'থামান');
    if (!(await inSight(p, pause))) bad('story', 'pause is out of sight');
    await tap(p, pause);
    if ((await p.locator('main.lesson').getAttribute('data-status')) !== 'paused') bad('story', 'did not stop');
  },
  async 3(bad) {
    const p = await open('#/', NEW);
    await tap(p, button(p, 'কণ্ঠসহ দেখুন'));
    await tap(p, button(p, 'এটাই ভালো'));
    await tap(p, button(p, 'এবার দেখুন'));
    await tap(p, p.locator('a.door[href="#/topics"]'));
    await tap(p, p.locator('main .tiles a, main .ways a, main .feels a').first());
    for (let n = 0; n < 3 && !(await at(p)).startsWith('#/lesson'); n++)
      await tap(p, p.locator('main .feels a, main .ways a, main .cards a, main .btn.first').first());
    if (!(await at(p)).startsWith('#/lesson')) return bad('topics', `no story after five touches, at ${await at(p)}`);
    await tap(p, button(p, START));
    await ready(p);
    for (let n = 0; n < 6 && (await at(p)) !== '#/'; n++) await tap(p, p.locator('.top .brand'));
    if ((await at(p)) !== '#/') bad('story', 'the arrow does not lead home');
    await p.context().close();
    // Every page alone: a way back that is seen, and home in three touches at most.
    const alone = async (hash) => {
      const p = await open(hash);
      let n = 0;
      for (; n < 4 && (await at(p)) !== '#/'; n++) {
        const home = p.locator('.tabs-bar a[href="#/"]');
        await tap(p, (await home.count()) ? home : p.locator('.top .brand'));
      }
      if ((await at(p)) !== '#/') bad(hash, 'no way home');
      else if (n > 3) bad(hash, `${n} touches to come home`);
      await p.context().close();
    };
    await each(
      PLAIN.filter((h) => !['#/', '#/calendar'].includes(h)),
      alone,
    );
  },
  async 4(bad) {
    for (const [name, o] of [
      ['welcome', NEW],
      ['home', {}],
      ['home lying', { device: size(640, 360) }],
      ['home large', { settings: { textScale: 1.5, easy: true } }],
    ]) {
      const p = await open('#/', o);
      await settle(p, 1200);
      await tap(p, await largest(p));
      if ((await at(p)) !== '#/calm') {
        bad(name, `the largest button leads to ${await at(p)}`);
        await p.context().close();
        continue;
      }
      await settle(p, 900);
      const next = button(p, 'পরেরটা');
      if (!(await inSight(p, next))) bad(`${name}, calm`, 'the next button is out of sight');
      const l = await largest(p);
      if ((await l.innerText()).trim() !== 'পরেরটা') bad(`${name}, calm`, `the largest button is "${(await l.innerText()).trim()}"`);
      if (await p.locator('dialog[open]').count()) bad(name, 'something opened by itself');
      await p.context().close();
    }
  },
  async 5(bad) {
    const p = await open('#/');
    await tap(p, p.locator('.sos'));
    await tap(p, p.locator('a[href="#/help/talk"]').first());
    if (!(await inSight(p, p.locator('a[href^="tel:"]').first()))) bad('talk', 'the number is not in sight after two touches');
    await p.goto(`${site.url}#/help/alone`);
    if (!(await p.locator('a[href^="tel:"]').count())) bad('alone', 'no number');
    const lying = await open('#/help/alone', { device: size(640, 360) });
    if (!(await inSight(lying, lying.locator('a[href^="tel:"]').first()))) bad('alone, lying', 'the number is out of sight');
  },
  async 6(bad) {
    // Every line of a story is on the screen as words, with no sound at all. Played, not jumped through.
    const p = await open('#/lesson/tension', { settings: { muted: true, sound: false, speed: 1.5 } });
    const want = JSON.parse(readFileSync('src/content/lessons/tension.json', 'utf8')).scenes.map((s) => s.segments.map((x) => x.text));
    await p.evaluate(() => {
      window.shown = [];
      new MutationObserver(() => {
        for (const e of document.querySelectorAll('.over p, .over button'))
          if (!window.shown.includes(e.textContent)) window.shown.push(e.textContent);
      }).observe(document.body, { childList: true, subtree: true, characterData: true });
    });
    await tap(p, button(p, START));
    await ready(p);
    // The lines of two scenes in real time; the others are the same code with other words, read by the stories' own suites.
    await p.waitForFunction((t) => window.shown.includes(t), want[1].at(-1), { timeout: 90000 }).catch(() => {});
    const shown = await p.evaluate(() => window.shown);
    for (const t of want.slice(0, 2).flat()) if (!shown.includes(t)) bad('story', `not in words: ${t}`);
  },
  async 8(bad) {
    const o = { settings: {} };
    for (const [hash, find, to] of [
      ['#/', '.btn.first', '#/calm'],
      ['#/', '.door >> nth=0', '#/body'],
      ['#/', '.door >> nth=1', '#/topics'],
      ['#/help', '.doors a >> nth=2', '#/help/talk'],
      ['#/feel', '.groups button >> nth=0', ''],
      ['#/calm', '.pair .btn', ''],
    ])
      for (const dx of [-12, 12]) {
        const p = await open(hash, o);
        await settle(p, 500);
        const state = async () =>
          (await at(p)) + (await p.locator('h1').first().innerText()) + (await p.locator('[aria-pressed=true]').count());
        const before = await state();
        await tap(p, p.locator(find).first(), dx);
        const now = await at(p);
        if (to ? now !== to : (await state()) === before) bad(hash, `${find} missed at ${dx} px`);
        await p.context().close();
      }
    const twice = async (p, l) => {
      const b = await box(l);
      const [x, y] = [b.x + b.width / 2, b.y + b.height / 2];
      await p.touchscreen.tap(x, y);
      await p.waitForTimeout(120);
      await p.touchscreen.tap(x + 6, y);
      await settle(p, 600);
    };
    const c = await open('#/calm', o);
    await settle(c, 500);
    await twice(c, button(c, 'পরেরটা'));
    const dot = await c.locator('.dots [aria-current]').getAttribute('aria-label');
    if (!/ধাপ ২/.test(dot)) bad('calm', `two quick touches went to ${dot}`);
    await c.context().close();
    const s = await open('#/lesson/tension', o);
    await tap(s, button(s, START));
    await ready(s);
    await twice(s, button(s, 'পরের ধাপ'));
    const step = await s.locator('.steps [aria-current]').getAttribute('aria-label');
    if (!/ধাপ ২/.test(step)) bad('story', `two quick touches went to ${step}`);
    await s.context().close();
    // A trembling double touch on the way in must not press what appears under it.
    for (const [find, want] of [
      ['.btn.first', '#/calm'],
      ['.door >> nth=0', '#/body'],
      ['.door >> nth=1', '#/topics'],
      ['.door >> nth=2', '#/near'],
      ['.sos', '#/help'],
    ]) {
      const h = await open('#/', o);
      await settle(h, 500);
      await twice(h, h.locator(find).first());
      if ((await at(h)) !== want) bad('home', `two quick touches on ${find} led to ${await at(h)}`);
      await h.context().close();
    }
    // The same on what opens a sheet: it stays open, and nothing in it is pressed.
    for (const n of [3, 4, 5]) {
      const h = await open('#/', o);
      const d = h.locator('.door').nth(n);
      await d.scrollIntoViewIfNeeded();
      await settle(h, 500);
      await twice(h, d);
      if ((await at(h)) !== '#/' || (await h.locator('dialog').count()) !== 1)
        bad('home', `two quick touches on picture ${n + 1} lost its sheet`);
      await h.context().close();
    }
  },
  async 9(bad) {
    await each(['#/', '#/topics', '#/help/talk', '#/body', '#/lesson/tension', 'playing'], async (hash) => {
      // Something of the app lies behind the page, as it does for a person who came here by touch.
      const p = await open('#/about');
      await p.evaluate((h) => (location.hash = h), hash === 'playing' ? '#/lesson/tension' : hash);
      await settle(p, 400);
      if (hash === 'playing') {
        await button(p, START).click();
        await ready(p);
      }
      await tap(p, button(p, 'পাতা লুকান'));
      if (!(await p.locator('main.calendar').count())) bad(hash, 'not hidden by one touch');
      const words = await p.locator('body').innerText();
      if (/মন ও মস্তিষ্ক|সাহায্য|গল্প/.test(words) || /মন ও/.test(await p.title())) bad(hash, 'the calendar tells what it hides');
      await p.goBack().catch(() => {});
      await settle(p, 300);
      if (!(await p.locator('main.calendar').count())) bad(hash, 'the back button of the phone opens it again');
      await p.context().close();
    });
    for (const [hash, f] of await facts())
      for (const id of ADULT) if (f.links.some((l) => l.includes(id))) bad(hash, `shows the adults' topic ${id}`);
    const direct = await open('#/lesson/shame-cycle');
    if (!(await button(direct, /১৮ বা তার বেশি/).count())) bad('#/lesson/shame-cycle', 'opens without asking');
  },
  async 10(bad) {
    const p = await open('#/');
    await tap(p, p.locator('a.door[href="#/near"]'));
    const first = p.locator('.btn.first');
    if (!(await inSight(p, first))) bad('near', 'what to do now is out of sight');
    await tap(p, first);
    if (!(await at(p)).startsWith('#/lesson/')) bad('near', `leads to ${await at(p)}`);
  },
  async 11(bad) {
    for (const [hash, f] of await facts()) {
      if (f.h1 !== 1) bad(hash, `${f.h1} headings`);
      if (f.full.length > 1) bad(hash, `${f.full.length} full buttons: ${f.full.join(' + ')}`);
    }
  },
  async 12(bad) {
    for (const [hash, f] of await facts())
      for (const l of f.words.split('\n').filter((w) => NEVER.test(w))) bad(hash, `says: ${l.slice(0, 90)}`);
  },
};

async function roles() {
  const left = Object.keys(ROLES).filter((n) => !pick.length || pick.includes(n));
  const found = [];
  const work = async () => {
    for (let n; (n = left.shift());) {
      const began = Date.now();
      const bad = (page, text) => found.push(`role ${n} | ${page} | ${text}`);
      try {
        await ROLES[n](bad);
      } catch (e) {
        bad('?', `STUCK ${String(e.message).split('\n').slice(0, 3).join(' ')} at ${e.stack.match(/roles\.mjs:\d+/)?.[0]}`);
      }
      for (const c of browser.contexts()) await c.close();
      if (!found.some((f) => f.startsWith(`role ${n} |`))) found.push(`role ${n} | passed`);
      took.push([Date.now() - began, `role ${n}`]);
    }
  };
  await work(); // one role at a time: some of them open two pages themselves
  return found.sort();
}

const lines = await (what === 'role' ? roles() : fit());
writeFileSync(`test-results/roles/${[what, ...pick].join('-').replace(/[#/ ]+/g, '_')}.txt`, lines.join('\n') + '\n');
console.log(`${lines.length} found\n${lines.join('\n')}`);
console.log(
  `slowest: ${took
    .sort((a, b) => b[0] - a[0])
    .slice(0, 5)
    .map(([ms, n]) => `${n} ${Math.round(ms / 1000)} s`)
    .join(', ')}`,
);
await browser.close();
site.close();
