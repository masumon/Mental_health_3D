import * as THREE from 'three';
import { describe, expect, it } from 'vitest';
import { frameMarks } from '../../src/engine/frameMarks';

const v = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);
/** The room with the bed in it: cloth on a stand, the notebook, the plate, the ball. */
const kapor = v(-1.39, 0.77, 1.28),
  diary = v(1.04, 0.54, -0.02),
  plate = v(-0.7, 0.61, 0.66),
  ball = v(1.26, 0.12, 1.04);
const PHONE = 390 / 844,
  words = 346 / 844,
  room = { side: 0.86, low: -0.92 + words, top: 0.9 - words };

function seen(target: THREE.Vector3, dir: THREE.Vector3, d: number, fov: number, marks: THREE.Vector3[]) {
  const cam = new THREE.PerspectiveCamera(fov, PHONE, 0.02, 60);
  cam.position.copy(dir).setLength(d).add(target);
  cam.lookAt(target);
  cam.updateMatrixWorld();
  return marks.map((m) => m.clone().project(cam));
}
const inside = (p: THREE.Vector3) => p.z < 1 && Math.abs(p.x) <= room.side + 1e-6 && p.y >= room.low - 1e-6 && p.y <= room.top + 1e-6;

describe('things to touch on a phone', () => {
  it.each([
    ['the whole room', v(-0.11, 0.66, 0.64), v(0.12, 0.42, 1), 74, 4.02, [kapor, diary, plate, ball]],
    ['close to the cloth', v(-1.43, 0.79, 1.28), v(0.9, 0.18, 0.5), 74, 1.1, [diary, plate, ball]],
    ['over the notebook', v(1.04, 0.5, -0.02), v(-0.12, 0.85, 1), 70, 0.7, [plate, ball]],
    ['a thing behind the camera', v(0, 0.5, -1), v(0, 0, 1), 60, 0.8, [ball, diary]],
  ])('%s: each one is in the open part', (_, target, dir, fov, near, marks) => {
    const t = target.clone(),
      d = frameMarks(t, dir, marks, fov, PHONE, room, near, 9);
    expect(d).toBeGreaterThanOrEqual(near);
    expect(d).toBeLessThan(9);
    for (const p of seen(t, dir, d, fov, marks)) expect(inside(p)).toBe(true);
  });
  it('leaves a shot alone that shows everything', () => {
    const t = plate.clone().add(v(0, 0.1, 0));
    expect(frameMarks(t, v(0, 0, 1), [plate], 40, PHONE, room, 3, 9)).toBe(3);
    expect(t.distanceTo(plate.clone().add(v(0, 0.1, 0)))).toBeLessThan(1e-9);
  });
  it('steps back no further than it may', () => {
    expect(frameMarks(v(0, 0, 0), v(0, 0, 1), [v(-20, 0, 0), v(20, 0, 0)], 60, PHONE, room, 2, 9)).toBe(9);
  });
});
