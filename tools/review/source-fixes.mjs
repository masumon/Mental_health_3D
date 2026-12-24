// Puts the corrections of the source check (docs/research/source-check-1.md and source-check-2.md) into the stories, words and source ids only, never a cue.
//   node tools/review/source-fixes.mjs                 what is still open, per file
//   node tools/review/source-fixes.mjs ocd grief       does those stories; `inside.json`, `anatomy.json` and the like work too; `all` does every one
// Safe to run twice. A line that was reworded since is not touched, it is printed: correct it by hand, or leave it if the claim is gone.
// Then `npm run content`. When nothing is open, delete this file and its list.
import { readFileSync, writeFileSync } from 'node:fs';
import { basename } from 'node:path';

const fixes = JSON.parse(readFileSync(new URL('source-fixes.json', import.meta.url), 'utf8'));
const asked = process.argv.slice(2), name = (f) => basename(f).replace('.source.mjs', '');
const quote = (file, id) => (file.endsWith('.json') ? `"${id}"` : `'${id}'`);
const report = {};

for (const file of new Set(fixes.map((f) => f.file))) {
  const write = asked.includes('all') || asked.includes(name(file));
  if (asked.length && !write) continue;
  const said = (report[name(file)] = []);
  let s = readFileSync(file, 'utf8');
  for (const { find, text, add = [], all } of fixes.filter((f) => f.file === file)) {
    const found = s.split(find).length - 1, done = text ? s.includes(text) : false;
    if (text && done && !text.includes(find) && !found) continue;
    if (!found || (found > 1 && !all)) { said.push(`by hand, found ${found} times: ${find}`); continue; }
    let next = text && !done ? s.replaceAll(find, text) : s;
    if (add.length) {
      // The sources of a line are the first list after its words: `ev: [..]`, `ev: sourcesOf('..')`, `evidence: [..]`.
      const at = next.indexOf(text && !done ? text : find), tail = next.slice(at);
      const m = tail.match(/(\bev|\bevidence"?): (?:\[([^\]]*)\]|(sourcesOf\('[^']+'\)))/);
      if (!m) { said.push(`no source list after: ${find}`); continue; }
      const missing = add.filter((id) => !(m[2] ?? '').includes(quote(file, id)));
      if (missing.length) {
        const old = m[3] ? `...${m[3]}` : m[2].trimEnd(), gap = m[2]?.match(/\n(\s+)"/)?.[1];
        const list = [old, ...missing.map((id) => quote(file, id))].filter(Boolean).join(gap ? `,\n${gap}` : ', ');
        const i = at + m.index;
        next = `${next.slice(0, i)}${m[1]}: [${list}${gap ? m[2].slice(old.length) : ''}]${next.slice(i + m[0].length)}`;
      }
    }
    if (next === s) continue;
    if (write) s = next; else said.push(`open: ${find}`);
  }
  if (write) writeFileSync(file, s);
}
for (const [file, said] of Object.entries(report)) if (said.length) console.log(`${file}\n  ${said.join('\n  ')}`);
if (Object.values(report).every((x) => !x.length)) console.log('Nothing is open.');
