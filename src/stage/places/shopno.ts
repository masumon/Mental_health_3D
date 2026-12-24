import * as THREE from 'three';
import { Kit, board, mix, placeMaterial, seeded, smooth, type P3 } from '../kit';
import { sky } from './outside';
import type { PlaceMaker } from './types';

/** One step of the stair, and how many there are when fear stretches it. The stair climbs along +z. */
const RISE = 0.16,
  RUN = 0.3,
  Z = 0.62,
  NEAR = 7,
  FAR = 44,
  WATER = -0.3;
const LAMP: P3 = [0.86, 1.36, 0.42],
  SHEETS: P3 = [1.62, WATER, -0.2];

/**
 * The inside of a bad dream: a school stair out of dark water that never ends, a door that runs like wax.
 * With no fear in it the same place is kind: seven steps, a lamp, a door that opens on the morning.
 */
export const shopno: PlaceMaker = ({ high, u }) => {
  const group = new THREE.Group(),
    r = seeded(91),
    k = new Kit(high);
  /* The landing she stands on: a square of the school's own red floor. */
  k.box([2.1, 0.11, 1.5], '#6f4a40', { at: [0, -0.066, -0.13] });
  for (let i = 0; i < 7; i++)
    for (let j = 0; j < 5; j++)
      k.soft(
        [0.294, 0.02, 0.294],
        0.004,
        (i + j) % 2 ? mix('#a3513f', '#8d4536', r()).getStyle() : mix('#d8c49a', '#c7b186', r()).getStyle(),
        { at: [-0.9 + i * 0.3, -0.01, -0.73 + j * 0.3] },
      );
  k.box([2.18, 0.05, 1.58], '#d9c79f', { at: [0, -0.145, -0.13] });
  for (const x of [-0.8, 0.8]) for (const z of [-0.6, 0.4]) k.rod([x, -2.4, z], [x, -0.12, z], 0.07, '#7c6a63');
  // A post with a hook for the lantern.
  k.rod([0.92, 0, 0.5], [0.92, 1.78, 0.5], 0.024, '#5b4536').pipe(
    [
      [0.92, 1.72, 0.5],
      [0.9, 1.8, 0.47],
      [0.86, 1.78, 0.42],
      [0.86, 1.66, 0.42],
    ],
    0.009,
    '#5b4536',
    10,
  );

  /* The steps, one instanced shape each, so the stair can grow while we look. */
  const s = new Kit(high);
  s.box(
    [1.5, RISE, RUN],
    (p) =>
      p.y > RISE / 2 - 0.01
        ? p.z < -RUN / 2 + 0.05
          ? new THREE.Color('#e2c884')
          : mix('#a3513f', '#8a4335', 0.5 + 0.5 * Math.sin(p.x * 7))
        : mix('#cdbb95', '#b39d7a', 0.5 + 0.5 * Math.sin(p.x * 3 + 1)),
    {},
  );
  s.box([1.56, 0.05, RUN + 0.02], '#7a5b4c', { at: [0, -RISE / 2 - 0.03, 0] });
  for (const x of [-0.72, 0.72]) s.rod([x, RISE / 2, 0], [x, RISE / 2 + 0.72, 0], 0.012, '#4c6f6b');
  const N = FAR + 3,
    steps = new THREE.InstancedMesh(s.merge(), placeMaterial(u, { grain: 0.08 }), N);
  steps.castShadow = steps.receiveShadow = true;
  steps.frustumCulled = false;
  // The rail is one long ribbon that follows the steps.
  const railN = 60,
    rail = [-0.72, 0.72].map((x) => {
      const g = new THREE.CylinderGeometry(0.02, 0.02, 1, 8, railN);
      g.setAttribute(
        'color',
        new THREE.BufferAttribute(
          new Float32Array(g.attributes.position!.count * 3).map((_, i) => [0.1, 0.24, 0.22][i % 3]!),
          3,
        ),
      );
      const m = new THREE.Mesh(g, placeMaterial(u, { roughness: 0.5, grain: 0 }));
      m.frustumCulled = false;
      m.userData = { x, base: g.attributes.position!.clone() };
      return m;
    });

  /* The door at the end. */
  const door = new THREE.Group(),
    melt = { value: 0 },
    run = { value: 0 };
  const wax = (o: THREE.MeshStandardMaterialParameters & { grain?: number } = {}) => {
    const m = placeMaterial(u, { grain: 0.05, ...o }),
      old = m.onBeforeCompile;
    m.onBeforeCompile = (sh, ren) => {
      old.call(m, sh, ren);
      sh.uniforms.uMelt = melt;
      sh.uniforms.uRun = run;
      sh.vertexShader = `uniform float uMelt, uRun;\n${sh.vertexShader}`.replace(
        '#include <begin_vertex>',
        `#include <begin_vertex>
        { float hh = clamp(transformed.y / 2.1, 0., 1.), w = sin(position.x * 9. + 1.) * .5 + sin(position.x * 23.) * .3 + sin(position.x * 41. + 2.) * .2;
          transformed.y -= uMelt * (.34 + .34 * w) * pow(hh, .7) * 1.1;
          transformed.x += uMelt * .12 * sin(position.y * 5. + uRun * .8) * hh;
          transformed.z -= uMelt * .16 * (.5 + .5 * w) * (1. - hh); }`,
      );
    };
    m.customProgramCacheKey = () => 'wax';
    return m;
  };
  const f = new Kit(high),
    slab = (w: number, h: number, at: P3, c: string, d = 0.06) => {
      const g = new THREE.BoxGeometry(w, h, d, Math.max(2, Math.round(w / 0.05)), Math.max(2, Math.round(h / 0.08)), 1);
      f.add(g, c, { at });
    };
  slab(0.12, 2.12, [-0.56, 1.06, 0], '#e5d3a6', 0.14);
  slab(0.12, 2.12, [0.56, 1.06, 0], '#e5d3a6', 0.14);
  slab(1.24, 0.14, [0, 2.12, 0], '#e5d3a6', 0.14);
  const frame = new THREE.Mesh(f.merge(), wax());
  const leaf = (side: number) => {
    const g = new THREE.BoxGeometry(0.5, 2.02, 0.045, 12, 30, 1);
    g.translate(side * 0.25, 1.02, 0);
    const q = new Kit(high);
    q.add(g, (p) => {
      const x = Math.abs(p.x),
        panel = x > 0.09 && x < 0.41,
        y = p.y;
      return panel && y > 1.2 && y < 1.75
        ? new THREE.Color('#ffdf9a')
        : panel && y > 0.2 && y < 1.05
          ? new THREE.Color('#2f6a68')
          : new THREE.Color('#3f8a84');
    });
    q.ball(0.028, '#e9c25f', { at: [side * 0.44, 1.02, -0.045] });
    const m = new THREE.Mesh(q.merge(), wax()),
      h = new THREE.Group();
    h.position.x = -side * 0.5;
    h.add(m);
    m.castShadow = true;
    return h;
  };
  const L = leaf(1),
    R = leaf(-1);
  L.position.x = -0.5;
  R.position.x = 0.5;
  const sign = board('শ্রেণিকক্ষ', 0.6, 0.15, '#fff6dc', '#3d5f5b', u);
  sign.position.set(0, 2.3, -0.08);
  sign.rotation.y = Math.PI;
  const dots = dot(),
    morning = new THREE.Mesh(
      new THREE.PlaneGeometry(1.02, 2.04),
      new THREE.ShaderMaterial({
        transparent: true,
        uniforms: { uOn: { value: 1 } },
        vertexShader: 'varying vec2 vU; void main(){ vU = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }',
        // A slice of morning: sky, a line of trees, a green field.
        fragmentShader:
          'uniform float uOn; varying vec2 vU; void main(){ float h = .35 + .022 * abs(sin(vU.x * 9.)) + .012 * abs(sin(vU.x * 23. + 1.)); vec3 c = mix(vec3(1., .86, .6), vec3(.62, .82, .9), smoothstep(.4, 1., vU.y)); c = mix(vec3(.36, .55, .33), c, smoothstep(h - .01, h + .01, vU.y)); c = mix(mix(vec3(.62, .74, .36), vec3(.5, .66, .34), vU.x), c, smoothstep(.25, .265, vU.y)); gl_FragColor = vec4(c * .86, uOn); }',
      }),
    );
  morning.position.set(0, 1.02, 0.05);
  morning.rotation.y = Math.PI;
  const spill = new THREE.Sprite(
    new THREE.SpriteMaterial({
      map: dots,
      color: '#ffd591',
      transparent: true,
      opacity: 0,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    }),
  );
  spill.position.set(0, 1.1, -0.5);
  spill.scale.set(3.2, 3.8, 1);
  door.add(frame, L, R, sign, morning, spill);

  /* Pieces of the school that have come loose. */
  const bits = [
    [-2.7, 1.5, 3.0, -38, 0],
    [2.7, 2.2, 3.6, 34, 1],
    [-3.3, 3.9, 5.8, -30, 1],
    [3.5, 4.9, 7.0, 32, 0],
    [-3.4, 6.6, 8.8, -26, 0],
    [2.7, 1.2, -2.6, 150, 1],
    [-2.8, 1.5, -3.0, -146, 0],
  ].map(([x, y, z, a, kind], i) => {
    const q = new Kit(high),
      W = 1.7,
      H = 1.9,
      wall = (p: THREE.Vector3) =>
        p.y < -0.35
          ? mix('#5e8a7d', '#4d786c', 0.5 + 0.5 * Math.sin(p.x * 4))
          : p.y < -0.31
            ? new THREE.Color('#e5d3a6')
            : mix('#dcc68f', '#cbb27a', 0.5 + 0.5 * Math.sin(p.x * 2 + p.y * 3));
    if (kind) {
      q.box([0.45, H, 0.1], wall, { at: [-0.62, 0, 0] }).box([0.45, H, 0.1], wall, { at: [0.62, 0, 0] });
      const under = (p: THREE.Vector3) => wall(p);
      q.box([0.8, 0.75, 0.1], under, { at: [0, -0.575, 0] }).box([0.8, 0.25, 0.1], under, { at: [0, 0.825, 0] });
      q.box([0.86, 0.05, 0.16], '#6d5140', { at: [0, -0.2, 0] }).box([0.86, 0.05, 0.16], '#6d5140', { at: [0, 0.7, 0] });
      for (let j = 1; j < 6; j++) q.rod([-0.4 + j * 0.133, -0.2, 0], [-0.4 + j * 0.133, 0.7, 0], 0.01, '#46524f');
    } else {
      q.box([W, H, 0.1], wall);
      q.box([1.2, 0.62, 0.03], '#26433d', { at: [0, 0.32, -0.065] })
        .box([1.28, 0.05, 0.05], '#8a6446', { at: [0, 0.65, -0.065] })
        .box([1.28, 0.05, 0.05], '#8a6446', { at: [0, -0.01, -0.065] });
      for (let j = 0; j < 4; j++)
        q.box([0.5 + 0.4 * r(), 0.014, 0.006], '#cfe0d6', { at: [-0.1, 0.5 - j * 0.12, -0.083], turn: [0, 0, r() * 4 - 2] });
    }
    for (let j = 0; j < 7; j++)
      q.box([0.08 + r() * 0.12, 0.06 + r() * 0.1, 0.1], '#a4553f', {
        at: [(r() - 0.5) * W, (j % 2 ? 1 : -1) * (H / 2 + 0.01), 0],
        turn: [0, 0, r() * 40],
      });
    const m = new THREE.Mesh(q.merge(), placeMaterial(u, { grain: 0.1 }));
    m.userData = { at: [x!, y!, z!], a: a!, o: i * 1.7 };
    m.castShadow = false;
    m.receiveShadow = true;
    return m;
  });
  // A wall clock whose hands will not stay.
  const face = clockFace(),
    hands = [0.19, 0.14].map((l, i) => {
      const h = new THREE.Mesh(
        new THREE.BoxGeometry(0.018, l, 0.01).translate(0, l / 2, 0),
        new THREE.MeshBasicMaterial({ color: '#3a2b26' }),
      );
      h.position.z = 0.012 + i * 0.006;
      return h;
    }),
    clock = new THREE.Group();
  clock.add(face, ...hands);
  clock.position.set(-1.5, 2.55, 2.5);
  clock.rotation.y = Math.PI - 0.5;

  /* Still, dark water; exam papers on it; and what can grow there instead. */
  const pond = new THREE.Mesh(
    new THREE.PlaneGeometry(90, 90, 1, 1).rotateX(-Math.PI / 2),
    new THREE.ShaderMaterial({
      uniforms: { ...u, uT: { value: 0 }, uFear: { value: 0 }, uLamp: { value: 0 }, uDoor: { value: new THREE.Vector3() } },
      vertexShader:
        'varying vec3 vW; void main(){ vec4 w = modelMatrix * vec4(position, 1.); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }',
      fragmentShader: `uniform float uT, uFear, uLamp, uDim; uniform vec3 uDoor, uGrey; varying vec3 vW;
      void main(){
        vec3 v = normalize(cameraPosition - vW); vec2 p = vW.xz;
        float w = sin(p.x * 3.1 + uT * .7 + sin(p.y * 1.7)) + sin(p.y * 4.3 - uT * .5 + sin(p.x * 2.3)) + .5 * sin((p.x + p.y) * 9. + uT);
        float fr = pow(1. - clamp(v.y, 0., 1.), 2.4), ring = sin(length(p) * 7. - uT * 1.4) * exp(-length(p) * .35);
        vec3 deep = mix(vec3(.05, .16, .2), vec3(.035, .04, .105), uFear), far = mix(vec3(.62, .5, .4), vec3(.2, .17, .36), uFear);
        vec3 c = mix(deep, far, clamp(fr * .9 + w * .022 + ring * .05, 0., 1.));
        // The light of the door lies on the water as a long streak, the lamp as a pool.
        c += mix(vec3(1., .74, .4), vec3(.5, .42, .7), uFear) * .32 * exp(-pow((p.x + w * .05) * 1.1, 2.)) * smoothstep(-6., 5., p.y) * (.7 + .3 * w * .4);
        c += vec3(1., .66, .3) * uLamp * .5 * exp(-dot(p - vec2(1.25, .2), p - vec2(1.25, .2)) * 1.2) * (1. + w * .16);
        c = mix(c, far, smoothstep(9., 42., length(p)));
        c = mix(c, uGrey * .4, uDim * .92); gl_FragColor = vec4(c, 1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
    }),
  );
  pond.position.y = WATER;
  pond.frustumCulled = false;
  pond.renderOrder = -9;
  const P = high ? 34 : 20,
    sheet = new THREE.PlaneGeometry(0.21, 0.29, 4, 5).rotateX(-Math.PI / 2);
  {
    const p = sheet.attributes.position!;
    for (let i = 0; i < p.count; i++) p.setY(i, 0.012 * Math.sin(p.getX(i) * 14) + 0.016 * Math.sin(p.getZ(i) * 11));
    sheet.computeVertexNormals();
  }
  const papers = new THREE.InstancedMesh(
    sheet,
    new THREE.MeshStandardMaterial({
      map: examPage(),
      roughness: 0.9,
      side: THREE.DoubleSide,
      emissive: '#5a5570',
      emissiveIntensity: 0.35,
    }),
    P,
  );
  const boats = new THREE.InstancedMesh(
    boat(),
    placeMaterial(u, { side: THREE.DoubleSide, vertexColors: false, color: '#fdf6e4', grain: 0.02 }),
    P,
  );
  const place = Array.from({ length: P }, (_, i) => {
    if (i < 9) {
      const a = i * 2.4,
        d = 0.12 + 0.17 * Math.sqrt(i);
      return { x: SHEETS[0] + Math.cos(a) * d * 1.3, z: SHEETS[2] + Math.sin(a) * d * 1.6, a: r() * 6.28, o: r() * 6, up: 0 };
    }
    const a = r() * 6.28,
      d = 1.7 + r() * 3.4;
    return { x: Math.cos(a) * d, z: Math.sin(a) * d * 0.9 - 0.6, a: r() * 6.28, o: r() * 6, up: i % 4 === 0 ? 0.6 + r() * 2.4 : 0 };
  }).map((q) => (Math.abs(q.x) < 1.25 && Math.abs(q.z + 0.13) < 0.95 ? { ...q, x: q.x < 0 ? q.x - 1.2 : q.x + 1.2 } : q));
  papers.frustumCulled = boats.frustumCulled = false;
  // Water lilies: closed under fear, open when it is asked to be a kind place.
  const lk = new Kit(high),
    pads: P3[] = [
      [-1.42, 0, 0.12],
      [-1.78, 0, -0.2],
      [-1.62, 0, 0.55],
      [-2.2, 0, 0.3],
      [-1.9, 0, 0.95],
      [-1.5, 0, -0.85],
      [1.9, 0, 1.0],
      [2.4, 0, 0.3],
    ];
  for (const [x, , z] of pads) {
    const g = new THREE.CircleGeometry(0.19 + r() * 0.08, 26, 0.25 + r() * 5, 5.9);
    g.rotateX(-Math.PI / 2);
    lk.add(g, (p) => mix('#3f7a4e', '#6fa05a', smooth(0, 0.22, Math.hypot(p.x - x, p.z - z))), { at: [x, WATER + 0.012, z] });
  }
  const leaves = new THREE.Mesh(lk.merge(), placeMaterial(u, { side: THREE.DoubleSide, grain: 0.05 }));
  const petal = new THREE.SphereGeometry(0.05, 8, 6).scale(0.42, 0.16, 1.5).translate(0, 0, 0.07),
    F = 6,
    PET = 16,
    lilies = new THREE.InstancedMesh(petal, placeMaterial(u, { vertexColors: false, color: '#fff4f6', grain: 0 }), F * PET);
  const hearts = new THREE.InstancedMesh(
    new THREE.SphereGeometry(0.022, 10, 8),
    placeMaterial(u, { vertexColors: false, color: '#f0bf4c', grain: 0 }),
    F,
  );
  lilies.frustumCulled = hearts.frustumCulled = false;

  /* The lantern every village house had. */
  const h = new Kit(high),
    lantern = new THREE.Group();
  h.turned(
    [
      [0, 0],
      [0.075, 0],
      [0.078, 0.02],
      [0.07, 0.05],
      [0.04, 0.06],
      [0.036, 0.075],
      [0, 0.076],
    ],
    '#b5523f',
  ).turned(
    [
      [0.036, 0.2],
      [0.05, 0.215],
      [0.035, 0.24],
      [0.02, 0.265],
      [0, 0.27],
    ],
    '#b5523f',
  );
  for (const x of [-1, 1])
    h.pipe(
      [
        [x * 0.07, 0.03, 0],
        [x * 0.092, 0.12, 0],
        [x * 0.07, 0.22, 0],
        [x * 0.03, 0.245, 0],
      ],
      0.005,
      '#8f3f33',
      12,
    );
  h.pipe(
    [
      [-0.075, 0.2, 0],
      [-0.06, 0.3, 0],
      [0, 0.33, 0],
      [0.06, 0.3, 0],
      [0.075, 0.2, 0],
    ],
    0.0035,
    '#6d6a62',
    14,
  );
  const glass = new THREE.Mesh(
    new THREE.LatheGeometry(
      [
        [0.034, 0.075],
        [0.05, 0.11],
        [0.052, 0.145],
        [0.036, 0.2],
      ].map((p) => new THREE.Vector2(...(p as [number, number]))),
      20,
    ),
    new THREE.MeshStandardMaterial({ color: '#dfe9e2', transparent: true, opacity: 0.22, roughness: 0.15, depthWrite: false }),
  );
  const flame = new THREE.Sprite(
    new THREE.SpriteMaterial({
      map: dots,
      color: '#ffc45e',
      transparent: true,
      opacity: 0,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    }),
  );
  flame.position.y = 0.12;
  const pool = new THREE.Sprite(
    new THREE.SpriteMaterial({
      map: dots,
      color: '#ff9f45',
      transparent: true,
      opacity: 0,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    }),
  );
  pool.position.y = 0.1;
  pool.scale.setScalar(1.9);
  lantern.add(new THREE.Mesh(h.merge(), placeMaterial(u, { roughness: 0.45, grain: 0.02 })), glass, flame, pool);
  lantern.position.set(LAMP[0], LAMP[1], LAMP[2]);

  const floor = new THREE.Mesh(k.merge(), placeMaterial(u, { grain: 0.09 }));
  floor.receiveShadow = floor.castShadow = true;
  floor.frustumCulled = false;
  const dome = sky(u, { top: '#1b1a3f', low: '#4a3a66', glow: '#7a5f9a', sun: new THREE.Vector3(0.05, 0.32, 1), cloud: 0.9 }),
    air = (dome.material as THREE.ShaderMaterial).uniforms;
  const bad = ['#1b1a3f', '#4a3a66', '#6f5a94'].map((c) => new THREE.Color(c)),
    good = ['#4a86b4', '#efbd90', '#d9914f'].map((c) => new THREE.Color(c));
  group.add(dome, pond, floor, steps, ...rail, door, ...bits, clock, papers, boats, leaves, lilies, hearts, lantern);

  const o = new THREE.Object3D(),
    q2 = new THREE.Quaternion(),
    X = new THREE.Vector3(1, 0, 0);
  let fear = 1,
    long = 1,
    wet = 1,
    fold = 0,
    bloom = 0,
    flameOn = 0,
    open = 0,
    slip = 0;
  /** The line the stair follows; fear makes it wind. */
  const at = (i: number, out: THREE.Vector3) =>
    out.set(long * 1.5 * Math.sin(Math.max(0, i - 5) * 0.085) * smooth(4, 20, i), RISE * (i + 0.5), Z + RUN * i);
  const v = new THREE.Vector3(),
    w = new THREE.Vector3();
  return {
    group,
    hero: 'hero',
    cast: [
      { id: 'hero', who: 'tuli', at: [0, 0, 0], turn: 0, pose: 'lost' },
      { id: 'near', who: 'mitu', at: [0.52, 0, -0.06], turn: -14, pose: 'free' },
    ],
    light: { sun: '#ffe2c0', sunAt: [-1.8, 3.4, -2.6], sunPower: 2.0, sky: '#a49ccc', ground: '#5a4a5e', fill: 1.25, air: 0.5 },
    shots: {
      wide: { target: [0.1, 1.55, 1.2], dir: [-0.42, 0.16, -1], radius: 1.9, fov: 56, tall: [0, 1.7, 1.2] },
      up: { target: [0.1, 2.5, 4.0], dir: [0.08, -0.16, -1], radius: 2.1, fov: 60, tall: [0.1, 2.9, 4.0] },
      face: { target: [0, 1.43, 0.06], dir: [0.3, 0.1, 1], radius: 0.27, fov: 34 },
      body: { target: [0, 1.0, 0.1], dir: [0.5, 0.36, 1], radius: 1.0, fov: 44 },
      water: { target: [1.3, -0.1, -0.2], dir: [-0.5, 1.05, -0.8], radius: 0.8, fov: 44 },
      paper: { target: [SHEETS[0], WATER, SHEETS[2]], dir: [0.1, 1, -0.45], radius: 0.36, fov: 36 },
      door: { target: [0, 2.3, 2.7], dir: [-0.12, 0.05, -1], radius: 1.15, fov: 44 },
      touch: { target: [0.05, 0.95, 0.7], dir: [0.02, 0.42, -1], radius: 1.75, fov: 54, tall: [0.03, 0.72, 0.5] },
      pair: { target: [0.26, 1.1, 0.06], dir: [-0.25, 0.1, 1], radius: 0.72, fov: 42 },
      back: { target: [0.26, 1.35, 0.9], dir: [0.12, 0.12, -1], radius: 1.35, fov: 50, tall: [0.2, 1.4, 0.9] },
    },
    marks: {
      door: [0, RISE * NEAR + 1.05, Z + RUN * (NEAR - 0.3)],
      lamp: [LAMP[0], LAMP[1] + 0.12, LAMP[2]],
      papers: [SHEETS[0], WATER + 0.05, SHEETS[2]],
      pond: [-1.55, WATER + 0.08, 0.2],
      near: [0.52, 1.2, 0],
    },
    update(t, dt, moving, stretch, st, still) {
      const to = (now: number, want: number, rate: number) => (still ? want : THREE.MathUtils.damp(now, want, rate, dt));
      const asked = st.touch.length > 0,
        kind = (n: string) => (asked ? !st.touch.includes(n) : stretch < 0.05);
      air.uT!.value = t;
      const wu = (pond.material as THREE.ShaderMaterial).uniforms;
      fear = to(fear, stretch, 1.2);
      long = to(long, asked ? 0 : stretch, 0.9);
      wet = to(wet, kind('door') ? 0 : 1, 1.4);
      open = to(open, kind('door') ? 1 : 0, 1.0);
      fold = to(fold, kind('papers') ? 1 : 0, 1.6);
      bloom = to(bloom, kind('pond') ? 1 : 0, 1.1);
      flameOn = to(flameOn, kind('lamp') || st.glow.includes('lamp') ? 1 : 0, 2);
      if (moving) slip = (slip + dt * 0.42 * Math.max(0, long - 0.3)) % 1;
      (['uTop', 'uLow', 'uGlow'] as const).forEach((n, i) => (air[n]!.value as THREE.Color).copy(good[i]!).lerp(bad[i]!, fear));
      wu.uT!.value = t;
      wu.uFear!.value = fear;
      wu.uLamp!.value = flameOn * (1 - u.uDim.value);
      const end = NEAR + (FAR - NEAR) * long,
        dim = 1 - u.uDim.value;
      for (let i = 0; i < N; i++) {
        const n = i - (long > 0.3 ? slip : 0),
          show = smooth(end - 0.02, end - 0.4, n) * smooth(-0.95, -0.1, n);
        at(n, v);
        o.position.copy(v);
        o.rotation.set(
          0,
          long * 0.25 * Math.sin(n * 0.21 + 1) * smooth(5, 16, n),
          long * 0.12 * Math.sin(n * 0.7 + t * 0.4) * smooth(5, 16, n),
        );
        o.scale.setScalar(Math.max(0.0001, show));
        o.updateMatrix();
        steps.setMatrixAt(i, o.matrix);
      }
      steps.instanceMatrix.needsUpdate = true;
      for (const m of rail) {
        const p = m.geometry.attributes.position!,
          b = m.userData.base as THREE.BufferAttribute;
        for (let i = 0; i < p.count; i++) {
          const n = (b.getY(i) + 0.5) * (end - 0.6);
          at(n, v);
          p.setXYZ(i, v.x + m.userData.x + b.getX(i), v.y + RISE / 2 + 0.72 + b.getZ(i) * 0.9, v.z + b.getZ(i) * 0.4);
        }
        p.needsUpdate = true;
      }
      at(end - 0.3, v);
      door.position.set(v.x, v.y - RISE * 0.2, v.z);
      door.rotation.y = 0.2 * long * Math.sin(t * 0.4);
      melt.value = wet * (0.55 + 0.45 * Math.max(fear, asked ? 0.8 : 0));
      run.value = moving ? t : 1;
      L.rotation.y = -1.25 * open * (1 - wet);
      R.rotation.y = 1.25 * open * (1 - wet);
      sign.visible = wet < 0.3;
      (morning.material as THREE.ShaderMaterial).uniforms.uOn!.value = (0.35 + 0.65 * open) * dim;
      morning.visible = dim > 0.03;
      spill.material.opacity = (0.16 + 0.14 * open) * dim;
      spill.material.color.set('#b9a0e6').lerp(GOLD, open);
      bits.forEach((m) => {
        const [x, y, z] = m.userData.at as P3,
          q = m.userData.o as number;
        m.position.set(x * (1.15 - 0.15 * fear), y + 0.12 * Math.sin(t * 0.35 + q) - (1 - fear) * 0.25, z);
        m.rotation.set(
          fear * 0.16 * Math.sin(q * 2 + t * 0.2),
          (m.userData.a as number) * THREE.MathUtils.DEG2RAD,
          fear * 0.22 * Math.sin(q * 3 + t * 0.27),
        );
      });
      hands[0]!.rotation.z = -t * (0.2 + 2.2 * fear);
      hands[1]!.rotation.z = t * (0.02 + 1.3 * fear);
      clock.position.y = 2.55 + 0.05 * Math.sin(t * 0.6);
      place.forEach((q, i) => {
        const bob = 0.012 * Math.sin(t * 0.9 + q.o),
          air2 = q.up * fear,
          drift = 0.06 * Math.sin(t * 0.2 + q.o);
        o.position.set(q.x + drift, WATER + 0.018 + bob + air2, q.z + 0.05 * Math.cos(t * 0.17 + q.o));
        o.rotation.set(
          air2 ? 0.5 * Math.sin(t * 0.5 + q.o) : 0.04 * Math.sin(t + q.o),
          q.a + 0.1 * Math.sin(t * 0.2 + q.o),
          air2 ? 0.4 * Math.cos(t * 0.4 + q.o) : 0,
        );
        o.scale.setScalar(Math.max(0.0001, 1 - fold));
        o.updateMatrix();
        papers.setMatrixAt(i, o.matrix);
        o.position.y = WATER + 0.012 + bob;
        o.rotation.set(0.06 * Math.sin(t * 0.8 + q.o), q.a, 0.07 * Math.cos(t * 0.7 + q.o));
        o.scale.setScalar(Math.max(0.0001, fold));
        o.updateMatrix();
        boats.setMatrixAt(i, o.matrix);
      });
      papers.instanceMatrix.needsUpdate = boats.instanceMatrix.needsUpdate = true;
      papers.visible = fold < 0.98 && dim > 0.05;
      boats.visible = fold > 0.02;
      for (let i = 0; i < F; i++) {
        const [x, , z] = pads[i]!,
          b = bloom * (0.85 + 0.15 * Math.sin(i * 3)),
          y = WATER + 0.05 + 0.01 * Math.sin(t * 0.8 + i);
        for (let j = 0; j < PET; j++) {
          const inner = j >= 9,
            a = (j / (inner ? 7 : 9)) * Math.PI * 2 + (inner ? 0.35 : 0) + i,
            tilt = THREE.MathUtils.lerp(1.42, inner ? 0.85 : 0.3, b);
          o.position.set(x + 0.02, y + (inner ? 0.012 : 0), z);
          o.rotation.set(0, a, 0);
          q2.setFromAxisAngle(X, -tilt);
          o.quaternion.multiply(q2);
          o.scale.setScalar((inner ? 0.78 : 1) * (0.55 + 0.6 * b));
          o.updateMatrix();
          lilies.setMatrixAt(i * PET + j, o.matrix);
        }
        o.position.set(x + 0.02, y + 0.03, z);
        o.rotation.set(0, 0, 0);
        o.scale.setScalar(0.2 + b);
        o.updateMatrix();
        hearts.setMatrixAt(i, o.matrix);
      }
      lilies.instanceMatrix.needsUpdate = hearts.instanceMatrix.needsUpdate = true;
      const fl = flameOn * dim * (0.93 + 0.07 * Math.sin(t * 9) * Math.sin(t * 5.3));
      flame.material.opacity = fl;
      flame.scale.set(0.12, 0.17, 1).multiplyScalar(0.9 + 0.1 * fl);
      pool.material.opacity = 0.42 * fl;
      lantern.rotation.z = 0.05 * Math.sin(t * 0.8);
      w.set(0, 0, 0);
    },
  };
};
const GOLD = new THREE.Color('#ffd591');

function dot() {
  const c = document.createElement('canvas');
  c.width = c.height = 64;
  const g = c.getContext('2d')!,
    q = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  q.addColorStop(0, 'rgba(255,255,255,.95)');
  q.addColorStop(0.35, 'rgba(255,255,255,.35)');
  q.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = q;
  g.fillRect(0, 0, 64, 64);
  return new THREE.CanvasTexture(c);
}
/** A page of answers with the ink running. */
function examPage() {
  const c = document.createElement('canvas');
  c.width = 210;
  c.height = 290;
  const g = c.getContext('2d')!,
    r = seeded(5);
  g.fillStyle = '#f4efe0';
  g.fillRect(0, 0, 210, 290);
  g.strokeStyle = '#d99a92';
  g.lineWidth = 2;
  g.beginPath();
  g.moveTo(34, 0);
  g.lineTo(34, 290);
  g.stroke();
  g.fillStyle = '#4b4a66';
  g.font = '600 20px "Noto Sans Bengali", "Hind Siliguri", sans-serif';
  g.textAlign = 'center';
  g.fillText('বার্ষিক পরীক্ষা', 116, 30);
  for (let i = 0; i < 13; i++) {
    const y = 56 + i * 17;
    let x = 44;
    while (x < 190) {
      const w = 10 + r() * 26;
      g.fillStyle = 'rgba(52,58,110,.72)';
      g.fillRect(x, y, Math.min(w, 194 - x), 4);
      x += w + 7;
    }
  }
  for (let i = 0; i < 22; i++) {
    const x = 46 + r() * 146,
      y = 60 + r() * 150,
      h = 20 + r() * 80,
      q = g.createLinearGradient(0, y, 0, y + h);
    q.addColorStop(0, 'rgba(52,58,110,.4)');
    q.addColorStop(1, 'rgba(52,58,110,0)');
    g.fillStyle = q;
    g.fillRect(x, y, 3 + r() * 5, h);
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}
function clockFace() {
  const c = document.createElement('canvas');
  c.width = c.height = 256;
  const g = c.getContext('2d')!;
  g.fillStyle = '#6d4f3c';
  g.beginPath();
  g.arc(128, 128, 126, 0, 7);
  g.fill();
  g.fillStyle = '#f3e8cb';
  g.beginPath();
  g.arc(128, 128, 110, 0, 7);
  g.fill();
  g.fillStyle = '#4a3a33';
  g.font = '600 26px "Noto Sans Bengali", "Hind Siliguri", sans-serif';
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  ['১২', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯', '১০', '১১'].forEach((n, i) => {
    const a = (i / 12) * Math.PI * 2;
    g.fillText(n, 128 + Math.sin(a) * 88, 130 - Math.cos(a) * 88);
  });
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return new THREE.Mesh(new THREE.CircleGeometry(0.29, 40), new THREE.MeshStandardMaterial({ map: t, roughness: 0.8 }));
}
/** The boat every child folds from a page of an old exercise book. */
function boat() {
  const L = 0.13,
    W = 0.05,
    H = 0.055,
    g = new THREE.BufferGeometry(),
    a: P3 = [-L, H, 0],
    b: P3 = [L, H, 0],
    s1: P3 = [0, 0, 0.012],
    s2: P3 = [0, 0, -0.012],
    e1: P3 = [-0.045, H * 0.72, W],
    e2: P3 = [0.045, H * 0.72, W],
    f1: P3 = [-0.045, H * 0.72, -W],
    f2: P3 = [0.045, H * 0.72, -W],
    top: P3 = [0, 0.12, 0],
    m1: P3 = [-0.06, 0.012, 0],
    m2: P3 = [0.06, 0.012, 0];
  g.setAttribute(
    'position',
    new THREE.Float32BufferAttribute([a, s1, e1, e1, s1, e2, e2, s1, b, a, f1, s2, f1, f2, s2, f2, b, s2, m1, m2, top].flat(), 3),
  );
  g.computeVertexNormals();
  return g;
}
