// Everything the owner's PC has to run, in order, in one go.  npm run check  (npm run check -- quick leaves out the browser suites)
// It does not stop at the first fault. The whole output goes to test-results/check.txt, which is the file to give to a coding agent.
import { spawn } from 'node:child_process';
import { createWriteStream, mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const quick = process.argv.includes('quick');
const STEPS = [
  ['content', 'lessons written from their sources'],
  ['typecheck', 'types'],
  ['build', 'the website in dist/'],
  ['stills -- --missing', 'pictures for lines that have none yet (needs Chrome or Edge; can take long)'],
  ['build', 'the website again, now with the new pictures'],
  ['test', 'words, sources, limits, player'],
  ...(quick ? [] : [['e2e', 'browser suites (can take long)']]),
];
mkdirSync(new URL('../test-results', import.meta.url), { recursive: true });
const log = createWriteStream(new URL('../test-results/check.txt', import.meta.url));
const say = (t) => {
  process.stdout.write(t);
  log.write(t);
};
const run = (command) =>
  new Promise((done) => {
    const child = spawn(command, { cwd: root, shell: true, env: { ...process.env, FORCE_COLOR: '0' } });
    child.stdout.on('data', (d) => say(d.toString()));
    child.stderr.on('data', (d) => say(d.toString()));
    child.on('error', (e) => {
      say(`${e.message}\n`);
      done(1);
    });
    child.on('close', (code) => done(code ?? 1));
  });

say(`${new Date().toISOString()}  ${process.platform} ${process.arch}  node ${process.version}\n`);
await run('git log --oneline -1');
const results = [];
for (const [step, what] of STEPS) {
  say(`\n===== npm run ${step}   (${what})\n`);
  const from = Date.now(),
    code = await run(`npm run ${step}`);
  results.push(`${code === 0 ? 'ok    ' : 'FAILED'}  npm run ${step}  ${Math.round((Date.now() - from) / 1000)} s`);
}
say(`\n===== Result\n${results.join('\n')}\n`);
const failed = results.some((r) => r.startsWith('FAILED'));
log.end(() => {
  console.log(
    failed
      ? '\nSomething failed. Give test-results/check.txt to your coding agent and say: "Read AGENTS.md and docs/not-tested.md, then fix what this file shows."'
      : '\nAll passed. Look at the new pictures in public/fallback, then commit them.',
  );
  process.exitCode = failed ? 1 : 0;
});
