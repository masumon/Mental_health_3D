// The small pictures that stand for a thing or a place, and the app's own icon.  node tools/icons/build.mjs [name ...]
// Drawn by tools/icons/draw.py in Blender 4.5 (BLENDER=<path> if it is elsewhere), about 20 seconds. Signs for an action stay lines, in src/ui/icons.tsx.
import { execFileSync } from 'node:child_process';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { NodeIO } from '@gltf-transform/core';
import { ALL_EXTENSIONS } from '@gltf-transform/extensions';
import { dequantize } from '@gltf-transform/functions';
import { MeshoptDecoder } from 'meshoptimizer';
import sharp from 'sharp';

// Blender takes a short path from the root of the disk.
const work = resolve('test-results/icons');
const blender = process.env.BLENDER ?? 'C:/Program Files/Blender Foundation/Blender 4.5/blender.exe';
const only = process.argv.slice(2);
mkdirSync(work, { recursive: true });
mkdirSync('public/icons', { recursive: true });

// Blender does not read packed models.
await MeshoptDecoder.ready;
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({ 'meshopt.decoder': MeshoptDecoder });
for (const name of ['body', 'brain']) {
  const doc = await io.read(`public/models/${name}.glb`);
  await doc.transform(dequantize());
  for (const e of doc.getRoot().listExtensionsUsed()) if (/meshopt|quantization/.test(e.extensionName)) e.dispose();
  await io.write(join(work, `${name}.glb`), doc);
}
const draw = (size, names) =>
  execFileSync(blender, ['-b', '--factory-startup', '-P', 'tools/icons/draw.py', '--', work, work, String(size), ...names], {
    stdio: 'ignore',
  });

// The familiar things (like-...) are named in src/content/examples.json and shown larger than a sign.
const likes = Object.keys(JSON.parse(readFileSync('src/content/examples.json', 'utf8')).examples).map((n) => `like-${n}`);
const small = ['home', 'body', 'book', 'heart', 'together', 'doctor', 'talk', 'phone', 'calendar', 'lily', 'well', 'soso', 'low', ...likes].filter((n) => !only.length || only.includes(n));
if (small.length) draw(288, small);
for (const n of small) {
  const { size } = await sharp(join(work, `${n}.png`))
    .resize(likes.includes(n) ? 192 : 120)
    .webp({ quality: 82, alphaQuality: 90, effort: 6 })
    .toFile(`public/icons/${n}.webp`);
  console.log(n, (size / 1024).toFixed(1), 'KB');
  if (size > (likes.includes(n) ? 14 : 6) * 1024) throw new Error(`${n} is too heavy`);
}

if (!only.length || only.includes('app')) {
  draw(720, ['app']);
  const flower = (wide) => sharp(join(work, 'app.png')).resize(wide, wide).png().toBuffer();
  const res = 'android/app/src/main/res/mipmap-xxxhdpi';
  /** The flower on night water: a soft light behind it, and rings on the water below. `share` is its part of the width. */
  const icon = async (size, share, corner = 0) => {
    const wide = Math.round(size * share);
    const water = `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 100 100"><defs>
      <radialGradient id="g" cy=".46" r=".6"><stop offset="0" stop-color="#3d7a72"/><stop offset=".6" stop-color="#21474b"/><stop offset="1" stop-color="#111d24"/></radialGradient></defs>
      <rect width="100" height="100" rx="${corner}" fill="url(#g)"/>
      <g fill="none" stroke="#a9d0bf" stroke-width=".9"><ellipse cx="50" cy="69" rx="30" ry="6.5" opacity=".5"/><ellipse cx="50" cy="70" rx="38" ry="9.5" opacity=".25"/></g></svg>`;
    const at = Math.round((size - wide) / 2);
    return sharp(Buffer.from(water)).composite([{ input: await flower(wide), left: at, top: Math.round(at - size * 0.03) }]);
  };
  await (await icon(512, 0.56)).png({ compressionLevel: 9 }).toFile('public/icon-512.png');
  await (await icon(192, 0.56)).png({ compressionLevel: 9 }).toFile('public/icon-192.png');
  await (await icon(64, 0.84, 22)).png({ compressionLevel: 9 }).toFile('public/icon-64.png');
  await (await icon(192, 0.66, 22)).png().toFile(join(res, 'ic_launcher.png'));
  // Android cuts the outer third of an adaptive icon away in one shape or another: the flower stays inside the middle.
  const clear = { create: { width: 432, height: 432, channels: 4, background: '#0000' } };
  const middle = await flower(216);
  await sharp(clear)
    .composite([{ input: middle, left: 108, top: 104 }])
    .png({ compressionLevel: 9 })
    .toFile(join(res, 'ic_launcher_foreground.png'));
  await (await icon(432, 0.01)).png({ compressionLevel: 9 }).toFile(join(res, 'ic_launcher_background.png'));
  // One flat shape for phones that tint every icon alike: the lines between the petals are left open.
  const grey = await sharp(middle).ensureAlpha().raw().toBuffer();
  const rim = await sharp(middle)
    .flatten({ background: '#000' })
    .greyscale()
    .convolve({ width: 3, height: 3, kernel: [-1, -1, -1, -1, 8, -1, -1, -1, -1], scale: 1 })
    .blur(0.8)
    .raw()
    .toBuffer();
  const flat = Buffer.alloc(216 * 216 * 4, 255);
  for (let i = 0; i < 216 * 216; i++) flat[i * 4 + 3] = Math.max(0, grey[i * 4 + 3] - Math.min(255, rim[i] * 5));
  await sharp(clear)
    .composite([{ input: flat, raw: { width: 216, height: 216, channels: 4 }, left: 108, top: 104 }])
    .png({ compressionLevel: 9 })
    .toFile(join(res, 'ic_launcher_mono.png'));
}
