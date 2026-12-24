// Renders the still image of every lesson step (used when 3D cannot run), the cover and the PNG icons.
// Run after `npm run build`:  npm run stills [-- segment-id ... | --missing]   (--missing draws only the lines that have no picture yet)
import { mkdir, readdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { createServer } from 'vite';
import { MOMENTS, moment } from './content/body.mjs';
import { launch, ready, root, serve } from '../tests/e2e/lib.mjs';

const only = process.argv.slice(2);
const vite = await createServer({ root, server: { middlewareMode: true, hmr: false, ws: false }, appType: 'custom', logLevel: 'error' });
const { resolveState } = await vite.ssrLoadModule('/src/lesson/resolve.ts');
const names = (await readdir(join(root, 'src/content/lessons'))).map((f) => f.replace('.json', ''));
const lessons = await Promise.all(names.map(async (n) => JSON.parse(await readFile(join(root, `src/content/lessons/${n}.json`), 'utf8'))));
await vite.close();

const jobs = lessons.flatMap((l) =>
  l.scenes.flatMap((s) => s.segments.map((g, i) => ({ id: g.id, lesson: l.id, state: resolveState(s, i), size: [820, 820] }))),
);
const byId = (id) => jobs.find((j) => j.id === id).state;
jobs.push({
  id: 'cover',
  lesson: 'panic-attack',
  state: { ...byId('what-3'), labels: [], paths: ['sympathetic'], highlight: [] },
  size: [1100, 1100],
});
// The living body by itself, one picture a moment (bs-<moment>). The page about one feeling can show them where 3D cannot run: `stills` in src/content/inside.json.
for (const id of MOMENTS) jobs.push({ id: `bs-${id}`, lesson: 'body', state: moment(id), size: [820, 820] });
const out = join(root, 'public/fallback');
await mkdir(out, { recursive: true });
const drawn = await readdir(out);
const list = only.includes('--missing')
  ? jobs.filter((j) => !drawn.includes(`${j.id}.webp`))
  : only.length
    ? jobs.filter((j) => only.includes(j.id))
    : jobs;
const site = await serve();
const browser = await launch();

async function worker(n) {
  const page = await browser.newPage({ viewport: { width: 820, height: 820 } });
  page.on('pageerror', (e) => console.error(e.message));
  // about:blank has no storage of its own; only the app's page needs the setting.
  await page.addInitScript(() => {
    if (location.protocol.startsWith('http')) localStorage.setItem('mind3d.settings.v2', JSON.stringify({ quality: 'high' }));
  });
  let open = '';
  for (;;) {
    const job = list.shift();
    if (!job) break;
    if (open !== job.lesson) {
      open = job.lesson;
      await page.goto('about:blank');
      await page.goto(open === 'body' ? `${site.url}#/body/pounding` : `${site.url}#/lesson/${open}`);
      await page.addStyleTag({ content: '.over,.top,.chapter,.edges,.stage-tag{display:none!important}*{transition:none!important}' });
      // The two stories for adults ask the age first, each time the page is loaded.
      const door = page.getByRole('button', { name: '১৮ বা তার বেশি', exact: true });
      if (lessons.find((l) => l.id === open)?.adultOnly) await door.click();
      await ready(page);
      // The live picture stops here, on the story's own first line: its place is the one already loaded.
      // Where 3D is drawn in software the live picture takes every core, and the other places never finish loading.
      const first = jobs.find((j) => j.lesson === open);
      await page.evaluate((s) => window.__engine.freeze(s, 0.1), first.state);
      await page.evaluate(() => window.__engine.complete);
      await page.waitForTimeout(400);
    }
    if (page.viewportSize().width !== job.size[0]) {
      await page.setViewportSize({ width: job.size[0], height: job.size[1] });
      await page.waitForTimeout(500);
    }
    let webp = '';
    // The compositor can drop a lone frame, which leaves an empty picture, so an empty one is drawn again. A dark room at night is small, not empty.
    for (let tries = 0; webp.length < 5200; tries++) {
      if (tries > 5) throw new Error(`${job.id} stayed empty`);
      await page.evaluate((s) => {
        window.__engine.freeze(s, 5);
      }, job.state);
      await page.waitForTimeout(150);
      const png = await page.screenshot({ timeout: 240000 });
      webp = await page.evaluate(async (b64) => {
        const img = await createImageBitmap(await (await fetch(`data:image/png;base64,${b64}`)).blob());
        const c = Object.assign(document.createElement('canvas'), { width: img.width, height: img.height });
        c.getContext('2d').drawImage(img, 0, 0);
        return c.toDataURL('image/webp', 0.8).split(',')[1];
      }, png.toString('base64'));
    }
    await writeFile(join(out, `${job.id}.webp`), Buffer.from(webp, 'base64'));
    console.log(n, job.id, Math.round((webp.length * 0.75) / 1024), 'KB');
  }
  await page.close();
}
await Promise.all([0, 1].map(worker));

if (!only.length) {
  const svg = await readFile(join(root, 'public/icon.svg'), 'utf8');
  for (const size of [192, 512]) {
    const page = await browser.newPage({ viewport: { width: size, height: size } });
    await page.setContent(`<style>body{margin:0}svg{display:block;width:100vw;height:100vh}</style>${svg}`);
    await page.screenshot({ path: join(root, `public/icon-${size}.png`) });
    await page.close();
  }
}
await browser.close();
site.close();
