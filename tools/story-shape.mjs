// The shape of every story in one table, so that nobody has to read them for it: the eight steps and their order, how much of the
// time is spent inside the body, whether the picture goes brain, message, body and comes back to the same pose, and how many comparisons
// it uses. The rules: docs/plan.md, ৩.৩.
//   node tools/story-shape.mjs                 all stories, the worst first
//   node tools/story-shape.mjs anger tension   these, scene by scene
//   node tools/story-shape.mjs purpose         what each story is for, and stories or scenes that share a purpose or have none
import { readdirSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const root = new URL('../', import.meta.url);
const read = (p) => JSON.parse(readFileSync(new URL(p, root), 'utf8'));

/** Which of the eight steps a scene can be. What stays behind stands right after the body, or among what others say of it. */
const STEP = {
  onset: [1],
  urge: [3],
  thoughts: [3],
  body: [4],
  aftermath: [6, 7],
  'clear-thinking': [7],
  belief: [7],
  companion: [7],
  steps: [7],
  help: [8],
  hope: [8],
  prepare: [8],
};
export const INSIDE = 0.3;
const BRAIN =
  /^(prefrontal|motor-sensory|parietal|temporal|occipital|corpus-callosum|thalamus|hippocampus|amygdala|hypothalamus|pituitary|cingulate|insula|striatum|brainstem|cerebellum)$/;
const BRAIN_VIEW = /^(brain|network)$/;
const MESSAGE =
  /^(sympathetic|vagus|adrenaline|cortisol|hpa|motor|rest-digest|body-to-brain|gut-brain|pain-call|cycle-call|tear-call|bladder-call|lid-call|melatonin)$/;
/** Pictures of speech, one family a line. A family counts once it is in two lines of a story: a single word is not a comparison. */
export const FAMILIES = {
  ঘুড়ি: /ঘুড়ি/,
  'জট ও সুতা': /জট|সুতা/,
  পুকুর: /পুকুর/,
  হাঁড়ি: /হাঁড়ি|আঁচ/,
  পাহারাদার: /পাহারাদার/,
  চাকা: /চাকা/,
  ঢেউ: /ঢেউ/,
  বস্তা: /বস্তা/,
  ঝড়: /ঝড়/,
  অ্যালার্ম: /অ্যালার্ম/,
  কুয়াশা: /কুয়াশা/,
  শাটার: /শাটার/,
  দেয়াল: /দেয়াল/,
};

/** What the picture is at each line. The app does the same in src/lesson/resolve.ts; only what is asked about here is followed. */
function pictures(scene) {
  let at = { inside: 0, highlight: [], paths: [], poses: {}, ...scene.state, ...scene.state.stage };
  at.inside = scene.state.stage ? (scene.state.stage.inside ?? 0) : 1;
  return scene.segments.map((g) => {
    const { stage = {}, ...cue } = g.cue ?? {};
    const moved = stage.place && stage.place !== at.place;
    at = { ...at, ...(moved ? { inside: 0 } : {}), ...cue, ...stage, poses: { ...(moved ? {} : at.poses), ...stage.poses } };
    return { ...at, id: g.id, long: g.end - g.start };
  });
}
export function shapeOf(lesson) {
  const wrong = [],
    scenes = lesson.scenes.map((scene) => {
      const line = pictures(scene);
      return { scene, line, inside: line.reduce((n, x) => n + (x.inside >= 0.5 ? x.long : 0), 0) };
    });
  // The steps in order: each scene takes the earliest step it can be without going back.
  let now = 1;
  const order = scenes.map(({ scene }) => {
    const can = STEP[scene.beat] ?? [];
    const step = can.find((s) => s >= now) ?? can.at(-1) ?? 0;
    if (step < now) wrong.push(`ক্রম: ${scene.id} (${scene.beat}) ধাপ ${step}, আগেরটা ${now}`);
    now = Math.max(now, step);
    return step;
  });
  if (!lesson.want) wrong.push('ধাপ ২ নেই: সে কী চায় (want)');
  for (const s of [1, 3, 4, 7, 8]) if (!order.includes(s)) wrong.push(`ধাপ ${s} নেই`);
  // Brain, then the message, then the organ, each in a line of its own.
  const seen = scenes.filter((x) => x.scene.beat === 'body').flatMap((x) => x.line.filter((l) => l.inside >= 0.5));
  const brain = seen.findIndex((l) => l.highlight.some((h) => BRAIN.test(h)) || BRAIN_VIEW.test(l.view)),
    message = seen.findIndex((l, i) => i > brain && l.paths.some((p) => MESSAGE.test(p)));
  const organ = seen.findIndex((l, i) => i > message && !BRAIN_VIEW.test(l.view));
  if (brain < 0 || message < 0 || organ < 0)
    wrong.push(`ভেতরে মস্তিষ্ক → বার্তা → শরীর নেই: ${brain < 0 ? 'মস্তিষ্ক' : message < 0 ? 'বার্তা' : 'শরীর'}`);
  // Going in and coming out in the same place, the person must not have moved, or the eye does not know whose inside it was.
  for (const { line } of scenes)
    line.forEach((l, i) => {
      if (l.inside >= 0.5 || !(line[i - 1]?.inside >= 0.5)) return;
      const before = line.slice(0, i).findLast((x) => x.inside < 0.5);
      if (before && before.place === l.place && before.poses.hero !== l.poses.hero)
        wrong.push(`ভঙ্গি: ${l.id} ${before.poses.hero ?? '-'} → ${l.poses.hero ?? '-'}`);
    });
  const all = lesson.scenes.flatMap((s) => s.segments);
  const examples = [...new Set(all.map((g) => g.example).filter(Boolean))];
  const like = Object.entries(FAMILIES)
    .filter(([, r]) => all.filter((g) => !g.example && r.test(g.text)).length > 1)
    .map(([k]) => k);
  if (like.length > 1) wrong.push(`উপমা ${like.length}টা: ${like.join(', ')}`);
  if (examples.length !== 1) wrong.push(`চেনা উদাহরণ ${examples.length}টা`);
  const share = scenes.reduce((n, x) => n + x.inside, 0) / lesson.duration;
  if (share < INSIDE) wrong.push(`ভেতরে ${Math.round(share * 100)}%`);
  return { id: lesson.id, order, share, like, examples, wrong, scenes };
}
export const LESSONS = () => readdirSync(new URL('src/content/lessons', root)).map((f) => read(`src/content/lessons/${f}`));

/** The purpose of each story, taken from what is already written in it. */
function purpose(lessons) {
  const words = (t) =>
    new Set(
      t
        .replace(/[।,?!"]/g, '')
        .split(/\s+/)
        .filter((w) => w.length > 2),
    );
  const near = (a, b) => {
    const x = words(a),
      y = words(b);
    return [...x].filter((w) => y.has(w)).length / Math.min(x.size, y.size);
  };
  for (const l of lessons)
    console.log(
      `${l.id}\n  কার জন্য: ${l.audience}\n  বুঝবেন:  ${l.objectives[0]}\n  বুঝলাম:  ${l.summary[0].text}\n  কাজ:     ${l.summary[l.today].text}`,
    );
  console.log('\nএকই উদ্দেশ্যের গল্প:');
  let same = 0;
  lessons.forEach((a, i) =>
    lessons.slice(i + 1).forEach((b) => {
      const n = near(a.objectives[0], b.objectives[0]);
      if (n >= 0.7) console.log(`  ${a.id} ~ ${b.id}: ${a.objectives[0]} | ${b.objectives[0]}`, ++same && '');
    }),
  );
  if (!same) console.log('  নেই');
  console.log('\nউদ্দেশ্যহীন দৃশ্য (আট ধাপের কোনোটা নয়, বা একই গল্পে একই নাম):');
  let lost = 0;
  for (const l of lessons)
    l.scenes.forEach((s, i) => {
      if (!STEP[s.beat] || l.scenes.findIndex((x) => x.title === s.title) !== i)
        console.log(`  ${s.id} ${s.beat ?? '-'} ${s.title}`, ++lost && '');
    });
  if (!lost) console.log('  নেই');
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const [...ids] = process.argv.slice(2),
    lessons = LESSONS();
  if (ids[0] === 'purpose') purpose(lessons);
  else if (ids.length)
    for (const l of lessons.filter((x) => ids.includes(x.id))) {
      const s = shapeOf(l);
      console.log(`${l.id}: ভেতরে ${(s.share * 100).toFixed(1)}%, ${Math.round(l.duration)} সেকেন্ড`);
      s.scenes.forEach((x, i) =>
        console.log(
          `  ${s.order[i]}  ${x.scene.id.padEnd(16)}${(x.scene.beat ?? '').padEnd(16)}${Math.round(x.scene.duration)} s, ভেতরে ${Math.round(x.inside)}`,
        ),
      );
      console.log(s.wrong.length ? s.wrong.map((w) => `  ✗ ${w}`).join('\n') : '  ✓ সব নিয়ম মেলে');
    }
  else {
    const all = lessons.map(shapeOf).sort((a, b) => b.wrong.length - a.wrong.length || a.share - b.share);
    for (const s of all)
      console.log(
        `${s.id.padEnd(18)}${String(Math.round(s.share * 100)).padStart(3)}%  ${s.order.join('')}  ${s.wrong.length} ফাঁক  ${s.like.join(', ')}`,
      );
    console.log(
      `\n${all.length} গল্প, ${all.filter((s) => !s.wrong.length).length}টায় সব মেলে। ভেতরে গড়ে ${Math.round((all.reduce((n, s) => n + s.share, 0) / all.length) * 100)}%`,
    );
  }
}
