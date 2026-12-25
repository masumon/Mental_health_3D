// The app's memory in a PC browser against the limits in docs/plan.md, after `npm run build`.  node tools/measure-memory.mjs
// One part only: add "visits" (heaps, 45 s) or "busy" (main thread, 25 s; run nothing else beside it).
// It only compares: a PC browser is not a phone.
import { readdirSync } from 'node:fs';
import { PHONE, launch, ready, serve } from '../tests/e2e/lib.mjs';

const PAGES = ['#/', '#/feel', '#/topics', '#/inside', '#/help', '#/calm'];
const STORY = 'panic-attack';
const site = await serve();
const browser = await launch();
// Chrome turns busy functions into machine code and keeps it: 0.8 of the 1.4 MB that ten visits added on 25 December 2026, and it stops growing after about twelve.
// What the app itself leaves behind is seen in a browser that does not do that.
const bare = await launch(['--js-flags=--no-opt --no-maglev --no-sparkplug']);
const bareCtx = await bare.newContext({ ...PHONE, deviceScaleFactor: 1 });
const usual = await browser.newContext({ ...PHONE, deviceScaleFactor: 1 });
const only = process.argv[2];
let failed = 0;
const say = (what, value, limit, unit) => {
  const ok = value <= limit;
  if (!ok) failed++;
  console.log(`${ok ? 'ok  ' : 'OVER'} ${what}: ${value.toFixed(1)} ${unit} (limit ${limit})`);
};

const open = async (hash, ctx = usual) => {
  const page = await ctx.newPage();
  await page.addInitScript(() => localStorage.setItem('mind3d.settings.v2', JSON.stringify({ quality: 'lite' })));
  await page.goto(site.url + hash);
  const cdp = await ctx.newCDPSession(page);
  await cdp.send('Performance.enable');
  await cdp.send('HeapProfiler.enable');
  const metric = async (name) => (await cdp.send('Performance.getMetrics')).metrics.find((m) => m.name === name).value;
  return {
    page,
    /** MB of live objects, after the rubbish is collected. */
    heap: async () => {
      await cdp.send('HeapProfiler.collectGarbage');
      return (await metric('JSHeapUsedSize')) / 1048576;
    },
    /** Percent of one core the page's main thread used in the next few seconds. */
    busy: async (seconds = 4) => {
      const from = await metric('TaskDuration');
      await page.waitForTimeout(seconds * 1000);
      return (((await metric('TaskDuration')) - from) / seconds) * 100;
    },
  };
};
const start = (page) => page.getByRole('button', { name: /শুরু করুন|এখান থেকে দেখুন/ }).click();
/** Tells the page that the phone's screen went to another app. */
const hide = (page) =>
  page.evaluate(() => {
    Object.defineProperty(document, 'hidden', { value: true, configurable: true });
    Object.defineProperty(document, 'visibilityState', { value: 'hidden', configurable: true });
    document.dispatchEvent(new Event('visibilitychange', { bubbles: true }));
  });

const pageHeap = async (hash) => {
  const p = await open(hash);
  await p.page.waitForTimeout(2500);
  const mb = await p.heap();
  await p.page.close();
  return () => say(`page ${hash}`, mb, 15, 'MB');
};

/** Opens and leaves stories in one page; the heap of the home page after `warm` of them, and after all. */
const visit = async (ids, warm, count, ctx) => {
  const r = await open('#/', ctx);
  let first = 0;
  let done = 0;
  for (const id of ids) {
    if (done === count) break;
    await r.page.evaluate((h) => (location.hash = h), `#/lesson/${id}`);
    const button = r.page.getByRole('button', { name: /শুরু করুন|এখান থেকে দেখুন/ });
    // A story for adults asks first: leave it out.
    if (
      !(await button.waitFor({ timeout: 6000 }).then(
        () => true,
        () => false,
      ))
    )
      continue;
    await start(r.page);
    await ready(r.page);
    await r.page.evaluate(() => (location.hash = '#/'));
    await r.page.waitForTimeout(700);
    done++;
    if (done === warm) first = await r.heap();
  }
  await r.page.waitForTimeout(1500);
  const last = await r.heap();
  await r.page.close();
  if (done < count) throw new Error(`only ${done} of ${count} stories could be opened`);
  return { first, last };
};
const all = readdirSync('src/content/lessons').map((f) => f.replace('.json', ''));
const three = [STORY, 'tension', 'grief'];

// The heap of a page does not depend on its neighbours, so these run together.
if (only !== 'busy') {
  const rounds = [...three, ...three, ...three, ...three, three[0]];
  const [again, own, fresh] = await Promise.all([
    visit(rounds, 3, 13),
    visit(rounds, 3, 13, bareCtx),
    visit([STORY, ...all.filter((id) => id !== STORY)], 2, 12),
    (async () => {
      for (let i = 0; i < PAGES.length; i += 2) for (const tell of await Promise.all(PAGES.slice(i, i + 2).map(pageHeap))) tell();
    })(),
  ]);
  console.log(`     ten different stories: ${fresh.first.toFixed(1)} -> ${fresh.last.toFixed(1)} MB (their words stay in memory)`);
  console.log(
    `     the same three, ten more times: ${again.first.toFixed(1)} -> ${again.last.toFixed(1)} MB with Chrome's machine code (${((again.last / again.first - 1) * 100).toFixed(1)} %)`,
  );
  console.log(`     the app's own data: ${own.first.toFixed(1)} -> ${own.last.toFixed(1)} MB`);
  say('left behind by ten visits', Math.max(0, (own.last / own.first - 1) * 100), 10, '%');
}

// The main thread is measured alone, or the others would be counted in the waiting.
if (only !== 'visits') {
  const s = await open(`#/lesson/${STORY}`);
  await start(s.page);
  await ready(s.page);
  await s.page.waitForTimeout(2000);
  say(`story ${STORY}`, await s.heap(), 60, 'MB');
  console.log(`     story, main thread while seen: ${(await s.busy()).toFixed(1)} %`);
  await hide(s.page);
  await s.page.waitForTimeout(1500);
  say('story, main thread while hidden', await s.busy(), 2, '%');
  const still = await open('#/help');
  await still.page.waitForTimeout(2500);
  console.log(`     a page with nothing moving, to compare: ${(await still.busy()).toFixed(1)} %`);
}
await Promise.all([browser.close(), bare.close()]);
site.close();
process.exit(failed ? 1 : 0);
