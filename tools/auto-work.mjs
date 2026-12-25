// Works through the "দ্রুত পথ" table of docs/plan.md by itself: a fresh Claude session for each row (so nothing old is carried along
// and paid for again), then the next. Double-click tools/auto-work.cmd. To stop after the session that is running, make the file
// test-results/auto/stop; closing the window stops at once.  node tools/auto-work.mjs --dry  says what it would do, and does nothing.
import { execFileSync, spawn } from 'node:child_process';
import { appendFileSync, existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { constants, cpus, freemem, homedir, setPriority } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = fileURLToPath(new URL('..', import.meta.url)),
  OUT = join(ROOT, 'test-results/auto'),
  LOCK = join(OUT, 'running'),
  STOP = join(OUT, 'stop'),
  READY = join(ROOT, 'tools/voice/ready.txt');
const GB = 1e9,
  MIN = 60_000,
  ROUNDS = 60;
const wait = (ms) => new Promise((ok) => setTimeout(ok, ms));
const git = (...a) => execFileSync('git', a, { cwd: ROOT, encoding: 'utf8' }).trim();
const say = (text) => {
  const line = `${new Date().toLocaleString('sv')}  ${text}`;
  console.log(line);
  appendFileSync(join(OUT, 'log.txt'), `${line}\n`);
};

/** The first unticked row. A row without a chat number is the owner's, and the work ends there. */
function next() {
  const plan = readFileSync(join(ROOT, 'docs/plan.md'), 'utf8').split(/\r?\n/);
  const row = plan.slice(plan.findIndex((l) => l.startsWith('## দ্রুত পথ'))).find((l) => /^\|.*\|\s*☐\s*\|\s*$/.test(l));
  if (!row) return;
  const [, chat, work] = row.split('|').map((c) => c.trim());
  return { chat, work };
}
/** The newest Claude Code on this PC: the one inside the editor, or else the one on the path. */
function claude() {
  const dir = join(homedir(), '.vscode/extensions');
  const found = (existsSync(dir) ? readdirSync(dir) : [])
    .filter((n) => n.startsWith('anthropic.claude-code-'))
    .map((n) => join(dir, n, 'resources/native-binary/claude.exe'))
    .filter((p) => existsSync(p));
  return found.sort((a, b) => a.localeCompare(b, 'en', { numeric: true })).at(-1) ?? 'claude';
}
async function busy() {
  const sum = () => cpus().reduce(([i, t], c) => [i + c.times.idle, t + Object.values(c.times).reduce((a, b) => a + b)], [0, 0]);
  const [i, t] = sum();
  await wait(3000);
  const [j, u] = sum();
  return 1 - (j - i) / (u - t);
}
/** The PC is somebody's desk: heavy work begins only when there is room. False after `minutes` without any. */
async function room(gb, minutes) {
  for (const end = Date.now() + minutes * MIN; ;) {
    const load = await busy();
    if (freemem() > gb * GB && load < 0.85) return true;
    if (Date.now() > end || existsSync(STOP)) return false;
    say(`অপেক্ষা: ফাঁকা RAM ${(freemem() / GB).toFixed(1)} GB, CPU ${Math.round(load * 100)}%`);
    await wait(MIN);
  }
}
/** Runs a program of our own, and ends it and only what it started when its time is up. */
const run = (file, args, minutes, env = {}) =>
  new Promise((done) => {
    let text = '',
      late = false;
    const child = spawn(file, args, { cwd: ROOT, env: { ...process.env, ...env }, stdio: ['ignore', 'pipe', 'pipe'] });
    try {
      setPriority(child.pid, constants.priority.PRIORITY_BELOW_NORMAL);
    } catch {}
    const keep = (d) => (text = (text + d).slice(-2e6));
    child.stdout.on('data', keep);
    child.stderr.on('data', keep);
    const clock = setTimeout(() => {
      late = true;
      try {
        execFileSync('taskkill', ['/pid', String(child.pid), '/T', '/F'], { stdio: 'ignore' });
      } catch {}
    }, minutes * MIN);
    child.on('error', (e) => keep(e.message));
    child.on('close', (code) => {
      clearTimeout(clock);
      done({ code, text, late });
    });
  });
/** Speaks the stories whose words are settled. Costs no tokens, and goes on where it was. True when all are spoken. */
async function voices(minutes) {
  const python = join(ROOT, '.venv-voice/Scripts/python.exe');
  const only = existsSync(READY) ? readFileSync(READY, 'utf8').split(/\s+/).filter(Boolean) : [];
  // The owner put the voices on hold: while this file is there none are made.
  if (existsSync(join(ROOT, 'tools/voice/hold'))) return true;
  if (!only.length || !existsSync(python)) return true;
  if (!(await room(6, 10))) return false;
  say(`কণ্ঠ বানানো: ${only.length} গল্প, সবচেয়ে বেশি ${minutes} মিনিট`);
  const threads = String(Math.max(2, Math.floor(cpus().length / 2)));
  const r = await run(python, ['tools/voice/make.py', 'make', '--takes', '2', '--only', ...only], minutes, {
    OMP_NUM_THREADS: threads,
    PYTHONIOENCODING: 'utf-8',
  });
  writeFileSync(join(OUT, 'voice.txt'), r.text);
  if (r.code && !r.late) say(`কণ্ঠ বানানো থেমেছে, কারণ test-results/auto/voice.txt-এ`);
  return r.code === 0;
}

const RULES = `Unattended run by tools/auto-work.mjs; nobody is there to answer.
- Do the first unticked row of "দ্রুত পথ" completely, tick it (☑ and the date) only when it is truly done, commit and push feature/work. Skip no part of it.
- Never sit and wait for a test: run the long suites in the background and write the next part of the same row meanwhile, as in "পরীক্ষা পেছনে, code সামনে" of the plan (no new build and no change under tests/e2e while a suite runs). When the row is done and this session is still short, begin the next row.
- Spend few tokens: scripts and searches instead of whole files, one edit for many places, the touched suites once.
- Never ask. Choose, and go on. What only the owner can judge or do goes as one line into docs/for-owner.md with the path of the picture or sound; never write that the owner agreed.
- Real phone on hold (the owner, 25 December 2026): do not touch one, even if adb shows it, and never stop or wait for it. Skip its lines into docs/not-tested.md; a row with only those left is done: tick it and go on.
- Money, accounts, accepting terms, release keys, publishing, main, a new recorded voice: leave them, one line in docs/for-owner.md.
- The session ends with your last message, and what runs in the background dies with it: before you finish, see the result of every test you started, waiting in calls of at most ten minutes.
- Memory: never under 3 GB free. At most two browser pages at once over all scripts together, one measuring script at a time, never beside the emulator or Gradle. Look at the free memory before each heavy job.
- One heavy job at a time. Stop the emulator and Gradle you started.
- When a story's words are settled, add its id on a line of tools/voice/ready.txt. Do not run make.py yourself: the script does, between sessions.
- Not finished: leave a clean commit and the "চলছে" line, and end.`;

mkdirSync(OUT, { recursive: true });
if (process.argv.includes('--dry')) {
  console.log('claude:', claude());
  console.log('next:', next());
  console.log(
    `free ${(freemem() / GB).toFixed(1)} GB, CPU ${Math.round((await busy()) * 100)}%, branch ${git('branch', '--show-current')}`,
  );
  process.exit();
}
if (existsSync(LOCK)) {
  try {
    process.kill(Number(readFileSync(LOCK, 'utf8')), 0);
    console.log('আগে থেকেই একটা চলছে।');
    process.exit(1);
  } catch {}
}
writeFileSync(LOCK, String(process.pid));
process.on('exit', () => rmSync(LOCK, { force: true }));
rmSync(STOP, { force: true });

let still = 0,
  limited = 0;
await import('./auto-watch.mjs'); // each step of the session, in this window and in the log
for (let n = 1; n <= ROUNDS;) {
  if (existsSync(STOP)) {
    say('থামতে বলা হয়েছে।');
    break;
  }
  const row = next();
  if (!row?.chat) {
    say('সব সারি শেষ। এখন মালিকের পালা: docs/for-owner.md');
    break;
  }
  if (git('branch', '--show-current') !== 'feature/work') {
    say('feature/work branch-এ নেই, তাই থামলাম।');
    break;
  }
  if (row.work.includes('কণ্ঠ প্যাক')) {
    let tries = 0;
    while (!existsSync(STOP) && !(await voices(180)) && ++tries < 40) await wait(5 * MIN);
    if (existsSync(STOP)) continue;
  }
  if (!(await room(4, 120))) {
    if (!existsSync(STOP)) say('PC এখনো ব্যস্ত। থামিনি, ফাঁকা হলেই শুরু করব।');
    continue;
  }
  const before = git('rev-parse', 'HEAD');
  // A session that was cut off (a restart, a closed window) leaves its work in the folder. It is ours, not the owner's.
  const cut = git('status', '--short')
    ? "\n- The changes in the working folder are the last session's unfinished work on this row, cut off before it ended. Read `git diff`, keep what is good and go on from there; do not begin the row again."
    : '';
  say(`chat ${row.chat} শুরু: ${row.work.slice(0, 110)}`);
  const r = await run(
    claude(),
    [
      '-p',
      '/next-step',
      '--append-system-prompt',
      still
        ? `${RULES}${cut}\n- The last ${still} sessions left no commit. Read the end of test-results/auto/sessions.txt, take a smaller piece or another way, and commit it.`
        : RULES + cut,
      '--permission-mode',
      'auto',
      '--strict-mcp-config',
      '--output-format',
      'json',
    ],
    240,
  );
  let end = {};
  try {
    const all = JSON.parse(r.text.slice(r.text.search(/[[{]/)));
    end = Array.isArray(all) ? all.at(-1) : all;
  } catch {}
  const said = String(end.result ?? r.text.slice(-1500));
  appendFileSync(join(OUT, 'sessions.txt'), `\n===== ${new Date().toLocaleString('sv')} chat ${row.chat}\n${said}\n`);
  if ((end.is_error || r.code) && /limit|overloaded|429|529/i.test(said)) {
    if (++limited > 336) {
      say('ব্যবহারের সীমা অনেকক্ষণেও খোলেনি, তাই থামলাম।');
      break;
    }
    say('ব্যবহারের সীমা শেষ। আধা ঘণ্টা পরে আবার।');
    const from = Date.now();
    await voices(30);
    await wait(Math.max(0, 30 * MIN - (Date.now() - from)));
    continue;
  }
  limited = 0;
  n++;
  const moved = git('rev-parse', 'HEAD') !== before;
  still = moved ? 0 : still + 1;
  say(`chat ${row.chat} শেষ: ${moved ? git('log', '-1', '--format=%h %s') : 'নতুন কিছু জমা হয়নি'}`);
  if (still >= 5) {
    say('পাঁচবারেও কাজ এগোয়নি, token বাঁচাতে থামলাম। কারণ test-results/auto/sessions.txt-এ।');
    break;
  }
  if (still >= 2) {
    say('পরপর কাজ এগোয়নি। আধা ঘণ্টা পরে নতুন chat অন্য পথে চেষ্টা করবে।');
    await wait(30 * MIN);
  }
}
