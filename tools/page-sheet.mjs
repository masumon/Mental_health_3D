// The eight pages of part 2, side by side in one picture, after `npm run build`.
// node tools/page-sheet.mjs before          -> test-results/pages/before.webp
// node tools/page-sheet.mjs after night 360 -> the same pages at night on a narrow phone
import { mkdirSync } from 'node:fs';
import sharp from 'sharp';
import { PHONE, launch, ready, serve } from '../tests/e2e/lib.mjs';

const PAGES = ['#/', '#/feel', '#/topics', '#/inside', '#/body', '#/lesson/panic-attack', '#/help', '#/calm'];
const [name = 'now', world = 'dawn', wide = '390'] = process.argv.slice(2);
const width = Number(wide);
const height = 844;
const site = await serve();
const browser = await launch();
const shots = [];
// Four at a time: quick, and it leaves the PC some room.
const take = async (hash, i) => {
  const ctx = await browser.newContext({ ...PHONE, viewport: { width, height }, deviceScaleFactor: 1 });
  const page = await ctx.newPage();
  await page.addInitScript((w) => localStorage.setItem('mind3d.settings.v2', JSON.stringify({ quality: 'lite', world: w })), world);
  await page.goto(site.url + hash);
  if (hash.startsWith('#/lesson')) await page.getByRole('button', { name: /শুরু করি|এখান থেকে দেখি/ }).click();
  if (hash === '#/body' || hash.startsWith('#/lesson')) await ready(page);
  await page.waitForTimeout(3500);
  shots[i] = await page.screenshot();
  await ctx.close();
};
for (let i = 0; i < PAGES.length; i += 4) await Promise.all(PAGES.slice(i, i + 4).map((hash, k) => take(hash, i + k)));
await browser.close();
site.close();
mkdirSync('test-results/pages', { recursive: true });
const gap = 12;
await sharp({ create: { width: 4 * (width + gap) + gap, height: 2 * (height + gap) + gap, channels: 3, background: '#888' } })
  .composite(shots.map((input, i) => ({ input, left: gap + (i % 4) * (width + gap), top: gap + Math.floor(i / 4) * (height + gap) })))
  .webp({ quality: 88 })
  .toFile(`test-results/pages/${name}.webp`);
console.log(`test-results/pages/${name}.webp`);
