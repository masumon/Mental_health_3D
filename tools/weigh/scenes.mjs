// How much a phone has to draw in each story: triangles, draw calls and memory on the graphics chip.
// Needs a build.  node tools/weigh/scenes.mjs [lite|high] [story ...]      Nothing is painted, only counted, so the numbers hold on any
// machine; they say nothing about frames a second. The screen is 390 × 844 with two dots to a point, as a cheap phone has.
import { readdir, readFile, writeFile, mkdir } from 'node:fs/promises';
import { join } from 'node:path';
import { createServer } from 'vite';
import { PHONE, launch, ready, root, serve } from '../../tests/e2e/lib.mjs';

const [tier = 'lite', ...only] = process.argv.slice(2);
const vite = await createServer({ root, server: { middlewareMode: true, hmr: false, ws: false }, appType: 'custom', logLevel: 'error' });
const { resolveState } = await vite.ssrLoadModule('/src/lesson/resolve.ts');
const ids = only.length ? only : (await readdir(join(root, 'src/content/lessons'))).map((f) => f.replace('.json', ''));
const lessons = await Promise.all(ids.map(async (n) => JSON.parse(await readFile(join(root, `src/content/lessons/${n}.json`), 'utf8'))));
await vite.close();
const site = await serve(process.env.DIST),
  browser = await launch(),
  rows = [];

/** Counts what is given to the chip and paints nothing. */
function count() {
  const G = WebGL2RenderingContext.prototype,
    w = (window.__weigh = { buffers: 0, textures: 0, targets: 0, tri: 0, calls: 0 }),
    size = new WeakMap(),
    bound = {};
  const put = (kind, o, n) => {
    if (!o) return;
    const was = size.get(o);
    if (was) w[was[0]] -= was[1];
    size.set(o, [kind, n]);
    w[kind] += n;
  };
  const drop = (o) => {
    const was = o && size.get(o);
    if (was) {
      w[was[0]] -= was[1];
      size.delete(o);
    }
  };
  const wrap = (name, before, call = true) => {
    const real = G[name];
    G[name] = function (...a) {
      before.apply(this, a);
      if (call) return real.apply(this, a);
    };
  };
  for (const [bind, k] of [
    ['bindBuffer', 'b'],
    ['bindTexture', 't'],
    ['bindRenderbuffer', 'r'],
  ])
    wrap(bind, (t, o) => {
      bound[k + t] = o;
    });
  wrap('bufferData', (t, d) => put('buffers', bound['b' + t], typeof d === 'number' ? d : (d?.byteLength ?? 0)));
  for (const n of ['deleteBuffer', 'deleteTexture', 'deleteRenderbuffer']) wrap(n, drop);
  const dot = (f) =>
    ({ 0x8814: 16, 0x881a: 8, 0x8058: 4, 0x8c43: 4, 0x8229: 1, 0x88f0: 4, 0x81a6: 4, 0x81a5: 2, 0x8cac: 4, 0x8c3a: 4 })[f] ?? 4;
  wrap('texStorage2D', (t, l, f, x, y) => put('textures', bound['t' + t], x * y * dot(f) * (l > 1 ? 4 / 3 : 1) * (t === 0x8513 ? 6 : 1)));
  wrap('texStorage3D', (t, l, f, x, y, z) => put('textures', bound['t' + t], x * y * z * dot(f)));
  wrap('texImage2D', (t, l, f, x, y) => {
    if (l === 0 && typeof y === 'number') put('textures', bound['t' + t], x * y * dot(f));
  });
  wrap('renderbufferStorage', (t, f, x, y) => put('targets', bound['r' + t], x * y * dot(f)));
  wrap('renderbufferStorageMultisample', (t, s, f, x, y) => put('targets', bound['r' + t], x * y * dot(f) * Math.max(1, s)));
  const draw = (n, times = 1) => {
    w.calls++;
    w.tri += (n / 3) * times;
  };
  wrap('drawElements', (m, n) => m === 4 && draw(n), false);
  wrap('drawArrays', (m, f, n) => m === 4 && draw(n), false);
  wrap('drawElementsInstanced', (m, n, t, o, k) => m === 4 && draw(n, k), false);
  wrap('drawArraysInstanced', (m, f, n, k) => m === 4 && draw(n, k), false);
}

