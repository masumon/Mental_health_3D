import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import type * as Three from 'three';
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js';
import { GLTFLoader, type GLTF } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { beforeAll, describe, expect, it, vi } from 'vitest';

/** Every point, turn and matrix made since the count was last put to zero, copies included. */
const made = vi.hoisted(() => ({ n: 0 }));
vi.mock('three', async (real) => {
  const T = await real<typeof Three>();
  return {
    ...T,
    Vector3: class extends T.Vector3 {
      constructor(x?: number, y?: number, z?: number) {
        super(x, y, z);
        made.n++;
      }
    },
    Quaternion: class extends T.Quaternion {
      constructor(x?: number, y?: number, z?: number, w?: number) {
        super(x, y, z, w);
        made.n++;
      }
    },
    Euler: class extends T.Euler {
      constructor(x?: number, y?: number, z?: number, o?: Three.EulerOrder) {
        super(x, y, z, o);
        made.n++;
      }
    },
  };
});

const { Mesh, Texture } = await import('three');
const { Figure } = await import('../../src/stage/Figure');
const { UNITS } = await import('../../src/stage/face');
const { POSE_IDS } = await import('../../src/stage/poses');
type Person = InstanceType<typeof Figure>;

const load = async (who: string): Promise<GLTF> => {
  const b = readFileSync(join(import.meta.dirname, `../../public/models/people/${who}.glb`));
  return new GLTFLoader()
    .setMeshoptDecoder(MeshoptDecoder)
    .parseAsync(b.buffer.slice(b.byteOffset, b.byteOffset + b.byteLength) as ArrayBuffer, '');
};
const blank = { face: new Texture(), eye: new Texture() },
  still = { breath: 0, tremor: 0, time: 3, still: true };
let rakib: GLTF, tanvir: GLTF;
beforeAll(async () => {
  (globalThis as { self?: unknown }).self ??= globalThis;
  [rakib, tanvir] = await Promise.all([load('rakib'), load('tanvir')]);
});
const skin = (f: Person) => {
  let m: Three.Mesh | undefined;
  f.root.traverse((o) => {
    const x = o as Three.Mesh;
    if (x instanceof Mesh && x.morphTargetDictionary?.blink !== undefined && !m) m = x;
  });
  return m!;
};
/** What the face of this person does now, by the name of each movement. */
const reads = (f: Person) => {
  const m = skin(f);
  return Object.fromEntries(Object.entries(m.morphTargetDictionary!).map(([k, i]) => [k, m.morphTargetInfluences![i]!]));
};
const MOUTH = ['down', 'press', 'spread', 'part', 'jaw', 'smileL', 'smileR'];

describe('a person on the stage', () => {
  it('makes nothing new while moving', () => {
    const people = [new Figure(rakib, {}, 1, true, 'sit', blank), new Figure(tanvir, {}, 2, true, 'stand', blank)];
    const run = () => {
      for (let i = 0; i < 60; i++)
        for (const f of people) f.update(1 / 60, { breath: Math.sin(i / 9), tremor: 0.4, time: i / 60, still: false });
    };
    run();
    made.n = 0;
    for (const id of ['storm', 'stroll', 'tired'] as const) {
      for (const f of people) f.setPose(id, false);
      run();
    }
    expect(made.n).toBe(0);
  });

  it('is drawn as finely as their own size asks, whoever else has the same model', async () => {
    const near = new Figure(rakib, {}, 1, true, 'sit', blank),
      far = new Figure(rakib, {}, 2, true, 'sit', blank);
    await near.lighten();
    await far.lighten();
    near.detail(2000);
    far.detail(60);
    const count = (f: Person) => skin(f).geometry.index!.count;
    expect(count(far)).toBeLessThan(count(near) / 2);
    // The points themselves stay shared, and the face does not.
    expect(skin(near).geometry.attributes.position).toBe(skin(far).geometry.attributes.position);
    near.setPose('storm', true);
    near.update(0, still);
    far.update(0, still);
    expect(reads(near).wide).toBeGreaterThan(0.5);
    expect(reads(far).wide).toBeLessThan(0.05);
  });
});

describe('a face that feels', () => {
  const at = (id: (typeof POSE_IDS)[number]) => {
    const f = new Figure(rakib, {}, 1, true, id, blank);
    f.setPose(id, true);
    f.update(0, still);
    return reads(f);
  };

  it('has every single movement in the model', () => {
    expect(Object.keys(reads(new Figure(rakib, {}, 1, true, 'sit', blank))).sort()).toEqual([...UNITS].sort());
  });

  it('tells fear, tiredness and shame apart', () => {
    const fear = at('storm'),
      tired = at('tired'),
      shame = at('ashamed'),
      rest = at('sit');
    expect(fear.wide).toBeGreaterThan(0.8);
    expect(fear.blink).toBeLessThan(0.1);
    expect(fear.part).toBeGreaterThan(0.4);
    expect(tired.blink).toBeGreaterThan(0.25);
    expect(tired.press).toBeLessThan(0.05);
    expect(tired.smileL! + tired.smileR!).toBeLessThan(0.01);
    expect(shame.press).toBeGreaterThan(0.5);
    expect(shame.part).toBeLessThan(0.05);
    expect(shame.wide).toBeLessThan(0.05);
    expect(rest.smileL).toBeGreaterThan(0.1);
    expect(rest.browInL).toBeLessThan(0.05);
  });

  it('is never the same on both sides, and never far apart', () => {
    const f = at('storm');
    for (const [l, r] of [
      [f.browInL!, f.browInR!],
      [f.browDownL!, f.browDownR!],
    ] as const) {
      expect(Math.abs(l - r)).toBeGreaterThan(0.015);
      expect(Math.abs(l - r)).toBeLessThan(0.1);
    }
  });

  it('keeps the lips still while someone else speaks, and moves them in its own words', () => {
    const f = new Figure(rakib, {}, 1, true, 'storm', blank),
      seen = (talk: boolean) => {
        f.talk = talk;
        const all: number[][] = [];
        for (let i = 0; i < 240; i++) {
          f.update(1 / 30, { breath: Math.sin(i / 5), tremor: 0.6, time: i / 30, still: false });
          const r = reads(f);
          all.push(MOUTH.map((k) => r[k]!));
        }
        return Math.max(...MOUTH.map((_, k) => Math.max(...all.map((x) => x[k]!)) - Math.min(...all.map((x) => x[k]!))));
      };
    expect(seen(false)).toBeLessThan(1e-6);
    f.setPose('sit', true);
    expect(seen(true)).toBeGreaterThan(0.2);
  });

  it('starts after the body, and one side before the other', () => {
    const f = new Figure(rakib, {}, 1, true, 'sit', blank),
      move = (s: number) => {
        for (let i = 0; i < Math.round(s * 100); i++) f.update(0.01, still);
        return reads(f);
      };
    f.setPose('ashamed', false);
    expect(move(0.3).browInL).toBeLessThan(0.01);
    const early = move(0.08);
    expect(Math.abs(early.browInL! - early.browInR!)).toBeGreaterThan(0.05);
    expect(move(1.5).browInL).toBeGreaterThan(0.55);
  });

  it('gives other characters the 18 feeling units too', () => {
    const own = new Figure(tanvir, {}, 2, true, 'storm', blank);
    own.setPose('storm', true);
    own.update(0, still);
    const m = reads(own);
    expect(m.wide).toBeGreaterThan(0.8);
    expect(m.browInL).toBeGreaterThan(0.8);
  });
});
