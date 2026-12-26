// The eight pages of part 2, side by side in one picture, after `npm run build`.
// node tools/page-sheet.mjs before          -> test-results/pages/before.webp
// node tools/page-sheet.mjs after night 360 -> the same pages at night on a narrow phone
// PAGES=help,calm node tools/page-sheet.mjs small -> other pages, eight at most
// node tools/page-sheet.mjs dim night 390 0.55 1.5 -> the same with the lowest brightness and the largest letters
import { mkdirSync } from 'node:fs';
import sharp from 'sharp';
import { PHONE, launch, ready, serve } from '../tests/e2e/lib.mjs';

const PAGES = (process.env.PAGES ?? ",feel,topics,inside,body,lesson/panic-attack,help,calm").split(",").map((p) => `#/${p}`);
const [name = 'now', world = 'dawn', wide = '390', light = '1', scale = '1'] = process.argv.slice(2);
const width = Number(wide);
const height = 844;
const site = await serve();
const browser = await launch();
const shots = [];
// Two at a time: the PC keeps some room.
const take = async (hash, i) => {
  const ctx = await browser.newContext({ ...PHONE, viewport: { width, height }, deviceScaleFactor: 1 });
  const page = await ctx.newPage();
  await page.addInitScript((s) => localStorage.setItem('mind3d.settings.v2', JSON.stringify(s)), {
    quality: 'lite',
    world,
    light: Number(light),
    textScale: Number(scale),
  });
  await page.goto(site.url + hash);
  if (hash.startsWith('#/lesson')) await page.getByRole('button', { name: /শুরু করুন|এখান থেকে দেখুন/ }).click();
  if (hash === '#/body' || hash.startsWith('#/lesson')) await ready(page);
  await page.waitForTimeout(3500);
  shots[i] = await page.screenshot();
  await ctx.close();
};
for (let i = 0; i < PAGES.length; i += 2) await Promise.all(PAGES.slice(i, i + 2).map((hash, k) => take(hash, i + k)));
await browser.close();
site.close();
mkdirSync('test-results/pages', { recursive: true });
const gap = 12;
await sharp({ create: { width: 4 * (width + gap) + gap, height: 2 * (height + gap) + gap, channels: 3, background: '#888' } })
  .composite(shots.map((input, i) => ({ input, left: gap + (i % 4) * (width + gap), top: gap + Math.floor(i / 4) * (height + gap) })))
  .webp({ quality: 88 })
  .toFile(`test-results/pages/${name}.webp`);
console.log(`test-results/pages/${name}.webp`);
