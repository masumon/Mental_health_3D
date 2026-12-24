// Writes docs/evidence-register.md from the app's own evidence list.  node tools/review/register.mjs
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';

const root = new URL('../../', import.meta.url);
const json = (p) => JSON.parse(readFileSync(new URL(p, root), 'utf8'));
const { accessed, sources } = json('src/content/evidence.json');
const files = {
  ...Object.fromEntries(readdirSync(new URL('src/content/lessons', root)).map((f) => [f.replace('.json', ''), `src/content/lessons/${f}`])),
  body: 'src/content/body.json',
  'body-scenes': 'src/content/body-scenes.json',
  inside: 'src/content/inside.json',
  calm: 'src/content/calm.json',
  'practice-page': 'src/content/practice.json',
  help: 'src/content/help.json',
  emergency: 'src/config/emergency.json',
  anatomy: 'src/content/anatomy.json',
  family: 'src/content/family.json',
  near: 'src/content/near.json',
};
const used = new Map(sources.map((s) => [s.id, []]));
const walk = (v, where, id) => {
  if (Array.isArray(v)) return v.forEach((x) => walk(x, where, id));
  if (!v || typeof v !== 'object') return;
  const here = v.id ?? v.dial ?? v.term ?? id;
  for (const e of [v.evidence ?? []].flat()) if (typeof e === 'string') used.get(e)?.push(`${where}/${here ?? ''}`);
  Object.entries(v).forEach(([k, x]) => walk(x, where, x?.look ? k : here));
};
for (const [name, path] of Object.entries(files)) walk(json(path), name);
const cell = (t) =>
  String(t || '')
    .replaceAll('|', '/')
    .replaceAll('\n', ' ');
const rows = sources.map((s) => {
  const at = [...new Set(used.get(s.id))];
  return `| \`${s.id}\` | [${cell(s.org)}: ${cell(s.title)}](${s.url}) ${cell(s.year)} | ${s.kind} | ${cell(s.supports)} | ${cell(s.limits)} | ${at.slice(0, 6).join('<br>')}${at.length > 6 ? `<br>+${at.length - 6}` : ''} |`;
});
writeFileSync(
  new URL('docs/evidence-register.md', root),
  `# Evidence register

${sources.length} sources, each opened and read on ${accessed}. Built from \`src/content/evidence.json\` with \`node tools/review/register.mjs\`; do not edit by hand. A source supports only what its row says.

The wider Bangladesh research for the coming topics is kept outside this repository. A figure from it enters the app only after it has been read again at its original page and added here.

| Id | Source | Kind | Supports | Limits | Used in |
|---|---|---|---|---|---|
${rows.join('\n')}
`,
);
const idle = sources.filter((s) => !used.get(s.id).length).map((s) => s.id);
console.log(sources.length, 'sources;', idle.length ? `not used: ${idle.join(', ')}` : 'all used');
