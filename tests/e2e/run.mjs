// Browser tests against the built site.  node tests/e2e/run.mjs [suite ...]
// Rendering is done in software here, so these tests prove behaviour, not frame rate.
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
  await page.addInitScript((s) => { if (!localStorage.getItem('mind3d.settings.v1')) localStorage.setItem('mind3d.settings.v1', JSON.stringify(s)); }, settings);
  if (init) await page.addInitScript(init);
  if (routes) await routes(page);
  await page.goto(site.url + hash);
  return page;
}
const lesson = async (o) => { const p = await open('#/lesson/panic-attack', o); await p.getByRole('button', { name: 'পাঠ শুরু করুন' }).click(); return p; };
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
    const p = await lesson();
    await ready(p);
    await p.waitForFunction(() => document.querySelector('main.lesson').dataset.segment === 'what-2', null, { timeout: 30000 });
    await btn(p, 'থামান').click();
    const held = await at(p);
    await p.waitForTimeout(1500);
    assert.deepEqual(await at(p), held, 'pause holds the position');
    assert.equal(held.status, 'paused');
    await btn(p, 'এই ধাপ আবার চালান').click();
    assert.equal((await at(p)).segment, 'what-1');
    await btn(p, /গতি/).click();
    assert.match(await btn(p, /গতি/).innerText(), /১\.২৫×/);
    await btn(p, 'পরের ধাপ').click();
    assert.equal((await at(p)).scene, 'brain');
    await btn(p, 'আগের ধাপ').click();
    assert.equal((await at(p)).scene, 'what');
    await btn(p, 'সাবটাইটেল').click();
    assert.equal(await p.locator('.caption').count(), 0, 'captions off');
    await btn(p, 'সাবটাইটেল').click();
    assert.equal(await p.locator('.caption').count(), 1, 'captions on');
    await btn(p, 'কণ্ঠ বন্ধ করুন').click();
    assert.equal(await p.getByLabel('কণ্ঠের জোর').inputValue(), '0');
    await p.getByLabel('কণ্ঠের জোর').fill('0.5');
    assert.equal(await btn(p, 'কণ্ঠ বন্ধ করুন').count(), 1, 'moving the slider unmutes');
    await btn(p, 'সূত্র').click();
    assert.ok(await p.locator('dialog .sources li').count() >= 1);
    await p.keyboard.press('Escape');
    assert.equal(await p.locator('dialog').count(), 0);
    await btn(p, 'সেটিংস').click();
    await p.locator('dialog').getByRole('radio').first().check();
    await btn(p, 'বন্ধ করুন').click();
    const stored = await p.evaluate(() => JSON.parse(localStorage.getItem('mind3d.settings.v1')));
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
    const box = await p.locator('.stage canvas').boundingBox();
    await p.mouse.move(box.x + 100, box.y + 200); await p.mouse.down(); await p.mouse.move(box.x + 220, box.y + 190, { steps: 4 }); await p.mouse.up();
    await p.waitForTimeout(400);
    const turned = await cam();
    assert.ok(Math.abs(turned.position[0] - start.position[0]) > 0.05, 'dragging turns the model');
    await btn(p, 'কাছে আনুন').click();
    assert.ok(dist(await cam()) < dist(turned) * 0.9, 'zoom in');
    await btn(p, 'দূরে নিন').click();
    await btn(p, 'আগের দৃশ্যে ফিরুন').click();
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
    await btn(p, 'স্তর বাছাই').click();
    await p.locator('dialog .seg', { hasText: 'হৃদপিণ্ড' }).getByRole('radio', { name: /লুক/ }).check();
    assert.equal((await engine(p, (e) => e.partState('heart-ventricles'))).mode, 'hidden', 'a layer can be hidden');
    await btn(p, 'বন্ধ করুন').click();
    await p.locator('.stage canvas').focus();
    const k0 = await cam();
    await p.keyboard.press('ArrowRight');
    await p.waitForTimeout(300);
    assert.notDeepEqual((await cam()).position, k0.position, 'arrow keys turn the model');
    await step(p, 2);
    await btn(p, 'পরের ধাপ').waitFor();
    assert.equal((await engine(p, (e) => e.partState('heart-ventricles'))).mode, 'hidden');
    clean(p);
  },
  async voice() {
    // Stands in for the Android bridge: speech ends only when the test says so.
    const init = () => {
      window.said = [];
      window.MindVoice = { hasBengali: () => true, stop() { window.said.push('STOP'); }, speak(id, text, rate, volume) { window.said.push({ id, text, rate, volume }); setTimeout(() => window.__mindVoiceEvent?.(id, 'start'), 20); } };
    };
    const p = await lesson({ init, settings: { ...LITE, quality: 'off' } });
    await p.waitForFunction(() => window.said.length > 0);
    const first = await p.evaluate(() => window.said.find((s) => s.text));
    assert.equal(first.text, await p.locator('.caption').innerText(), 'the voice reads the subtitle');
    await p.waitForTimeout(12000);
    assert.equal((await at(p)).segment, 'what-1', 'the subtitle waits for the voice');
    await p.evaluate((id) => window.__mindVoiceEvent(id, 'done'), first.id);
    await p.waitForFunction(() => document.querySelector('main.lesson').dataset.segment === 'what-2');
    await p.evaluate(() => { const s = window.said.filter((x) => x.text).at(-1); window.__mindVoiceEvent(s.id, 'error'); });
    await p.waitForFunction(() => document.querySelector('main.lesson').dataset.segment === 'what-3', null, { timeout: 15000 });
    await btn(p, 'থামান').click();
    clean(p);
  },
  async tasks() {
    const p = await lesson({ settings: { ...LITE, speed: 1.5, muted: true } });
    await ready(p);
    await step(p, 2);
    await p.getByText('নিজে দেখুন').waitFor({ timeout: 60000 });
    await p.locator('.label3d[data-part="brainstem"]').click();
    await p.locator('.hint').waitFor();
    await p.locator('.label3d[data-part="amygdala"]').click();
    await btn(p, 'পরের ধাপ').first().waitFor();
    assert.equal(await p.locator('.hint').count(), 0);
    await p.locator('.ask .btn').last().click();
    assert.equal((await at(p)).scene, 'signal');
    await btn(p, 'থামান').click();
    await step(p, 11);
    assert.equal(await p.locator('.speech a[href="tel:999"]').count(), 1, 'emergency call is offered with the danger signs');
    await btn(p, 'পরের ধাপ').click();
    await p.getByRole('heading', { name: 'পাঠ শেষ' }).waitFor();
    const q = p.locator('.quiz').first();
    await q.locator('input').first().check();
    assert.equal(await q.locator('[data-state="right"]').count(), 1, 'an answer is explained');
    await q.getByText('ধাপটি আবার দেখুন').click();
    await p.locator('main.lesson').waitFor();
    clean(p);
  },
  async failure() {
    let block = true;
    const p = await lesson({ routes: (page) => page.route('**/*.glb', (r) => (block ? r.abort() : r.continue())), context: { serviceWorkers: 'block' } });
    await p.getByText('3D মডেল আনা যায়নি').waitFor();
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
    await p.getByRole('button', { name: 'পাঠ শুরু করুন' }).click();
    await ready(p);
    await p.context().setOffline(true);
    await p.reload();
    await p.getByText('offline', { exact: false }).or(p.locator('.offline')).first().waitFor();
    await p.getByRole('button', { name: 'পাঠ শুরু করুন' }).click();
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
    assert.ok(a.equals(b), 'nothing moves inside a sentence');
    clean(p);
  },
  async access() {
    const axe = createRequire(import.meta.url).resolve('axe-core/axe.min.js');
    const problems = [];
    const check = async (p, name) => {
      await p.addScriptTag({ path: axe }).catch(async () => p.evaluate(await (await import('node:fs/promises')).readFile(axe, 'utf8')));
      const found = await p.evaluate(() => window.axe.run(document, { runOnly: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'] }).then((r) => (r.passes.length < 5 ? [{ id: 'axe did not run', nodes: [] }] : r.violations).map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(' ')).slice(0, 3).join(', ')}`)));
      problems.push(...found.map((f) => `${name} ${f}`));
      const wide = await p.evaluate(() => document.documentElement.scrollWidth - innerWidth);
      if (wide > 0) problems.push(`${name} scrolls sideways by ${wide}px`);
      const small = await p.evaluate(() => [...document.querySelectorAll('button, .btn, input[type=range], summary, .seg label')].filter((e) => { const r = e.getBoundingClientRect(); return r.width && !e.closest('.steps, .label3d, .sr') && !e.matches('.label3d') && r.height < 44; }).map((e) => `${e.className || e.tagName} ${Math.round(e.getBoundingClientRect().height)}px`));
      problems.push(...new Set(small.map((s) => `${name} small target ${s}`)));
    };
    const NARROW = { ...PHONE, viewport: { width: 320, height: 640 } };
    for (const hash of ['#/', '#/calm', '#/safety', '#/sources', '#/about', '#/lesson/panic-attack', '#/nowhere']) {
      const p = await open(hash, { context: { bypassCSP: true }, device: NARROW, settings: { ...LITE, textScale: 1.5 } });
      await p.locator('main').waitFor();
      await check(p, hash);
      if (hash === '#/') { await p.keyboard.press('Tab'); assert.match(await p.evaluate(() => document.activeElement.textContent), /মূল অংশে যান/); }
      clean(p, hash === '#/nowhere' ? [] : []);
      await p.context().close();
    }
    const l = await lesson({ context: { bypassCSP: true }, settings: { ...LITE, quality: 'off', textScale: 1.3 } });
    await check(l, 'player');
    await btn(l, 'সেটিংস').click();
    await check(l, 'settings');
    await l.context().close();
    const e = await open('#/explore', { context: { bypassCSP: true } });
    await ready(e);
    await check(e, 'explore');
    await btn(e, 'স্তর বাছাই').click();
    await check(e, 'layers');
    assert.deepEqual(problems, []);
  },
};

const pick = process.argv.slice(2);
const queue = Object.entries(suites).filter(([n]) => !pick.length || pick.includes(n));
let failed = 0;
const worker = async () => {
  for (let job = queue.shift(); job; job = queue.shift()) {
    const [name, fn] = job;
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
  }
};
await Promise.all([worker(), worker()]);
await browser.close();
site.close();
process.exit(failed ? 1 : 0);
