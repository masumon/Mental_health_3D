// Says where the work stands, in a few lines: the first unticked step of the plan and the last check's result.
// Run by the SessionStart hook in .claude/settings.json, so nobody has to remember it.  node tools/next-step.mjs
import { existsSync, readFileSync, statSync } from 'node:fs';

const at = (p) => new URL(`../${p}`, import.meta.url);
const read = (p) => readFileSync(at(p), 'utf8').split(/\r?\n/);

const plan = read('docs/plan.md');
const row = plan.slice(plan.findIndex((l) => l.startsWith('## দ্রুত পথ'))).find((l) => /^\|.*\|\s*☐\s*\|\s*$/.test(l));
if (row) {
  const [, step, work] = row.split('|').map((c) => c.trim());
  console.log(`Next in docs/plan.md, "দ্রুত পথ": ${step ? `chat ${step}: ` : ''}${work}`);
} else console.log('docs/plan.md, "দ্রুত পথ" has no unticked row.');

if (existsSync(at('test-results/check.txt'))) {
  const results = read('test-results/check.txt').filter((l) => /^(ok {2}|FAILED)/.test(l));
  const failed = results.filter((l) => l.startsWith('FAILED'));
  const day = statSync(at('test-results/check.txt')).mtime.toISOString().slice(0, 10);
  const commit = read('test-results/check.txt')[1]?.split(' ')[0]; // check.mjs writes `git log --oneline -1` second
  if (results.length) console.log(`Last full check (${day}, at ${commit}): ${failed.length ? failed.join('; ') : 'all passed'}.`);
}
console.log('If the owner says "চালিয়ে যান" or "কাজ শুরু করুন", do that whole row, then stop and report in Bengali.');
