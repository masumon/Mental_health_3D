import { existsSync, readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import emergency from '../../src/config/emergency.json';
import { DEVELOPER } from '../../src/config/developer';
import { LAYERS, PART, PARTS, PATHS, SOURCE, SOURCES, TOPICS, VIEWS } from '../../src/content';
import raw from '../../src/content/lessons/panic-attack.json';
import { lessonSchema } from '../../src/lesson/schema';
import { resolveState } from '../../src/lesson/resolve';

const lesson = lessonSchema.parse(raw);
const segments = lesson.scenes.flatMap((s) => s.segments);
const paths = new Set(PATHS.map((p) => p.id));

describe('lesson content', () => {
  it('uses only parts, views and paths that exist, at every step', () => {
    for (const scene of lesson.scenes) scene.segments.forEach((g, i) => {
      const s = resolveState(scene, i);
      expect(VIEWS[s.view], `${g.id} view ${s.view}`).toBeDefined();
      for (const id of [...Object.keys(s.parts), ...s.highlight, ...s.labels]) expect(PART.has(id), `${g.id} part ${id}`).toBe(true);
      for (const id of s.paths) expect(paths.has(id), `${g.id} path ${id}`).toBe(true);
      // A label or highlight on something hidden would explain nothing.
      for (const id of [...s.highlight, ...s.labels]) expect(s.parts[id] ?? 'hidden', `${g.id} shows ${id}`).not.toBe('hidden');
    });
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
    expect(silent, 'only sentences that state no fact may go without a source').toEqual(NO_FACT);
    for (const id of [...segments, ...lesson.keyTerms, ...lesson.checks, ...PARTS].flatMap((x) => x.evidence)) expect(SOURCE.has(id), id).toBe(true);
  });
  it('has a still picture for every step', () => {
    for (const g of segments) expect(existsSync(`public/fallback/${g.id}.webp`), g.id).toBe(true);
  });
  it('is not called reviewed or published before a named clinician has reviewed it', () => {
    expect(lesson.review.clinical).toBe('REVIEW REQUIRED');
    expect(lesson.publishStatus).toBe('PROTOTYPE');
    for (const bad of [{ publishStatus: 'PUBLISHED' }, { review: { ...raw.review, clinical: 'PASSED' } }]) expect(lessonSchema.safeParse({ ...raw, ...bad }).success).toBe(false);
  });
  it('avoids diagnosis, blame and the "chemical imbalance" explanation', () => {
    const text = JSON.stringify(raw);
    for (const w of ['পাগল', 'রাসায়নিক ভারসাম্য', 'আপনি রোগী', 'নিশ্চিত প্যানিক', 'সেরে যাবে']) expect(text).not.toContain(w);
    expect(text).not.toContain('—');
  });
  it('fits subtitles in a readable time', () => {
    for (const g of segments) expect([...g.text].length / (g.end - g.start), g.id).toBeLessThanOrEqual(12.1);
  });
});

/** Sentences that only guide the learner through the app. */
const NO_FACT = ['what-5'];

describe('catalogue', () => {
  it('has unique ids and complete sources', () => {
    for (const list of [PARTS, PATHS, SOURCES, LAYERS] as { id: string }[][]) expect(new Set(list.map((x) => x.id)).size).toBe(list.length);
    for (const s of SOURCES) expect(s.url, s.id).toMatch(/^https:\/\//);
    expect(LAYERS.flatMap((l) => l.parts).sort()).toEqual(PARTS.map((p) => p.id).sort());
  });
  it('opens only lessons that exist', () => {
    const open = JSON.stringify(TOPICS).match(/PROTOTYPE|PUBLISHED/g) ?? [];
    expect(open).toHaveLength(1);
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
