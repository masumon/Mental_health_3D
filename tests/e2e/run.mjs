// Browser tests against the built site.  node tests/e2e/run.mjs [suite ...]
// Rendering is done in software here, so these tests prove behaviour, not frame rate.
import { writeFile } from 'node:fs/promises';
import assert from 'node:assert/strict';
import { mkdir } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { join } from 'node:path';
import { DESKTOP, PHONE, launch, ready, root, serve } from './lib.mjs';

const site = await serve();
const browser = await launch();
const out = join(root, 'test-results');
await mkdir(out, { recursive: true });
const LITE = { quality: 'lite' };

async function open(hash, { settings = LITE, device = PHONE, context = {}, init, routes } = {}) {
  const ctx = await browser.newContext({ ...device, deviceScaleFactor: 1, ...context });
  ctx.setDefaultTimeout(20000);
  const page = await ctx.newPage();
  page.errors = [];
  page.on('pageerror', (e) => page.errors.push(e.message));
  page.on('console', (m) => m.type() === 'error' && page.errors.push(m.text()));
  await page.addInitScript((s) => { if (!localStorage.getItem('mind3d.settings.v2')) localStorage.setItem('mind3d.settings.v2', JSON.stringify(s)); }, settings);
  if (init) await page.addInitScript(init);
  if (routes) await routes(page);
  await page.goto(site.url + hash);
  return page;
}
const START = /শুরু করি|এখান থেকে দেখি/;
const lesson = async (o = {}) => { const p = await open(`#/lesson/${o.id ?? 'panic-attack'}`, o); await p.getByRole('button', { name: START }).click(); return p; };
const more = async (p) => { await btn(p, 'আরও').click(); return p.locator('dialog'); };
const shut = (p) => p.keyboard.press('Escape');
const at = (p) => p.locator('main.lesson').evaluate((m) => ({ scene: m.dataset.scene, segment: m.dataset.segment, status: m.dataset.status }));
const btn = (p, name) => p.getByRole('button', { name, exact: typeof name === 'string' });
const engine = (p, fn, arg) => p.evaluate(`(${fn})(window.__engine, ${JSON.stringify(arg)})`);
const until = async (p, fn, arg) => {
  // Polled from here, because the page's own policy forbids evaluating code inside it.
  for (const end = Date.now() + 20000; !(await engine(p, fn, arg));) { assert.ok(Date.now() < end, `waited for ${fn}`); await p.waitForTimeout(100); }
};
const step = (p, n) => p.locator('.steps button').nth(n - 1).click();
const clean = (p, allow = []) => assert.deepEqual(p.errors.filter((e) => !allow.some((a) => e.includes(a))), []);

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
    let d = await more(p);
    await d.getByRole('button', { name: 'এই ধাপ আবার' }).click();
    assert.equal((await at(p)).segment, 'what-1');
    assert.equal(await p.locator('.caption').count(), 1, 'without a voice the words are shown by themselves');
    d = await more(p);
    await d.locator('label', { hasText: '১.২৫×' }).click();
    await d.getByRole('button', { name: 'কথার লেখা' }).click();
    await shut(p);
    assert.equal(await p.locator('.caption').count(), 0, 'words off');
    d = await more(p);
    await d.getByRole('button', { name: 'কথার লেখা' }).click();
    await d.getByRole('button', { name: /কণ্ঠ চালু/ }).click();
    assert.equal(await d.getByLabel('কণ্ঠের জোর').inputValue(), '0');
    await d.getByLabel('কণ্ঠের জোর').fill('0.5');
    assert.equal(await d.getByRole('button', { name: /কণ্ঠ চালু/ }).count(), 1, 'moving the slider brings the voice back');
    await d.getByRole('button', { name: 'এই ধাপের সূত্র' }).click();
    assert.ok(await p.locator('dialog .sources li').count() >= 1);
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
  async story() {
    // The story of one night: every place loads, people stand in it, and each scene can be asked for by address.
    const p = await lesson({ id: 'panic-inside', settings: { ...LITE, muted: true, speed: 1.5 } });
    await ready(p);
    assert.equal(await engine(p, (e) => e.complete.then(() => true)), true);
    const n = await p.locator('.steps button').count();
    assert.equal(n, 10);
    for (let i = 1; i <= n; i++) {
      await step(p, i);
      await p.waitForTimeout(250);
      const box = await p.locator('.stage canvas').boundingBox();
      const seen = await p.evaluate(() => { const c = document.querySelector('.stage canvas'); return c.width > 0 && getComputedStyle(c).visibility; });
      assert.ok(box.height > 800 && seen === 'visible', `scene ${i} fills the screen`);
    }
    await step(p, 5);
    await p.getByText('আপনি পাশে থাকলে কী বলতেন?').waitFor({ timeout: 240000 });
    await btn(p, /আমি এখানেই আছি/).click();
    await p.getByText('ছোট, সত্যি, আর ভরসা দেয়।').waitFor();
    await p.locator('.ask .btn').last().click();
    assert.equal((await at(p)).scene, 'in-steps');
    await p.locator('.settle').waitFor({ timeout: 60000 });
    for (let i = 0; i < 6 && await p.locator('.settle').isEnabled().catch(() => false); i++) { await p.locator('.settle').click(); await p.waitForTimeout(120); }
    await p.getByText('এই তো, ঢেউটা নেমে গেছে').waitFor();
    // Leaving and coming back finds the same scene.
    await p.goto(`${site.url}#/`);
    await p.locator('main a[href="#/lesson/panic-inside/in-steps"]').first().waitFor();
    clean(p);
  },
  async tension() {
    // Rahima's courtyard: both looks of the place load, each answer moves the scene, and a thread can be picked.
    const p = await lesson({ id: 'tension', settings: { ...LITE, muted: true, speed: 1.5 } });
    await ready(p);
    assert.equal(await engine(p, (e) => e.complete.then(() => true)), true);
    const n = await p.locator('.steps button').count();
    assert.equal(n, 10);
    for (let i = 1; i <= n; i++) {
      await step(p, i);
      await p.waitForTimeout(250);
      const seen = await p.evaluate(() => { const c = document.querySelector('.stage canvas'); return c.width > 0 && getComputedStyle(c).visibility; });
      assert.equal(seen, 'visible', `scene ${i} is drawn`);
    }
    for (const [at_, ask, pick, reply, next] of [
      [2, 'আপনার কোথায় ধরে থাকে?', 'মাথা', /একবার ডাক্তার দেখান/, 'te-knot'],
      [5, 'আপনি মেয়ের জায়গায় হলে কী বলতেন?', 'তোমার পাশে একটু বসি?', /আগে পাশে বসা/, 'te-belief'],
      [7, 'কোন সুতাটা আগে ধরবেন?', 'কিস্তির টাকা', /আজকের কাজ একটাই/, 'te-walk'],
    ]) {
      await step(p, at_);
      await p.getByText(ask).waitFor({ timeout: 240000 });
      await p.locator('.ask').getByRole('button', { name: pick }).click();
      await p.getByText(reply).waitFor();
      await p.locator('.ask .btn').last().click();
      assert.equal((await at(p)).scene, next);
    }
    clean(p);
  },
  async unreality() {
    // Nabila behind the glass: things in the picture itself are touched, and the colour comes back.
    const p = await lesson({ id: 'unreality', settings: { ...LITE, muted: true, speed: 1.5 } });
    await ready(p);
    assert.equal(await engine(p, (e) => e.complete.then(() => true)), true);
    assert.equal(await p.locator('.steps button').count(), 10);
    await step(p, 7);
    await p.getByText('ছবির জিনিসগুলো ছুঁয়ে দিন').waitFor({ timeout: 240000 });
    await until(p, (e) => !e.cameraState().moving);
    const canvas = await p.locator('.stage canvas').boundingBox(), panel = await p.locator('.ask').boundingBox();
    const names = { feet: 'মাটি', water: 'ঠান্ডা পানি', brick: 'ইট', flower: 'কৃষ্ণচূড়া', friend: 'তিথির হাত' };
    for (const [mark, name] of Object.entries(names)) {
      const at_ = await engine(p, (e, m) => e.screenPoint(m), mark);
      assert.ok(at_.x > canvas.x && at_.x < canvas.x + canvas.width && at_.y > canvas.y && at_.y < panel.y, `${mark} can be reached at ${JSON.stringify(at_)}, the panel starts at ${panel.y}`);
      // The last one is touched on its name, as a person who cannot see the picture would.
      if (mark === 'friend') await btn(p, name).click(); else await p.mouse.click(at_.x, at_.y);
      await p.waitForTimeout(150);
      assert.equal(await btn(p, name).getAttribute('aria-pressed'), 'true', `${mark} answers`);
      await until(p, (e) => !e.cameraState().moving);
    }
    await p.getByText('রং ফিরেছে').waitFor();
    await p.locator('.ask .btn').last().click();
    assert.equal((await at(p)).scene, 'un-worse');
    clean(p);
  },
  async sleep() {
    // Sohel's room by day: four things are touched and it turns into night. Then the help scene names the emergency number.
    const p = await lesson({ id: 'sleep-paralysis', settings: { ...LITE, muted: true, speed: 1.5 } });
    await ready(p);
    assert.equal(await engine(p, (e) => e.complete.then(() => true)), true);
    assert.equal(await p.locator('.steps button').count(), 10);
    await step(p, 4);
    await p.getByText('আপনি ময়নার জায়গায় হলে').waitFor({ timeout: 240000 });
    await p.locator('.ask').getByRole('button', { name: 'আস্তে ডেকে' }).click();
    await p.getByText('শরীর জেগে ওঠে').waitFor();
    await step(p, 7);
    await p.getByText('ঘরের জিনিসগুলো ছুঁয়ে দিন').waitFor({ timeout: 240000 });
    await until(p, (e) => !e.cameraState().moving);
    const canvas = await p.locator('.stage canvas').boundingBox(), panel = await p.locator('.ask').boundingBox();
    const names = { window: 'জানালা', phone: 'ফোন', tea: 'চা', fan: 'ফ্যান' };
    for (const [mark, name] of Object.entries(names)) {
      const at_ = await engine(p, (e, m) => e.screenPoint(m), mark);
      assert.ok(at_.x > canvas.x && at_.x < canvas.x + canvas.width && at_.y > canvas.y && at_.y < panel.y, `${mark} can be reached at ${JSON.stringify(at_)}, the panel starts at ${panel.y}`);
      if (mark === 'fan') await btn(p, name).click(); else await p.mouse.click(at_.x, at_.y);
      await p.waitForTimeout(150);
      assert.equal(await btn(p, name).getAttribute('aria-pressed'), 'true', `${mark} answers`);
      await until(p, (e) => !e.cameraState().moving);
    }
    await p.getByText('ঘর তৈরি').waitFor();
    await p.locator('.ask .btn').last().click();
    assert.equal((await at(p)).scene, 'sl-worse');
    clean(p);
  },
  async nightmares() {
    // Tuli's dream is rewritten by hand: four things are touched and the endless stair gets a door.
    const p = await lesson({ id: 'nightmares', settings: { ...LITE, muted: true, speed: 1.5 } });
    await ready(p);
    assert.equal(await engine(p, (e) => e.complete.then(() => true)), true);
    assert.equal(await p.locator('.steps button').count(), 10);
    await step(p, 3);
    await p.getByText('আপনি মিতুর জায়গায় হলে').waitFor({ timeout: 240000 });
    await p.locator('.ask').getByRole('button', { name: 'এটা স্বপ্ন ছিল' }).click();
    await p.getByText('মনে করিয়ে দেওয়া').waitFor();
    await step(p, 5);
    await p.getByText('এবার স্বপ্নটা বদলান').waitFor({ timeout: 240000 });
    await until(p, (e) => !e.cameraState().moving);
    const canvas = await p.locator('.stage canvas').boundingBox(), panel = await p.locator('.ask').boundingBox();
    for (const [mark, name] of Object.entries({ door: 'দরজা', lamp: 'হারিকেন', papers: 'পরীক্ষার খাতা', pond: 'পানি' })) {
      const at_ = await engine(p, (e, m) => e.screenPoint(m), mark);
      assert.ok(at_.x > canvas.x && at_.x < canvas.x + canvas.width && at_.y > canvas.y && at_.y < panel.y, `${mark} can be reached at ${JSON.stringify(at_)}, the panel starts at ${panel.y}`);
      if (mark === 'pond') await btn(p, name).click(); else await p.mouse.click(at_.x, at_.y);
      await p.waitForTimeout(150);
      assert.equal(await btn(p, name).getAttribute('aria-pressed'), 'true', `${mark} answers`);
      await until(p, (e) => !e.cameraState().moving);
    }
    await p.getByText('একই স্বপ্ন, নতুন শেষ').waitFor();
    await p.locator('.ask .btn').last().click();
    assert.equal((await at(p)).scene, 'dr-night');
    clean(p);
  },
  async control() {
    // Salma's room: three signs are touched and named. Nothing of the visit stays on the phone, and another story's place is left alone.
    const kept = JSON.stringify({ lesson: 'tension', scene: 'te-knot' });
    const p = await lesson({ id: 'control-at-home', settings: { ...LITE, muted: true, speed: 1.5 }, init: `if (!sessionStorage.t) { sessionStorage.t = '1'; localStorage.setItem('mind3d.place.v1', ${JSON.stringify(kept)}); }` });
    const trace = async (when) => {
      const store = await p.evaluate(() => JSON.stringify({ ...localStorage }) + JSON.stringify({ ...sessionStorage }) + document.cookie);
      assert.doesNotMatch(store, /control-at-home|co-/, `${when}: nothing about this story is stored`);
      assert.equal(await p.evaluate(() => localStorage.getItem('mind3d.place.v1')), kept, `${when}: the other story is still where it was`);
    };
    await ready(p);
    assert.equal(await engine(p, (e) => e.complete.then(() => true)), true);
    assert.equal(await p.locator('.steps button').count(), 10);
    assert.equal(await btn(p, 'পাতা লুকান').isVisible(), true, 'the way out is in sight');
    await trace('at the start');
    await step(p, 3);
    await p.getByText('ঘরের তিনটা চিহ্ন').waitFor({ timeout: 240000 });
    await until(p, (e) => !e.cameraState().moving);
    const canvas = await p.locator('.stage canvas').boundingBox(), panel = await p.locator('.ask').boundingBox();
    for (const [mark, name] of Object.entries({ door: 'ছিটকিনি', tin: 'টাকার কৌটা', empty: 'ফোনের জায়গা' })) {
      const at_ = await engine(p, (e, m) => e.screenPoint(m), mark);
      if (mark === 'door') assert.ok(at_.x > canvas.x && at_.x < canvas.x + canvas.width && at_.y > canvas.y && at_.y < panel.y, `${mark} can be reached at ${JSON.stringify(at_)}, the panel starts at ${panel.y}`);
      if (mark === 'door') await p.mouse.click(at_.x, at_.y); else await btn(p, name).click();
      await p.waitForTimeout(150);
      assert.equal(await btn(p, name).getAttribute('aria-pressed'), 'true', `${mark} answers`);
      await until(p, (e) => !e.cameraState().moving);
    }
    await p.getByText('এটা সংসারের নিয়ম নয়। এটা নিয়ন্ত্রণ।').waitFor();
    await p.locator('.ask .btn').last().click();
    assert.equal((await at(p)).scene, 'co-room');
    await step(p, 7);
    await p.getByText('আপনি জমিলার জায়গায় হলে').waitFor({ timeout: 240000 });
    await p.locator('.ask').getByRole('button', { name: 'মিটমাট' }).click();
    await p.getByText('পরে তাঁর বিপদ বাড়তে পারে').waitFor();
    await step(p, 9);
    await p.locator('a[href="tel:999"]').first().waitFor({ timeout: 240000 });
    await trace('in the middle');
    // One tap and it is only a calendar.
    await btn(p, 'পাতা লুকান').click();
    await p.locator('main.calendar').waitFor();
    assert.doesNotMatch(await p.title() + p.url() + await p.locator('body').innerText(), /নির্যাতন|সালমা|control/);
    // And the last page, reached to the end, does not write or clear anything either.
    await p.goto(`${site.url}#/lesson/control-at-home/co-close`);
    await p.reload();
    await p.getByRole('button', { name: START }).click();
    await p.getByRole('heading', { name: 'আজ এটুকুই যথেষ্ট' }).waitFor({ timeout: 240000 });
    await trace('at the end');
    await p.goto(`${site.url}#/`);
    assert.equal(await p.getByRole('link', { name: 'যেখানে থেমেছিলেন' }).getAttribute('href'), '#/lesson/tension/te-knot');
    await p.goto(`${site.url}#/help/danger`);
    for (const n of ['999', '109', '16699']) assert.ok(await p.locator(`a[href="tel:${n}"]`).count(), `${n} can be called from the danger page`);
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
    await p.mouse.move(120, 260); await p.mouse.down(); await p.mouse.move(240, 250, { steps: 4 }); await p.mouse.up();
    await p.waitForTimeout(400);
    const turned = await cam();
    assert.ok(Math.abs(turned.position[0] - start.position[0]) > 0.05, 'dragging turns the model');
    const d = await more(p);
    await d.getByRole('button', { name: 'কাছে আনুন' }).click();
    assert.ok(dist(await cam()) < dist(turned) * 0.9, 'zoom in');
    await d.getByRole('button', { name: 'আগের দৃশ্যে ফিরুন' }).click();
    await shut(p);
    await until(p, (e) => !e.cameraState().moving);
    const back = await cam();
    back.position.forEach((v, i) => assert.ok(Math.abs(v - start.position[i]) < 0.01, 'reset returns to the scene view'));
    const spot = await engine(p, (e) => e.screenPoint('heart-ventricles'));
    await p.mouse.click(spot.x, spot.y);
    await p.locator('.part').waitFor();
    assert.match(await p.locator('.part').innerText(), /নিলয়|হৃদপিণ্ডের নিজস্ব ধমনি/);
    await btn(p, /শুধু|আলাদা/).first().click();
    assert.equal((await engine(p, (e) => e.partState('kidneys'))).mode, 'hidden', 'isolate hides the rest');
    await p.locator('.part .icon').last().click();
    assert.equal((await engine(p, (e) => e.partState('kidneys'))).mode, 'solid', 'closing brings the rest back');
    await (await more(p)).getByRole('button', { name: 'স্তর' }).click();
    await p.locator('dialog .seg', { hasText: 'হৃদপিণ্ড' }).getByRole('radio', { name: /লুক/ }).check();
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
      window.MindVoice = { hasBengali: () => true, stop() { window.said.push('STOP'); }, speak(id, text, rate, volume, pitch) { window.said.push({ id, text, rate, volume, pitch }); setTimeout(() => window.__mindVoiceEvent?.(id, 'start'), 20); } };
    };
    const p = await lesson({ init, settings: { ...LITE, quality: 'off', captions: 'auto' } });
    await p.waitForFunction(() => window.said.length > 0);
    const first = await p.evaluate(() => window.said.find((s) => s.text));
    await p.waitForTimeout(300);
    assert.equal(await p.locator('.caption').count(), 0, 'while the voice speaks nothing has to be read');
    assert.ok(first.pitch > 0.5 && first.rate <= 1.05, 'the voice is not hurried');
    await p.waitForTimeout(12000);
    assert.equal((await at(p)).segment, 'what-1', 'the scene waits for the voice');
    await p.evaluate((id) => window.__mindVoiceEvent(id, 'done'), first.id);
    await p.waitForFunction(() => document.querySelector('main.lesson').dataset.segment === 'what-2');
    await p.evaluate(() => { const s = window.said.filter((x) => x.text).at(-1); window.__mindVoiceEvent(s.id, 'error'); });
    await p.locator('.caption').waitFor();
    await p.waitForFunction(() => document.querySelector('main.lesson').dataset.segment === 'what-3', null, { timeout: 15000 });
    await btn(p, 'থামান').click();
    clean(p);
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
    await btn(p, 'পরের ধাপ').click();
    await p.getByRole('heading', { name: 'আজ এটুকুই যথেষ্ট' }).waitFor();
    await p.getByText('কতটা বুঝলাম').click();
    const q = p.locator('.quiz').first();
    await q.locator('input').first().check();
    assert.equal(await q.locator('[data-state="right"]').count(), 1, 'an answer is explained');
    await q.getByText('দৃশ্যটা আবার দেখি').click();
    await p.locator('main.lesson').waitFor();
    clean(p);
  },
  async quiet() {
    // The quick way out: one tap, an ordinary calendar, no sound, and no way back by the back button.
    const p = await open('#/help/talk');
    await p.getByRole('heading', { name: 'কথা বলুন' }).waitFor();
    await btn(p, /লুকান|ক্যালেন্ডার/).click();
    await p.locator('main.calendar').waitFor();
    assert.equal(await p.title(), 'ক্যালেন্ডার');
    assert.doesNotMatch(await p.locator('body').innerText(), /মন ও|সাহায্য|REVIEW|প্যানিক/, 'nothing gives the app away');
    await p.evaluate(() => { location.hash = '#/help/talk'; });
    await p.waitForTimeout(300);
    assert.equal(await p.locator('main.calendar').count(), 1, 'an address typed or gone back to stays hidden');
    await p.locator('[aria-current="date"]').dblclick();
    await p.getByRole('heading', { name: 'কথা বলুন' }).waitFor();
    // Someone who wants to stand by a friend is led to the friend's scene.
    await p.goto(`${site.url}#/`);
    await p.getByRole('link', { name: 'আমি পাশে আছি' }).click();
    await btn(p, START).waitFor();
    assert.equal((await at(p)).scene, 'in-companion');
    // Slow breathing: starts and stops at a tap.
    await p.goto(`${site.url}#/calm`);
    for (let i = 0; i < 8 && !(await btn(p, 'ছন্দ চালান').count()); i++) await btn(p, 'পরেরটা').click();
    await btn(p, 'ছন্দ চালান').click();
    await p.locator('.guide', { hasText: 'আরামে নিন' }).waitFor();
    await p.locator('.guide', { hasText: 'ধীরে ছাড়ুন' }).waitFor({ timeout: 9000 });
    await btn(p, 'থামান').click();
    await btn(p, 'ছন্দ চালান').waitFor();
    clean(p);
  },
  async sound() {
    // Nothing plays before a touch. The headphone tone never starts by itself and stops in a lesson.
    const init = () => { window.ctxs = []; const A = window.AudioContext; window.AudioContext = class extends A { constructor(...a) { super(...a); window.ctxs.push(this); } }; };
    const p = await open('#/', { init, settings: { ...LITE, sound: true, nature: 'river', music: true } });
    await p.locator('main').waitFor();
    await p.waitForTimeout(600);
    assert.equal(await p.evaluate(() => window.ctxs.filter((c) => c.state === 'running').length), 0, 'silent until touched');
    await p.mouse.click(200, 400);
    await p.waitForFunction(() => window.ctxs.some((c) => c.state === 'running'));
    await btn(p, /শব্দ/).first().click();
    clean(p);
  },
  async body() {
    const p = await open('#/body', { settings: { ...LITE, muted: true } });
    await ready(p);
    for (const [name, sees] of [['মাথা', /৯৯৯/], ['শ্বাস', /আস্তে ছাড়ুন/], ['বুক', /বুকে চাপ/], ['পেট', /হজম/], ['কাঁধ, হাত', /কাঁধ দুটো/]]) {
      await btn(p, name).click();
      await p.locator('.heard').getByText(sees).first().waitFor();
      assert.equal(await p.locator('.then a[href="tel:999"]').count(), name === 'পেট' ? 0 : 1, `${name}: emergency number beside the words`);
    }
    // Touching the body itself, not only the buttons. The whole figure comes back when a spot is released.
    await btn(p, 'কাঁধ, হাত').click();
    await until(p, (e) => !e.cameraState().moving);
    const box = await p.locator('.stage canvas').boundingBox();
    const tried = [];
    for (const y of [0.17, 0.2, 0.36, 0.38]) { await p.mouse.click(box.width / 2, box.height * y); await p.waitForTimeout(200); tried.push(await p.locator('main').getAttribute('data-spot')); if (tried.at(-1)) break; }
    assert.ok(tried.at(-1), `touching the model picks a place: ${tried}`);
    await p.locator('.then a[href^="#/lesson/"]').click();
    await p.locator('.intro').or(p.locator('.dock')).first().waitFor();
    clean(p);
  },
  async failure() {
    let block = true;
    const p = await lesson({ routes: (page) => page.route('**/*.glb', (r) => (block ? r.abort() : r.continue())), context: { serviceWorkers: 'block' } });
    await p.getByText('3D দৃশ্য আনা যায়নি').waitFor();
    await btn(p, 'ছবি দিয়ে দেখুন').click();
    await p.waitForFunction(() => document.querySelector('.still img')?.naturalWidth > 0);
    block = false;
    await p.getByText('আবার 3D চেষ্টা').click();
    await ready(p);
    clean(p, ['3D scene failed', 'Failed to load resource']);
    await p.context().close();

    const noGl = () => { const g = HTMLCanvasElement.prototype.getContext; HTMLCanvasElement.prototype.getContext = function (t, ...a) { return /webgl/.test(t) ? null : g.call(this, t, ...a); }; };
    const q = await lesson({ init: noGl });
    await q.getByText('এই যন্ত্রে 3D চলছে না').waitFor();
    for (const n of [1, 5, 11]) {
      await step(q, n);
      await q.waitForFunction(() => { const i = document.querySelector('.still img'); return i?.complete && i.naturalWidth > 0; });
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
    if (!a.equals(b)) { await writeFile(join(out, 'reduced-a.png'), a); await writeFile(join(out, 'reduced-b.png'), b); }
    assert.ok(a.equals(b), 'nothing moves inside a sentence');
    clean(p);
  },
  access: () => access('pages'),
  accessLesson: () => access('lesson'),
  accessWorlds: () => access('worlds'),
};
async function access(which) {
    const axe = createRequire(import.meta.url).resolve('axe-core/axe.min.js');
    const problems = [];
    const check = async (p, name) => {
      await p.addScriptTag({ path: axe }).catch(async () => p.evaluate(await (await import('node:fs/promises')).readFile(axe, 'utf8')));
      const found = await p.evaluate(() => window.axe.run(document, { runOnly: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'] }).then((r) => (r.passes.length < 5 ? [{ id: 'axe did not run', nodes: [] }] : r.violations).map((v) => `${v.id}: ${v.nodes.map((n) => `${n.target.join(' ')} ${v.id === 'color-contrast' ? n.any[0]?.message.slice(30, 150) : ''}`).slice(0, 3).join(', ')}`)));
      problems.push(...found.map((f) => `${name} ${f}`));
      const wide = await p.evaluate(() => document.documentElement.scrollWidth - innerWidth);
      if (wide > 0) problems.push(`${name} scrolls sideways by ${wide}px`);
      const small = await p.evaluate(() => [...document.querySelectorAll('button, .btn, input[type=range], summary, .seg label')].filter((e) => { const r = e.getBoundingClientRect(); return r.width && !e.closest('.steps, .label3d, .sr') && !e.matches('.label3d') && r.height < 44; }).map((e) => `${e.className || e.tagName} ${Math.round(e.getBoundingClientRect().height)}px`));
      problems.push(...new Set(small.map((s) => `${name} small target ${s}`)));
    };
    const NARROW = { ...PHONE, viewport: { width: 320, height: 640 } };
    if (which === 'pages') for (const hash of ['#/', '#/calm', '#/body', '#/help', '#/help/danger', '#/help/talk', '#/help/doctor', '#/help/alone', '#/calendar', '#/sources', '#/about', '#/lesson/panic-inside', '#/lesson/tension', '#/lesson/unreality', '#/lesson/sleep-paralysis', '#/lesson/nightmares', '#/lesson/control-at-home', '#/nowhere']) {
      const p = await open(hash, { context: { bypassCSP: true }, device: NARROW, settings: { ...LITE, textScale: 1.5 } });
      await p.locator('main').waitFor().catch(() => { throw new Error(`${hash} has no page: ${p.errors}`); });
      await check(p, hash);
      if (hash === '#/') { await p.keyboard.press('Tab'); assert.match(await p.evaluate(() => document.activeElement.textContent), /মূল অংশে যান/); }
      clean(p, hash === '#/nowhere' ? [] : []);
      await p.context().close();
    }
    if (which === 'lesson') {
    const l = await lesson({ context: { bypassCSP: true }, settings: { ...LITE, quality: 'off', textScale: 1.3 } });
    await check(l, 'player');
    await more(l);
    await check(l, 'more');
    await btn(l, 'সব সেটিংস').click();
    await check(l, 'settings');
    await l.context().close();
    const e = await open('#/explore', { context: { bypassCSP: true } });
    await ready(e);
    await check(e, 'explore');
    await btn(e, 'স্তর বাছাই').click();
    await check(e, 'layers');
    }
    if (which === 'worlds') for (const world of ['dusk', 'night']) for (const hash of ['#/', '#/calm', '#/help/talk']) {
      const w = await open(hash, { context: { bypassCSP: true }, settings: { ...LITE, world } });
      await w.locator('main').waitFor();
      await check(w, `${world} ${hash}`);
      await w.context().close();
    }
    assert.deepEqual(problems, []);
}

const pick = process.argv.slice(2);
const queue = Object.entries(suites).filter(([n]) => !pick.length || pick.includes(n));
let failed = 0;
// One suite at a time: 3D drawn without a graphics card needs the whole machine. To go faster, start a second run with other names.
for (const [name, fn] of queue) {
  const t = Date.now();
  try {
    await fn();
    console.log(`PASS ${name} ${((Date.now() - t) / 1000).toFixed(1)}s`);
  } catch (e) {
    failed++;
    console.log(`FAIL ${name}: ${e.message.slice(0, 1800)}\n${(e.stack.match(/run\.mjs:\d+/g) ?? []).slice(0, 3).join(' ')}`);
    const pages = browser.contexts().flatMap((c) => c.pages());
    await pages.at(-1)?.screenshot({ path: join(out, `${name}.png`), timeout: 5000 }).catch(() => {});
  }
  await Promise.all(browser.contexts().map((c) => c.close()));
}
await browser.close();
site.close();
process.exit(failed ? 1 : 0);
