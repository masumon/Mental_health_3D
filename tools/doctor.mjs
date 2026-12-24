// What this PC has and lacks for the work in docs/pc-agent-work-list.md.  npm run doctor
// It only looks: it installs nothing, changes nothing and sends nothing. Needs no packages, so it works before `npm ci`.
import { execFileSync } from 'node:child_process';
import { existsSync, readdirSync, readFileSync, statfsSync, statSync } from 'node:fs';
import { homedir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const win = process.platform === 'win32',
  mac = process.platform === 'darwin';
const env = process.env;

/** First line a program prints, or null when it is not there. Windows needs a shell for `.cmd` files such as npm and code. */
function ask(program, args = ['--version'], shell = false) {
  try {
    const out = execFileSync(program, args, { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'], timeout: 20000, shell });
    return out.trim().split(/\r?\n/)[0] || 'yes';
  } catch {
    return null;
  }
}
const first = (...paths) => paths.filter(Boolean).find((p) => existsSync(p)) ?? null;
const list = (dir) => (dir && existsSync(dir) ? readdirSync(dir) : []);
const major = (text) => Number(/(\d+)/.exec(text ?? '')?.[1] ?? 0);
const programs = [env.ProgramFiles, env['ProgramFiles(x86)'], env.LOCALAPPDATA].filter(Boolean);

const rows = [];
/** state: 'ok', 'missing' or 'later' (needed only for the jobs named). */
const add = (state, name, found, jobs) => rows.push({ state, name, found, jobs });
const need = (name, found, jobs, now = false) => add(found ? 'ok' : now ? 'missing' : 'later', name, found, jobs);

// The basics.
const node = major(process.version);
add(node >= 22 ? 'ok' : 'missing', 'Node.js 22+', process.version, '1');
need('npm', ask('npm', ['--version'], win), '1', true);
need('Git', ask('git'), '1', true);
need('VS Code', ask('code', ['--version'], win), '1');
const chrome = first(
  env.CHROMIUM_PATH,
  ...programs.flatMap((p) => [join(p, 'Google/Chrome/Application/chrome.exe'), join(p, 'Microsoft/Edge/Application/msedge.exe')]),
  mac && '/Applications/Google Chrome.app',
  mac && '/Applications/Microsoft Edge.app',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium',
);
need('Chrome or Edge', chrome, '1, 2, 6', true);

// Android.
const studio = first(
  ...programs.flatMap((p) => [join(p, 'Android/Android Studio'), join(p, 'Programs/Android Studio')]),
  mac && '/Applications/Android Studio.app',
  '/opt/android-studio',
);
const jbr = studio && first(join(studio, 'jbr'), join(studio, 'Contents/jbr/Contents/Home'));
const java = env.JAVA_HOME && existsSync(env.JAVA_HOME) ? env.JAVA_HOME : jbr;
const sdk = first(
  env.ANDROID_HOME,
  env.ANDROID_SDK_ROOT,
  env.LOCALAPPDATA && join(env.LOCALAPPDATA, 'Android/Sdk'),
  join(homedir(), 'Library/Android/sdk'),
  join(homedir(), 'Android/Sdk'),
);
need('Android Studio', studio, '8, 11');
need('JDK 17+ (JAVA_HOME)', java, '8, 11');
need('Android SDK (ANDROID_HOME)', sdk, '8, 11');
need('SDK Platform 36', list(sdk && join(sdk, 'platforms')).find((d) => d.startsWith('android-36')) ?? null, '8, 11');
need('SDK Build Tools 36', list(sdk && join(sdk, 'build-tools')).find((d) => d.startsWith('36.')) ?? null, '8, 11');
const adb = first(sdk && join(sdk, 'platform-tools', win ? 'adb.exe' : 'adb'));
need('adb (talks to the phone)', adb ?? ask('adb'), '2, 8');

// Making people and the reviewer's file.
const blender = programs
  .flatMap((p) => list(join(p, 'Blender Foundation')).map((d) => join(p, 'Blender Foundation', d, 'blender.exe')))
  .find((p) => existsSync(p));
need('Blender 4.2+', blender ?? first(mac && '/Applications/Blender.app') ?? ask('blender'), '4, 7');
const python = win ? (ask('py', ['-3', '--version']) ?? ask('python')) : ask('python3');
need('Python 3.10+', python?.startsWith('Python 3') ? python : null, '11, voice');

// This folder.
const folder = [];
const has = (p) => existsSync(join(root, p));
folder.push([has('node_modules'), 'packages', 'npm ci']);
if (
  has('node_modules/.package-lock.json') &&
  statSync(join(root, 'package-lock.json')).mtimeMs > statSync(join(root, 'node_modules/.package-lock.json')).mtimeMs + 1000
)
  folder.push([false, 'packages are older than package-lock.json', 'npm ci']);
folder.push([has('dist/index.html'), 'website built (dist/)', 'npm run build']);
const pictures = new Set(list(join(root, 'public/fallback')));
const lines = list(join(root, 'src/content/lessons')).flatMap((f) =>
  JSON.parse(readFileSync(join(root, 'src/content/lessons', f), 'utf8')).scenes.flatMap((s) => s.segments.map((g) => g.id)),
);
const bare = lines.filter((id) => !pictures.has(`${id}.webp`)).length;
folder.push([bare === 0, `still pictures: ${lines.length - bare} of ${lines.length}`, 'npm run build, then npm run stills -- --missing']);
let free = null;
try {
  const s = statfsSync(root);
  free = Math.round((s.bavail * s.bsize) / 1e9);
} catch {
  /* not known on this system */
}
if (free !== null) folder.push([free >= 15, `free disk: ${free} GB`, 'about 15 GB is comfortable with Android Studio and Blender']);

// The next job: the first unticked row of the table in the work list.
const job = /^\| ([০-৯]+[খগ]?) \| \[([^\]]+)\]\(#[^)]*\).*☐ \|\s*$/m.exec(readFileSync(join(root, 'docs/pc-agent-work-list.md'), 'utf8'));

const MARK = { ok: '[ok]     ', missing: '[MISSING]', later: '[later]  ' };
console.log(`\n${process.platform} ${process.arch}\n`);
for (const r of rows) console.log(`${MARK[r.state]} ${r.name.padEnd(28)} ${r.found ?? `not found; for job ${r.jobs}`}`);
console.log('\nThis folder');
for (const [good, what, fix] of folder) console.log(`${good ? MARK.ok : '[to do]  '} ${what}${good ? '' : `  ->  ${fix}`}`);
if (java && !env.JAVA_HOME) console.log(`\nFor the APK, set JAVA_HOME to: ${java}`);
if (sdk && !env.ANDROID_HOME) console.log(`For the APK, set ANDROID_HOME to: ${sdk}`);
console.log(`\nNext job: ${job ? `${job[1]}. ${job[2]}` : 'every job is ticked'}   (docs/pc-agent-work-list.md)`);
console.log('What each job needs, and how to ask the owner for it: docs/needs.md\n');
process.exitCode = rows.some((r) => r.state === 'missing') ? 1 : 0;
