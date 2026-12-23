import { existsSync, readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import emergency from '../../src/config/emergency.json';
import { DEVELOPER } from '../../src/config/developer';
import { LAYERS, PART, PARTS, PATHS, SOURCE, SOURCES, TOPICS, VIEWS } from '../../src/content';
import attack from '../../src/content/lessons/panic-attack.json';
import inside from '../../src/content/lessons/panic-inside.json';
import tension from '../../src/content/lessons/tension.json';
import unreality from '../../src/content/lessons/unreality.json';
import sleep from '../../src/content/lessons/sleep-paralysis.json';
import nightmares from '../../src/content/lessons/nightmares.json';
import control from '../../src/content/lessons/control-at-home.json';
import { lessonSchema } from '../../src/lesson/schema';
import { askState, resolveState } from '../../src/lesson/resolve';
import { PLACE_IDS } from '../../src/stage/places/ids';
import { applyPack, type VoicePack } from '../../src/narration/pack';
import topicList from '../../src/content/topics.json';
import body from '../../src/content/body.json';
import calm from '../../src/content/calm.json';
import { banglaDate, talkOpen } from '../../src/ui/dates';


/** Places that share a source file with another. */
const ALIAS: Record<string, string> = { tong: 'stall', raat: 'uthan', bela: 'ghor', khata: 'khat' };
/** The camera places of each room, read from its source so that no 3D code runs here. */
const shots = Object.fromEntries(PLACE_IDS.map((id) => {
  const text = readFileSync(`src/stage/places/${ALIAS[id as string] ?? id}.ts`, 'utf8');
  // The room by night and by day keeps two lists above its code.
  const list = { ghor: 'const NIGHT', bela: 'const DAY', khat: 'const NIGHT', khata: 'const DAY' }[id as string], from = text.indexOf(list ?? 'shots: {');
  const block = text.slice(from, list ? text.indexOf('\n};', from) : text.indexOf('marks: {'));
  return [id, new Set([...block.matchAll(/(\w+): \{ target/g)].map((m) => m[1]!))];
}));
/** The spots of each room that can light up or be touched. A room built in a loop has names this cannot see. */
const spots = (place: string) => { const text = readFileSync(`src/stage/places/${ALIAS[place] ?? place}.ts`, 'utf8'); return (name: string) => name === 'together' || text.includes(name.replace(/^(hot|thread)-.*/, '$1')); };
/** Sentences that tell the story or guide the learner, and state no fact. */
const NO_FACT: Record<string, string[]> = {
  'panic-attack': ['what-5'],
  'panic-inside': ['in-onset-1', 'in-body-1', 'in-companion-3', 'in-steps-7', 'in-belief-1', 'in-belief-2', 'in-belief-3', 'in-belief-4', 'in-belief-5', 'in-avoid-1'],
  'sleep-paralysis': ['sl-onset-1', 'sl-switch-1', 'sl-outside-3', 'sl-belief-1', 'sl-why-1', 'sl-room-2', 'sl-worse-3', 'sl-close-5'],
  'nightmares': ['dr-onset-1', 'dr-onset-2', 'dr-onset-3', 'dr-onset-4', 'dr-onset-5', 'dr-wake-3', 'dr-outside-3', 'dr-belief-1', 'dr-belief-2', 'dr-rewrite-3', 'dr-worse-1', 'dr-worse-4', 'dr-close-1', 'dr-close-3', 'dr-close-5'],
  'unreality': ['un-onset-1', 'un-radio-1', 'un-radio-2', 'un-outside-1', 'un-outside-3', 'un-belief-1', 'un-belief-2', 'un-close-4'],
  'control-at-home': ['co-onset-1', 'co-onset-2', 'co-onset-5', 'co-signs-1', 'co-outside-1', 'co-belief-1', 'co-plan-6', 'co-close-1', 'co-close-5'],
  'tension': ['te-onset-1', 'te-onset-2', 'te-body-4', 'te-night-3', 'te-belief-1', 'te-walk-5', 'te-close-2'],
};
const HARD = ['রাসায়নিক ভারসাম্য', 'আপনি রোগী', 'নিশ্চিত প্যানিক', 'সেরে যাবে', 'মানিয়ে নিন'];

describe.each([attack, inside, tension, unreality, sleep, nightmares, control])('lesson $id', (raw) => {
  const lesson = lessonSchema.parse(raw);
  const segments = lesson.scenes.flatMap((s) => s.segments);
  const paths = new Set(PATHS.map((p) => p.id));
  const picks = (scene: (typeof lesson.scenes)[number]) => { const x = scene.interaction; return x?.type === 'touch' ? x.spots.map((o) => ({ ...o.cue, stage: { ...o.cue?.stage, touch: x.spots.map((s) => s.mark) } })) : x && 'options' in x ? x.options.map((o) => ('cue' in o ? o.cue : undefined)) : []; };

  it('uses only parts, views, places and paths that exist, at every step', () => {
    for (const scene of lesson.scenes) {
      const states = [...scene.segments.map((g, i) => [g.id, resolveState(scene, i)] as const), ...[undefined, ...picks(scene)].map((c, i) => [`${scene.id} ask ${i}`, askState(scene, c)] as const)];
      for (const [id, s] of states) {
        const known = s.stage ? shots[s.stage.place]!.has(s.view) || s.view in VIEWS : s.view in VIEWS;
        expect(known, `${id} view ${s.view}`).toBe(true);
        for (const p of [...Object.keys(s.parts), ...s.highlight, ...s.labels]) expect(PART.has(p), `${id} part ${p}`).toBe(true);
        for (const m of [...(s.stage?.glow ?? []), ...(s.stage?.touch ?? [])]) expect(spots(s.stage!.place)(m), `${id} spot ${m}`).toBe(true);
        for (const p of s.paths) expect(paths.has(p), `${id} path ${p}`).toBe(true);
        // A label or highlight on something hidden would explain nothing.
        for (const p of [...s.highlight, ...s.labels]) expect(s.parts[p] ?? 'hidden', `${id} shows ${p}`).not.toBe('hidden');
      }
    }
  });
  it('hands back all that was taken when the last thing is touched, and answers each touch', () => {
    for (const { interaction: x } of lesson.scenes) if (x?.type === 'touch') {
      expect(Object.values(x.from).some((v) => v > 0)).toBe(true);
      expect(new Set(x.spots.map((s) => s.mark)).size).toBe(x.spots.length);
      for (const s of x.spots) expect(s.evidence.every((e) => SOURCE.has(e)) && s.reply.length > 0, s.mark).toBe(true);
    }
  });
  it('gives the same state for a step however it is reached', () => {
    for (const scene of lesson.scenes) {
      const once = scene.segments.map((_, i) => JSON.stringify(resolveState(scene, i)));
      const again = [...scene.segments.keys()].reverse().map((i) => JSON.stringify(resolveState(scene, i))).reverse();
      expect(again).toEqual(once);
    }
  });
  it('backs every sentence, term and answer with a listed source', () => {
    const silent = segments.filter((g) => g.evidence.length === 0).map((g) => g.id);
    expect(silent.sort(), 'only sentences that state no fact may go without a source').toEqual([...NO_FACT[raw.id]!].sort());
    for (const id of [...segments, ...lesson.keyTerms, ...lesson.checks, ...PARTS].flatMap((x) => x.evidence)) expect(SOURCE.has(id), id).toBe(true);
  });
  it('has a still picture for every step and every closing card', () => {
    for (const id of [...segments.map((g) => g.id), ...lesson.summary.map((s) => s.still)]) expect(existsSync(`public/fallback/${id}.webp`), id).toBe(true);
  });
  it('is not called reviewed or published before a named clinician has reviewed it', () => {
    expect(lesson.review.clinical).toBe('REVIEW REQUIRED');
    expect(lesson.publishStatus).toBe('PROTOTYPE');
    for (const bad of [{ publishStatus: 'PUBLISHED' }, { review: { ...raw.review, clinical: 'PASSED' } }]) expect(lessonSchema.safeParse({ ...raw, ...bad }).success).toBe(false);
  });
  it('avoids diagnosis, blame and the "chemical imbalance" explanation', () => {
    const text = JSON.stringify(raw);
    for (const w of ['পাগল', ...HARD]) expect(text).not.toContain(w);
    expect(text).not.toContain('—');
  });
  it('fits subtitles in a readable time, a few words at once', () => {
    for (const g of segments) {
      expect([...g.text].length / (g.end - g.start), g.id).toBeLessThanOrEqual(12.1);
      if (raw.id !== 'panic-attack') expect([...g.text].length, g.id).toBeLessThanOrEqual(110);
    }
  });
});

describe('a voice pack', () => {
  const lesson = lessonSchema.parse(inside), [first, second] = lesson.scenes[0]!.segments;
  const pack: VoicePack = { id: 't', label: '', licence: '', source: '', files: { [first!.id]: { src: 'voice/a.mp3', seconds: 9 } } };
  it('is laid under the lines without touching the words', () => {
    const with_ = applyPack(lesson, pack);
    expect(with_.scenes[0]!.segments[0]).toMatchObject({ text: first!.text, start: 0, end: 9.6 });
    expect(with_.scenes[0]!.segments[0]!.audio).toMatch(/voice\/a\.mp3$/);
    expect(with_.scenes[0]!.segments[1]!.start).toBe(9.6);
    expect(with_.scenes[0]!.segments[1]!.audio).toBe(second!.audio);
    expect(lessonSchema.safeParse(with_).success).toBe(true);
  });
  it('changes nothing when it is empty', () => { expect(applyPack(lesson, { ...pack, files: {} })).toBe(lesson); });
});

describe('a story that is not safe to be found with', () => {
  it('is marked sensitive, says how to hide the page, and names both helplines', () => {
    expect(lessonSchema.parse(control).sensitive).toBe(true);
    const said = control.scenes.flatMap((s) => s.segments.map((g) => g.text)).join(' ');
    for (const w of ['ক্যালেন্ডার', '৯৯৯', '১০৯', '১৬৬৯৯']) expect(said).toContain(w);
    for (const n of said.match(/[০-৯]{3,}/g)!) expect(['৯৯৯', '১০৯', '১৬৬৯৯', '১০০'], n).toContain(n);
  });
  it('leaves no trace on the phone: every place that is kept or cleared asks first', () => {
    const page = readFileSync('src/ui/LessonPage.tsx', 'utf8'), calls = page.split('\n').filter((l) => /keepPlace\(/.test(l));
    expect(calls).toHaveLength(2);
    for (const l of calls) expect(l).toContain('!lesson.sensitive');
    for (const f of ['App', 'CalmPage', 'Interactions']) expect(readFileSync(`src/ui/${f}.tsx`, 'utf8')).not.toMatch(/keepPlace|localStorage/);
  });
  it('never sends her back to be patient, to settle it together, or out of the door', () => {
    const told = control.scenes.flatMap((s) => s.segments.filter((g) => g.id !== 'co-belief-1').map((g) => g.text)).join(' ');
    for (const w of ['ধৈর্য', 'মিটমাট', 'মীমাংসা', 'সহ্য', 'মেনে নিন', 'ঘর ছাড়ুন', 'চলে যান', 'বেরিয়ে যান']) expect(told).not.toContain(w);
  });
});

describe('help and calm', () => {
  it('knows when the listening line is open, in Bangladesh time', () => {
    const at = (h: number) => talkOpen(new Date(Date.UTC(2026, 11, 22, h)));
    expect([at(8), at(9), at(20), at(21)]).toEqual([false, true, true, false]);
  });
  it('shows the right Bangla date', () => {
    expect(banglaDate(new Date(2027, 3, 14))).toMatchObject({ day: 1, month: 'বৈশাখ', year: 1434 });
    expect(banglaDate(new Date(2027, 1, 21))).toMatchObject({ day: 8, month: 'ফাল্গুন', year: 1433 });
    expect(banglaDate(new Date(2027, 3, 13))).toMatchObject({ day: 30, month: 'চৈত্র', year: 1433 });
    expect(banglaDate(new Date(2026, 11, 16))).toMatchObject({ day: 1, month: 'পৌষ', year: 1433 });
  });
  it('names no illness when someone points to where it hurts, and always says when to get help', () => {
    for (const s of body.spots) {
      const text = s.lines.join(' ');
      expect(s.evidence.length && s.evidence.every((e) => SOURCE.has(e)), s.id).toBeTruthy();
      expect(text, s.id).not.toMatch(/প্যানিক|ডিসঅর্ডার|রোগ/);
      expect(text, s.id).toMatch(/৯৯৯|ডাক্তার/);
      expect(s.urgent, s.id).toBe(text.includes('৯৯৯'));
      expect(VIEWS[s.view], s.id).toBeTruthy();
      expect(existsSync(`public/fallback/${s.still}.webp`), s.id).toBe(true);
      expect([inside, tension].find((l) => l.id === ((s as { story?: string }).story ?? 'panic-inside'))!.scenes.some((x) => x.id === s.scene), s.id).toBe(true);
      expect(s.lines.every((l) => l.length <= 90), s.id).toBe(true);
    }
  });
  it('promises no cure anywhere', () => {
    for (const w of HARD) expect(JSON.stringify([calm, emergency, topicList])).not.toContain(w);
  });
});

describe('catalogue', () => {
  it('has unique ids and complete sources', () => {
    for (const list of [PARTS, PATHS, SOURCES, LAYERS] as { id: string }[][]) expect(new Set(list.map((x) => x.id)).size).toBe(list.length);
    for (const s of SOURCES) expect(s.url, s.id).toMatch(/^https:\/\//);
    expect(LAYERS.flatMap((l) => l.parts).sort()).toEqual(PARTS.map((p) => p.id).sort());
  });
  it('opens only lessons that exist, and keeps adult ones apart', () => {
    const open = TOPICS.filter((t) => /PROTOTYPE|PUBLISHED/.test(t.status)).map((t) => t.id);
    for (const id of open) expect(existsSync(`src/content/lessons/${id}.json`), id).toBe(true);
    expect(open.sort()).toEqual(['control-at-home', 'nightmares', 'panic-attack', 'panic-inside', 'sleep-paralysis', 'tension', 'unreality']);
    expect(TOPICS.filter((t) => t.adultOnly)).toHaveLength(2);
  });
  it('contains every anatomy part in all model files', () => {
    for (const tier of ['', '.lite']) for (const asset of ['brain', 'body']) {
      const b = readFileSync(`public/models/${asset}${tier}.glb`);
      const json = JSON.parse(b.subarray(20, 20 + b.readUInt32LE(12)).toString());
      const names = new Set(json.nodes.map((n: { name: string }) => n.name));
      for (const p of PARTS.filter((x) => x.asset === asset)) expect(names.has(p.id), `${asset}${tier} ${p.id}`).toBe(true);
      expect(b.length).toBeLessThan(1_000_000);
    }
  });
});

describe('configuration', () => {
  it('keeps the developer credit in code', () => {
    expect(DEVELOPER).toEqual({ name: 'Sumon', handle: 'masumon', url: 'https://github.com/masumon' });
    expect(Object.isFrozen(DEVELOPER)).toBe(true);
    expect(readFileSync('src/ui/App.tsx', 'utf8')).toContain('DEVELOPER.name');
    expect(readFileSync('src/config/site.config.json', 'utf8')).not.toContain('developer');
  });
  it('dials the official emergency number', () => {
    expect(emergency.emergency.dial).toBe('999');
    for (const h of [emergency.emergency, ...emergency.helplines]) expect(SOURCE.has(h.evidence)).toBe(true);
  });
});
