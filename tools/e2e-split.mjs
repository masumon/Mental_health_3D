// Runs browser suites several at a time, each in a process of its own.  node tools/e2e-split.mjs [-j 2] suite suite ...
// A suite that fails beside others is run once more alone, and the result says so: a slow moment is then told apart from a fault.
import { spawn } from 'node:child_process';
import { freemem } from 'node:os';

const args = process.argv.slice(2),
  j = args[0] === '-j' ? Number(args.splice(0, 2)[1]) : 2;
const run = (suite) =>
  new Promise((done) => {
    let text = '';
    const child = spawn(process.execPath, ['tests/e2e/run.mjs', suite]);
    child.stdout.on('data', (d) => (text += d));
    child.stderr.on('data', (d) => (text += d));
    child.on('close', (code) => done({ suite, code, text }));
  });
const queue = [...args],
  bad = [];
await Promise.all(
  // One more than asked for helps out, but only while 5.5 GB or more is free: it looks before each suite and leaves room for the rest.
  Array.from({ length: j + 1 }, async (_, me) => {
    for (let s; ; ) {
      if (me === j) while (queue.length && freemem() < 5.5e9) await new Promise((ok) => setTimeout(ok, 5000));
      if (!(s = queue.shift())) break;
      // The PC is somebody's desk: with little memory left the next suite waits, two minutes at most.
      for (let i = 0; i < 60 && freemem() < 3e9; i++) await new Promise((ok) => setTimeout(ok, 2000));
      const r = await run(s);
      if (r.code) bad.push(r);
      else console.log(`ok      ${s}`);
    }
  }),
);
let failed = 0;
for (const { suite } of bad) {
  const again = await run(suite);
  if (again.code) failed++;
  console.log(again.code ? `FAILED  ${suite}\n${again.text.slice(-900)}` : `ok      ${suite}  (failed beside others, passed alone)`);
}
console.log(`${args.length - failed} of ${args.length} passed`);
process.exitCode = failed ? 1 : 0;
