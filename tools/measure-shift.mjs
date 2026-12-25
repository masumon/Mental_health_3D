// Order of every page, after `npm run build`: how much it jumps while it comes, its left and right edge, and anything cut or wider than the screen.
// node tools/measure-shift.mjs [width]        about half a minute. Limits: docs/plan.md, part 2, number 8.
import { PHONE, launch, serve } from '../tests/e2e/lib.mjs';

const width = Number(process.argv[2] ?? 390);
const PAGES = [
  '',
  'feel',
  'near',
  'topics',
  'inside',
  'body',
  'lesson/panic-attack',
  'help',
  'help/danger',
  'help/alone',
  'help/talk',
  'help/doctor',
  'calm',
  'practice',
  'family',
  'plan',
  'adults',
  'poster',
  'explore',
  'sources',
  'about',
  'nothing-here',
];
const site = await serve();
const browser = await launch();
let failed = 0;
const look = async (hash) => {
  const ctx = await browser.newContext({ ...PHONE, viewport: { width, height: 844 }, deviceScaleFactor: 1 });
  const page = await ctx.newPage();
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  await page.addInitScript(() => {
    localStorage.setItem('mind3d.settings.v2', JSON.stringify({ quality: 'lite', world: 'dawn' }));
    window.__shift = [];
    new PerformanceObserver((l) => {
      for (const e of l.getEntries()) if (!e.hadRecentInput) window.__shift.push([e.value, e.sources?.[0]?.node?.className ?? '']);
    }).observe({ type: 'layout-shift', buffered: true });
  });
  // Pictures come late, as on a slow line, so that a jump shows.
  await page.route(/\.(webp|json|js)$/, async (r) => {
    await new Promise((go) => setTimeout(go, 150));
    await r.continue().catch(() => {});
  });
  await page.goto(`${site.url}#/${hash}`);
  await page.waitForTimeout(3500);
  const r = await page.evaluate(() => {
    const seen = (e) => e.checkVisibility({ opacityProperty: true, visibilityProperty: true }) && !e.closest('.sr, .skip, .labels, svg');
    const cut = [
      ...document.querySelectorAll('main :is(h1, h2, h3, b, i, p, a, button, summary, li, label), .tabs-bar a, .top a, .top button'),
    ]
      .filter(
        (e) =>
          seen(e) &&
          e.textContent.trim() &&
          (e.scrollWidth > e.clientWidth + 2 || e.scrollHeight > e.clientHeight + 6) &&
          getComputedStyle(e).overflow !== 'visible' &&
          e.clientWidth,
      )
      .map((e) => e.textContent.trim().slice(0, 30));
    const main = document.querySelector('main.page, main.home .arrive, main.help, main.calm');
    const kids = main
      ? [...main.querySelectorAll(':scope > *, :scope .acts > *')]
          .filter(seen)
          .map((e) => e.getBoundingClientRect())
          .filter((b) => b.width > innerWidth * 0.8)
      : [];
    return {
      shift: window.__shift.reduce((a, [v]) => a + v, 0),
      by: [...window.__shift].sort((a, b) => b[0] - a[0])[0]?.[1],
      wide: document.documentElement.scrollWidth - innerWidth,
      edges: [...new Set(kids.map((b) => `${Math.round(b.left)}|${Math.round(innerWidth - b.right)}`))].join(' '),
      cut: [...new Set(cut)],
      broken: [...document.images].filter((i) => i.complete && !i.naturalWidth && i.src).map((i) => i.src),
    };
  });
  await ctx.close();
  const bad = r.shift > 0.05 || r.wide > 0 || r.cut.length || r.broken.length || errors.length;
  if (bad) failed++;
  return `${bad ? 'LOOK' : 'ok  '} #/${hash}: jump ${r.shift.toFixed(3)}${r.shift > 0.01 ? ` (${r.by})` : ''}, edges ${r.edges || '-'}${r.wide > 0 ? `, ${r.wide} px too wide` : ''}${r.cut.length ? `, cut: ${r.cut.join(' / ')}` : ''}${r.broken.length ? `, no picture: ${r.broken}` : ''}${errors.length ? `, ${errors[0]}` : ''}`;
};
for (let i = 0; i < PAGES.length; i += 4) console.log((await Promise.all(PAGES.slice(i, i + 4).map(look))).join('\n'));
await browser.close();
site.close();
process.exit(failed ? 1 : 0);
