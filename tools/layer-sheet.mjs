// One picture of the body page's five layers in several bodies, front or back, to look at after a model or shape change.
// After a build:  node tools/layer-sheet.mjs [front|back] [out.png]
import { writeFile } from 'node:fs/promises';
import { PHONE, launch, ready, serve } from '../tests/e2e/lib.mjs';

const back = process.argv[2] === 'back',
  out = process.argv[3] ?? `test-results/layers-${back ? 'back' : 'front'}.png`;
const WHO = [
  ['পুরুষ', 'বড়রা', false],
  ['নারী', 'বড়রা', true],
  ['কিশোর', 'কিশোর', false],
  ['ছোটরা', 'ছোটরা', false],
];
const site = await serve(),
  browser = await launch();
const rows = await Promise.all(
  WHO.map(async ([, age, woman]) => {
    const ctx = await browser.newContext({ ...PHONE, deviceScaleFactor: 1 });
    ctx.setDefaultTimeout(60000);
    const p = await ctx.newPage();
    await p.addInitScript(() => localStorage.setItem('mind3d.settings.v2', JSON.stringify({ quality: 'lite', muted: true })));
    await p.goto(`${site.url}#/body`);
    await ready(p);
    await p.getByRole('tab', { name: 'ভেতরে' }).click();
    await p.waitForFunction(() => window.__engine?.parts.has('liver'));
    await p.getByText('কার শরীর').first().click();
    await p.getByRole('button', { name: age, exact: true }).click();
    if (woman) await p.getByRole('button', { name: 'নারী', exact: true }).click();
    const shots = [];
    for (let stop = 0; stop < 5; stop++) {
      await p.locator('.depth').fill(String(stop));
      await p.waitForTimeout(1500);
      if (back && !stop) await p.evaluate(() => window.__engine.rotateBy(Math.PI, 0));
      await p.waitForTimeout(300);
      shots.push((await p.locator('.stage').screenshot()).toString('base64'));
    }
    await ctx.close();
    return shots;
  }),
);
const page = await browser.newPage({ viewport: { width: 1500, height: 100 } });
await page.setContent(
  `<body style="margin:0;display:grid;grid-template-columns:repeat(5,1fr);gap:2px">${rows
    .flat()
    .map((b) => `<img style="width:100%" src="data:image/png;base64,${b}">`)
    .join('')}`,
);
await writeFile(out, await page.screenshot({ fullPage: true }));
await browser.close();
site.close?.();
console.log(out);
process.exit(0);
