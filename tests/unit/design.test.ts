import { examples } from '../../src/content/examples.json';
import { readdirSync, readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { EVIDENCE_IDS, contrast, tokens } from './design.helpers';
import family from '../../src/content/family.json';
import near from '../../src/content/near.json';
import words from '../../src/content/search-words.json';
import { TOPICS } from '../../src/content';
import { GROUNDS, darker, groundOf } from '../../src/ui/dim';
import { canGoBack, holdBack, onPop, step, type Stack } from '../../src/ui/back';
import { ADULT, FEEL, FOR_ALL, NEAR, OPEN, find, fold, isOpen } from '../../src/ui/pick';

const css = readFileSync('src/ui/styles.css', 'utf8');

describe('colours', () => {
  for (const world of ['dawn', 'dusk', 'night']) {
    it(`${world}: words can be read by weak eyes, and signs can be told from the ground`, () => {
      const t = tokens(css, world);
      for (const ground of ['--bg', '--surface', '--surface-2'])
        for (const ink of ['--text', '--dim']) expect(contrast(t[ink]!, t[ground]!), `${ink} on ${ground}`).toBeGreaterThanOrEqual(4.5);
      expect(contrast(t['--link']!, t['--bg']!), 'links').toBeGreaterThanOrEqual(4.5);
      expect(contrast(t['--on-accent']!, t['--accent']!), 'main button').toBeGreaterThanOrEqual(4.5);
      expect(contrast(t['--help']!, t['--help-bg']!), 'help').toBeGreaterThanOrEqual(4.5);
      expect(contrast(t['--text']!, t['--soft']!), 'chosen').toBeGreaterThanOrEqual(4.5);
      expect(contrast(t['--accent']!, t['--surface']!), 'signs').toBeGreaterThanOrEqual(3);
    });
  }
});

describe('a dimmer screen', () => {
  for (const world of ['dawn', 'dusk', 'night'] as const)
    for (const light of [1, 0.85, 0.7, 0.55])
      it(`${world} at ${light}: words, links, buttons and help stay readable`, () => {
        const t = tokens(css, world);
        for (const g of GROUNDS) {
          const ground = darker(t[g]!, groundOf(light, world));
          for (const ink of ['--text', '--dim', '--link']) expect(contrast(t[ink]!, ground), `${ink} on ${g}`).toBeGreaterThanOrEqual(4.5);
        }
        for (const [ink, ground] of [
          ['--on-accent', '--accent'],
          ['--help', '--help-bg'],
          ['--text', '--help-bg'],
          ['--text', '--soft'],
        ])
          expect(contrast(t[ink!]!, t[ground!]!), `${ink} on ${ground}`).toBeGreaterThanOrEqual(4.5);
      });
  it('never lays one shade over the whole page, and leaves help and buttons their own colours', () => {
    expect(readFileSync('src/ui/App.tsx', 'utf8')).not.toMatch(/className="dim"/);
    expect(css, 'the shade stays under the words of a story').toMatch(/\[data-dim\] \.stage \{\s*isolation: isolate;/);
    expect(GROUNDS.join()).not.toMatch(/help|accent|soft/);
  });
  it('opens in the colour of the page, so that nothing jumps', () => {
    const night = tokens(css, 'night')['--bg']!;
    for (const f of ['index.html', 'public/manifest.webmanifest', 'android/app/src/main/res/values/theme.xml'])
      expect(readFileSync(f, 'utf8'), f).toContain(night);
    const settings = readFileSync('src/ui/settings.ts', 'utf8');
    for (const w of ['dawn', 'dusk', 'night']) expect(settings).toContain(`${w}: '${tokens(css, w)['--bg']}'`);
  });
});

describe('one design for every page', () => {
  const start = css.indexOf('* {\n  box-sizing');
  const head = css.slice(0, start);
  // Paper has its own sizes and is black on white.
  const rest = [css.slice(start), ...['again', 'poster', 'problem'].map((f) => readFileSync(`src/ui/${f}.css`, 'utf8'))].join('\n');
  const names = (of: RegExp) => new Set([...head.matchAll(of)].map((m) => m[1]!));
  it('writes a colour, a corner, a letter size or a gap only in the shared set', () => {
    expect(start).toBeGreaterThan(0);
    expect(rest.match(/#[0-9a-f]{3,8}\b|rgba?\(\d[^)]*\)/gi) ?? [], 'colours').toEqual([]);
    expect(rest.match(/radius: [^;]*[1-9][^;]*;/g) ?? [], 'corners').toEqual([]);
    expect(rest.match(/font(-size)?: [^;]*\d(rem|em)\b[^;]*;/g) ?? [], 'letters').toEqual([]);
    expect(rest.match(/box-shadow: [^;]*rgb\(0[^;]*;/g) ?? [], 'shadows').toEqual([]);
    // 9mm is on paper; 34vh is the open middle of the first page lying down.
    expect(
      (rest.match(/\bgap: [^;]*\d[^;]*;/g) ?? []).filter((g) => !/9mm|34vh/.test(g)),
      'gaps',
    ).toEqual([]);
  });
  it('takes the room inside a box from the five gaps', () => {
    // Longer numbers keep a place free for something else that lies there; the safe edges and half a dot have their own sum.
    const own =
      /padding: (104px 0 250px|var\(--g-s\) 90px 92px|calc\(\(var\(--tap\) - 4px\) \/ 2\) 0);|padding-inline: calc\(48px \+ 4\.5rem\);/;
    const screen = rest.replace(readFileSync('src/ui/poster.css', 'utf8'), '');
    expect((screen.match(/\bpadding[a-z-]*: [^;]*\dpx[^;]*;/g) ?? []).filter((p) => !own.test(p))).toEqual([]);
  });
  it('has one bar and one card of danger, and one word for a touch', () => {
    for (const f of readdirSync('src/ui').filter((n) => n.endsWith('.tsx'))) {
      const page = readFileSync(`src/ui/${f}`, 'utf8');
      if (f !== 'Bar.tsx') expect(page, f).not.toMatch(/className="(top|sos|brand)"/);
      if (f !== 'Places.tsx') expect(page, f).not.toMatch(/className="urgent/);
      expect(page, f).not.toMatch(/ছুঁ|ছোঁ|চাপুন/);
    }
  });
  it('keeps the set small', () => {
    expect(names(/(--t-[\w-]+):/g).size, 'letter sizes').toBeLessThanOrEqual(7);
    expect(names(/(--r-[\w-]+):/g).size, 'corners').toBeLessThanOrEqual(4);
    expect(names(/(--[\w-]+): (?:#[0-9a-f]{6}|\d+ \d+ \d+);/g).size, 'colours at one time of day').toBeLessThanOrEqual(30);
  });
  it('has three heights of a line and four lengths of movement, and moves only place and opacity', () => {
    expect([...names(/(--lh-[\w-]+):/g)]).toEqual(['--lh-head', '--lh-row', '--lh-read']);
    expect([...head.matchAll(/(--[\w-]+): [\d.]+m?s;/g)].map((m) => m[1])).toEqual(['--press', '--turn', '--open', '--slow']);
    expect(rest.match(/line-height: (?!var\(--lh-)[^;]*;/g) ?? [], 'heights').toEqual([]);
    expect(rest.match(/font: \d[^;]*var\(--t-[\w-]+\)(?!\/var\(--lh-)[^;]*;/g) ?? [], 'heights beside a size').toEqual([]);
    // The veil behind a sheet does not get the shared set in an older WebView, so it carries its own number.
    expect(rest.replaceAll('var(--open, 320ms)', '').match(/(transition|animation)[^;]*\d(ms|s)\b[^;]*;/g) ?? [], 'lengths').toEqual([]);
    expect(rest.match(/transition: (?!transform|opacity|none|\s)[^;]*;/g) ?? [], 'what moves').toEqual([]);
    for (const [, frames] of rest.matchAll(/@keyframes \w+ \{([\s\S]*?)\n\}/g))
      for (const [, what] of frames!.matchAll(/^\s+([\w-]+):/gm)) expect(['opacity', 'transform']).toContain(what);
  });
  it('keeps the colour of danger for help and danger', () => {
    for (const [, of, rule] of rest.matchAll(/([^{}]+)\{([^{}]*)\}/g))
      if (/--help/.test(rule!)) expect(of).toMatch(/\.(sos|call|warn|urgent)\b|\.doors a:first-child|\.calm \.first/);
  });
  it('gives the title of a page one size, or the larger one over a living picture', () => {
    for (const [, of, rule] of rest.matchAll(/([^{}]+)\{([^{}]*)\}/g))
      if (/\bh1\s*$/.test(of!) && /--t-/.test(rule!)) expect(rule, of).toMatch(/--t-(xxl|hero)/);
  });
  it('puts the button that reads a page aloud beside its title, and nowhere else', () => {
    for (const f of readdirSync('src/ui').filter((n) => n.endsWith('.tsx'))) {
      const page = readFileSync(`src/ui/${f}`, 'utf8');
      const all = page.match(/<(Listen|Again)\b/g)?.length ?? 0;
      const beside = page.match(/listen=\{[^<]*<(Listen|Again)\b/g)?.length ?? 0;
      expect(beside, f).toBe(all);
    }
  });
});
describe('the small pictures', () => {
  const files = readdirSync('public/icons');
  it('has one for each name, light enough', () => {
    const names = readFileSync('src/ui/icons.tsx', 'utf8')
      .match(/PicName =\s*([^;]+);/)![1]!
      .match(/\w+/g)!;
    const likes = Object.keys(examples).map((n) => `like-${n}`);
    expect(files.sort()).toEqual([...names, ...likes].map((n) => `${n}.webp`).sort());
    const sizes = files.map((f) => readFileSync(`public/icons/${f}`).length);
    // The familiar things of a story are shown larger than a sign, one at a time.
    files.forEach((f, i) => expect(sizes[i], f).toBeLessThanOrEqual((f.startsWith('like-') ? 14 : 6) * 1024));
    expect(sizes.reduce((a, b) => a + b)).toBeLessThanOrEqual(150 * 1024);
  });
  it('shows what is on its way, or did not come, in one way on every page', () => {
    for (const f of readdirSync('src/ui').filter((n) => n.endsWith('.tsx') && n !== 'States.tsx'))
      expect(readFileSync(`src/ui/${f}`, 'utf8'), f).not.toMatch(/fallback=\{<p|আনা গেল না|একটু অপেক্ষা করুন/);
  });
});
describe('ways into a story', () => {
  const ids = new Set(TOPICS.map((t) => t.id));
  it('never puts a topic for adults beside anything a teenager sees', () => {
    expect(ADULT.length).toBeGreaterThan(0);
    for (const list of [FOR_ALL, OPEN, FEEL, NEAR, find(''), find('১৮'), find('যৌন')]) expect(list.some((t) => t.adultOnly)).toBe(false);
    for (const t of ADULT) expect(Object.keys(words.words)).not.toContain(t.id);
  });
  it('offers by feeling only what can be opened, and each has a picture', () => {
    expect(FEEL.length).toBeGreaterThan(0);
    for (const t of FEEL) {
      expect(isOpen(t)).toBe(true);
      expect(t.still, t.id).toBeTruthy();
    }
  });
  it('finds what people type, also with other letters for the same sound', () => {
    for (const id of Object.keys(words.words)) expect(ids, id).toContain(id);
    const found = (w: string) => find(w).map((t) => t.id);
    expect(found('বোবা')).toContain('sleep-paralysis');
    expect(found('জীন')).toEqual(found('জিন'));
    expect(found('মাথা গরম')).toContain('tension');
    expect(found('নেশা')).toContain('coming-back');
    expect(found('ক্ষক্ষক্ষ')).toEqual([]);
    expect(fold('  মাথা,  গরম। ')).toBe('মাথা গরম');
  });
  it('says what others can see, with a source for each', () => {
    for (const [id, s] of Object.entries(near.stories)) {
      expect(ids, id).toContain(id);
      expect(s.sees.length, id).toBeGreaterThan(0);
      expect(s.evidence.length, id).toBeGreaterThan(0);
      for (const e of s.evidence) expect(EVIDENCE_IDS, `${id} ${e}`).toContain(e);
    }
  });
});

describe('the card for someone at home', () => {
  it('is not offered where showing it could bring harm', () => {
    for (const id of family.never) expect(ids(), id).toContain(id);
    for (const id of ['control-at-home', 'before-marriage']) expect(family.never).toContain(id);
  });
  it('rests on sources', () => {
    for (const e of [...family.asks.flatMap((a) => a.evidence), ...family.danger.evidence]) expect(EVIDENCE_IDS, e).toContain(e);
  });
});
const ids = () => TOPICS.map((t) => t.id);

/** Behaves like the browser's own list of pages, except that going back answers at once. */
function fake(): Stack & { all: unknown[] } {
  const all: unknown[] = [null];
  const s = {
    all,
    get state() {
      return all[all.length - 1];
    },
    pushState(d: unknown) {
      all.push(d);
    },
    back() {
      all.pop();
      onPop(s);
    },
  };
  return s;
}
describe('the back button at the top', () => {
  const history = () => {
    const all: unknown[] = [null];
    let at = 0;
    return {
      get state() {
        return all[at];
      },
      replaceState(d: unknown) {
        all[at] = d;
      },
      go(hash: string) {
        all.length = ++at;
        all.push(null);
        step(hash, this);
      },
      swap(hash: string) {
        all[at] = null;
        step(hash, this);
      },
      back(hash: string) {
        at--;
        step(hash, this);
      },
    };
  };
  it('goes to the page before, never out of the app, and does not count hiding behind the calendar', () => {
    const s = history();
    step('#/feel', s);
    expect(canGoBack(s)).toBe(false);
    s.swap('#/calendar');
    s.swap('#/feel');
    expect(canGoBack(s)).toBe(false);
    s.go('#/lesson/grief');
    expect(canGoBack(s)).toBe(true);
    s.back('#/feel');
    expect(canGoBack(s)).toBe(false);
  });
});
const later = () => new Promise((r) => setTimeout(r, 5));

describe('the back button of the phone', () => {
  it('closes an open sheet first', async () => {
    const s = fake();
    let open = true;
    const release = holdBack(() => {
      open = false;
    }, s);
    expect(s.all.length).toBe(2);
    s.back();
    release();
    await later();
    expect(open).toBe(false);
    expect(s.all.length).toBe(1);
  });
  it('leaves nothing behind when the sheet is closed by hand, or replaced by another', async () => {
    const s = fake();
    const a = holdBack(() => {}, s);
    a();
    const b = holdBack(() => {}, s);
    await later();
    expect(s.all.length, 'one entry for both').toBe(2);
    b();
    await later();
    expect(s.all.length).toBe(1);
  });
});
