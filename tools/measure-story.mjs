// Why a story scene is slow: the same moment drawn again and again with one thing switched off at a time, after `npm run build`.
// node tools/measure-story.mjs [line ...]          CPU made 4 times slower, the drawing on this PC's graphics chip
// node tools/measure-story.mjs --soft [line ...]   the drawing in software: how much each thing costs the pixels
// Milliseconds a picture: "move" is the script (people, place), "draw" is the drawing, waited for to the end.
// They compare one thing with another. They are not a phone's numbers.
import { readFile, readdir } from 'node:fs/promises';
import { join } from 'node:path';
import { createServer } from 'vite';
import { PHONE, launch, ready, root, serve } from '../tests/e2e/lib.mjs';

const soft = process.argv.includes('--soft');
const only = process.argv.includes('--all')
  ? ['all']
  : ['all', 'no room', 'flat room', 'no people', 'no anatomy', 'nothing moves', 'ratio 0.8'];
const ids = process.argv.slice(2).filter((a) => !a.startsWith('--'));
const want = ids.length ? ids : ['in-onset-1', 'in-avoid-3', 'an-line-1', 'fv-who-1'];

const vite = await createServer({ root, server: { middlewareMode: true, hmr: false, ws: false }, appType: 'custom', logLevel: 'error' });
const { resolveState } = await vite.ssrLoadModule('/src/lesson/resolve.ts');
const jobs = new Map();
for (const f of await readdir(join(root, 'src/content/lessons'))) {
  const l = JSON.parse(await readFile(join(root, 'src/content/lessons', f), 'utf8'));
  for (const s of l.scenes) s.segments.forEach((g, i) => jobs.set(g.id, { lesson: f.replace('.json', ''), state: resolveState(s, i) }));
}
await vite.close();

const site = await serve();
const browser = await launch(soft ? ['--use-angle=swiftshader'] : []);
for (const id of want) {
  const job = jobs.get(id);
  const ctx = await browser.newContext(PHONE);
  const page = await ctx.newPage();
  page.on('pageerror', (e) => console.error(e.message));
  await page.addInitScript(() => localStorage.setItem('mind3d.settings.v2', JSON.stringify({ quality: 'lite' })));
  const from = Date.now();
  await page.goto(`${site.url}#/lesson/${job.lesson}`);
  await ready(page);
  const open = Date.now() - from;
  await page.evaluate((s) => {
    window.__engine.freeze(s, 0.1);
    return window.__engine.complete;
  }, job.state);
  if (!soft) await (await ctx.newCDPSession(page)).send('Emulation.setCPUThrottlingRate', { rate: 4 });
  const rows = await page.evaluate(
    async ({ state, only }) => {
      const e = window.__engine;
      e.freeze(state, 4);
      e.still = false;
      const gl = e.renderer.getContext(),
        dot = new Uint8Array(4),
        stage = e.stage,
        room = stage.current,
        hide = (root) => {
          const was = root.visible;
          root.visible = false;
          return () => (root.visible = was);
        };
      // A figure's own update shows it again, so its materials are switched off instead.
      const unseen = (roots) => {
        const off = new Set();
        for (const r of roots) r.traverse((o) => o.material && [o.material].flat().forEach((m) => m.visible && off.add(m)));
        for (const m of off) m.visible = false;
        return () => off.forEach((m) => (m.visible = true));
      };
      const Lambert = (() => {
        // The renderer's own plain material, taken from the studio light it was built with.
        let found;
        room.root.traverse((o) => (found ??= o.material?.isMeshLambertMaterial ? o.material.constructor : undefined));
        return found;
      })();
      const swaps = {
        all: () => () => {},
        'no room': () => hide(room.place.group),
        'flat room': () => {
          const was = [];
          room.place.group.traverse((o) => {
            if (!o.material?.isMeshStandardMaterial) return;
            was.push([o, o.material]);
            const m = o.material.clone();
            m.onBeforeCompile = () => {};
            m.customProgramCacheKey = () => 'plain';
            m.envMap = null;
            m.normalMap = null;
            m.roughnessMap = null;
            o.material = m;
          });
          return () => was.forEach(([o, m]) => (o.material = m));
        },
        'no people': () => unseen([...room.people.values()].map((p) => p.figure.root)),
        'no anatomy': () => hide(e.body),
        'nothing moves': () => {
          const was = stage.update;
          stage.update = () => false;
          return () => (stage.update = was);
        },
        'ratio 0.8': () => {
          e.renderer.setPixelRatio(0.8);
          e.resize();
          return () => e.setRatio();
        },
      };
      void Lambert;
      const out = [];
      for (const name of only) {
        const back = swaps[name]();
        const one = () => {
          const a = performance.now();
          e.step(1 / 30);
          const b = performance.now();
          e.draw();
          gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, dot);
          return [b - a, performance.now() - b];
        };
        for (let i = 0; i < 4; i++) one();
        const times = [];
        for (let i = 0; i < 24; i++) {
          times.push(one());
          await new Promise((r) => setTimeout(r, 0));
        }
        const mid = (i) => times.map((t) => t[i]).sort((x, y) => x - y)[12];
        out.push({
          name,
          move: +mid(0).toFixed(1),
          draw: +mid(1).toFixed(1),
          calls: e.renderer.info.render.calls,
          tris: e.renderer.info.render.triangles,
          programs: e.renderer.info.programs.length,
          textures: e.renderer.info.memory.textures,
        });
        back();
      }
      return out;
    },
    { state: job.state, only },
  );
  console.log(`\n${id} (${job.lesson}), ${soft ? 'software drawing' : 'CPU x4'}, ready in ${open} ms`);
  console.table(rows);
  await ctx.close();
}
await browser.close();
site.close();
