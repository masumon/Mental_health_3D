// What a first visit brings down: before the first touch, for a first story, and afterwards for use without a net.
// Needs a build.  node tools/weigh/visit.mjs [story]      Sizes are counted as a web server sends them (scripts, styles and data in gzip).
import { readFile } from 'node:fs/promises';
import { extname, join } from 'node:path';
import { gzipSync } from 'node:zlib';
import { PHONE, launch, ready, root, serve } from '../../tests/e2e/lib.mjs';

const story = process.argv[2] ?? 'low-mood';
const site = await serve(process.env.DIST),
  browser = await launch();
const kept = new Map();
/** Bytes on the line for one file. */
const weigh = async (url) => {
  const path = decodeURIComponent(new URL(url).pathname).slice(1) || 'index.html';
  if (!kept.has(path)) {
    const raw = await readFile(join(process.env.DIST ?? join(root, 'dist'), path)).catch(() => Buffer.alloc(0));
    kept.set(path, {
      path,
      raw: raw.length,
      sent: /\.(js|css|json|html|svg|webmanifest|glb)$/.test(extname(path) || '.html') ? gzipSync(raw).length : raw.length,
    });
  }
  return kept.get(path);
};
const KIND = [
  [/\.js$/, 'scripts'],
  [/\.css$/, 'styles'],
  [/\.woff2?$/, 'letters'],
  [/^models\/people/, 'people'],
  [/^models/, 'body'],
  [/^fallback/, 'pictures'],
  [/.*/, 'other'],
];
const kb = (n) => `${Math.round(n / 1000)} KB`.padStart(9);
async function tell(say, name, urls) {
  const files = await Promise.all([...new Set(urls)].map(weigh)),
    by = {};
  for (const f of files) {
    const k = KIND.find(([r]) => r.test(f.path))[1];
    (by[k] ??= { n: 0, raw: 0, sent: 0 }).n++;
    by[k].raw += f.raw;
    by[k].sent += f.sent;
  }
  const all = files.reduce((a, f) => ({ raw: a.raw + f.raw, sent: a.sent + f.sent }), { raw: 0, sent: 0 });
  say(`\n${name}: ${files.length} files,${kb(all.sent)} sent,${kb(all.raw)} unpacked`);
  for (const [k, v] of Object.entries(by).sort((a, b) => b[1].sent - a[1].sent))
    say(`  ${k.padEnd(10)}${String(v.n).padStart(4)}${kb(v.sent)}${kb(v.raw)}`);
  if (process.env.FILES) for (const f of files.sort((a, b) => b.sent - a.sent).slice(0, 14)) say(`      ${kb(f.sent)} ${f.path}`);
}

/** Nothing is painted here, only fetched: software 3D would take minutes. */
const blind = () => {
  for (const n of ['drawElements', 'drawArrays', 'drawElementsInstanced', 'drawArraysInstanced'])
    WebGL2RenderingContext.prototype[n] = () => undefined;
};

async function visit(quality) {
  const lines = [`\n== ${quality} ==`],
    say = (l) => lines.push(l);
  const ctx = await browser.newContext({ ...PHONE, serviceWorkers: 'allow' }),
    page = await ctx.newPage();
  await page.addInitScript((q) => localStorage.setItem('mind3d.settings.v2', JSON.stringify({ quality: q })), quality);
  await page.addInitScript(blind);
  // The moment the first picture of the story can be seen; what was asked for before it is what a person waits for.
  await page.addInitScript(() => {
    const look = () => {
      if (document.querySelector('.stage')?.dataset.phase === 'ready') window.__seen = performance.now();
      else requestAnimationFrame(look);
    };
    look();
  });
  let log = [];
  const worker = [];
  ctx.on('request', (r) => {
    if (r.url().startsWith(site.url)) (r.serviceWorker() ? worker : log).push(r.url());
  });
  await page.goto(site.url, { waitUntil: 'load' });
  await page.waitForTimeout(2500);
  await tell(say, 'Before the first touch, the first page', log);
  const home = new Set(log);
  log = [];
  await page.goto(`${site.url}#/lesson/${story}`);
  await page.waitForTimeout(1200);
  await page.getByRole('button', { name: /শুরু করি|এখান থেকে দেখি/ }).click();
  await ready(page);
  const before = new Set(
    await page.evaluate(() =>
      performance
        .getEntriesByType('resource')
        .filter((r) => r.startTime < window.__seen)
        .map((r) => r.name),
    ),
  );
  await tell(
    say,
    `Until ${story} can be seen, on top of that`,
    log.filter((u) => !home.has(u) && before.has(u)),
  );
  const first = new Set(before);
  await page.evaluate(() => window.__engine.complete);
  await tell(
    say,
    'While the same story plays',
    log.filter((u) => !home.has(u) && !first.has(u)),
  );
  await page.waitForTimeout(1500);
  await tell(
    say,
    'Fetched by itself in the background, so that it works without a net',
    worker.filter((u) => !home.has(u) && !log.includes(u)),
  );
  await ctx.close();
  return lines.join('\n');
}
for (const text of await Promise.all(['lite', 'high'].map(visit))) console.log(text);
await browser.close();
site.close();
