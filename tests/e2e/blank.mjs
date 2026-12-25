// No picture of a story may be empty on a tall phone: a camera that stepped back behind the near wall showed nothing but plaster,
// and one that stepped back into a person showed his shirt.
// All stories:  node tests/e2e/blank.mjs [story ...]   (after `npm run build`; `npm run e2e -- repairs` does three)
import { mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import sharp from 'sharp';
import { createServer } from 'vite';
import { PHONE, launch, ready, root, serve } from './lib.mjs';

/** Every different camera of each story, with the state it is first used in. */
async function cameras(ids) {
  const vite = await createServer({ root, server: { middlewareMode: true, hmr: false, ws: false }, appType: 'custom', logLevel: 'error' });
  const { resolveState } = await vite.ssrLoadModule('/src/lesson/resolve.ts');
  await vite.close();
  return ids.map((id) => {
    const lesson = JSON.parse(readFileSync(join(root, `src/content/lessons/${id}.json`), 'utf8')),
      seen = new Map();
    for (const s of lesson.scenes)
      s.segments.forEach((g, i) => {
        const state = resolveState(s, i);
        if (!state.stage || (state.stage.inside ?? 0) >= 0.5) return;
        const key = `${state.stage.place} ${state.view} ${state.stage.away ?? ''}`;
        if (!seen.has(key)) seen.set(key, { id: g.id, view: state.view, place: state.stage.place, state });
      });
    return { id, adult: lesson.adultOnly, looks: [...seen.values()] };
  });
}

/** In the page: how much there is to see in the open part of the picture, 0 for one plain colour. */
const detail = (state) => {
  const e = window.__engine;
  e.freeze(state, 5);
  e.draw();
  const c = document.createElement('canvas');
  c.width = 60;
  c.height = 128;
  const g = c.getContext('2d', { willReadFrequently: true });
  g.drawImage(e.renderer.domElement, 0, 0, 60, 128);
  const d = g.getImageData(0, 0, 60, 90).data;
  let edges = 0;
  const at = (x, y) => (d[(y * 60 + x) * 4] + d[(y * 60 + x) * 4 + 1] + d[(y * 60 + x) * 4 + 2]) / 3;
  for (let y = 0; y < 89; y++) for (let x = 0; x < 59; x++) if (Math.abs(at(x, y) - at(x + 1, y)) + Math.abs(at(x, y) - at(x, y + 1)) > 10) edges++;
  // How much of the open picture is taken by something far nearer than what the camera looks at: a back, a table's edge.
  const far = e.camera.position.distanceTo(e.controls.target),
    ray = e.raycaster,
    solid = [];
  const walk = (o) => {
    if (!o.visible) return;
    if (o.isMesh && ![o.material].flat()[0].transparent) solid.push(o);
    o.children.forEach(walk);
  };
  walk(e.stage.group);
  let near = 0;
  for (const x of [-0.6, 0, 0.6])
    for (const y of [-0.1, 0.25, 0.6]) {
      ray.setFromCamera({ x, y }, e.camera);
      const hit = ray.intersectObjects(solid, false)[0];
      if (hit && hit.distance < far * 0.4) near++;
    }
  return { share: +(edges / (89 * 59)).toFixed(4), near, png: c.toDataURL('image/jpeg', 0.8) };
};

/** Under this share the picture is a bare wall. */
export const EMPTY = 0.012;
/** From this many of the nine places up, something stands before the lens. */
const COVERED = 5;
const wrong = (o) => o.share < EMPTY || o.near >= COVERED;

export async function blankCheck(browser, url, ids, all = false) {
  const queue = await cameras(ids),
    out = [];
  const work = async () => {
    const ctx = await browser.newContext({ ...PHONE, viewport: { width: 393, height: 830 }, deviceScaleFactor: 1 });
    for (let job; (job = queue.shift()); ) {
      const p = await ctx.newPage();
      await p.addInitScript(() => localStorage.setItem('mind3d.settings.v2', JSON.stringify({ quality: 'lite', keep: false, muted: true })));
      await p.goto(`${url}#/lesson/${job.id}`);
      if (job.adult) await p.getByRole('button', { name: '১৮ বা তার বেশি', exact: true }).click();
      await ready(p);
      await p.evaluate(() => window.__engine.complete);
      for (const l of job.looks) {
        const r = await p.evaluate(detail, l.state);
        if (all || wrong(r)) out.push({ line: l.id, place: l.place, view: l.view, ...r });
      }
      await p.close();
      if (all) console.log('done', job.id);
    }
    await ctx.close();
  };
  await Promise.all([work(), work()]);
  return all ? out : out.map((o) => `${o.line} (${o.place} ${o.view}) ${o.share}, ${o.near} of 9 covered`);
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  const all = readdirSync(join(root, 'src/content/lessons')).map((f) => f.replace('.json', '')),
    ids = process.argv.length > 2 ? process.argv.slice(2) : all;
  const site = await serve(),
    browser = await launch();
  const out = (await blankCheck(browser, site.url, ids, true)).sort((a, b) => b.near - a.near || a.share - b.share);
  mkdirSync(join(root, 'test-results/blank'), { recursive: true });
  writeFileSync(join(root, 'test-results/blank/all.json'), JSON.stringify(out.map(({ png: _, ...o }) => o)));
  const low = out.slice(0, 60);
  await sharp({ create: { width: 20 * 92, height: 3 * 196, channels: 3, background: '#fff' } })
    .composite(await Promise.all(low.map(async (o, i) => ({ input: await sharp(Buffer.from(o.png.split(',')[1], 'base64')).resize(90, 192).toBuffer(), left: (i % 20) * 92, top: Math.floor(i / 20) * 196 }))))
    .jpeg()
    .toFile(join(root, `test-results/blank/${ids[0]}.jpg`));
  const bad = out.filter(wrong);
  console.log(`${out.length} cameras, ${bad.length} empty or covered`);
  low.forEach((o, i) => console.log(i + 1, o.line, o.place, o.view, o.share, o.near));
  await browser.close();
  site.close();
  process.exit(bad.length ? 1 : 0);
}