async function worker() {
  for (;;) {
    const l = lessons.shift();
    if (!l) return;
    const ctx = await browser.newContext({ ...PHONE, serviceWorkers: 'block' }),
      page = await ctx.newPage();
    await page.addInitScript((q) => localStorage.setItem('mind3d.settings.v2', JSON.stringify({ quality: q })), tier);
    await page.addInitScript(count);
    await page.goto(`${site.url}#/lesson/${l.id}`);
    if (l.adultOnly) await page.getByRole('button', { name: '১৮ বা তার বেশি', exact: true }).click();
    await page.getByRole('button', { name: /শুরু করি|এখান থেকে দেখি/ }).click();
    await ready(page);
    await page.evaluate(async () => {
      const e = window.__engine;
      e.renderer.setAnimationLoop(null);
      await e.complete;
    });
    // Every different picture of the story once.
    const seen = new Set(),
      jobs = l.scenes
        .flatMap((s) => s.segments.map((g, i) => ({ id: g.id, state: resolveState(s, i) })))
        .filter((j) => {
          const k = `${j.state.stage?.place} ${j.state.view} ${j.state.stage?.inside} ${j.state.stage?.away}`;
          return !seen.has(k) && seen.add(k);
        });
    for (const j of jobs) {
      const r = await page.evaluate((s) => {
        const e = window.__engine,
          w = window.__weigh;
        e.freeze(s, 0.07);
        w.tri = w.calls = 0;
        e.draw();
        return {
          ...w,
          people: e.stage?.current ? [...e.stage.current.people.values()].filter((p) => p.figure.root.visible).length : 0,
          room: e.stage?.current
            ? [...e.stage.current.people.values()].reduce(
                (n, p) => n - (p.figure.root.visible ? p.figure.meshes.reduce((a, m) => a + m.geometry.index.count / 3, 0) : 0),
                e.stage.triangles(),
              )
            : 0,
        };
      }, j.state);
      rows.push({
        story: l.id,
        id: j.id,
        place: j.state.stage?.place ?? '',
        view: j.state.view,
        inside: j.state.stage?.inside ?? 1,
        tri: Math.round(r.tri),
        room: Math.round(r.room),
        calls: r.calls,
        people: r.people,
        mb: Math.round((r.buffers + r.textures + r.targets) / 1e6),
        buffers: Math.round(r.buffers / 1e6),
        textures: Math.round(r.textures / 1e6),
        targets: Math.round(r.targets / 1e6),
      });
    }
    const cdp = await ctx.newCDPSession(page);
    await cdp.send('HeapProfiler.collectGarbage');
    const h = await cdp.send('Runtime.getHeapUsage');
    const last = rows.at(-1),
      mine = rows.filter((r) => r.story === l.id);
    console.log(
      l.id.padEnd(18),
      `places ${[...new Set(mine.map((m) => m.place))].length}`,
      `most triangles ${Math.max(...mine.map((m) => m.tri))}`,
      `calls ${Math.max(...mine.map((m) => m.calls))}`,
      `chip ${last.mb} MB (shapes ${last.buffers}, pictures ${last.textures}, targets ${last.targets})`,
      `page ${Math.round((h.usedSize + (h.backingStorageSize ?? 0)) / 1e6)} MB`,
    );
    await ctx.close();
  }
}
await Promise.all([0, 1, 2].map(worker));
await browser.close();
site.close();
rows.sort((a, b) => b.tri - a.tri);
await mkdir(join(root, 'test-results'), { recursive: true });
await writeFile(join(root, `test-results/weigh-${tier}.json`), JSON.stringify(rows, null, 1));
console.log(`\nHeaviest pictures, ${tier}`);
const show = (r) =>
  console.log(
    `${r.id.padEnd(16)}${r.place.padEnd(11)}${r.view.padEnd(10)} triangles ${String(r.tri).padStart(7)}, of the place ${String(r.room).padStart(7)}, calls ${String(r.calls).padStart(4)}, people ${r.people}, chip ${r.mb} MB`,
  );
const once = new Set();
rows
  .filter((r) => !once.has(r.place) && once.add(r.place))
  .slice(0, 15)
  .forEach(show);
const mid = [...rows].sort((a, b) => a.tri - b.tri)[rows.length >> 1];
console.log(`middle: triangles ${mid.tri}, calls ${mid.calls}; most calls ${Math.max(...rows.map((r) => r.calls))}`);
