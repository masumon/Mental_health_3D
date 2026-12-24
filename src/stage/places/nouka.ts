import * as THREE from 'three';
import { Kit, PLACE_TONE, crown, grass, hut, mix, palm, placeMaterial, seeded, smooth, tree, type P3, type PlaceUniforms } from '../kit';
import { sky } from './outside';
import type { PlaceMaker } from './types';

/** The boat: how far it reaches behind and before the first person, its half width, its edge, and where the water stands against it. */
const STERN = -2.15,
  BOW = 1.6,
  HALF = 0.52,
  EDGE = 0.36,
  WATER = -0.07,
  BENCH = 0.42,
  BACK = -0.98;
/** Where a hand of a thirteen or fourteen year old holds the oar: near its top, and lower down. Right side first, then left. */
const TOP: P3 = [-0.07, 0.93, 0.25],
  LOW: P3 = [-0.31, 0.63, 0.29],
  OAR = 1.52;
/** Other small boats on the same water: where they are and how large. */
const OTHERS: [number, number, number][] = [
  [-3.4, 5.6, 0.2],
  [2.9, 7.4, -0.3],
  [-5.2, 10.5, 0.4],
  [5.4, 11.5, -0.1],
  [-1.2, 14.5, 0.1],
  [2.2, -6.4, 0.25],
  [-3.2, -8.4, -0.35],
];

/** How high the water stands at one spot: three slow waves. The same sum is in the shader, so that the other boats ride on it. */
const swell = (x: number, z: number, t: number) =>
  0.5 * Math.sin(z * 1.1 + t * 0.9) + 0.32 * Math.sin(x * 0.9 - z * 0.6 + t * 1.15) + 0.18 * Math.sin(x * 1.9 + z * 1.4 - t * 1.4);

