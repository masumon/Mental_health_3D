import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { BORROWED } from '../../src/stage/young';
import type { Who } from '../../src/stage/places/ids';

/** The reading part of a glb: names of nodes, shapes and the ends of the limbs that `Figure` needs. */
function figure(who: string) {
  const b = readFileSync(`public/models/people/${who}.glb`);
  return JSON.parse(b.subarray(20, 20 + b.readUInt32LE(12)).toString()) as {
    nodes: { name?: string }[];
    meshes: { extras?: { targetNames?: string[] } }[];
    scenes: { extras?: { ends?: Record<string, number[]> } }[];
  };
}
/** Under eighteen, each with the height the stories need, in metres. */
const CHILDREN: Partial<Record<Who, [number, number]>> = {
  chotoroton: [0.85, 1.0],
  pakhi: [1.0, 1.15],
  shanto: [1.05, 1.2],
  tuni: [1.1, 1.25],
  roton: [1.1, 1.25],
  toya: [1.1, 1.25],
  tutul: [1.15, 1.32],
  samir: [1.15, 1.32],
  titli: [1.15, 1.32],
  yusuf: [1.22, 1.38],
  jhumur: [1.3, 1.45],
  jhuma: [1.3, 1.45],
  parul: [1.42, 1.56],
  sajib: [1.45, 1.62],
  moni: [1.45, 1.62],
  meem: [1.5, 1.68],
  shefali: [1.5, 1.68],
  nusrat: [1.5, 1.68],
  jui: [1.5, 1.68],
  raju: [1.55, 1.75],
  arko: [1.55, 1.75],
  shihab: [1.55, 1.75],
  nayeem: [1.55, 1.75],
  labib: [1.55, 1.75],
  himel: [1.55, 1.75],
};

describe('children have bodies of their own', () => {
  it.each(Object.entries(CHILDREN))('%s', (who, [least, most]) => {
    expect(BORROWED[who as Who], 'wears nobody else').toBeUndefined();
    const g = figure(who),
      names = g.nodes.map((n) => n.name),
      ends = g.scenes[0]!.extras?.ends;
    for (const n of ['head', 'eyeL', 'eyeR', 'chest', 'hips', 'handL', 'handR', 'shinL', 'footR', 'skin', 'cloth', 'hair'])
      expect(names).toContain(n);
    for (const e of ['tipL', 'tipR', 'toeL', 'toeR', 'palmL', 'palmR', 'crown']) expect(ends?.[e]).toHaveLength(3);
    expect(ends!.crown![1]).toBeGreaterThan(least);
    expect(ends!.crown![1]).toBeLessThan(most);
    const shapes = g.meshes.flatMap((m) => m.extras?.targetNames ?? []);
    for (const s of ['sit', 'blink', 'wide', 'browInL', 'browInR', 'smileL', 'smileR', 'jaw']) expect(shapes).toContain(s);
  });
  it('everyone who borrows a figure borrows one that is there', () => {
    for (const b of Object.values(BORROWED)) {
      expect(BORROWED[b.from]).toBeUndefined();
      expect(figure(b.from).nodes.length).toBeGreaterThan(20);
    }
  });
});
