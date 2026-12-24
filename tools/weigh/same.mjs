// Whether two builds draw the same pictures.  node tools/weigh/same.mjs <dist A> <dist B> [lite|high] [step ...]
// Prints the largest and the mean difference of a colour, of 255; pictures that differ are kept in test-results/same/.
import { mkdir, readFile, readdir, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import sharp from 'sharp';
import { createServer } from 'vite';
import { PHONE, launch, ready, root, serve } from '../../tests/e2e/lib.mjs';

const [a, b, tier = 'high', ...ids] = process.argv.slice(2);
const vite = await createServer({ root, server: { middlewareMode: true, hmr: false, ws: false }, appType: 'custom', logLevel: 'error' });
const { resolveState } = await vite.ssrLoadModule('/src/lesson/resolve.ts');
const all = await Promise.all(
  (await readdir(join(root, 'src/content/lessons'))).map(async (f) =>
    JSON.parse(await readFile(join(root, 'src/content/lessons', f), 'utf8')),
  ),
);
await vite.close();
const want = ids.length ? ids : ['lo-onset-1', 'lo-body-3b', 'pa-body-3', 'in-avoid-2'];
const jobs = all
  .flatMap((l) => l.scenes.flatMap((s) => s.segments.map((g, i) => ({ lesson: l, id: g.id, state: resolveState(s, i) }))))
  .filter((j) => want.includes(j.id));
const browser = await launch();
async function draw(dir) {
  const site = await serve(dir),
    out = {};
  for (const j of jobs) {
    const ctx = await browser.newContext({ ...PHONE, deviceScaleFactor: 1, serviceWorkers: 'block' }),
      page = await ctx.newPage();
    await page.addInitScript((q) => localStorage.setItem('mind3d.settings.v2', JSON.stringify({ quality: q })), tier);
    await page.goto(`${site.url}#/lesson/${j.lesson.id}`);
    if (j.lesson.adultOnly) await page.getByRole('button', { name: '১৮ বা তার বেশি', exact: true }).click();
    await page.getByRole('button', { name: /শুরু করি|এখান থেকে দেখি/ }).click();
    await ready(page);
    // The story stands still, or the two would be at different lines when the later rooms are lit.
    await page.getByRole('button', { name: 'থামান', exact: true }).click();
    out[j.id] = Buffer.from(
      (
        await page.evaluate(async (s) => {
          const e = window.__engine;
          e.renderer.setAnimationLoop(null);
          await e.complete;
          e.setInset(0);
          e.freeze(s, 5);
          return document.querySelector('.stage canvas').toDataURL('image/png');
        }, j.state)
      ).split(',')[1],
      'base64',
    );
    await ctx.close();
  }
  site.close();
  return out;
}
const [x, y] = await Promise.all([draw(a), draw(b)]);
await browser.close();
await mkdir(join(root, 'test-results/same'), { recursive: true });
for (const { id } of jobs) {
  const [p, q] = await Promise.all([x[id], y[id]].map((f) => sharp(f).removeAlpha().raw().toBuffer()));
  let most = 0,
    sum = 0;
  for (let i = 0; i < p.length; i++) {
    const d = Math.abs(p[i] - q[i]);
    sum += d;
    if (d > most) most = d;
  }
  console.log(id.padEnd(16), `most ${most}, mean ${(sum / p.length).toFixed(3)}`);
  if (most > 8)
    for (const [n, f] of [
      ['a', x[id]],
      ['b', y[id]],
    ])
      await writeFile(join(root, `test-results/same/${id}-${n}.png`), f);
}
