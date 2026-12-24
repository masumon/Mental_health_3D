import * as THREE from 'three';
import { Kit, placeMaterial, type PlaceUniforms } from '../kit';

/** A small red radio. What it plays is drawn as rings, and only when a lesson speaks of it; `loud` turns the knob and the rings together. */
export function radio(u: PlaceUniforms, high: boolean) {
  const q = new Kit(high),
    group = new THREE.Group(),
    knob = new THREE.Group(),
    kk = new Kit(high);
  q.soft([0.25, 0.15, 0.07], 0.014, '#b8432f', { at: [0, 0.077, 0] }).soft([0.232, 0.132, 0.012], 0.004, '#efe3c8', {
    at: [0, 0.077, 0.032],
  });
  q.add(new THREE.CylinderGeometry(0.05, 0.05, 0.008, 30).rotateX(Math.PI / 2), '#4a4038', { at: [-0.055, 0.074, 0.038] });
  for (let i = 1; i < 5; i++) q.add(new THREE.TorusGeometry(i * 0.0105, 0.0018, 5, 26), '#cdbd9c', { at: [-0.055, 0.074, 0.0425] });
  q.box([0.09, 0.022, 0.004], '#d6a24a', { at: [0.06, 0.112, 0.039] }).box([0.002, 0.02, 0.006], '#b8432f', { at: [0.074, 0.112, 0.04] });
  q.pipe(
    [
      [-0.1, 0.152, 0],
      [-0.085, 0.19, 0],
      [0.085, 0.19, 0],
      [0.1, 0.152, 0],
    ],
    0.005,
    '#4a4038',
    10,
  )
    .rod([0.112, 0.15, -0.02], [0.2, 0.36, -0.05], 0.0022, '#c9ccc8')
    .ball(0.005, '#c9ccc8', { at: [0.2, 0.36, -0.05] });
  kk.add(new THREE.CylinderGeometry(0.02, 0.022, 0.02, 20).rotateX(Math.PI / 2), '#4a4038').box([0.004, 0.018, 0.004], '#f3ead6', {
    at: [0, 0.009, 0.0105],
  });
  knob.add(new THREE.Mesh(kk.merge(), placeMaterial(u, { roughness: 0.5, grain: 0 })));
  knob.position.set(0.06, 0.055, 0.046);
  const shell = new THREE.Mesh(q.merge(), placeMaterial(u, { roughness: 0.5, grain: 0.03 }));
  shell.castShadow = true;
  const waves = Array.from(
    { length: 5 },
    () =>
      new THREE.Mesh(
        new THREE.TorusGeometry(1, 0.012, 6, 56),
        new THREE.MeshBasicMaterial({ color: '#ffd27a', transparent: true, depthWrite: false, toneMapped: false }),
      ),
  );
  group.add(shell, knob, ...waves);
  return {
    group,
    update(t: number, loud: number, on: boolean) {
      knob.rotation.z = 2.2 - 4.2 * loud;
      const out = 0.14 + 0.86 * loud;
      waves.forEach((w, i) => {
        const p = (t * 0.32 + i / waves.length) % 1,
          m = w.material as THREE.MeshBasicMaterial;
        w.visible = on;
        w.position.set(-0.055, 0.074, 0.05 + p * 0.2 * out);
        w.scale.setScalar(0.045 + p * 0.3 * out);
        m.opacity = Math.sin(p * Math.PI) * (0.12 + 0.6 * out);
      });
    },
  };
}
