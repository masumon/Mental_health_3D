// Pictures of tools/roles.mjs side by side: node tools/roles-sheet.mjs <out.webp> <columns> <name part>...
import { readdirSync } from 'node:fs';
import sharp from 'sharp';
const [out, cols, ...parts] = process.argv.slice(2);
const dir = 'test-results/roles/';
const files = parts.flatMap((p) => readdirSync(dir).filter((f) => f.endsWith('.png') && f.startsWith(p)));
const metas = await Promise.all(files.map((f) => sharp(dir + f).metadata()));
const w = Math.max(...metas.map((m) => m.width)) + 8;
const h = Math.max(...metas.map((m) => m.height)) + 8;
const n = Number(cols);
await sharp({ create: { width: w * n, height: h * Math.ceil(files.length / n), channels: 3, background: '#c33' } })
  .composite(files.map((f, i) => ({ input: dir + f, left: (i % n) * w, top: Math.floor(i / n) * h })))
  .webp({ quality: 80 })
  .toFile(out);
console.log(files.map((f, i) => `${i + 1} ${f}`).join('\n'));
