// Shared helpers: serve dist/ and open it in headless Chromium.
// CHROMIUM_PATH overrides the browser. On Windows and macOS the installed Chrome, or else Edge, is used;
// on Linux the @sparticuz/chromium package, which runs there only.
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, join, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright-core';

export const root = fileURLToPath(new URL('../../', import.meta.url));
const TYPES = {
  '.html': 'text/html',
  '.js': 'text/javascript',
  '.css': 'text/css',
  '.json': 'application/json',
  '.webmanifest': 'application/manifest+json',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.webp': 'image/webp',
  '.woff2': 'font/woff2',
  '.woff': 'font/woff',
  '.glb': 'model/gltf-binary',
};

export async function serve(dir = join(root, 'dist')) {
  const server = createServer(async (req, res) => {
    const path = normalize(decodeURIComponent(new URL(req.url, 'http://x').pathname)).replace(/^([/\\]|\.\.)+/, '') || 'index.html';
    try {
      const body = await readFile(join(dir, path));
      res.writeHead(200, { 'content-type': TYPES[extname(path)] ?? 'application/octet-stream', 'content-length': body.length });
      res.end(body);
    } catch {
      res.writeHead(404).end();
    }
  });
  await new Promise((ok) => server.listen(0, '127.0.0.1', ok));
  return { url: `http://127.0.0.1:${server.address().port}/`, close: () => server.close() };
}

/** `extra`: more switches for Chrome. */
export async function launch(extra = []) {
  let executablePath = process.env.CHROMIUM_PATH;
  if (!executablePath && process.platform !== 'linux') {
    const own = { headless: true, args: ['--ignore-gpu-blocklist', '--enable-unsafe-swiftshader', ...extra] };
    return chromium.launch({ ...own, channel: 'chrome' }).catch(() => chromium.launch({ ...own, channel: 'msedge' }));
  }
  let args = ['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'];
  if (!executablePath) {
    const { default: pkg } = await import('@sparticuz/chromium');
    executablePath = await pkg.executablePath();
    args = [...pkg.args.filter((a) => !/single-process|no-zygote|headless/.test(a)), ...args];
  }
  return chromium.launch({ executablePath, args: [...args, ...extra], headless: true });
}

export const PHONE = { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, locale: 'bn-BD' };
export const DESKTOP = { viewport: { width: 1280, height: 800 }, locale: 'bn-BD' };
export const ready = (page) =>
  page.waitForFunction(() => document.querySelector('.stage')?.dataset.phase === 'ready', null, { timeout: 240000 });
