import { spawnSync } from 'node:child_process';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import emergency from '../../src/config/emergency.json';
import { DEVELOPER } from '../../src/config/developer';
import { BODY, LAYERS, PART, PARTS, PATHS, TOPICS, VIEWS, moment } from '../../src/content';
import { MORE, STOPS, stopParts, withLayers } from '../../src/content/bodyLayers';
import { SOURCE, SOURCES } from '../../src/content/sources';
import inside from '../../src/content/lessons/panic-inside.json';
import { lessonSchema } from '../../src/lesson/schema';
import { askState, placesOf, resolveState } from '../../src/lesson/resolve';
import { PLACE_IDS } from '../../src/stage/places/ids';
import { applyPack, type VoicePack } from '../../src/narration/pack';
import topicList from '../../src/content/topics.json';
import body from '../../src/content/body.json';
import calm from '../../src/content/calm.json';
import within from '../../src/content/inside.json';
import type { InsideData } from '../../src/content/inside';
import { framesOf } from '../../src/ui/frames';
import practice from '../../src/content/practice.json';
import { banglaDate, talkOpen } from '../../src/ui/dates';
import { faceOf, FEEL, FOR_ALL, grave, groupsOf, OPEN, SPOTS } from '../../src/ui/pick';

/** Source text with every indented line joined to the one before, so that a search does not depend on where the formatter breaks a line. */
const source = (path: string) => readFileSync(path, 'utf8').replace(/\n[ \t]+/g, ' ');
/** The file each place is made in, read from the list of imports: some files make two. */
const ALIAS = Object.fromEntries(
  [...source('src/stage/places/index.ts').matchAll(/import \{ (.+?) \} from '\.\/(\w+)'/g)].flatMap((m) =>
    m[1]!.split(', ').map((id) => [id, m[2]!]),
  ),
);
/** The camera places of each room, read from its source so that no 3D code runs here. */
const shots = Object.fromEntries(
  PLACE_IDS.map((id) => {
    const text = source(`src/stage/places/${ALIAS[id as string] ?? id}.ts`);
    // The room by night and by day keeps two lists above its code.
    const list = {
      ghor: 'const NIGHT',
      bela: 'const DAY',
      khat: 'const NIGHT',
      khata: 'const DAY',
      brishti: 'const NIGHT',
      sokal: 'const DAY',
    }[id as string];
    // A file that makes two rooms holds two lists: begin at this room's own maker, where it has one.
    const own = text.search(new RegExp(`export const ${id}: PlaceMaker = \\(`)),
      from = list ? text.indexOf(list) : text.indexOf('shots: {', Math.max(own, 0));
    const block = text.slice(from, list ? text.indexOf('\n};', from) : text.indexOf('marks: {', from));
    return [id, new Set([...block.matchAll(/(\w+): \{ target/g)].map((m) => m[1]!))];
  }),
);
/** The spots of each room that can light up or be touched. A room built in a loop has names this cannot see. */
const spots = (place: string) => {
  const text = source(`src/stage/places/${ALIAS[place] ?? place}.ts`);
  return (name: string) => name === 'together' || text.includes(name.replace(/^(hot|thread)-.*/, '$1'));
};
/** The people of each room who stay home on a weak phone, read from its source. */
const extras = (place: string) =>
  [...source(`src/stage/places/${ALIAS[place] ?? place}.ts`).matchAll(/\{ id: '([\w-]+)'[^}]*?extra: true/g)].map((m) => m[1]!);
/** What only the tests and the review file need to know about a story: its people's names, and the lines that state no fact. */
const meta = (id: string) =>
  JSON.parse(readFileSync(`tools/content/${id}.meta.json`, 'utf8')) as { names: Record<string, string>; noFact: string[] };
const LESSONS = readdirSync('src/content/lessons').map(
  (f) => JSON.parse(readFileSync(`src/content/lessons/${f}`, 'utf8')) as typeof inside,
);
const HARD = ['রাসায়নিক ভারসাম্য', 'আপনি রোগী', 'নিশ্চিত প্যানিক', 'সেরে যাবে', 'মানিয়ে নিন'];

it('reads a list of camera places for every room', () => {
  // An empty list would let every view of that room pass unchecked, or fail them all.
  for (const [id, list] of Object.entries(shots)) expect(list.size, id).toBeGreaterThan(0);
});

describe.each(LESSONS)('lesson $id', (raw) => {
  const lesson = lessonSchema.parse(raw);
  const segments = lesson.scenes.flatMap((s) => s.segments);
  const paths = new Set(PATHS.map((p) => p.id));
  const picks = (scene: (typeof lesson.scenes)[number]) => {
    const x = scene.interaction;
    return x?.type === 'touch'
      ? x.spots.map((o) => ({ ...o.cue, stage: { ...o.cue?.stage, touch: x.spots.map((s) => s.mark) } }))
      : x && 'options' in x
        ? x.options.map((o) => ('cue' in o ? o.cue : undefined))
        : [];
  };

  it('uses only parts, views, places and paths that exist, at every step', () => {
    for (const scene of lesson.scenes) {
      const states = [
        ...scene.segments.map((g, i) => [g.id, resolveState(scene, i)] as const),
        ...[undefined, ...picks(scene)].map((c, i) => [`${scene.id} ask ${i}`, askState(scene, c)] as const),
      ];
      for (const [id, s] of states) {
        const known = s.stage ? shots[s.stage.place]!.has(s.view) || s.view in VIEWS : s.view in VIEWS;
        expect(known, `${id} view ${s.view}`).toBe(true);
        for (const p of [...Object.keys(s.parts), ...s.highlight, ...s.labels]) expect(PART.has(p), `${id} part ${p}`).toBe(true);
        for (const m of [...(s.stage?.glow ?? []), ...(s.stage?.touch ?? [])])
          expect(spots(s.stage!.place)(m), `${id} spot ${m}`).toBe(true);
        for (const p of s.paths) expect(paths.has(p), `${id} path ${p}`).toBe(true);
        // A label or highlight on something hidden would explain nothing.
        for (const p of [...s.highlight, ...s.labels]) expect(s.parts[p] ?? 'hidden', `${id} shows ${p}`).not.toBe('hidden');
      }
    }
  });
  it('hands back all that was taken when the last thing is touched, and answers each touch', () => {
    for (const { interaction: x } of lesson.scenes)
      if (x?.type === 'touch') {
        expect(Object.values(x.from).some((v) => v > 0)).toBe(true);
        expect(new Set(x.spots.map((s) => s.mark)).size).toBe(x.spots.length);
        for (const s of x.spots) expect(s.evidence.every((e) => SOURCE.has(e)) && s.reply.length > 0, s.mark).toBe(true);
      }
  });
  it('loads every place it shows, the ones it moves to in the middle of a scene too', () => {
    const loaded = new Set(placesOf(lesson));
    for (const scene of lesson.scenes) {
      const states = [
        ...scene.segments.map((g, i) => [g.id, resolveState(scene, i)] as const),
        ...[undefined, ...picks(scene)].map((c, i) => [`${scene.id} ask ${i}`, askState(scene, c)] as const),
      ];
      for (const [id, s] of states) if (s.stage) expect(loaded.has(s.stage.place), `${id} shows ${s.stage.place}`).toBe(true);
    }
  });
  it('keeps on a weak phone everyone who speaks or lights up', () => {
    // A camera place may share a name with a person and still frame others, so views are not asked about here.
    for (const scene of lesson.scenes)
      scene.segments.forEach((g, i) => {
        const s = resolveState(scene, i);
        if (!s.stage) return;
        const gone = extras(s.stage.place);
        for (const id of [g.who, ...s.stage.glow]) if (id) expect(gone, `${g.id}: ${id} in ${s.stage.place}`).not.toContain(id);
      });
  });
  it('never turns the camera or a light to a fan, water, a rope, a rail or medicine while the mood is very low', () => {
    // AGENTS.md, "Never": the camera goes to a window, a table or a hand instead.
    const RISK = /^(fan|river|water|pond|ghat|well|medicine|pills?|rope|rail|track|bridge|roof|blade|knife)$/;
    const look = (id: string, s: ReturnType<typeof resolveState>) => {
      if (!s.stage || (s.stage.mood ?? 0) < 0.5) return;
      for (const name of [s.view, ...s.stage.glow, ...s.stage.touch])
        expect(RISK.test(name), `${id}: ${name} with mood ${s.stage.mood}`).toBe(false);
    };
    for (const scene of lesson.scenes) {
      scene.segments.forEach((g, i) => look(g.id, resolveState(scene, i)));
      // The question at the end of a scene and each answer to it move the camera too.
      if (scene.interaction) [undefined, ...picks(scene)].forEach((cue, i) => look(`${scene.id}?${i}`, askState(scene, cue)));
    }
  });
  it('gives the same state for a step however it is reached', () => {
    for (const scene of lesson.scenes) {
      const once = scene.segments.map((_, i) => JSON.stringify(resolveState(scene, i)));
      const again = [...scene.segments.keys()]
        .reverse()
        .map((i) => JSON.stringify(resolveState(scene, i)))
        .reverse();
      expect(again).toEqual(once);
    }
  });
  it('backs every sentence, term and answer with a listed source', () => {
    const silent = segments.filter((g) => g.evidence.length === 0).map((g) => g.id);
    expect(silent.sort(), 'only sentences that state no fact may go without a source').toEqual([...meta(raw.id).noFact].sort());
    for (const id of [...segments, ...lesson.keyTerms, ...lesson.checks, ...PARTS].flatMap((x) => x.evidence))
      expect(SOURCE.has(id), id).toBe(true);
  });
  it('has a still picture for every step and every closing card', () => {
    for (const id of [...segments.map((g) => g.id), ...lesson.summary.map((s) => s.still)])
      expect(existsSync(`public/fallback/${id}.webp`), id).toBe(true);
  });
  it('is not called reviewed or published before a named clinician has reviewed it', () => {
    expect(lesson.review.clinical).toBe('REVIEW REQUIRED');
    expect(lesson.publishStatus).toBe('PROTOTYPE');
    for (const bad of [{ publishStatus: 'PUBLISHED' }, { review: { ...raw.review, clinical: 'PASSED' } }])
      expect(lessonSchema.safeParse({ ...raw, ...bad }).success).toBe(false);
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
  const lesson = lessonSchema.parse(inside),
    [first, second] = lesson.scenes[0]!.segments;
  const pack: VoicePack = { id: 't', label: '', licence: '', source: '', files: { [first!.id]: { src: 'voice/a.mp3', seconds: 9 } } };
  it('is laid under the lines without touching the words', () => {
    const with_ = applyPack(lesson, pack);
    expect(with_.scenes[0]!.segments[0]).toMatchObject({ text: first!.text, start: 0, end: 9.6 });
    expect(with_.scenes[0]!.segments[0]!.audio).toMatch(/voice\/a\.mp3$/);
    expect(with_.scenes[0]!.segments[1]!.start).toBe(9.6);
    expect(with_.scenes[0]!.segments[1]!.audio).toBe(second!.audio);
    expect(lessonSchema.safeParse(with_).success).toBe(true);
  });
  it('changes nothing when it is empty', () => {
    expect(applyPack(lesson, { ...pack, files: {} })).toBe(lesson);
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
      expect(
        LESSONS.find((l) => l.id === ((s as { story?: string }).story ?? 'panic-inside'))!.scenes.some((x) => x.id === s.scene),
        s.id,
      ).toBe(true);
      expect(
        s.lines.every((l) => l.length <= 90),
        s.id,
      ).toBe(true);
    }
  });
  it('rests every practice on known sources, and ends each softly', () => {
    for (const s of practice.sets) {
      expect(s.steps.at(-1)!.kind, s.id).toBe('after');
      for (const x of s.steps) {
        expect(
          x.evidence.every((e) => SOURCE.has(e)),
          x.id,
        ).toBe(true);
        if (x.kind === 'squeeze') expect([(x as { hold?: number }).hold, (x as { let?: number }).let], x.id).toEqual([5, 10]);
      }
    }
    expect(practice.evidence.every((e) => SOURCE.has(e))).toBe(true);
  });
  it('gives every place an address from its own page', () => {
    for (const p of emergency.places) expect(p.evidence.length > 0 && p.evidence.every((e) => SOURCE.has(e)), p.name).toBe(true);
  });
  it('promises no cure anywhere', () => {
    for (const w of HARD) expect(JSON.stringify([calm, practice, emergency, topicList])).not.toContain(w);
  });
});

describe('the living body', () => {
  const paths = new Set(PATHS.map((p) => p.id));
  it.each(Object.entries(BODY.moments))('draws the moment %s at every age', (id, m) => {
    expect(m.evidence.length && m.evidence.every((e) => SOURCE.has(e)), 'has sources').toBeTruthy();
    expect(m.simple.length, 'says what is simplified').toBeGreaterThan(10);
    expect(m.labels.length).toBeLessThanOrEqual(3);
    for (const age of BODY.ages) {
      const c = moment(id, age.id);
      expect(c.view in VIEWS, c.view).toBe(true);
      expect(Object.keys(c.parts).sort()).toEqual(PARTS.map((p) => p.id).sort());
      for (const p of [...c.highlight, ...c.labels]) expect(c.parts[p] ?? 'hidden', p).not.toBe('hidden');
      for (const p of c.paths) expect(paths.has(p), p).toBe(true);
      expect(c.physiology.heartRate).toBeGreaterThanOrEqual(40);
      expect(c.physiology.heartRate).toBeLessThanOrEqual(160);
      expect(c.physiology.tension).toBeLessThanOrEqual(1);
    }
  });
  it('gives no messenger a single feeling, and says what each does not do', () => {
    for (const x of BODY.messengers) {
      expect(x.not.length, x.id).toBeGreaterThan(5);
      expect(x.moment in BODY.moments, x.id).toBe(true);
      expect(
        x.evidence.every((e) => SOURCE.has(e)),
        x.id,
      ).toBe(true);
    }
    for (const w of ['পাগল', '—', ...HARD]) expect(JSON.stringify(BODY)).not.toContain(w);
  });
});

describe('what is happening inside', () => {
  const data = within as unknown as InsideData;
  const every = [...data.signs, ...data.journeys];
  it('has one name for each feeling and each way through the body', () => {
    expect(new Set(every.map((x) => x.id)).size).toBe(every.length);
    const places = new Set([...data.groups, ...data.paths].map((g) => g.id));
    for (const x of every) expect(places.has(x.group), `${x.id} ${x.group}`).toBe(true);
    for (const g of data.groups)
      expect(
        data.signs.some((s) => s.group === g.id),
        g.id,
      ).toBe(true);
  });
  it('shows each feeling in a list with a picture of its own', () => {
    const lists = [data.signs, ...data.paths.map((p) => data.journeys.filter((j) => j.group === p.id))];
    for (const list of lists) expect(new Set(list.map((x) => x.pic)).size).toBe(list.length);
    for (const x of every) expect(existsSync(`public/fallback/bs-${x.pic}.webp`), x.id).toBe(true);
  });
  it.each(every.map((x) => [x.id, x] as const))('%s: every step has a picture, a source and few words', (_, x) => {
    for (const s of x.steps) {
      expect(s.moment in BODY.moments, s.moment).toBe(true);
      expect(s.kind in data.kinds, s.kind).toBe(true);
      expect(s.evidence.length && s.evidence.every((e) => SOURCE.has(e)), s.text).toBeTruthy();
      expect(s.text.length, s.text).toBeLessThanOrEqual(90);
    }
    expect(x.known.sure.length && x.known.unsure.length, 'says what is not known').toBeTruthy();
    for (const f of framesOf(x, data)) expect(f.moment in BODY.moments && f.lines.length, f.key).toBeTruthy();
  });
  it.each(data.signs.map((s) => [s.id, s] as const))(
    '%s: a doctor comes before the calming sentence, and the sentence promises nothing',
    (_, s) => {
      expect(s.steps.map((x) => x.kind)).toEqual(['off', 'brain', 'messenger', 'organ', 'feel', 'shows', 'passes', 'now']);
      expect(s.doctor!.evidence.length && s.doctor!.evidence.every((e) => SOURCE.has(e)), 'source for when to see a doctor').toBeTruthy();
      for (const a of s.doctor!.alarms)
        expect(
          data.alarms[a]!.evidence.every((e) => SOURCE.has(e)),
          a,
        ).toBe(true);
      if (s.check) expect(s.doctor!.alarms.filter((a) => a !== 'harm').length, 'something to check first').toBeGreaterThan(0);
      const keys = framesOf(s, data).map((f) => f.key);
      expect(keys.indexOf('doctor')).toBeLessThan(keys.indexOf('say'));
      expect(s.say).not.toMatch(/কিছু হবে না|কোনো সমস্যা হবে না|ভয় নেই|নিরাপদ/);
      expect(s.family!.sees && s.family!.says && s.family!.better).toBeTruthy();
    },
  );
  it('names bodily causes with a source, and links them to feelings that exist', () => {
    for (const c of data.causes) {
      expect(c.evidence.length && c.evidence.every((e) => SOURCE.has(e)), c.id).toBeTruthy();
      for (const s of c.signs)
        expect(
          data.signs.some((x) => x.id === s),
          `${c.id} ${s}`,
        ).toBe(true);
      expect(c.moment in BODY.moments, c.id).toBe(true);
    }
  });
  it('has a picture for every moment where 3D cannot run', () => {
    for (const id of Object.keys(BODY.moments)) expect(existsSync(`public/fallback/${data.stills[id]}.webp`), id).toBe(true);
  });
  it('keeps the hard words out', () => {
    for (const w of ['পাগল', '—', ...HARD]) expect(JSON.stringify(data)).not.toContain(w);
  });
});

describe('catalogue', () => {
  it('gives every scene in the whole app its own name, since pictures and recorded lines are filed by it', () => {
    const seen = new Map<string, string>();
    for (const l of LESSONS)
      for (const { id } of l.scenes) {
        expect(seen.get(id), `${id} is in ${l.id} too`).toBeUndefined();
        seen.set(id, l.id);
      }
  });
  it('has unique ids and complete sources', () => {
    for (const list of [PARTS, PATHS, SOURCES, LAYERS] as { id: string }[][]) expect(new Set(list.map((x) => x.id)).size).toBe(list.length);
    for (const s of SOURCES) expect(s.url, s.id).toMatch(/^https:\/\//);
    expect(LAYERS.flatMap((l) => l.parts).sort()).toEqual(PARTS.map((p) => p.id).sort());
  });
  it('opens the body in five layers whose parts all exist, and never shows skin without cloth', () => {
    const models = ['', '.lite'].map((tier) => {
      const b = readFileSync(`public/models/layers${tier}.glb`);
      return (JSON.parse(b.subarray(20, 20 + b.readUInt32LE(12)).toString()).nodes as { name: string }[]).map((n) => n.name);
    });
    for (const names of models) expect(names).not.toContain('male-organs');
    expect(STOPS).toHaveLength(5);
    for (const s of STOPS) {
      for (const id of [...s.solid, ...s.ghost]) expect(PART.has(id), `${s.id} ${id}`).toBe(true);
      for (const id of s.paths)
        expect(
          PATHS.some((p) => p.id === id),
          id,
        ).toBe(true);
      for (const man of [true, false]) {
        const parts = stopParts(s, man);
        expect(parts.lungi, 'cloth comes with the skin').toBe(parts['skin-whole']);
        if (!man) expect(parts['skin-whole']).toBe('ghost');
      }
    }
    for (const p of PARTS.filter((x) => x.asset === 'layers')) {
      expect(p.info.length > 0 && p.evidence.length > 0 && p.anchors.length > 0, p.id).toBe(true);
      expect(STOPS.some((s) => s.solid.includes(p.id)) || ['tongue', 'salivary-glands'].includes(p.id), `${p.id} is in a layer`).toBe(true);
    }
  });
  it('adds sourced parts to a moment, with at most two kinds of route and the cloth beside the skin', () => {
    for (const [id, m] of Object.entries(MORE)) {
      expect(m.evidence.length && m.evidence.every((e) => SOURCES.some((s) => s.id === e)), id).toBeTruthy();
      const s = withLayers(id, moment(id));
      expect(s.view in VIEWS, s.view).toBe(true);
      for (const p of Object.keys(s.parts)) expect(PART.has(p), p).toBe(true);
      for (const p of s.paths)
        expect(
          PATHS.some((x) => x.id === p),
          p,
        ).toBe(true);
      expect(s.paths.filter((p) => !p.endsWith('-far')).length).toBeLessThanOrEqual(2);
      expect(s.parts['skin-whole'] === undefined || s.parts['skin-whole'] === 'hidden' || s.parts.lungi === s.parts['skin-whole']).toBe(
        true,
      );
    }
  });
  it('opens only lessons that exist, and keeps adult ones apart', () => {
    const open = TOPICS.filter((t) => /PROTOTYPE|PUBLISHED/.test(t.status)).map((t) => t.id);
    expect(open.sort(), 'every story is on the home page, and every open topic has a story').toEqual(LESSONS.map((l) => l.id).sort());
    expect(TOPICS.filter((t) => t.adultOnly)).toHaveLength(2);
  });
  it('contains every anatomy part in all model files', () => {
    for (const tier of ['', '.lite'])
      for (const asset of ['brain', 'body', 'layers']) {
        const b = readFileSync(`public/models/${asset}${tier}.glb`);
        const json = JSON.parse(b.subarray(20, 20 + b.readUInt32LE(12)).toString());
        const names = new Set(json.nodes.map((n: { name: string }) => n.name));
        // A part with a form is drawn in code until a model file holds it.
        for (const p of PARTS.filter((x) => x.asset === asset && !x.form)) expect(names.has(p.id), `${asset}${tier} ${p.id}`).toBe(true);
        expect(b.length).toBeLessThan(1_000_000);
      }
  });
});

describe('choosing a story', () => {
  it('asks for the same places, by the same names, whether the answer is a story or the body', () => {
    expect(SPOTS.map(({ id, name }) => ({ id, name }))).toEqual((within as unknown as InsideData).groups);
  });
  it('says on each card how long the lesson really is, and where in the body', () => {
    for (const t of OPEN) {
      const lesson = JSON.parse(readFileSync(`src/content/lessons/${t.id}.json`, 'utf8')) as { duration: number };
      expect(t.min, t.id).toBe(Math.max(1, Math.round(lesson.duration / 60)));
      if (t.place)
        expect(
          SPOTS.some((p) => p.of.includes(t.place!)),
          t.id,
        ).toBe(true);
    }
  });
  // Stories about getting help are not felt in a part of the body; they have their own door on the first page and among the topics.
  it('has a story behind every place asked, and leaves none unreachable', () => {
    for (const spot of SPOTS)
      expect(
        FEEL.some((t) => spot.of.includes(t.place!)),
        spot.id,
      ).toBe(true);
    for (const [id, i] of SPOTS.flatMap((s) => Object.entries(s.also ?? {})))
      expect(FEEL.find((t) => t.id === id)?.feels?.[i], id).toBeTruthy();
    for (const t of FEEL.filter((t) => t.group !== 'care')) expect(SPOTS.filter((s) => s.of.includes(t.place!)).length, t.id).toBe(1);
  });
  it('has a picture for every group', () => {
    expect(groupsOf(FOR_ALL)).toHaveLength(8);
    for (const g of groupsOf(FOR_ALL)) expect(faceOf(g.id), g.id).toBeTruthy();
  });
  it('puts people before stories when the words are about dying', () => {
    for (const said of ['আমি মরে যেতে চাই', 'বাঁচতে ইচ্ছে করে না', 'আত্মহত্যা', 'সব শেষ করে দেব', 'suicide'])
      expect(grave(said), said).toBe(true);
    for (const said of ['ঘুম আসে না', 'মাথা গরম', 'বাচ্চা কথা শোনে না', '']) expect(grave(said), said).toBe(false);
  });
});

describe('configuration', () => {
  it('keeps the developer credit in code', () => {
    expect(DEVELOPER).toEqual({ name: 'MUMAIN AHMED', handle: 'masumon', url: 'https://github.com/masumon' });
    expect(Object.isFrozen(DEVELOPER)).toBe(true);
    expect(readFileSync('src/ui/Foot.tsx', 'utf8')).toContain('DEVELOPER.name');
    expect(readFileSync('src/ui/App.tsx', 'utf8')).toContain('<Credit />');
    expect(readFileSync('src/config/site.config.json', 'utf8')).not.toContain('developer');
  });
  it('dials the official emergency number', () => {
    expect(emergency.emergency.dial).toBe('999');
    for (const h of [emergency.emergency, ...emergency.helplines]) expect(SOURCE.has(h.evidence)).toBe(true);
  });
});

describe('the language of the pages', () => {
  it('has no mark left without a reason (tools/language.mjs)', () => {
    const r = spawnSync(process.execPath, ['tools/language.mjs', 'pages', 'help', 'topics', 'body', 'inside', 'native'], {
      encoding: 'utf8',
    });
    expect(r.stderr).toBe('');
    expect(r.status, r.stdout).toBe(0);
  });
});
