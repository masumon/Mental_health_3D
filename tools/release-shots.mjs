// The six pictures of docs/release-page.md, after `npm run build`: node tools/release-shots.mjs [scale]   -> test-results/release/1.png … 6.png, sheet.webp
import { mkdirSync } from 'node:fs';
import sharp from 'sharp';
import { PHONE, launch, ready, serve } from '../tests/e2e/lib.mjs';

const PAGES = ['#/', '#/topics', '#/lesson/tension', '#/body', '#/calm', '#/help'];
const out = 'test-results/release/';
mkdirSync(out, { recursive: true });
const site = await serve();
const browser = await launch();
const queue = PAGES.map((hash, i) => [hash, i + 1]);
// Two pages at a time: the PC is somebody's desk.
const work = async () => {
  for (let next; (next = queue.shift());) {
    const [hash, n] = next;
    const ctx = await browser.newContext({
      ...PHONE,
      viewport: { width: 390, height: 844 },
      deviceScaleFactor: Number(process.argv[2] ?? 2),
    });
    const page = await ctx.newPage();
    await page.addInitScript(() => localStorage.setItem('mind3d.settings.v2', JSON.stringify({ world: 'dawn' })));
    await page.goto(site.url + hash);
    const story = hash.startsWith('#/lesson');
    if (story) await page.getByRole('button', { name: /শুরু করুন|এখান থেকে দেখুন/ }).click();
    if (story || hash === '#/body') await ready(page);
    await page.waitForTimeout(story ? 6000 : 3500);
    await page.screenshot({ path: `${out}${n}.png` });
    await ctx.close();
  }
};
await Promise.all([work(), work()]);
await browser.close();
site.close();
const small = await Promise.all(
  PAGES.map((_, i) =>
    sharp(`${out}${i + 1}.png`)
      .resize(260)
      .toBuffer(),
  ),
);
await sharp({ create: { width: 6 * 270, height: 563, channels: 3, background: '#888' } })
  .composite(small.map((input, i) => ({ input, left: i * 270, top: 0 })))
  .webp()
  .toFile(`${out}sheet.webp`);
