import { createHash } from 'node:crypto';
import { readFileSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { join, relative } from 'node:path';
import react from '@vitejs/plugin-react';
import { defineConfig, type Plugin } from 'vite';

/** Writes the list of built files, and a version made from their contents, into the service worker. */
function offlineCache(): Plugin {
  let out = 'dist';
  return {
    name: 'offline-cache',
    apply: 'build',
    configResolved(c) {
      out = c.build.outDir;
    },
    closeBundle() {
      const walk = (d: string): string[] =>
        readdirSync(d).flatMap((f) => (statSync(join(d, f)).isDirectory() ? walk(join(d, f)) : [join(d, f)]));
      const files = walk(out)
        .map((f) => relative(out, f).replaceAll('\\', '/'))
        .filter((f) => f !== 'sw.js');
      const version = files
        .reduce((h, f) => h.update(f).update(readFileSync(join(out, f))), createHash('sha256'))
        .digest('hex')
        .slice(0, 12);
      // Models, stills and older font formats are cached when first used, to keep the first visit light.
      const shell = ['./', ...files.filter((f) => !/^(models|fallback)\/|\.woff$|\.map$/.test(f))];
      const sw = join(out, 'sw.js');
      writeFileSync(sw, readFileSync(sw, 'utf8').replace('__VERSION__', version).replace("'__SHELL__'", JSON.stringify(shell)));
    },
  };
}

/** Only this app's own files may run or load. Built pages only, because the dev server needs inline scripts. */
const csp = (): Plugin => ({
  name: 'csp',
  apply: 'build',
  transformIndexHtml: () => [
    {
      tag: 'meta',
      injectTo: 'head-prepend',
      attrs: {
        'http-equiv': 'Content-Security-Policy',
        content:
          "default-src 'self'; script-src 'self' 'wasm-unsafe-eval'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; connect-src 'self' data: blob:; object-src 'none'; base-uri 'self'; form-action 'none'",
      },
    },
  ],
});

/** The three Bengali letter files come with the page, not after it: words that change their letters make everything under them jump. */
const lettersFirst = (): Plugin => ({
  name: 'letters-first',
  apply: 'build',
  transformIndexHtml: {
    order: 'post',
    handler: (_html, { bundle }) =>
      Object.keys(bundle ?? {})
        .filter((f) => /-bengali-(400|600)-normal-[^/]*\.woff2$/.test(f))
        .map((f) => ({
          tag: 'link',
          injectTo: 'head' as const,
          attrs: { rel: 'preload', as: 'font', type: 'font/woff2', href: `./${f}`, crossorigin: '' },
        })),
  },
});

// Relative base: the same build runs at a domain root, in a sub-folder and inside the APK.
export default defineConfig({
  base: './',
  plugins: [react(), csp(), lettersFirst(), offlineCache()],
  build: { target: 'es2022', chunkSizeWarningLimit: 900 },
  test: { include: ['tests/unit/**/*.test.ts'] },
} as Parameters<typeof defineConfig>[0]);
