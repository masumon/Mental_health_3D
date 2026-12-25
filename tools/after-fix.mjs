// After a repair, everything that needs no thinking, in one go and without an AI agent.
// node tools/after-fix.mjs [serial] [story ...]
// 1 content, types, unit tests, build   2 every browser suite, two at a time   3 a clean debug APK, 90 MB at most
// 4 with a phone's serial: put the APK on it (its data stays), then walk the stories named (none named: every story)
// It stops at the first red step, so that a faulty APK is never made. The answer: test-results/after-fix.txt. Nothing is committed or sent.
import { spawnSync } from 'node:child_process';
import { appendFileSync, existsSync, mkdirSync, openSync, closeSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

process.chdir(fileURLToPath(new URL('../', import.meta.url)));
const [serial, ...stories] = process.argv.slice(2);
mkdirSync('test-results/phone', { recursive: true });
const OUT = 'test-results/after-fix.txt';
writeFileSync(OUT, `শুরু ${new Date().toLocaleString('bn-BD')}\n`);
const say = (t) => (console.log(t), appendFileSync(OUT, t + '\n'));
const step = (name, command, cwd = '.') => {
  const log = `test-results/after-${name}.log`,
    fd = openSync(log, 'w'),
    t = Date.now();
  const r = spawnSync(command, { cwd, shell: true, stdio: ['ignore', fd, fd] });
  closeSync(fd);
  say(`${r.status === 0 ? '✅' : '❌'} ${name}  ${Math.round((Date.now() - t) / 1000)} s${r.status === 0 ? '' : `  → ${log}`}`);
  if (r.status !== 0) {
    say('এখানেই থামল। APK বদলায়নি বা ফোনে যায়নি।');
    process.exit(1);
  }
};
step('check', 'npm run check -- quick');
// Asked for a suite that does not exist, run.mjs names all there are.
const names = /There are: (.+)/.exec(spawnSync(process.execPath, ['tests/e2e/run.mjs', '?'], { encoding: 'utf8' }).stdout)?.[1];
if (!names) throw new Error('no list of suites');
step('suites', `node tools/e2e-split.mjs ${names}`);
const APK = 'android/app/build/outputs/apk/debug/app-debug.apk';
step('apk', process.platform === 'win32' ? '.\\gradlew.bat clean assembleDebug' : './gradlew clean assembleDebug', 'android');
const mb = existsSync(APK) ? statSync(APK).size / 1e6 : 0;
say(`${mb > 1 && mb <= 90 ? '✅' : '❌'} APK ${mb.toFixed(1)} MB`);
if (!(mb > 1 && mb <= 90)) process.exit(1);
if (serial) {
  step('install', `adb -s ${serial} install -r ${APK}`);
  const f = 'test-results/phone/stories.jsonl';
  rmSync(f, { force: true });
  step('phone', `node tools/phone-audit.mjs ${serial} stories ${stories.join(' ')}`);
  const rows = readFileSync(f, 'utf8').trim().split('\n').map((l) => JSON.parse(l)),
    fps = rows.filter((r) => r.step).map((r) => r.fps).sort((a, b) => a - b);
  say(`ফোনে ${fps.length} ধাপ, মাঝামাঝি ${fps[fps.length >> 1]} fps, ৩০-এর নিচে ${fps.filter((x) => x < 30).length}, ব্যর্থ ${rows.filter((r) => r.failed).length}`);
} else say('ফোনের serial দেওয়া হয়নি, ফোনে বসানো হয়নি।');
say('সব শেষ।');
