// Browser tests against the built site.  node tests/e2e/run.mjs [suite ...]
// Rendering is done in software here, so these tests prove behaviour, not frame rate.
import { writeFile } from 'node:fs/promises';
import assert from 'node:assert/strict';
import { readdirSync } from 'node:fs';
import { mkdir } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { join } from 'node:path';
import { blankCheck } from './blank.mjs';
import { insideCheck } from './inside.mjs';
import { DESKTOP, PHONE, launch, ready, root, serve } from './lib.mjs';

const site = await serve();
const browser = await launch();
const out = join(root, 'test-results');
await mkdir(out, { recursive: true });
const LITE = { quality: 'lite' };
// E2E_SCALE=0.3 draws every page at 0.3 of its size, for a machine with no graphics card. Places on the screen, the checks and the waits stay the same;
// only the number of dots drawn changes. The result line says so. Leave it off where a suite looks at the picture itself (`reduced`), and where there is a card.
const SCALE = Number(process.env.E2E_SCALE || 1);
const STORIES = readdirSync(join(root, 'src/content/lessons')).map((f) => f.replace('.json', ''));

async function open(hash, { settings = LITE, device = PHONE, context = {}, init, routes } = {}) {
  const ctx = await browser.newContext({ ...device, deviceScaleFactor: SCALE, ...context });
  ctx.setDefaultTimeout(20000);
  const page = await ctx.newPage();
  page.errors = [];
  page.on('pageerror', (e) => page.errors.push(e.message));
  page.on('console', (m) => m.type() === 'error' && page.errors.push(m.text()));
  await page.addInitScript((s) => {
    if (!localStorage.getItem('mind3d.settings.v2')) localStorage.setItem('mind3d.settings.v2', JSON.stringify(s));
  }, settings);
  if (init) await page.addInitScript(init);
  if (routes) await routes(page);
  await page.goto(site.url + hash);
  return page;
}
const START = /শুরু করুন|এখান থেকে দেখুন/;
const lesson = async (o = {}) => {
  const p = await open(`#/lesson/${o.id ?? 'panic-attack'}`, o);
  if (o.adult) await btn(p, '১৮ বা তার বেশি').click();
  await p.getByRole('button', { name: START }).click();
  return p;
};
const more = async (p) => {
  await btn(p, 'আরও').click();
  return p.locator('dialog');
};
/** Opens one fold of the story's sheet. */
const fold = (d, name) => d.locator('summary', { hasText: name }).click();
const shut = (p) => p.keyboard.press('Escape');
const at = (p) =>
  p.locator('main.lesson').evaluate((m) => ({ scene: m.dataset.scene, segment: m.dataset.segment, status: m.dataset.status }));
const btn = (p, name) => p.getByRole('button', { name, exact: typeof name === 'string' });
const engine = (p, fn, arg) => p.evaluate(`(${fn})(window.__engine, ${JSON.stringify(arg)})`);
const until = async (p, fn, arg) => {
  // Polled from here, because the page's own policy forbids evaluating code inside it.
  // A camera move is at least 24 drawn pictures, because one picture never counts for more than 0.1 s. Drawn without a graphics card that is over 20 s.
  for (const end = Date.now() + 90000; !(await engine(p, fn, arg));) {
    assert.ok(Date.now() < end, `waited for ${fn}`);
    await p.waitForTimeout(100);
  }
};
const step = (p, n) =>
  p
    .locator('.steps button')
    .nth(n - 1)
    .click();
const clean = (p, allow = []) =>
  assert.deepEqual(
    p.errors.filter((e) => !allow.some((a) => e.includes(a))),
    [],
  );

