// Nothing of the room may stand in front of the body when a story looks inside.
// All 62 stories:  node tests/e2e/inside.mjs [story ...]   (after `npm run build`; `npm run e2e -- inside` does three)
import assert from 'node:assert/strict';
import { readFileSync, readdirSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { createServer } from 'vite';
import { PHONE, launch, ready, root, serve } from './lib.mjs';

const read = (id) => JSON.parse(readFileSync(join(root, `src/content/lessons/${id}.json`), 'utf8'));

/** The first look inside of each scene of a story. */
async function looks(ids) {
  const vite = await createServer({ root, server: { middlewareMode: true, hmr: false, ws: false }, appType: 'custom', logLevel: 'error' });
  const { resolveState } = await vite.ssrLoadModule('/src/lesson/resolve.ts');
  await vite.close();
  return ids.map((id) => {
    const lesson = read(id);
    return {
      id,
      adult: lesson.adultOnly,
      states: lesson.scenes.flatMap((s) => {
        const i = s.segments.findIndex((_, i) => (resolveState(s, i).stage?.inside ?? 0) >= 0.5);
        return i < 0 ? [] : [{ id: s.segments[i].id, first: resolveState(s, 0), state: resolveState(s, i) }];
      }),
    };
  });
}

/**
 * In the page: draws one look with the room, without it and without room and body. Where the solid parts of the body
 * are, the room must make no difference. Returns the share of those points it does change, and the picture.
 */
const inFront = async (state) => {
  const e = window.__engine;
  e.freeze(state, 5);
  const gl = e.renderer.getContext(),
    w = gl.drawingBufferWidth,
    h = gl.drawingBufferHeight,
    room = e.stage.current.place.group,
    clear = [];
  // What lets light through shows the room behind it by right: only solid parts are asked.
  e.body.traverse((o) => {
    if (o.material && o.visible && o.material.transparent) clear.push(o);
  });
  for (const m of clear) m.visible = false;
  const shot = (withRoom, withBody) => {
    room.visible = withRoom;
    e.body.visible = withBody;
    e.draw();
    const px = new Uint8Array(w * h * 4);
    gl.readPixels(0, 0, w, h, gl.RGBA, gl.UNSIGNED_BYTE, px);
    return px;
  };
  const all = shot(true, true),
    png = e.renderer.domElement.toDataURL('image/png'),
    bare = shot(false, true),
    none = shot(false, false);
  room.visible = e.body.visible = true;
  for (const m of clear) m.visible = true;
  const apart = (a, b, i) => Math.abs(a[i] - b[i]) + Math.abs(a[i + 1] - b[i + 1]) + Math.abs(a[i + 2] - b[i + 2]);
  let body = 0,
    covered = 0;
  const solid = new Uint8Array(w * h);
  for (let i = 0; i < solid.length; i++) solid[i] = apart(bare, none, i * 4) > 60 ? 1 : 0;
  // An edge is half body, half what is behind it, so only points with body on every side are asked.
  for (let i = 0; i < all.length; i += 4)
    if ([0, -1, 1, -w, w, -2, 2, -2 * w, 2 * w].every((d) => solid[i / 4 + d])) {
      body++;
      if (apart(all, bare, i) > 45) {
        covered++;
        all[i] = 255;
        all[i + 1] = 0;
        all[i + 2] = 255;
      }
    }
  const c = new OffscreenCanvas(w, h).getContext('2d'),
    flip = new ImageData(w, h);
  for (let y = 0; y < h; y++) flip.data.set(all.subarray((h - 1 - y) * w * 4, (h - y) * w * 4), y * w * 4);
  c.putImageData(flip, 0, 0);
  const marks = await c.canvas.convertToBlob();
  const url = await new Promise((ok) => Object.assign(new FileReader(), { onload: (ev) => ok(ev.target.result) }).readAsDataURL(marks));
  return { body: body / (w * h), share: body ? covered / body : 0, png, url };
};

export async function insideCheck(browser, url, ids, keep) {
  const bad = [];
  for (const story of await looks(ids)) {
    if (!story.states.length) continue;
    const ctx = await browser.newContext({ ...PHONE, deviceScaleFactor: 1 });
    const page = await ctx.newPage();
    await page.addInitScript(() => localStorage.setItem('mind3d.settings.v2', JSON.stringify({ quality: 'lite' })));
    await page.goto(`${url}#/lesson/${story.id}`);
    if (story.adult) await page.getByRole('button', { name: '১৮ বা তার বেশি', exact: true }).click();
    await ready(page);
    await page.evaluate((s) => window.__engine.freeze(s, 0.1), story.states[0].first);
    await page.evaluate(() => window.__engine.complete);
    for (const look of story.states) {
      const r = await page.evaluate(inFront, look.state);
      const line = { id: look.id, body: +r.body.toFixed(3), covered: +r.share.toFixed(3) };
      if (keep) {
        keep.all.push(line);
        writeFileSync(join(keep.dir, `${look.id}.png`), Buffer.from(r.png.split(',')[1], 'base64'));
        if (r.share > 0.02) writeFileSync(join(keep.dir, `${look.id}-marks.png`), Buffer.from(r.url.split(',')[1], 'base64'));
      }
      if (r.share > 0.02) bad.push(line);
    }
    await ctx.close();
    if (keep) console.log(story.id, story.states.length, 'looks,', bad.length, 'covered so far');
  }
  return bad;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const only = process.argv.slice(2);
  const ids = only.length ? only : readdirSync(join(root, 'src/content/lessons')).map((f) => f.replace('.json', ''));
  const keep = { dir: join(root, 'test-results/inside'), all: [] };
  mkdirSync(keep.dir, { recursive: true });
  const site = await serve(),
    browser = await launch();
  const bad = await insideCheck(browser, site.url, ids, keep);
  await browser.close();
  site.close();
  writeFileSync(join(keep.dir, 'result.json'), JSON.stringify({ all: keep.all, bad }, null, 1));
  console.log(`${keep.all.length} looks, ${bad.length} with something in front`, JSON.stringify(bad.slice(0, 20)));
  assert.equal(bad.length, 0);
}
