// Counts each page of the plan's step 3 table at 390 x 844, after `npm run build`.  node tools/measure-pages.mjs
// height: whole page in px. buttons/links: those visible in the first screen. small: any visible control under 48 px, anywhere on the page.
import { PHONE, launch, ready, serve } from '../tests/e2e/lib.mjs';

const PAGES = ['#/', '#/feel', '#/topics', '#/inside', '#/body', '#/lesson/panic-attack', '#/help', '#/calm'];
const site = await serve();
const browser = await launch();
// All at once: most of the time is waiting for the 3D to settle.
const measure = async (hash) => {
  const ctx = await browser.newContext({ ...PHONE, deviceScaleFactor: 1 });
  const page = await ctx.newPage();
  await page.addInitScript(() => localStorage.setItem('mind3d.settings.v2', JSON.stringify({ quality: 'lite' })));
  await page.goto(site.url + hash);
  if (hash.startsWith('#/lesson')) await page.getByRole('button', { name: /শুরু করুন|এখান থেকে দেখুন/ }).click();
  // The list has come, or the 3D stands.
  const list = { '#/feel': '.feels a', '#/inside': '.insides a', '#/topics': 'a.tile' }[hash];
  if (list) await page.locator(list).first().waitFor();
  if (hash === '#/body' || hash.startsWith('#/lesson')) await ready(page);
  const count = () =>
    page.evaluate(() => {
      const seen = [...document.querySelectorAll('button, a[href], summary, input, select, [role="button"], [role="tab"]')]
        .map((e) => ({ e, r: e.getBoundingClientRect() }))
        .filter(({ e, r }) => r.width > 0 && r.height > 0 && e.checkVisibility({ visibilityProperty: true, opacityProperty: true }));
      const first = seen.filter(({ r }) => r.top < innerHeight && r.bottom > 0 && r.left < innerWidth && r.right > 0);
      const name = (e) =>
        `${e.tagName.toLowerCase()}.${e.getAttribute('class') ?? ''}:${(e.getAttribute('aria-label') ?? e.textContent ?? '').trim().slice(0, 24)}`;
      // A radio or checkbox is touched through its label.
      const box = ({ e, r }) => (e.tagName === 'INPUT' && e.closest('label') ? e.closest('label').getBoundingClientRect() : r);
      // A link inside a sentence is as tall as its line (the usual exception).
      const inline = (e) => e.tagName === 'A' && getComputedStyle(e).display === 'inline';
      return {
        height: document.documentElement.scrollHeight,
        controls: first.length,
        small: seen
          .filter((s) => !inline(s.e) && Math.min(box(s).width, box(s).height) < 47.5)
          .map(({ e, r }) => `${name(e)} ${Math.round(r.width)}x${Math.round(r.height)}`),
        names: first.map(({ e }) => name(e)),
      };
    });
  // Buttons fade in: count until three counts in a row agree.
  let m = await count();
  for (let same = 0, tries = 0; same < 2 && tries < 20; tries++) {
    await page.waitForTimeout(700);
    const next = await count();
    same = JSON.stringify(next) === JSON.stringify(m) ? same + 1 : 0;
    m = next;
  }
  const lines = [`${hash}\theight ${m.height}\tfirst-screen ${m.controls}\tsmall ${m.small.length}`];
  if (process.argv.includes('--names')) lines.push('  ' + m.names.join('\n  '));
  if (m.small.length) lines.push('  small: ' + m.small.slice(0, 8).join(' | '));
  await ctx.close();
  return lines.join('\n');
};
for (const text of await Promise.all(PAGES.map(measure))) console.log(text);
await browser.close();
site.close();