const suites = {
  async lesson() {
    const p = await lesson({ settings: { ...LITE, captions: 'auto' } });
    await ready(p);
    await p.waitForFunction(() => document.querySelector('main.lesson').dataset.segment === 'what-2', null, { timeout: 30000 });
    await btn(p, 'থামান').click();
    const held = await at(p);
    await p.waitForTimeout(1200);
    assert.deepEqual(await at(p), held, 'pause holds the position');
    assert.equal(held.status, 'paused');
    assert.equal(await p.getByText('থেমে থাকাও ঠিক আছে').count(), 1, 'stopping is welcomed');
    await btn(p, 'চালান').click();
    await btn(p, 'থামান').click();
    assert.equal(await p.getByText('থেমে থাকাও ঠিক আছে').count(), 0, 'welcomed once in a story, not at every pause');
    let d = await more(p);
    await d.getByRole('button', { name: 'এই ধাপ আবার' }).click();
    assert.equal((await at(p)).segment, 'what-1');
    assert.equal(await p.locator('.caption').count(), 1, 'without a voice the words are shown by themselves');
    d = await more(p);
    assert.equal(await d.locator('.four > *').count(), 4, 'four things stand open, the rest is folded');
    assert.equal(await d.locator('details[open]').count(), 0);
    await fold(d, 'কণ্ঠ ও গতি');
    await d.locator('label', { hasText: '১.২৫×' }).click();
    await d.getByRole('button', { name: 'কথার লেখা' }).click();
    await shut(p);
    assert.equal(await p.locator('.caption').count(), 0, 'words off');
    d = await more(p);
    await d.getByRole('button', { name: 'কথার লেখা' }).click();
    await d.getByRole('button', { name: /কণ্ঠ চালু/ }).click();
    await fold(d, 'কণ্ঠ ও গতি');
    assert.equal(await d.getByLabel('কণ্ঠের জোর').inputValue(), '0');
    await d.getByLabel('কণ্ঠের জোর').fill('0.5');
    assert.equal(await d.getByRole('button', { name: /কণ্ঠ চালু/ }).count(), 1, 'moving the slider brings the voice back');
    await fold(d, 'এই ধাপের সূত্র');
    assert.equal(await d.locator('details[open]').count(), 1, 'one fold at a time');
    await p.locator('dialog .sources li').first().waitFor(); // the list comes in a piece of its own
    await shut(p);
    assert.equal(await p.locator('dialog').count(), 0);
    await btn(p, 'পরের ধাপ').click();
    assert.equal((await at(p)).scene, 'brain');
    await btn(p, 'আগের ধাপ').click();
    assert.equal((await at(p)).scene, 'what');
    const stored = await p.evaluate(() => JSON.parse(localStorage.getItem('mind3d.settings.v2')));
    assert.equal(stored.speed, 1.25);
    assert.equal(stored.volume, 0.5);
    clean(p);
  },
  async model() {
    const p = await lesson();
    await ready(p);
    await btn(p, 'থামান').click();
    await until(p, (e) => !e.cameraState().moving);
    const cam = () => engine(p, (e) => e.cameraState());
    const dist = (c) => Math.hypot(...c.position.map((v, i) => v - c.target[i]));
    const start = await cam();
    await p.mouse.move(120, 260);
    await p.mouse.down();
    await p.mouse.move(240, 250, { steps: 4 });
    await p.mouse.up();
    await p.waitForTimeout(400);
    const turned = await cam();
    assert.ok(Math.abs(turned.position[0] - start.position[0]) > 0.05, 'dragging turns the model');
    const d = await more(p);
    await fold(d, 'ছবি কাছে বা দূরে');
    await d.getByRole('button', { name: 'কাছে আনুন' }).click();
    assert.ok(dist(await cam()) < dist(turned) * 0.9, 'zoom in');
    await d.getByRole('button', { name: 'শুরুর অবস্থায়' }).click();
    await shut(p);
    await until(p, (e) => !e.cameraState().moving);
    const back = await cam();
    back.position.forEach((v, i) => assert.ok(Math.abs(v - start.position[i]) < 0.01, 'reset returns to the scene view'));
    const spot = await engine(p, (e) => e.screenPoint('heart-ventricles'));
    await p.mouse.click(spot.x, spot.y);
    await p.locator('.part').waitFor();
    assert.match(await p.locator('.part').innerText(), /নিলয়|হৃৎপিণ্ডের নিজস্ব ধমনি/);
    await btn(p, /শুধু|আলাদা/)
      .first()
      .click();
    assert.equal((await engine(p, (e) => e.partState('kidneys'))).mode, 'hidden', 'isolate hides the rest');
    await p.locator('.part .icon').last().click();
    assert.equal((await engine(p, (e) => e.partState('kidneys'))).mode, 'solid', 'closing brings the rest back');
    const deep = await more(p);
    await fold(deep, 'ছবি কাছে বা দূরে');
    await deep.getByRole('button', { name: 'ভেতরে দেখুন' }).click();
    await p.locator('dialog .seg', { hasText: 'হৃৎপিণ্ড' }).getByRole('radio', { name: /লুক/ }).check();
    assert.equal((await engine(p, (e) => e.partState('heart-ventricles'))).mode, 'hidden', 'a layer can be hidden');
    await shut(p);
    await p.locator('.stage canvas').focus();
    const k0 = await cam();
    await p.keyboard.press('ArrowRight');
    await p.waitForTimeout(300);
    assert.notDeepEqual((await cam()).position, k0.position, 'arrow keys turn the model');
    await step(p, 2);
    assert.equal((await engine(p, (e) => e.partState('heart-ventricles'))).mode, 'hidden');
    clean(p);
  },
  async voice() {
    // Stands in for the Android bridge: speech ends only when the test says so.
    const init = () => {
      window.said = [];
      window.MindVoice = {
        hasBengali: () => true,
        stop() {
          window.said.push('STOP');
        },
        speak(id, text, rate, volume, pitch) {
          window.said.push({ id, text, rate, volume, pitch });
          setTimeout(() => window.__mindVoiceEvent?.(id, 'start'), 20);
        },
      };
    };
    const p = await lesson({ init, settings: { ...LITE, quality: 'off', captions: 'auto' } });
    await p.waitForFunction(() => window.said.length > 0);
    const first = await p.evaluate(() => window.said.find((s) => s.text));
    await p.waitForTimeout(300);
    assert.equal(await p.locator('.caption').count(), 0, 'while the voice speaks nothing has to be read');
    assert.ok(first.pitch > 0.5 && first.rate <= 1.05, 'the voice is not hurried');
    await p.waitForTimeout(12000);
    assert.equal((await at(p)).segment, 'what-1', 'the scene waits for the voice');
    // A line is spoken sentence by sentence, so each one has to be told that it is done.
    const count = () => p.evaluate(() => window.said.filter((x) => x.text).length);
    for (let i = 0; i < 6 && (await at(p)).segment === 'what-1'; i++) {
      const n = await count();
      await p.evaluate(() => window.__mindVoiceEvent(window.said.filter((x) => x.text).at(-1).id, 'done'));
      await p.waitForFunction((k) => window.said.filter((x) => x.text).length > k, n);
    }
    assert.equal((await at(p)).segment, 'what-2', 'the next line follows when the last sentence is done');
    await p.evaluate(() => {
      const s = window.said.filter((x) => x.text).at(-1);
      window.__mindVoiceEvent(s.id, 'error');
    });
    await p.locator('.caption').waitFor();
    await p.waitForFunction(() => document.querySelector('main.lesson').dataset.segment === 'what-3', null, { timeout: 15000 });
    await btn(p, 'থামান').click();
    clean(p);
    // A quick finger: the button is pressed at the very moment it appears, before the picture has reported itself.
    for (const wait of [-1, 0, 1, 3, 6]) {
      const q = await open('#/lesson/panic-attack', {
        settings: { ...LITE, quality: 'off', captions: 'auto' },
        init: `(${init})(); (${(ms) => {
          const watch = new MutationObserver(() => {
            const b = document.querySelector('.intro .btn.big');
            if (!b) return;
            watch.disconnect();
            if (ms < 0) requestAnimationFrame(() => b.click());
            else setTimeout(() => b.click(), ms);
          });
          watch.observe(document, { childList: true, subtree: true });
        }})(${wait})`,
      });
      await q.waitForFunction(() => window.said.length > 0);
      assert.equal((await at(q)).status, 'playing', `the story starts when pressed after ${wait}`);
      await q.context().close();
    }
  },
  async tasks() {
    const p = await lesson({ settings: { ...LITE, speed: 1.5, muted: true } });
    await ready(p);
    await step(p, 2);
    await p.locator('.ask').waitFor({ timeout: 60000 });
    await p.locator('.label3d[data-part="brainstem"]').click();
    await p.locator('.hint').waitFor();
    await p.locator('.label3d[data-part="amygdala"]').click();
    await p.waitForFunction(() => !document.querySelector('.hint'));
    await p.locator('.ask .btn').last().click();
    assert.equal((await at(p)).scene, 'signal');
    await btn(p, 'থামান').click();
    await step(p, 11);
    await p.locator('a.call[href="tel:999"]').waitFor({ timeout: 30000 });
    // A robot can answer, pause, jump and press within the time the app takes for one shaking touch (ui/twice.ts). A person cannot.
    await p.waitForTimeout(500);
    await btn(p, 'পরের ধাপ').click();
    await p.getByRole('heading', { name: 'আজ এটুকুই যথেষ্ট' }).waitFor();
    await p.getByText('কতটা বুঝলাম').click();
    const q = p.locator('.quiz').first();
    await q.locator('input').first().check();
    assert.equal(await q.locator('[data-state="right"]').count(), 1, 'an answer is explained');
    await q.getByText('ওই ধাপটা আবার দেখুন').click();
    await p.locator('main.lesson').waitFor();
    clean(p);
    // Asked to, a story waits at the end of a step and says what the button will do.
    const s = await lesson({ settings: { ...LITE, speed: 1.5, muted: true, stops: true } });
    await ready(s);
    await btn(s, 'পরের ধাপ চালান').waitFor({ timeout: 90000 });
    assert.equal((await at(s)).scene, 'what', 'it did not go on by itself');
    await btn(s, 'পরের ধাপ চালান').click();
    await btn(s, 'থামান').waitFor();
    assert.equal((await at(s)).scene, 'brain');
    clean(s);
    // Calm: danger stands above the first step only, one button is filled, and a looking step has one circle for each thing.
    const c = await open('#/calm');
    const full = c.locator('main .btn:not(.quiet, .bare)');
    assert.equal(await c.locator('a.first[href="#/help/danger"]').count(), 1);
    for (let i = 0; i < 3; i++) {
      assert.equal(await full.count(), 1, 'one filled button');
      await btn(c, 'পরেরটা').click();
      await c.waitForTimeout(450);
    }
    assert.equal(await c.locator('.first').count(), 0);
    assert.equal(await c.locator('.dots li').count(), 8);
    const found = c.locator('.tally button');
    assert.equal(await found.count(), 5);
    await found.first().click();
    assert.equal(await found.first().getAttribute('aria-pressed'), 'true');
    clean(c);
  },
  async quiet() {
    // The quick way out: one tap, an ordinary calendar, no sound, and no way back by the back button.
    const p = await open('#/help/talk');
    await p.getByRole('heading', { name: 'কথা বলুন' }).waitFor();
    await btn(p, /লুকান|ক্যালেন্ডার/).click();
    await p.locator('main.calendar').waitFor();
    assert.equal(await p.title(), 'ক্যালেন্ডার');
    assert.doesNotMatch(await p.locator('body').innerText(), /মন ও|সাহায্য|REVIEW|প্যানিক/, 'nothing gives the app away');
    await p.evaluate(() => {
      location.hash = '#/help/talk';
    });
    await p.waitForTimeout(300);
    assert.equal(await p.locator('main.calendar').count(), 1, 'an address typed or gone back to stays hidden');
    await p.locator('[aria-current="date"]').dblclick();
    await p.getByRole('heading', { name: 'কথা বলুন' }).waitFor();
    // Someone who wants to stand by a friend sees what can be seen from outside, and is led to the friend's scene.
    await p.goto(`${site.url}#/`);
    await p.getByRole('link', { name: /পাশের মানুষের জন্য/ }).click();
    await p.locator('.feels a').first().waitFor();
    await p.getByRole('link', { name: /এখনই তার খুব খারাপ লাগছে/ }).click();
    await btn(p, START).waitFor();
    assert.equal((await at(p)).scene, 'in-companion');
    // Slow breathing: starts and stops at a tap.
    await p.goto(`${site.url}#/calm`);
    for (let i = 0; i < 8 && !(await btn(p, 'ছন্দ চালান').count()); i++) {
      await btn(p, 'পরেরটা').click();
      // Two presses within 0.4 s count as one, for hands that shake.
      await p.waitForTimeout(450);
    }
    assert.equal(await p.locator('main .btn:not(.quiet, .bare)').count(), 1, 'the rhythm is the one filled button');
    await btn(p, 'ছন্দ চালান').click();
    await p.locator('.guide', { hasText: 'হালকা করে নিন' }).waitFor();
    await p.locator('.guide', { hasText: 'ধীরে ছাড়ুন' }).waitFor({ timeout: 9000 });
    await btn(p, 'থামান').click();
    await btn(p, 'ছন্দ চালান').waitFor();
    // A practice for a good day: chosen from the list, one squeeze held and let go.
    await p.goto(`${site.url}#/practice`);
    await p.getByRole('link', { name: 'শরীর ঢিলা করা' }).click();
    await btn(p, 'পরেরটা').click();
    await btn(p, 'একবার করুন').click();
    await p.locator('.guide', { hasText: 'এবার ছেড়ে দিন' }).waitFor({ timeout: 9000 });
    await btn(p, 'থামান').click();
    await btn(p, 'একবার করুন').waitFor();
    clean(p);
  },
  async ways() {
    // The first visit: three steps, each can be passed over, and the choice of silence is kept.
    const init = () => {
      if (!sessionStorage.getItem('fresh')) {
        sessionStorage.setItem('fresh', '1');
        localStorage.clear();
      }
    };
    const p = await open('#/', { init });
    await btn(p, 'চুপচাপ দেখুন').click();
    await btn(p, 'বড় ও সহজ').click();
    assert.equal(await p.evaluate(() => document.documentElement.hasAttribute('data-easy')), true);
    await btn(p, 'এটাই ভালো').click();
    await btn(p, 'এবার দেখুন').click();
    // Under the first screen three pictures open their own sheets; a link inside goes on, and back comes home in one press.
    assert.equal(await p.locator('.trio').nth(1).locator('.door').count(), 3);
    await btn(p, 'আজকের জন্য').click();
    await btn(p, 'ভালো না').click();
    await p.getByRole('link', { name: 'কারও সঙ্গে কথা বলুন' }).waitFor();
    await shut(p);
    await btn(p, 'দেখুন').click();
    await p.getByRole('link', { name: 'বড়দের কথা' }).waitFor();
    await shut(p);
    await btn(p, 'দেখান').click();
    await p.getByRole('link', { name: 'সূত্র ও প্রমাণ' }).click();
    await p.waitForURL(/#\/sources$/);
    await p.goBack();
    await p.locator('.arrive').waitFor();
    assert.equal(await p.locator('dialog').count(), 0);
    assert.match(p.url(), /#\/$/);
    // By feeling, with nothing named; and the back button of the phone closes a sheet first.
    await p.getByRole('link', { name: /আমার মতো কেউ/ }).click();
    await p.locator('.tiles a').first().waitFor();
    assert.equal(await p.locator('.tiles a').count(), 8);
    await p.getByRole('link', { name: 'কোনটা জানি না' }).click();
    await p.locator('.feels a').first().waitFor();
    assert.equal(await p.locator('.feels a').count(), 6);
    await btn(p, 'আরও দেখুন').click();
    assert.ok((await p.locator('.feels a').count()) > 6);
    await btn(p, 'আরাম').click();
    await p.locator('dialog').waitFor();
    await p.goBack();
    await p.locator('dialog').waitFor({ state: 'detached' });
    assert.match(p.url(), /#\/feel$/, 'back closed the sheet and stayed on the page');
    // The back button at the top goes to the page before, as the phone's own does; with nothing behind, to the step above.
    await p.getByRole('link', { name: 'পেছনে' }).click();
    await p.waitForURL(/#\/topics$/);
    await p.getByRole('link', { name: 'পেছনে' }).click();
    await p.waitForURL(/#\/$/);
    const alone = await open('#/practice/breath');
    await alone.getByRole('link', { name: 'পেছনে' }).click();
    await alone.waitForURL(/#\/practice$/);
    clean(alone);
    // A word people really use finds a story. A word nobody knows offers another way instead of an empty page.
    await p.goto(`${site.url}#/topics`);
    await p.getByRole('searchbox').fill('জিন');
    await p.locator('.feels a').first().waitFor();
    await p.getByRole('searchbox').fill('আর বাঁচতে ইচ্ছে করে না');
    await p.getByRole('link', { name: /আপনি একা নন/ }).waitFor();
    await p.getByRole('searchbox').fill('ক্ষক্ষক্ষ');
    await p.getByRole('heading', { name: 'এই নামে কিছু পাওয়া গেল না' }).waitFor();
    // The door for adults asks. Someone younger is shown what is open to them, and nothing about it is stored.
    await p.goto(`${site.url}#/adults`);
    await btn(p, '১৮-র কম').click();
    await p.getByRole('heading', { name: 'এই অংশটা বড়দের' }).waitFor();
    assert.doesNotMatch(await p.evaluate(() => JSON.stringify(localStorage)), /adult|young|১৮/);
    // The card for someone at home shows exactly what was touched.
    await p.goto(`${site.url}#/family/tension`);
    const said = (await p.locator('.phrases button').first().innerText()).trim();
    await p.locator('.phrases button').first().click();
    await btn(p, 'এবার দেখান').click();
    assert.ok((await p.locator('.mine').innerText()).includes(said));
    // Taking the traces away needs a second, separate touch, and leaves nothing behind.
    await btn(p, 'আরাম').click();
    await btn(p, 'গোপনীয়তা').click();
    await btn(p, 'ছাপ মুছুন').click();
    await p.waitForTimeout(500);
    await btn(p, 'হ্যাঁ, সব মুছুন').click();
    await p.getByText('মোছা হয়েছে').waitFor();
    assert.equal(await p.evaluate(() => Object.keys(localStorage).filter((k) => k.startsWith('mind3d.')).length), 0);
    clean(p);
  },
  async sound() {
    // Nothing plays before a touch. The headphone tone never starts by itself and stops in a lesson.
    const init = () => {
      window.ctxs = [];
      window.cuts = [];
      const make = BaseAudioContext.prototype.createBiquadFilter;
      BaseAudioContext.prototype.createBiquadFilter = function () {
        const f = make.call(this);
        window.cuts.push(f);
        return f;
      };
      const A = window.AudioContext;
      window.AudioContext = class extends A {
        constructor(...a) {
          super(...a);
          window.ctxs.push(this);
        }
      };
    };
    const p = await open('#/', { init, settings: { ...LITE, sound: true, nature: 'river', music: true } });
    await p.locator('main').waitFor();
    await p.waitForTimeout(600);
    assert.equal(await p.evaluate(() => window.ctxs.filter((c) => c.state === 'running').length), 0, 'silent until touched');
    await p.locator('h1').click();
    await p.waitForFunction(() => window.ctxs.some((c) => c.state === 'running'));
    // Place and tune are cut below what a small speaker can sound, or it rattles.
    await p.waitForFunction(() => window.cuts.some((f) => f.type === 'highpass' && f.frequency.value >= 180));
    // The switch for it is the first thing under "comfort".
    await btn(p, 'আরাম').click();
    const sound = p.locator('dialog').getByRole('switch').first();
    assert.ok(await sound.isChecked());
    await sound.click();
    assert.equal(await p.evaluate(() => JSON.parse(localStorage.getItem('mind3d.settings.v2')).sound), false);
    clean(p);
  },
  async body() {
    const p = await open('#/body', { settings: { ...LITE, muted: true } });
    await ready(p);
    for (const [name, sees] of [
      ['মাথা', /৯৯৯/],
      ['শ্বাস', /আস্তে ছাড়ুন/],
      ['বুক', /বুকে চাপ/],
      ['পেট', /হজম/],
      ['কাঁধ, হাত', /কাঁধ দুটো/],
    ]) {
      await btn(p, name).click();
      await p.locator('.heard').getByText(sees).first().waitFor();
      // Every spot names a danger sign now, the belly too (sudden severe pain: 999 first), since the content review of 35662ee6.
      assert.equal(await p.locator('.then a[href="tel:999"]').count(), 1, `${name}: emergency number beside the words`);
    }
    // The sheet has three heights: pulled by its head, or by touching the open name again. The pull is not also a press.
    const sheet = p.locator('.bodysheet');
    const tall = (h) => p.locator(`.bodysheet[data-at="${h}"]`).waitFor();
    const pull = async (by) => {
      const r = await p.locator('.bodysheet-head').boundingBox();
      await p.mouse.move(r.x + r.width / 2, r.y + r.height / 2);
      await p.mouse.down();
      await p.mouse.move(r.x + r.width / 2, r.y + r.height / 2 + by, { steps: 4 });
      await p.mouse.up();
      await p.waitForTimeout(400);
    };
    const share = async () => (await sheet.boundingBox()).height / (await p.locator('main').boundingBox()).height;
    await tall('mid');
    assert.ok(Math.abs((await share()) - 0.34) < 0.02, `a third to begin with: ${await share()}`);
    await pull(-60);
    await tall('high');
    assert.ok(Math.abs((await share()) - 0.7) < 0.02, `most of it: ${await share()}`);
    await pull(500);
    await tall('low');
    assert.equal(await p.locator('.bodysheet-in').isVisible(), false);
    await p.getByRole('tab', { name: 'অনুভূতি' }).click();
    await tall('mid');
    assert.ok(await p.locator('.bodysheet .stage-tag').isVisible());
    // Touching the body itself, not only the buttons. The whole figure comes back when a spot is released.
    await btn(p, 'কাঁধ, হাত').click();
    await until(p, (e) => !e.cameraState().moving);
    const box = await p.locator('.stage canvas').boundingBox();
    const tried = [];
    for (const y of [0.17, 0.2, 0.36, 0.38]) {
      await p.mouse.click(box.width / 2, box.height * y);
      await p.waitForTimeout(200);
      tried.push(await p.locator('main').getAttribute('data-spot'));
      if (tried.at(-1)) break;
    }
    assert.ok(tried.at(-1), `touching the model picks a place: ${tried}`);
    const asked = () => p.evaluate(() => performance.getEntriesByType('resource').filter((r) => r.name.includes('models/layers')).length);
    assert.equal(await asked(), 0, 'the layers are not fetched before they are asked for');
    // The second name on the sheet: a messenger is drawn on the same body and told in words.
    await p.getByRole('tab', { name: 'শরীরের বার্তা' }).click();
    await btn(p, 'কর্টিসল').click();
    await p.locator('.sent').getByText('কোথা থেকে').waitFor();
    await until(p, (e) => e.state.paths.includes('cortisol-far') && e.state.parts.liver === 'solid');
    // The layers: their file comes only now, five stops from the skin to the bones, and a part tells its name.
    await p.getByRole('tab', { name: 'ভেতরে' }).click();
    await until(p, (e) => e.parts.has('liver'));
    assert.equal(await asked(), 1);
    const shown = (id) => engine(p, (e, part) => e.state.parts[part] ?? 'hidden', id);
    assert.equal(await shown('liver'), 'solid');
    await btn(p, 'আরও ভেতরে').click();
    assert.equal(await shown('leg-bones'), 'solid');
    for (const part of ['arteries-limbs', 'muscles-thigh', 'skin-whole']) {
      await p.waitForTimeout(500);
      if (part === 'arteries-limbs')
        await btn(p, 'আরও বাইরে')
          .click()
          .then(() => p.waitForTimeout(500));
      await btn(p, 'আরও বাইরে').click();
      assert.equal(await shown(part), 'solid', part);
      assert.notEqual(await shown('lungi'), 'hidden', 'the cloth is always there');
    }
    await p.getByText('কার শরীর').first().click();
    await btn(p, 'ছোটরা').click();
    assert.equal(await shown('skin-whole'), 'ghost', 'a child is drawn like glass');
    await btn(p, 'বড়রা').click();
    await p.getByRole('tab', { name: 'অনুভূতি' }).click();
    await p.locator('.then a[href^="#/lesson/"]').click();
    await p.locator('.intro').or(p.locator('.dock')).first().waitFor();
    clean(p);
  },
  async inside() {
    // Looking inside, nothing of the room stands in front of the body: the sewing machine once covered the whole chest.
    assert.deepEqual(await insideCheck(browser, site.url, ['anger', 'tension', 'exam-bullying']), []);
    const p = await open('#/inside', { settings: { ...LITE, muted: true } });
    await p.locator('.insides a[href="#/body/dizzy"]').click();
    // A sign that can also be an emergency asks about that before it explains anything.
    await p.locator('main[data-sign="dizzy"][data-step="check"] .alarms li').first().waitFor();
    assert.equal(await p.locator('.then a[href="tel:999"]').count(), 1);
    await btn(p, 'এমন কিছু নেই, দেখান').click();
    await ready(p);
    const seen = [];
    for (let i = 0; i < 20; i++) {
      seen.push(await p.locator('main').getAttribute('data-step'));
      const filled = await p.locator('.over .btn:not(.quiet, .bare, .call):visible, .over .icon.main:enabled').count();
      assert.ok(filled <= 1, `${seen.at(-1)}: ${filled} filled buttons`);
      if (await btn(p, 'পরের ধাপ').isDisabled()) break;
      await btn(p, 'পরের ধাপ').click();
    }
    assert.deepEqual(seen.slice(-3), ['doctor', 'say', 'family']);
    await btn(p, 'আরও জানুন').click();
    await p.getByText('শরীরের কারণও হতে পারে').waitFor();
    clean(p);
  },
  async failure() {
    let block = true;
    const p = await lesson({
      routes: (page) => page.route('**/*.glb', (r) => (block ? r.abort() : r.continue())),
      context: { serviceWorkers: 'block' },
    });
    await p.getByText('3D ছবি আনা যায়নি').waitFor();
    await btn(p, 'ছবি দিয়ে দেখুন').click();
    await p.waitForFunction(() => document.querySelector('.still img')?.naturalWidth > 0);
    block = false;
    await p.getByText('আবার 3D চেষ্টা').click();
    await ready(p);
    clean(p, ['3D scene failed', 'Failed to load resource']);
    await p.context().close();

    // Words that do not come: the page stays whole, says so softly, and brings them when asked again.
    let away = true;
    const w = await open('#/inside', {
      context: { serviceWorkers: 'block' },
      routes: (page) => page.route(/assets\/(inside|sources|panic-attack)-[^/]*\.js/, (r) => (away ? r.abort() : r.continue())),
    });
    await w.locator('.missing').waitFor();
    assert.equal(await w.locator('.coming').count(), 0, 'nothing pretends to be on its way');
    assert.equal(await w.locator('.sos').count(), 1);
    await w.evaluate(() => (location.hash = '#/lesson/panic-attack'));
    await w.getByText('গল্পটা আসেনি').waitFor();
    await w.evaluate(() => (location.hash = '#/sources'));
    await w.getByText('এই পাতাটা খোলা গেল না').or(w.locator('.missing')).first().waitFor();
    assert.equal(await w.locator('.sos').count(), 1, 'help stays when a page breaks');
    assert.equal(await w.locator('.tabs-bar a').count(), 4);
    away = false;
    await btn(w, 'আবার চেষ্টা').click();
    await w.locator('.folds summary').first().waitFor();
    await w.evaluate(() => (location.hash = '#/inside'));
    await w.locator('.insides a').first().waitFor();
    await w.evaluate(() => (location.hash = '#/no-such-page'));
    await w.getByText('এই পাতাটা নেই').waitFor();
    await w.context().close();

    // A slow line, and a jump to a chapter whose place has not come yet: when it comes, the camera must look where that place wants it.
    let hold = true;
    const held = [];
    const s = await lesson({
      id: 'low-mood',
      context: { serviceWorkers: 'block' },
      routes: (page) => page.route(/people\/(?!jamila|moyna|dadi)[^/]*\.glb/, (r) => (hold ? void held.push(r) : r.continue())),
    });
    await ready(s);
    await btn(s, 'থামান').click();
    await step(s, 7);
    const spot = () =>
      engine(s, (e) => {
        const { x, y, z } = e.camera.position;
        return [x, y, z].map((v) => Math.round(v * 100) / 100);
      });
    assert.equal(await engine(s, (e) => e.stage.has(e.state.stage.place)), false, 'the place is still on its way');
    hold = false;
    await Promise.all(held.map((r) => r.continue()));
    await until(s, (e) => e.stage.has(e.state.stage.place) && e.placeId === e.state.stage.place && !e.cameraState().moving);
    const came = await spot();
    await engine(s, (e) => {
      e.placeId = '';
      e.applyState(e.state, true);
    });
    assert.deepEqual(came, await spot(), 'the camera was set for the place when it came');
    clean(s);
    await s.context().close();

    const noGl = () => {
      const g = HTMLCanvasElement.prototype.getContext;
      HTMLCanvasElement.prototype.getContext = function (t, ...a) {
        return /webgl/.test(t) ? null : g.call(this, t, ...a);
      };
    };
    const q = await lesson({ init: noGl });
    await q.getByText('এই যন্ত্রে 3D চলছে না').waitFor();
    for (const n of [1, 5, 11]) {
      await step(q, n);
      await q.waitForFunction(() => {
        const i = document.querySelector('.still img');
        return i?.complete && i.naturalWidth > 0;
      });
    }
    await q.waitForFunction(() => document.querySelector('main.lesson').dataset.segment === 'help-2', null, { timeout: 25000 });
    clean(q);
  },
  async offline() {
    const p = await lesson();
    await ready(p);
    await p.waitForFunction(() => navigator.serviceWorker.controller !== null);
    await p.reload();
    await p.getByRole('button', { name: START }).click();
    await ready(p);
    await p.context().setOffline(true);
    await p.reload();
    await p.getByText('offline', { exact: false }).or(p.locator('.offline')).first().waitFor();
    await p.getByRole('button', { name: START }).click();
    await ready(p);
    clean(p, ['Failed to load resource']);
  },
  async reduced() {
    const p = await lesson({ context: { reducedMotion: 'reduce' } });
    await ready(p);
    assert.equal(await p.locator('html').getAttribute('data-motion'), 'reduced');
    await step(p, 5);
    assert.equal((await engine(p, (e) => e.cameraState())).moving, false, 'the camera jumps instead of flying');
    await p.waitForTimeout(500);
    const a = await p.screenshot({ clip: { x: 0, y: 60, width: 390, height: 300 } });
    await p.waitForTimeout(700);
    const b = await p.screenshot({ clip: { x: 0, y: 60, width: 390, height: 300 } });
    if (!a.equals(b)) {
      await writeFile(join(out, 'reduced-a.png'), a);
      await writeFile(join(out, 'reduced-b.png'), b);
    }
    assert.ok(a.equals(b), 'nothing moves inside a sentence');
    clean(p);
  },
  // The bar on every kind of page: help and hide are always whole, whatever the width and the letters.
  async bar() {
    const problems = [];
    for (const [width, easy, textScale] of [
      [390, true, 1],
      [320, false, 1.5],
      [320, true, 1.5],
      [360, false, 1],
    ]) {
      const settings = { quality: 'off', world: 'dawn', easy, textScale };
      const p = await open('#/about', { settings, context: { viewport: { width, height: 740 } } });
      for (const hash of ['#/', '#/calm', '#/topics', '#/practice', '#/body', '#/help']) {
        await p.evaluate((h) => (location.hash = h), hash);
        await p.waitForTimeout(400);
        const found = await p.evaluate((help) => {
          const bar = document.querySelector('.top');
          const seen = [...bar.querySelectorAll('a, button')].filter((e) => e.checkVisibility());
          const cut = seen.filter((e) => {
            const r = e.getBoundingClientRect();
            return r.left < 0 || r.right > innerWidth || r.width < 47.5 || r.height < 47.5;
          });
          const out = cut.map((e) => `cut or small: ${e.getAttribute('aria-label') ?? e.textContent}`);
          if (!seen.some((e) => e.getAttribute('aria-label') === 'পাতা লুকান')) out.push('no way to hide');
          if (!help && !seen.some((e) => e.matches('.sos'))) out.push('no help');
          if (document.documentElement.scrollWidth > innerWidth) out.push('wider than the screen');
          return out;
        }, hash === '#/help');
        problems.push(...found.map((f) => `${width}px easy ${easy} letters ${textScale} ${hash}: ${f}`));
        // On a common phone the card of danger is whole on the first screen, and no larger than the way to calm.
        if (hash === '#/' && width === 360) {
          const [card, calm, tabs] = await p.evaluate(() =>
            ['.urgent', '.btn.first', '.tabs-bar'].map((s) => document.querySelector(s).getBoundingClientRect().toJSON()),
          );
          if (card.bottom > tabs.top) problems.push(`danger is ${Math.round(card.bottom - tabs.top)}px below the first screen`);
          if (card.height > calm.height + 1) problems.push('danger is larger than calm');
        }
      }
      await p.context().close();
    }
    assert.deepEqual(problems, []);
  },
  // The page faults of ui-audit.md that could come back: white on white, a small link, a list a thousand screens long, the way back.
  async repairs() {
    // On a tall phone these three once opened on a bare wall.
    assert.deepEqual(
      await blankCheck(browser, site.url, ['breakup', 'online-threat', 'after-divorce', 'exam-bullying', 'hurt-at-home']),
      [],
    );
    const p = await open('#/body/dizzy', { settings: { ...LITE, muted: true } });
    const [ink, ground] = await p.locator('.then .btn.quiet').evaluate((e) =>
      [getComputedStyle(e).color, getComputedStyle(e).backgroundColor].map((c) =>
        c
          .match(/[\d.]+/g)
          .slice(0, 3)
          .reduce((a, b) => a + Number(b), 0),
      ),
    );
    assert.ok(ink > 600 && ground < 200, `light words on a dark button, got ${ink} on ${ground}`);

    await p.goto(`${site.url}#/about`);
    await p.locator('a.tap').first().waitFor();
    for (const a of await p.locator('a.tap').all()) assert.ok((await a.boundingBox()).height >= 47.5);

    await p.goto(`${site.url}#/sources`);
    await p.locator('.folds summary').first().waitFor();
    assert.ok((await p.evaluate(() => document.querySelectorAll('.sources li').length)) === 0, 'nothing is drawn until asked');
    await p.locator('.folds summary').first().click();
    await p.locator('.folds .sources li').first().waitFor();
    await p.locator('.find input').fill('NHS');
    await p.locator('.sources li').first().waitFor();
    assert.ok((await p.locator('.sources li').count()) <= 20);

    await p.goto(`${site.url}#/practice`);
    await p.locator('.pic-sign').first().waitFor();
    assert.equal(await p.locator('main li a svg:empty, main li a svg:not(:has(*))').count(), 0, 'a sign that draws nothing');

    const tip = p.locator('.cal-tip');
    await btn(p, 'পাতা লুকান').click();
    await tip.waitFor();
    await p.locator('[aria-current="date"]').click({ clickCount: 2 });
    await btn(p, 'পাতা লুকান').click();
    await p.locator('.cal-grid').waitFor();
    assert.equal(await tip.count(), 0, 'the way back is written the first time only');
    clean(p);
    await p.context().close();

    const l = await open('#/', { settings: LITE, device: { ...PHONE, viewport: { width: 780, height: 360 } } });
    const tabs = await l.locator('.tabs-bar').boundingBox();
    assert.ok(tabs.x === 0 && tabs.width < 100 && tabs.height > 250, 'lying down, the four places stand at the side');
    await btn(l, 'আরাম').click();
    const tops = await l.locator('.sheet .tabs button').evaluateAll((all) => all.map((b) => Math.round(b.getBoundingClientRect().top)));
    assert.deepEqual([tops[0] === tops[1], tops[2] === tops[3], tops[1] < tops[2]], [true, true, true]);
    clean(l);

    // Where nothing may move, the name of a new place never stays over the picture.
    const q = await open('#/lesson/anger', { settings: { ...LITE, muted: true, motion: 'reduced' } });
    await btn(q, /শুরু করুন|এখান থেকে দেখুন/).click();
    await q.locator('.chapter h2').waitFor({ state: 'attached' });
    assert.deepEqual(
      await q
        .locator('.chapter')
        .evaluate((e) => [getComputedStyle(e, '::before').opacity, getComputedStyle(e.querySelector('h2')).opacity]),
      ['0', '0'],
    );
    clean(q);
  },
  access: () => access('pages'),
  accessLesson: () => access('lesson'),
  accessWorlds: () => access('worlds'),
};
async function access(which) {
  const axe = createRequire(import.meta.url).resolve('axe-core/axe.min.js');
  const problems = [];
  const check = async (p, name) => {
    // What opens fades in. Contrast is measured on what stays, so every movement that has an end is let finish.
    await p.waitForFunction(() =>
      document.getAnimations().every((a) => a.playState !== 'running' || a.effect.getComputedTiming().endTime === Infinity),
    );
    await p.addScriptTag({ path: axe }).catch(async () => p.evaluate(await (await import('node:fs/promises')).readFile(axe, 'utf8')));
    const found = await p.evaluate(() =>
      window.axe.run(document, { runOnly: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'] }).then((r) =>
        (r.passes.length < 5 ? [{ id: 'axe did not run', nodes: [] }] : r.violations).map(
          (v) =>
            `${v.id}: ${v.nodes
              .map((n) => `${n.target.join(' ')} ${v.id === 'color-contrast' ? n.any[0]?.message.slice(30, 150) : ''}`)
              .slice(0, 3)
              .join(', ')}`,
        ),
      ),
    );
    problems.push(...found.map((f) => `${name} ${f}`));
    const wide = await p.evaluate(() => document.documentElement.scrollWidth - innerWidth);
    if (wide > 0) problems.push(`${name} scrolls sideways by ${wide}px`);
    const small = await p.evaluate(() =>
      [...document.querySelectorAll('button, .btn, input[type=range], summary, .seg label')]
        .filter((e) => {
          const r = e.getBoundingClientRect();
          return r.width && !e.closest('.steps, .label3d, .sr') && !e.matches('.label3d') && r.height < 44;
        })
        .map((e) => `${e.className || e.tagName} ${Math.round(e.getBoundingClientRect().height)}px`),
    );
    problems.push(...new Set(small.map((s) => `${name} small target ${s}`)));
  };
  const NARROW = { ...PHONE, viewport: { width: 320, height: 640 } };
  // Two at a time, for the memory of this PC: each page is looked at in a context of its own, so none can touch another.
  const some = async (list, look) => {
    const left = [...list];
    await Promise.all(
      [1, 2].map(async () => {
        for (let hash; (hash = left.shift());) await look(hash);
      }),
    );
  };
  if (which === 'pages')
    await some(
      [
        '#/',
        '#/calm',
        '#/practice',
        '#/practice/muscle',
        '#/topics/care',
        '#/body',
        '#/help',
        '#/help/danger',
        '#/help/talk',
        '#/help/doctor',
        '#/help/alone',
        '#/calendar',
        '#/feel',
        '#/near',
        '#/topics',
        '#/adults',
        '#/family',
        '#/poster',
        '#/sources',
        '#/about',
        '#/nowhere',
        ...STORIES.map((id) => `#/lesson/${id}`),
      ],
      async (hash) => {
        const p = await open(hash, { context: { bypassCSP: true }, device: NARROW, settings: { ...LITE, textScale: 1.5 } });
        await p
          .locator('main')
          .waitFor()
          .catch(() => {
            throw new Error(`${hash} has no page: ${p.errors}`);
          });
        await check(p, hash);
        if (hash === '#/') {
          await p.keyboard.press('Tab');
          assert.match(await p.evaluate(() => document.activeElement.textContent), /মূল অংশে যান/);
        }
        clean(p, hash === '#/nowhere' ? [] : []);
        await p.context().close();
      },
    );
  if (which === 'lesson') {
    const l = await lesson({ context: { bypassCSP: true }, settings: { ...LITE, quality: 'off', textScale: 1.3 } });
    await check(l, 'player');
    const m = await more(l);
    await check(l, 'more');
    for (const name of ['কণ্ঠ ও গতি', 'ছবি কাছে বা দূরে', 'পেছনের শব্দ', 'এই ধাপের সূত্র']) {
      await fold(m, name);
      await check(l, `more, ${name}`);
    }
    await btn(l, 'সব সেটিংস').click();
    await check(l, 'settings');
    await l.context().close();
    const e = await open('#/explore', { context: { bypassCSP: true } });
    await ready(e);
    await check(e, 'explore');
    assert.ok(await e.locator('.lab .tools').isVisible(), 'the buttons that turn the model are there');
    await btn(e, 'ভেতরে দেখুন').click();
    await check(e, 'layers');
    await e.keyboard.press('Escape');
    await btn(e, 'সব অংশ ও আরও').click();
    await check(e, 'parts');
    await e.context().close();
    for (const hash of ['#/body', '#/body/foggy', '#/body/of-tension']) {
      const b = await open(hash, { context: { bypassCSP: true } });
      await ready(b);
      await check(b, hash);
      await b.context().close();
    }
  }
  if (which === 'worlds')
    for (const world of ['dusk', 'night'])
      for (const hash of ['#/', '#/feel', '#/calm', '#/help/talk']) {
        const w = await open(hash, { context: { bypassCSP: true }, settings: { ...LITE, world } });
        await w.locator('main').waitFor();
        await check(w, `${world} ${hash}`);
        await w.context().close();
      }
  assert.deepEqual(problems, []);
}

// Every story has its own suite, stories/<lesson id>.mjs, and is run by that name.
const kit = { site, browser, out, LITE, PHONE, DESKTOP, START, open, lesson, more, shut, at, btn, engine, until, step, clean, ready };
for (const file of readdirSync(new URL('stories/', import.meta.url))) {
  const { default: run } = await import(`./stories/${file}`);
  suites[file.replace('.mjs', '')] = () => run(kit);
}

const pick = process.argv.slice(2);
// A misspelt name must not look like a suite that passed.
const unknown = pick.filter((n) => !suites[n]);
if (unknown.length) {
  console.log(`FAIL no such suite: ${unknown.join(', ')}. There are: ${Object.keys(suites).join(' ')}`);
  process.exit(1);
}
const queue = Object.entries(suites).filter(([n]) => !pick.length || pick.includes(n));
let failed = 0;
// One suite at a time: 3D drawn without a graphics card needs the whole machine. To go faster, start a second run with other names.
for (const [name, fn] of queue) {
  const t = Date.now();
  try {
    await fn();
    console.log(`PASS ${name} ${((Date.now() - t) / 1000).toFixed(1)}s${SCALE === 1 ? '' : ` (drawn at ${SCALE})`}`);
  } catch (e) {
    failed++;
    console.log(`FAIL ${name}: ${e.message.slice(0, 1800)}\n${(e.stack.match(/[\w-]+\.mjs:\d+/g) ?? []).slice(0, 3).join(' ')}`);
    const pages = browser.contexts().flatMap((c) => c.pages());
    await pages
      .at(-1)
      ?.screenshot({ path: join(out, `${name}.png`), timeout: 5000 })
      .catch(() => {});
  }
  await Promise.all(browser.contexts().map((c) => c.close()));
}
await browser.close();
site.close();
process.exit(failed ? 1 : 0);
