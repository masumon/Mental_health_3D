import { readdirSync, readFileSync } from 'node:fs';
import * as THREE from 'three';
import { beforeAll, describe, expect, it, vi } from 'vitest';

/**
 * Who sits, stands and lies where, measured on the real places. A pose made for the floor puts a person who has a bed or a
 * bench under them through it, and a close view then shows a wall where the face should be. Two people never share one spot.
 */
const pen: object = new Proxy(
  {},
  {
    get: (_, k) =>
      k === 'measureText'
        ? () => ({ width: 10 })
        : k === 'getImageData' || k === 'createImageData'
          ? (_a: number, _b: number, w = 1, h = 1) => ({ data: new Uint8ClampedArray(4 * Math.max(1, w * h)), width: w, height: h })
          : String(k).startsWith('create')
            ? () => ({ addColorStop: () => undefined })
            : () => undefined,
    set: () => true,
  },
);
const KNOWN = new Set<string>();
/** Stands at the edge of the bed, beside it: the straight line down from the head meets the hem of the sheet. */
const BESIDE = new Set(['kone aunt']);
/** The child holds on to the mother at the school gate, and stays against her while the teacher talks. */
const TOGETHER = new Set(['iskul hero+ma']);

const floor: string[] = [],
  through: string[] = [],
  shared: string[] = [];

beforeAll(async () => {
  vi.stubGlobal('window', globalThis);
  vi.stubGlobal('document', {
    createElement: () => ({ width: 1, height: 1, style: {}, getContext: () => pen }),
    fonts: { load: async () => [], ready: Promise.resolve() },
  });
  const { PLACES } = await import('../../src/stage/places'),
    { placeUniforms } = await import('../../src/stage/kit'),
    { POSES, isLying } = await import('../../src/stage/poses');
  const { lessonSchema } = await import('../../src/lesson/schema'),
    { askState, resolveState } = await import('../../src/lesson/resolve');
  type Room = ReturnType<(typeof PLACES)[keyof typeof PLACES]>;
  const rooms = new Map<string, Room>(),
    seats = new Map<string, number>(),
    ray = new THREE.Raycaster();
  ray.camera = new THREE.PerspectiveCamera();
  ray.far = 0.7;
  const down = new THREE.Vector3(0, -1, 0);

  for (const file of readdirSync('src/content/lessons')) {
    const lesson = lessonSchema.parse(JSON.parse(readFileSync(`src/content/lessons/${file}`, 'utf8')));
    for (const scene of lesson.scenes) {
      const ask = scene.interaction,
        cues = !ask ? [] : [undefined, ...('spots' in ask ? ask.spots : 'options' in ask ? ask.options : []).map((o) => o.cue)];
      const states = [
        ...scene.segments.map((g, i) => [g.id, resolveState(scene, i)] as const),
        ...cues.map((c, i) => [`${scene.id}?${i}`, askState(scene, c)] as const),
      ];
      for (const [id, state] of states) {
        const s = state.stage;
        if (!s) continue;
        let room = rooms.get(s.place);
        if (!room) rooms.set(s.place, (room = PLACES[s.place as keyof typeof PLACES]({ high: true, u: placeUniforms() })));
        const parts = lesson.casting?.[s.place] ?? {},
          here = room.cast.filter((c) => parts[c.id] !== null && !s.away.includes(c.id));
        for (const c of here) {
          const pose = (s.poses[c.id] ?? c.pose) as keyof typeof POSES;
          if (isLying(pose)) continue;
          const key = `${s.place} ${c.id}`;
          if (!seats.has(key)) {
            room.update(1.3, 0.016, true, s.stretch, s, true);
            room.group.updateMatrixWorld(true);
            ray.set(new THREE.Vector3(c.at[0], c.at[1] + 0.62, c.at[2]), down);
            const hit = ray.intersectObject(room.group, true).find((q) => q.object.visible && (q.object as THREE.Mesh).isMesh);
            seats.set(key, hit ? hit.point.y - c.at[1] : 0);
          }
          const seat = seats.get(key)!,
            hip = POSES[pose].hip[1];
          if (hip < 0.2 && seat > 0.12 && !KNOWN.has(`${id} ${c.id}`)) floor.push(`${id} ${key} ${pose}`);
          if (hip > 0.6 && seat > 0.15 && !c.extra && !BESIDE.has(key)) through.push(`${id} ${key} ${pose}`);
        }
        here.forEach((a, i) =>
          here.slice(i + 1).forEach((b) => {
            if (
              !TOGETHER.has(`${s.place} ${a.id}+${b.id}`) &&
              Math.hypot(a.at[0] - b.at[0], a.at[2] - b.at[2]) < 0.35 &&
              Math.abs(a.at[1] - b.at[1]) < 0.3
            )
              shared.push(`${id} ${s.place} ${a.id}+${b.id}`);
          }),
        );
      }
    }
  }
}, 120_000);

describe('people and their places', () => {
  it('gives nobody on a bed, a bench or a stool a pose made for the floor', () => expect(floor).toEqual([]));
  it('stands nobody through a seat', () => expect(through).toEqual([]));
  it('puts no two people on one spot', () => expect(shared).toEqual([]));
});
