import * as THREE from 'three';

/** The open part of the picture, in the picture's own measure from -1 to 1, before the view is lifted above the words. */
export interface Room {
  side: number;
  low: number;
  top: number;
}

/**
 * Where to stand so that every spot is inside the open part of the picture, looking the way the shot looks.
 *
 * Once the direction is fixed, a spot is `r` to the right, `u` up and `f` towards the camera from the target, and it is
 * inside when |r - x| <= side * tan * aspect * (d - f), and the same for its height. All of that is linear in the
 * distance `d`, so the shortest distance that has room for every pair is known at once, with nothing to try step by step.
 * The target then moves only as far as it must. `target` is moved in place; the distance is returned.
 */
export function frameMarks(
  target: THREE.Vector3,
  dir: THREE.Vector3,
  marks: THREE.Vector3[],
  fov: number,
  aspect: number,
  room: Room,
  distance: number,
  farthest: number,
): number {
  if (!marks.length) return distance;
  const back = dir.clone().normalize(),
    right = new THREE.Vector3(0, 1, 0).cross(back).normalize(),
    up = back.clone().cross(right);
  const tan = Math.tan(THREE.MathUtils.degToRad(fov / 2)),
    wide = room.side * tan * aspect,
    top = room.top * tan,
    low = room.low * tan;
  const at = marks.map((m) => {
    const v = m.clone().sub(target);
    return { r: v.dot(right), u: v.dot(up), f: v.dot(back) };
  });
  let d = distance;
  for (const a of at) {
    // Nothing to touch may be behind the camera, or right before its glass.
    d = Math.max(d, a.f + 0.25);
    for (const b of at) d = Math.max(d, ((a.r - b.r) / wide + a.f + b.f) / 2, (a.u - b.u + top * a.f - low * b.f) / (top - low));
  }
  d = Math.min(d, farthest);
  const into = (from: number, to: number) => (from > to ? (from + to) / 2 : THREE.MathUtils.clamp(0, from, to));
  const x = into(Math.max(...at.map((a) => a.r - wide * (d - a.f))), Math.min(...at.map((a) => a.r + wide * (d - a.f))));
  const y = into(Math.max(...at.map((a) => a.u - top * (d - a.f))), Math.min(...at.map((a) => a.u - low * (d - a.f))));
  target.addScaledVector(right, x).addScaledVector(up, y);
  return d;
}
