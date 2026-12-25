// Shows, step by step and in Bengali, what the session started by tools/auto-work.mjs is doing now. It reads that session's own record
// and guesses nothing. Each line also goes to test-results/auto/log.txt.  node tools/auto-watch.mjs   (auto-work starts it by itself)
import { execFile } from 'node:child_process';
import { appendFileSync, closeSync, existsSync, openSync, readdirSync, readFileSync, readSync, statSync } from 'node:fs';
import { freemem, homedir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = fileURLToPath(new URL('..', import.meta.url)).replace(/[\\/]$/, ''),
  LOG = join(ROOT, 'test-results/auto/log.txt'),
  BASE = join(homedir(), '.claude/projects'),
  slug = ROOT.replace(/[^a-zA-Z0-9]/g, '-').toLowerCase();
const alone = process.argv[1]?.endsWith('auto-watch.mjs');
const show = (text, at = new Date()) => {
  const line = `${at.toLocaleString('sv')}    ${text}`;
  console.log(line);
  appendFileSync(LOG, `${line}\n`);
};
const short = (t, n = 130) => {
  const s = String(t ?? '')
    .replace(/\s+/g, ' ')
    .trim();
  return s.length > n ? `${s.slice(0, n)}…` : s;
};
const name = (p) =>
  String(p ?? '')
    .split(/[\\/]/)
    .at(-1);

// Only a command that really runs the thing counts, not one that reads or searches its file.
const RUN = String.raw`(?:^|[;&|(\n]\s*)(?:\w+=\S+ +)*(?:timeout +\d+ +)?`;
const KNOWN = [
  [String.raw`git push`, '⬆ GitHub-এ পাঠাচ্ছে'],
  [String.raw`git commit`, '💾 কাজ জমা করছে'],
  [String.raw`(?:npm(?:\.cmd)? run e2e|node (?:tools/e2e-split|tests/e2e/))`, '🧪 browser-এ পরীক্ষা চালাচ্ছে'],
  [String.raw`npm(?:\.cmd)? run check`, '🧪 সব পরীক্ষা চালাচ্ছে'],
  [String.raw`(?:npx vitest|npm(?:\.cmd)? (?:run )?test)`, '🧪 ছোট পরীক্ষা চালাচ্ছে'],
  [String.raw`\S*gradlew`, '📦 APK বানাচ্ছে'],
  [String.raw`(?:node tools/page-sheet|npm(?:\.cmd)? run stills)`, '📷 পাতার ছবি তুলছে'],
  [String.raw`npm(?:\.cmd)? run build`, '🔨 অ্যাপ build করছে'],
  [String.raw`(?:npm(?:\.cmd)? run typecheck|npx tsc)`, '🔎 code-এর ভুল খুঁজছে'],
  [String.raw`npm(?:\.cmd)? run content`, '📖 গল্পের ফাইল বানাচ্ছে'],
].map(([r, t]) => [new RegExp(RUN + r), t]);
function told(tool, i) {
  if (tool === 'Read') return `👀 পড়ছে: ${name(i.file_path)}`;
  if (tool === 'Edit' || tool === 'Write') return `✏ লিখছে: ${name(i.file_path)}`;
  if (tool === 'Grep' || tool === 'Glob') return `🔍 খুঁজছে: ${short(i.pattern, 60)}`;
  if (tool === 'Bash' || tool === 'PowerShell') {
    const c = String(i.command ?? '');
    const what = KNOWN.find(([r]) => r.test(c))?.[1];
    const file = c.match(/(?:src|tools|tests|docs)\/[\w./-]+\.\w+/)?.[0];
    if (what) return what;
    if (/\.write\(|sed -i|cat > /.test(c)) return `✏ বদলাচ্ছে${file ? `: ${name(file)}` : ''}`;
    return `👀 দেখছে${file ? `: ${name(file)}` : i.description ? `: ${short(i.description, 70)}` : ''}`;
  }
}

/** When auto-work last began a row, from its own line in the log. */
const began = () => {
  const l = existsSync(LOG) ? readFileSync(LOG, 'utf8').split('\n') : [];
  const at = l.filter((x) => /^\S+ \S+ {2}chat \S+ শুরু: /.test(x)).at(-1);
  return at && new Date(at.slice(0, 19).replace(' ', 'T'));
};
/** The record of the session that was started then: the first one born after it. */
function record(since) {
  const dir = readdirSync(BASE).find((d) => d.toLowerCase() === slug);
  if (!dir) return;
  return readdirSync(join(BASE, dir))
    .filter((f) => f.endsWith('.jsonl'))
    .map((f) => ({ path: join(BASE, dir, f), born: statSync(join(BASE, dir, f)).birthtimeMs }))
    .filter((f) => f.born >= since - 1000)
    .sort((a, b) => a.born - b.born)[0]?.path;
}

let file, since, from, rest, steps, last, shown;
function look() {
  const start = began();
  if (!start) return;
  if (+start !== +(since ?? 0)) [file, since, from, rest, steps, last] = [undefined, start, 0, Buffer.alloc(0), 0, Date.now()];
  file ??= record(+since);
  if (!file) return;
  const size = statSync(file).size;
  if (size > from) {
    const fd = openSync(file, 'r'),
      b = Buffer.alloc(size - from);
    readSync(fd, b, 0, b.length, from);
    closeSync(fd);
    from = size;
    rest = Buffer.concat([rest, b]);
    const cut = rest.lastIndexOf(10) + 1;
    const lines = rest.subarray(0, cut).toString('utf8').split('\n');
    rest = rest.subarray(cut);
    for (const l of lines) {
      let d;
      try {
        d = JSON.parse(l);
      } catch {
        continue;
      }
      if (d.type !== 'assistant') continue;
      for (const c of d.message.content ?? []) {
        const t = c.type === 'text' ? `💬 ${short(c.text)}` : c.type === 'tool_use' ? told(c.name, c.input ?? {}) : undefined;
        if (c.type === 'tool_use') steps++;
        if (t && t !== shown) {
          shown = t;
          show(t, new Date(d.timestamp));
          last = Date.now();
        }
      }
    }
  }
  // Quiet for two minutes: say so, with what can be measured, so that thinking or a long test is not taken for a stop.
  if (Date.now() - last > 120_000 && existsSync(join(ROOT, 'test-results/auto/running'))) {
    last = Date.now();
    execFile('git', ['status', '--short'], { cwd: ROOT }, (_, out = '') => {
      const min = Math.round((Date.now() - +since) / 60_000),
        quiet = Math.round((Date.now() - statSync(file).mtimeMs) / 60_000);
      show(
        `⏳ ${min} মিনিট ধরে চলছে, ${steps} ধাপ, বদলানো ফাইল ${out.split('\n').filter(Boolean).length}; শেষ নড়াচড়া ${quiet} মিনিট আগে; ফাঁকা RAM ${(freemem() / 1e9).toFixed(1)} GB`,
      );
    });
  }
}
const clock = setInterval(() => {
  try {
    look();
  } catch (e) {
    if (alone) console.log(e.message);
  }
}, 2000);
if (!alone) clock.unref();