/** The river, waves and all. Close to the boat they are lower, and none comes inside it. */
function water(u: PlaceUniforms, high: boolean) {
  const n = high ? 84 : 52,
    g = new THREE.PlaneGeometry(2, 2, n, n).rotateX(-Math.PI / 2),
    p = g.attributes.position!;
  // Fine squares near the boat, large ones far away.
  for (let i = 0; i < p.count; i++) {
    const f = (v: number) => Math.sign(v) * (6 * Math.abs(v) + 84 * Math.pow(Math.abs(v), 4));
    p.setXYZ(i, f(p.getX(i)), 0, f(p.getZ(i)));
  }
  const m = new THREE.ShaderMaterial({
    uniforms: {
      ...u,
      uT: { value: 0 },
      uHigh: { value: 0 },
      uNear: { value: new THREE.Color('#5d8f84') },
      uFar: { value: new THREE.Color('#b8cfc4') },
      uSky: { value: new THREE.Color('#e9eee0') },
      uLit: { value: new THREE.Color('#ffe6b0') },
    },
    vertexShader: `uniform float uT, uHigh; varying vec3 vP; varying float vH, vD;
      float sw(vec2 q){ return .5*sin(q.y*1.1+uT*.9) + .32*sin(q.x*.9-q.y*.6+uT*1.15) + .18*sin(q.x*1.9+q.y*1.4-uT*1.4); }
      void main(){
        vec3 q = position; float r = length(q.xz * vec2(1., .55)), near = mix(.3, 1., smoothstep(.6, 2.2, r)), far = smoothstep(34., 9., r);
        vH = sw(q.xz); q.y += vH * uHigh * near * far;
        vP = q; vec4 e = modelViewMatrix * vec4(q, 1.); vD = -e.z; gl_Position = projectionMatrix * e;
      }`,
    fragmentShader: `uniform vec3 uNear, uFar, uSky, uLit, uGrey; uniform float uT, uHigh, uDim, uMood, uPale; varying vec3 vP; varying float vH, vD;
      float h(vec2 p){ return fract(sin(dot(p, vec2(41.3, 289.1))) * 43758.5); }
      float n(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f); return mix(mix(h(i), h(i+vec2(1,0)), f.x), mix(h(i+vec2(0,1)), h(i+vec2(1,1)), f.x), f.y); }
      void main(){
        float t = (vP.z - ${((STERN + BOW) / 2).toFixed(3)}) / ${((BOW - STERN) / 2).toFixed(3)};
        if (abs(t) < 1. && abs(vP.x) < ${(HALF * 0.93).toFixed(3)} * cos(t * 1.476)) discard;
        float fine = smoothstep(22., 3., vD), rip = n(vP.xz * vec2(3.2, 5.) + vec2(uT*.3, uT*.42)) * .6 + n(vP.xz * 9. - vec2(uT*.5, uT*.2)) * .4;
        vec3 c = mix(uNear, uFar, smoothstep(5., 40., vD));
        c = mix(c, uSky, clamp(.26 + .3 * vH * min(1., uHigh * 5.) + fine * .34 * (rip - .5), 0., .75));
        c = mix(c, uNear * .82, smoothstep(.1, -.9, vH) * min(1., uHigh * 5.) * .5);
        // Light on the tops, and a little foam when it is rough.
        c += uLit * fine * smoothstep(.74, .9, rip) * .32;
        c = mix(c, vec3(.96, .97, .93), smoothstep(.52, .85, vH) * smoothstep(.08, .2, uHigh) * smoothstep(.35, .75, rip) * smoothstep(26., 6., vD) * .7);
        gl_FragColor = vec4(c, 1.);
        ${PLACE_TONE}
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
  });
  const mesh = new THREE.Mesh(g, m);
  mesh.position.y = WATER;
  mesh.frustumCulled = false;
  return mesh;
}

/** A small country boat along z, open, its two ends lifted. */
function hull(k: Kit, z0: number, z1: number, half: number, edge: number, a: string, b: string, at: P3 = [0, 0, 0], turn = 0) {
  const b_ = new Kit(true),
    mid = (z0 + z1) / 2,
    len = (z1 - z0) / 2;
  const skin = (out: number, flip: boolean) => {
    const rows: P3[][] = [];
    for (let i = 0; i <= 22; i++) {
      const t = i / 11 - 1,
        w = half * Math.cos(t * 1.476) * out + 0.004,
        up = 0.42 * Math.pow(Math.abs(t), 3.4),
        row = Array.from({ length: 11 }, (_, j) => {
          const c = (j / 10 - 0.5) * Math.PI;
          return [
            w * Math.sin(c),
            up + edge - (edge + 0.24) * out * Math.cos(c) * (1 - 0.5 * Math.pow(Math.abs(t), 3)),
            mid + t * len,
          ] as P3;
        });
      rows.push(flip ? row.reverse() : row);
    }
    return rows;
  };
  const wood = (p: THREE.Vector3) => mix(a, b, 0.5 + 0.5 * Math.sin(p.y * 46 + Math.sin(p.z * 3) * 1.5));
  b_.of('wood')
    .sheet(skin(1, false), wood)
    .sheet(skin(0.93, true), (p) => mix(b, a, 0.5 + 0.4 * Math.sin(p.y * 40)));
  for (const s of [-1, 1])
    b_.pipe(
      Array.from({ length: 23 }, (_, i) => {
        const t = i / 11 - 1;
        return [s * (half * Math.cos(t * 1.476) + 0.002), 0.42 * Math.pow(Math.abs(t), 3.4) + edge, mid + t * len] as P3;
      }),
      0.017,
      b,
      40,
    );
  k.add(b_.merge(), null, { at, turn: [0, turn, 0] });
}

/**
 * What it feels like to be fourteen: a small boat on a wide, shallow green river, with one oar too few. The boat and the people stay where they
 * are and the world tips around them, higher the more `stretch` asks for. The oars lie in the boat until somebody takes one (`row`, `rowLeft`).
 * `sobai` in `glow` lets other small boats come out of the haze: everybody of that age is on the same water.
 */
export const nouka: PlaceMaker = ({ high, u }) => {
  const group = new THREE.Group(),
    world = new THREE.Group(),
    r = seeded(41);
  group.add(world);
  const dome = sky(u, { top: '#79a9c4', low: '#e8ecd9', glow: '#ffdf9f', sun: new THREE.Vector3(-0.55, 0.3, 1), cloud: 0.6 }),
    river = water(u, high);
  world.add(dome, river);
  const flow = (river.material as THREE.ShaderMaterial).uniforms;

  // Both banks are near and green: a slope of mud and grass, trees, a few roofs, reeds that stand in the water.
  const land = new Kit(high),
    far = new Kit(high),
    detail = high ? 1 : 0.55;
  for (const s of [-1, 1]) {
    const rows: P3[][] = [];
    for (let i = 0; i <= 30; i++) {
      const z = -48 + i * 3.4,
        w = 9.2 + 1.3 * Math.sin(z * 0.16 + s) + 0.5 * Math.sin(z * 0.41);
      const row = Array.from({ length: 7 }, (_, j) => {
        const q = j / 6;
        return [s * (w + q * q * 34), WATER - 0.12 + 0.75 * smooth(0, 0.35, q) + 0.5 * q, z] as P3;
      });
      rows.push(s < 0 ? row : row.reverse());
    }
    land
      .of('earth')
      .sheet(rows, (p) =>
        p.y < 0.12
          ? mix('#8a7352', '#a48c63', smooth(-0.2, 0.12, p.y))
          : mix('#7f9c4a', '#a9b765', 0.5 + 0.5 * Math.sin(p.x * 0.7 + p.z * 0.5)),
      );
    for (let i = 0; i < 17 * detail; i++) {
      const z = -34 + r() * 82,
        x = s * (13 + r() ** 1.4 * 17);
      if (r() < 0.35) palm(far, [x, 0.6, z], 4.8 + r() * 3, r);
      else tree(far, [x, 0.6, z], 3 + r() * 2.6, r);
    }
    for (let i = 0; i < 4; i++)
      hut(far, [s * (14.5 + r() * 5), 0.72, -16 + i * 15 + r() * 6], r() * 360, r() < 0.5 ? '#a9b0ae' : '#b0705a', r);
    for (let i = 0; i < 46 * detail; i++) {
      const z = -14 + r() * 40;
      grass(land, [s * (8.6 + r() * 1.4 + 1.1 * Math.sin(z * 0.16 + s)), WATER - 0.02, z], 0.5 + r() * 0.5, r, '#6c8f45', '#a9b765', 6);
    }
  }
  // Water lilies near the bank, and a bamboo landing with two steps: the shore is in sight all the time.
  for (let i = 0; i < 15; i++) {
    const s = r() < 0.5 ? -1 : 1,
      x = s * (4.4 + r() * 3),
      z = 1 + r() * 12;
    land.of('leaf').add(new THREE.CircleGeometry(0.17 + r() * 0.1, 14, 0.3, 5.7).rotateX(-Math.PI / 2), i % 3 ? '#5f8f55' : '#7aa55c', {
      at: [x, WATER + 0.02, z],
    });
    if (i % 3 === 0) crown(land, [x + 0.1, WATER + 0.12, z], [0.09, 0.08, 0.09], 7, 0.09, r, '#f1a9c0', '#ffe9ee', 1.3);
  }
  land.of('wood').box([1.9, 0.05, 1.0], '#a98a58', { at: [8.3, 0.24, 7.4] });
  for (const x of [7.5, 8.3, 9.1]) for (const z of [7.0, 7.8]) land.rod([x, -0.4, z], [x, 0.62, z], 0.035, '#b79a63');
  const banks = new THREE.Mesh(land.merge(), placeMaterial(u, { grain: 0.1, side: THREE.DoubleSide })),
    trees = new THREE.Mesh(far.merge(), placeMaterial(u, { roughness: 1, grain: 0.1, side: THREE.DoubleSide }));
  for (const m of [banks, trees]) {
    m.frustumCulled = false;
    world.add(m);
  }

  // Other boats with somebody small in each. They are there from the start; one only does not see them.
  const crew = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.9, transparent: true, opacity: 0 });
  const others = OTHERS.slice(0, high ? 7 : 5).map(([x, z, a], i) => {
    const k = new Kit(high),
      shirt = ['#f2efe2', '#a9c8ef', '#f0c778', '#e79a8a', '#b7dcb8', '#f2efe2', '#c9b6e2'][i]!,
      girl = i % 2 === 1;
    hull(k, -1.3, 1.2, 0.36, 0.26, '#6b4a34', '#8a6647');
    k.turned(
      [
        [0, 0.24],
        [0.15, 0.25],
        [girl ? 0.17 : 0.14, 0.4],
        [0.13, 0.62],
        [0.15, 0.76],
        [0.06, 0.82],
        [0, 0.83],
      ],
      shirt,
      {},
      14,
    )
      .ball(0.098, '#a8765a', { at: [0, 0.93, 0] })
      .ball(0.106, '#241c1a', { at: [0, 0.955, -0.02], scale: [1, 0.92, 1] });
    if (girl) k.rod([0, 0.9, -0.09], [0, 0.6, -0.13], 0.024, '#241c1a');
    k.rod([-0.02, 0.62, 0.2], [-0.74, -0.2, 0.3], 0.016, '#b79a63');
    const m = new THREE.Mesh(k.merge(), crew);
    m.position.set(x, WATER, z);
    m.rotation.y = a;
    m.frustumCulled = false;
    world.add(m);
    return m;
  });

  // The boat itself: ribs, two benches, floor boards, a bundle of books, a water pot; a line of white paint along the edge.
  const k = new Kit(high);
  hull(k, STERN, BOW, HALF, EDGE, '#5a3d2b', '#80583c');
  k.of('wood');
  for (const z of [-0.06, BACK - 0.06])
    k.soft(
      [HALF * 1.86 * Math.cos(((z + 0.275) / 1.875) * 1.476), 0.035, 0.26],
      0.01,
      (p) => mix('#9a7350', '#b98f66', 0.5 + 0.5 * Math.sin(p.x * 40)),
      { at: [0, BENCH - 0.018, z] },
    );
  for (let i = 0; i < 9; i++) {
    const z = -1.45 + i * 0.3,
      w = 0.72 * Math.cos(((z + 0.275) / 1.875) * 1.476);
    k.box([w, 0.018, 0.27], i % 2 ? '#8d6b4b' : '#97744f', { at: [0, -0.012, z] });
  }
  k.of('cloth')
    .soft([0.24, 0.12, 0.17], 0.03, '#3a6e8c', { at: [0.17, 0.06, 0.86], turn: [0, 18, 0] })
    .soft([0.2, 0.05, 0.14], 0.01, '#e8dcc0', { at: [0.17, 0.145, 0.86], turn: [0, 24, 0] })
    .soft([0.19, 0.035, 0.13], 0.01, '#c9583f', { at: [0.16, 0.185, 0.86], turn: [0, 10, 0] });
  k.of('metal').turned(
    [
      [0, 0],
      [0.07, 0.005],
      [0.105, 0.06],
      [0.1, 0.12],
      [0.05, 0.16],
      [0.045, 0.185],
      [0.068, 0.205],
      [0.06, 0.2],
      [0.036, 0.18],
    ],
    '#c9a25a',
    { at: [-0.16, 0, 0.98] },
    22,
  );
  const boat = new THREE.Mesh(k.merge(), placeMaterial(u, { grain: 0.07, side: THREE.DoubleSide }));
  boat.castShadow = boat.receiveShadow = true;
  boat.frustumCulled = false;
  group.add(boat);

  // An oar hangs from the hand that holds its end. Out of use it lies along the edge of the boat.
  const shape = new Kit(high)
    .of('wood')
    .rod([0, 0.09, 0], [0, -OAR + 0.42, 0], 0.017, '#b48a58')
    .rod([-0.05, 0.085, 0], [0.05, 0.085, 0], 0.016, '#9a7346')
    .add(new THREE.CapsuleGeometry(0.075, 0.3, 4, 12).scale(1, 1, 0.16), (p) => mix('#c9a06a', '#a87c4b', smooth(-OAR + 0.5, -OAR, p.y)), {
      at: [0, -OAR + 0.22, 0],
    })
    .merge();
  const oarMat = placeMaterial(u, { grain: 0.05 }),
    DOWN = new THREE.Vector3(0, -1, 0),
    RESTING = new THREE.Euler(),
    aim = new THREE.Vector3(),
    Q = new THREE.Quaternion(),
    swing = new THREE.Quaternion(),
    X = new THREE.Vector3(1, 0, 0);
  const oars = [0, BACK].map((z, i) => {
    const m = new THREE.Mesh(shape, oarMat);
    m.castShadow = true;
    m.frustumCulled = false;
    group.add(m);
    return { m, z, i };
  });
  const ring = new THREE.RingGeometry(0.9, 1, 36).rotateX(-Math.PI / 2),
    rings = oars.map(() => {
      const q = new THREE.Mesh(ring, new THREE.MeshBasicMaterial({ color: '#f4f7ec', transparent: true, opacity: 0, depthWrite: false }));
      q.renderOrder = 4;
      group.add(q);
      return q;
    });

  // White egrets, slow and far.
  const wing = new Kit(high).add(new THREE.PlaneGeometry(0.62, 0.2).rotateX(-Math.PI / 2).translate(0.31, 0, 0), '#fbfaf2').merge(),
    white = placeMaterial(u, { side: THREE.DoubleSide, grain: 0 });
  const birds = [0, 1, 2].map((i) => {
    const b = new THREE.Group(),
      l = new THREE.Mesh(wing, white),
      q = new THREE.Mesh(wing, white);
    q.scale.x = -1;
    b.add(l, q);
    world.add(b);
    return { b, l, q, i };
  });

  let met = 0;
  return {
    group,
    hero: 'hero',
    cast: [
      { id: 'hero', who: 'raju', at: [0, 0, 0], turn: 0, pose: 'gaze' },
      { id: 'near', who: 'meem', at: [0, 0, BACK], turn: 0, pose: 'sit' },
    ],
    light: { sun: '#ffe9c0', sunAt: [-2.6, 3.1, 3], sunPower: 3.3, sky: '#cfe0e4', ground: '#6f8f78', fill: 1.0 },
    shots: {
      wide: { target: [0, 0.72, -0.2], dir: [0.62, 0.3, 1], radius: 1.5, fov: 50, tall: [0, 0.8, -0.2] },
      far: { target: [0, 0.6, 0], dir: [0.5, 0.42, 1], radius: 3.3, fov: 50, tall: [0, 0.8, 0] },
      face: { target: [0, 1.1, 0.06], dir: [0.34, 0.02, 1], radius: 0.27, fov: 36 },
      side: { target: [0, 0.8, -0.42], dir: [1, 0.14, 0.3], radius: 1.0, fov: 46, tall: [0, 0.8, -0.3] },
      hands: { target: [-0.14, 0.76, 0.24], dir: [0.4, 0.42, 1], radius: 0.36, fov: 40 },
      ahead: { target: [0, 0.98, 1.2], dir: [0.16, 0.2, -1], radius: 1.35, fov: 56, tall: [0, 1.0, 0.9] },
      wave: { target: [-1.1, 0.35, 0.8], dir: [0.55, 0.42, 1], radius: 1.15, fov: 48, tall: [-0.7, 0.5, 0.5] },
      two: { target: [0, 0.92, -0.45], dir: [0.8, 0.12, 1], radius: 0.82, fov: 44, tall: [0, 0.95, -0.4] },
      near: { target: [0, 1.1, BACK + 0.06], dir: [0.75, 0.06, 0.8], radius: 0.28, fov: 36 },
    },
    marks: { oar: [-0.17, 0.78, 0.3], shore: [8.3, 0.7, 7.4], wave: [-1.3, 0.1, 1], boat: [0, 0.4, 1.3], pot: [-0.16, 0.24, 0.98] },
    update(t, dt, moving, stretch, s, still) {
      const to = (now: number, want: number, rate: number) => (still ? want : THREE.MathUtils.damp(now, want, rate, dt)),
        tick = moving ? t : 1.6,
        rough = 0.03 + 0.3 * stretch;
      flow.uT!.value = tick;
      flow.uHigh!.value = rough;
      (dome.material as THREE.ShaderMaterial).uniforms.uT!.value = t;
      // The world tips; the boat does not. At most about four degrees, and slowly.
      world.rotation.z = (0.004 + 0.066 * stretch) * Math.sin(tick * 0.72);
      world.rotation.x = (0.003 + 0.04 * stretch) * Math.sin(tick * 0.55 + 1.1);
      world.position.y = -(0.004 + 0.045 * stretch) * Math.sin(tick * 0.9);

      met = to(met, s.glow.includes('sobai') ? 1 : 0, 0.9);
      crew.opacity = met * (1 - 0.8 * u.uDim.value);
      others.forEach((m, i) => {
        const [x, z, a] = OTHERS[i]!;
        m.visible = met > 0.02;
        m.position.y = WATER + 0.04 + rough * 0.8 * swell(x, z, tick);
        m.rotation.set((0.02 + 0.16 * stretch) * Math.sin(tick * 0.8 + i), a, (0.02 + 0.14 * stretch) * Math.sin(tick * 0.66 + i * 1.7));
      });

      for (const o of oars) {
        const pose = s.poses[o.i ? 'near' : 'hero'],
          here = !s.away.includes(o.i ? 'near' : 'hero'),
          left = pose === 'rowLeft',
          held = here && (left || pose === 'row'),
          m = o.m,
          ringAt = rings[o.i]!,
          beat = tick * 1.05 + o.i * 0.35;
        if (held) {
          const f = left ? -1 : 1;
          m.position.set(TOP[0] * f, TOP[1], TOP[2] + o.z);
          aim.set((LOW[0] - TOP[0]) * f, LOW[1] - TOP[1], LOW[2] - TOP[2]).normalize();
          m.quaternion.copy(Q.setFromUnitVectors(DOWN, aim)).premultiply(swing.setFromAxisAngle(X, 0.075 * Math.sin(beat)));
          const c = (beat / (Math.PI * 2)) % 1;
          ringAt.position.set(f * -0.86, WATER + 0.03, o.z + 0.36);
          ringAt.scale.setScalar(0.08 + 0.34 * c);
          (ringAt.material as THREE.MeshBasicMaterial).opacity = 0.5 * Math.sin(Math.PI * c) * (1 - 0.8 * u.uDim.value);
          ringAt.visible = true;
        } else {
          m.position.set(o.i ? 0.33 : -0.35, EDGE - 0.02, o.i ? 0.2 : 0.62);
          m.quaternion.setFromEuler(RESTING.set(Math.PI / 2 - 0.02, 0, o.i ? 0.03 : -0.03));
          ringAt.visible = false;
        }
      }
      birds.forEach(({ b, l, q, i }) => {
        const a = tick * 0.05 + i * 0.16;
        b.position.set(-16 + ((a * 9) % 34), 5.4 + i * 0.5 + 0.2 * Math.sin(tick * 0.4 + i), 17 + i * 1.3);
        b.rotation.y = Math.PI / 2;
        const f = 0.45 * Math.sin(tick * 2.1 + i);
        l.rotation.z = f;
        q.rotation.z = -f;
      });
    },
  };
};
