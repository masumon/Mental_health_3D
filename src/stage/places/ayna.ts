import * as THREE from 'three';
import { Kit, PLACE_TONE, mix, placeMaterial, type P3, type PlaceUniforms } from '../kit';
import { beamMesh, clock, softDot } from './ghor';
import { sky } from './outside';
import type { PlaceMaker } from './types';

const WOOD = '#7a5539',
  H = 2.65;
/** The two mirrors: size of the glass, and how high its middle hangs. */
const MW = 0.5,
  MH = 0.8,
  MY = 1.24;
/** Where the second person stands in the morning, and where the bed ends in the afternoon. */
const HER: P3 = [1.1, 0, 0],
  BED = 0.42;

/** A school bag held against the chest with both arms; its middle is the origin. Also used on the bus. */
export function satchel(high: boolean, u: PlaceUniforms) {
  const k = new Kit(high).of('cloth');
  k.soft([0.27, 0.33, 0.1], 0.04, (p) => mix('#a8475a', '#7f3243', 0.5 - p.y * 1.4))
    .soft([0.2, 0.14, 0.035], 0.015, '#c25f70', { at: [0, -0.07, 0.06] })
    .soft([0.27, 0.12, 0.112], 0.04, '#933c4e', { at: [0, 0.125, 0] });
  k.pipe(
    [
      [-0.05, 0.16, -0.02],
      [-0.04, 0.215, -0.02],
      [0.04, 0.215, -0.02],
      [0.05, 0.16, -0.02],
    ],
    0.008,
    '#5d2532',
  ).box([0.03, 0.02, 0.012], '#e4c26a', { at: [0, 0.07, 0.058] });
  const m = new THREE.Mesh(k.merge(), placeMaterial(u, { grain: 0.06 }));
  m.castShadow = true;
  m.frustumCulled = false;
  return m;
}

/**
 * The glass. At rest it is an old mirror with a soft figure in it, no face. As `uStir` rises the silver clears and there is a river in it with a
 * small boat, and the waves are as high as the feeling. It is seen from the front only: from behind one looks straight through the frame.
 */
function glass(u: PlaceUniforms, cloth: string, water: string, air: string, girl: boolean) {
  const m = new THREE.ShaderMaterial({
    uniforms: {
      ...u,
      uT: { value: 0 },
      uStir: { value: 0 },
      uHush: { value: 0 },
      uCloth: { value: new THREE.Color(cloth) },
      uWater: { value: new THREE.Color(water) },
      uAir: { value: new THREE.Color(air) },
      uGirl: { value: girl ? 1 : 0 },
    },
    vertexShader: 'varying vec2 vU; void main(){ vU = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }',
    fragmentShader: `uniform vec3 uCloth, uWater, uAir, uGrey; uniform float uT, uStir, uHush, uGirl, uDim, uMood, uPale; varying vec2 vU;
      float oval(vec2 p, vec2 r){ return (length(p / r) - 1.) * min(r.x, r.y); }
      float line(float x, float k){ return .55 * sin(x * 7. + uT * .9 + k) + .45 * sin(x * 12.5 - uT * 1.2 + k * 2.3); }
      void main(){
        vec2 p = vec2((vU.x - .5) * ${(MW / MH).toFixed(3)}, vU.y);
        // Silver, with somebody standing in it, out of focus.
        vec3 c = mix(vec3(.60, .66, .66), vec3(.83, .85, .81), vU.y * .6 + .25 * sin((vU.x + vU.y) * 5. + uT * .12));
        float body = min(oval(p - vec2(0., .20), vec2(.17, .30)), oval(p - vec2(0., .02), vec2(.20, .3)));
        c = mix(c, uCloth * .82, smoothstep(.05, -.03, body) * .8);
        c = mix(c, vec3(.13, .10, .09), smoothstep(.03, -.015, min(oval(p - vec2(0., .70), vec2(.088, .105)), oval(p - vec2(.06, .52), vec2(.03, .16)) + (1. - uGirl))) * .85);
        c = mix(c, vec3(.60, .40, .30), smoothstep(.025, -.012, min(oval(p - vec2(0., .655), vec2(.066, .088)), oval(p - vec2(0., .53), vec2(.035, .06)))) * .85);
        // The river behind the silver.
        float amp = .006 + .07 * uStir, y0 = .46, rise = y0 + amp * line(0., 0.), lean = amp * 6. * cos(uT * .9);
        vec3 v = mix(mix(uAir, vec3(1.), .25), uAir, smoothstep(.5, 1., vU.y));
        v = mix(v, vec3(1., .93, .76), .7 * smoothstep(.14, .0, length(p - vec2(.17, .83))));
        v = mix(v, mix(uWater, vec3(.42, .58, .40), .6), smoothstep(.012, 0., vU.y - (y0 + .06 + .012 * sin(p.x * 30.))) * smoothstep(.05, .2, abs(p.x)));
        for (int i = 0; i < 5; i++) { float k = float(i), top = y0 - k * .1 + amp * (1. + k * .3) * line(p.x * (1. - k * .09), k * 1.7); float on = smoothstep(.006, -.006, vU.y - top); v = mix(v, mix(uWater, uAir, .34 - k * .07), on); v += .20 * smoothstep(.012, .0, abs(vU.y - top + .004)); 
          if (i == 0) { vec2 q = p - vec2(0., rise + .012); float s = sin(lean), o = cos(lean); q = mat2(o, -s, s, o) * q; float hull = max(oval(q - vec2(0., .07), vec2(.15, .085)), q.y - .045); float who = min(oval(q - vec2(0., .095), vec2(.026, .055)), oval(q - vec2(0., .165), vec2(.022, .025))); v = mix(v, uCloth * .8, smoothstep(.005, -.003, who)); v = mix(v, vec3(.30, .20, .14), smoothstep(.005, -.003, hull)); } }
        c = mix(c, v, smoothstep(.02, .22, uStir) * (1. - uHush));
        float edge = smoothstep(0., .05, vU.x) * smoothstep(1., .95, vU.x) * smoothstep(0., .035, vU.y) * smoothstep(1., .965, vU.y);
        c *= .74 + .26 * edge; c += .07 * smoothstep(.06, 0., abs(vU.x * .8 + vU.y * .6 - .85 + .02 * sin(uT * .2)));
        gl_FragColor = vec4(c, 1.);
        ${PLACE_TONE}
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
  });
  return new THREE.Mesh(new THREE.PlaneGeometry(MW, MH), m);
}

/** A person as a child draws one: a few chalk lines, in school clothes, no face. Small at eleven, taller at fifteen. */
function drawing(girl: boolean) {
  const c = document.createElement('canvas');
  c.width = 320;
  c.height = 512;
  const g = c.getContext('2d')!;
  g.strokeStyle = '#fffdf0';
  g.lineWidth = 7;
  g.lineCap = g.lineJoin = 'round';
  g.shadowColor = 'rgba(40,60,70,.55)';
  g.shadowBlur = 9;
  const path = (...p: number[]) => {
    g.beginPath();
    g.moveTo(p[0]!, p[1]!);
    for (let i = 2; i < p.length; i += 2) g.lineTo(p[i]!, p[i + 1]!);
    g.stroke();
  };
  g.beginPath();
  g.ellipse(160, 72, 36, 43, 0, 0, 7);
  g.stroke();
  g.beginPath();
  g.arc(160, 62, 41, Math.PI * 1.02, Math.PI * 1.98);
  g.stroke();
  if (girl) {
    path(128, 40, 120, 90, 122, 160);
    path(192, 40, 200, 90, 198, 160);
    path(144, 118, 108, 142, 100, 210, 92, 346, 228, 346, 220, 210, 212, 142, 176, 118);
    path(118, 146, 160, 196, 202, 146);
    path(106, 150, 76, 232, 82, 262);
    path(214, 150, 244, 232, 238, 262);
    path(124, 346, 120, 470, 104, 480);
    path(196, 346, 200, 470, 216, 480);
  } else {
    path(144, 118, 102, 140, 104, 288, 216, 288, 218, 140, 176, 118);
    path(144, 118, 160, 146, 176, 118);
    path(160, 146, 160, 286);
    path(102, 142, 74, 226, 78, 258);
    path(218, 142, 246, 226, 242, 258);
    path(112, 288, 114, 470, 96, 480);
    path(208, 288, 206, 470, 224, 480);
    path(160, 304, 138, 470);
    path(160, 304, 182, 470);
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  return new THREE.MeshBasicMaterial({ map: t, transparent: true, opacity: 0, depthWrite: false });
}
/** Pictures from a phone: smooth, bright, all alike, nobody in particular. */
function perfect() {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 320;
  const g = c.getContext('2d')!,
    back = g.createLinearGradient(0, 0, 256, 320);
  back.addColorStop(0, '#ffd3e4');
  back.addColorStop(1, '#bfe3ff');
  g.fillStyle = back;
  g.beginPath();
  g.roundRect(6, 6, 244, 308, 26);
  g.fill();
  g.fillStyle = '#fff6ee';
  g.beginPath();
  g.ellipse(128, 132, 46, 58, 0, 0, 7);
  g.fill();
  g.beginPath();
  g.ellipse(128, 300, 96, 92, 0, Math.PI, 0);
  g.fill();
  g.fillStyle = '#6b4a52';
  g.beginPath();
  g.ellipse(128, 96, 56, 40, 0, Math.PI, 0);
  g.fill();
  g.fillStyle = '#ffffff';
  for (const [x, y, s] of [
    [58, 60, 9],
    [198, 84, 12],
    [206, 210, 8],
    [48, 190, 7],
  ] as const) {
    g.beginPath();
    g.moveTo(x, y - s * 1.8);
    g.quadraticCurveTo(x, y, x + s * 1.8, y);
    g.quadraticCurveTo(x, y, x, y + s * 1.8);
    g.quadraticCurveTo(x, y, x - s * 1.8, y);
    g.quadraticCurveTo(x, y, x, y - s * 1.8);
    g.fill();
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

/**
 * One room with two mirrors. In the morning a brother and a sister stand before them, and the camera looks at their faces through the empty frames
 * or over their shoulders into the glass. In the afternoon the girl sits on the bed beside her mother and one mirror hangs behind them.
 * `stretch` is how high the water goes in the glass; `grow` in `glow` draws the change of a body in chalk; `chobi` hangs the perfect pictures of a
 * phone round the frames.
 */
const make =
  (sit: boolean): PlaceMaker =>
  ({ high, u }) => {
    const group = new THREE.Group(),
      shell = new Kit(high),
      k = new Kit(high),
      m = new Kit(high).of('metal');
    const X0 = sit ? -2.0 : -1.35,
      X1 = sit ? 2.0 : 2.45,
      Z0 = sit ? -1.4 : -2.3,
      Z1 = sit ? 2.8 : 0.98,
      wz0 = sit ? 0.55 : -1.55,
      wz1 = sit ? 1.75 : -0.35,
      wy0 = 0.92,
      wy1 = 2.05,
      wm = (wz0 + wz1) / 2;
    const grain = (p: THREE.Vector3) => mix(WOOD, '#9c7450', 0.5 + 0.5 * Math.sin(p.x * 46 + Math.sin(p.z * 7) * 2));

    // Pale green walls with a darker foot, a red cement floor.
    const paint = (p: THREE.Vector3) =>
      mix(
        p.y < 0.85 ? '#7fa395' : '#dfe6d2',
        p.y < 0.85 ? '#6e9284' : '#cdd8c0',
        0.5 + 0.5 * Math.sin(p.x * 2.4 + p.y * 2.7) * Math.cos(p.z * 1.9 + p.y),
      );
    const wall = (wd: number, h: number, at: P3, turn: number) =>
      shell.add(new THREE.PlaneGeometry(wd, h, Math.max(2, Math.round(wd * 12)), Math.max(2, Math.round(h * 14))), paint, {
        at,
        turn: [0, turn, 0],
        of: 'plaster',
      });
    shell.add(
      new THREE.PlaneGeometry(X1 - X0, Z1 - Z0, 24, 24).rotateX(-Math.PI / 2),
      (p) => mix('#9c5a47', '#84493a', 0.45 + 0.35 * Math.sin(p.x * 2.1) * Math.sin(p.z * 1.7)),
      { at: [(X0 + X1) / 2, 0, (Z0 + Z1) / 2], of: 'floor' },
    );
    shell.add(new THREE.PlaneGeometry(X1 - X0, Z1 - Z0).rotateX(Math.PI / 2), '#dcdcc8', { at: [(X0 + X1) / 2, H, (Z0 + Z1) / 2] });
    wall(X1 - X0, H, [(X0 + X1) / 2, H / 2, Z0], 0);
    wall(Z1 - Z0, H, [X1, H / 2, (Z0 + Z1) / 2], -90);
    // The wall of the mirrors has an opening where each glass hangs, so that one can look out of the mirror at the person.
    if (sit) wall(X1 - X0, H, [(X0 + X1) / 2, H / 2, Z1], 180);
    else {
      const cuts = [X0, -MW / 2, MW / 2, HER[0] - MW / 2, HER[0] + MW / 2, X1];
      for (let i = 0; i < 5; i++) {
        const a = cuts[i]!,
          b = cuts[i + 1]!;
        if (i % 2 === 0) wall(b - a, H, [(a + b) / 2, H / 2, Z1], 180);
        else {
          wall(b - a, MY - MH / 2, [(a + b) / 2, (MY - MH / 2) / 2, Z1], 180);
          wall(b - a, H - MY - MH / 2, [(a + b) / 2, (H + MY + MH / 2) / 2, Z1], 180);
        }
      }
    }
    wall(wz0 - Z0, H, [X0, H / 2, (Z0 + wz0) / 2], 90);
    wall(Z1 - wz1, H, [X0, H / 2, (wz1 + Z1) / 2], 90);
    wall(wz1 - wz0, wy0, [X0, wy0 / 2, wm], 90);
    wall(wz1 - wz0, H - wy1, [X0, (H + wy1) / 2, wm], 90);
    for (const y of [wy0, wy1]) shell.box([0.1, 0.05, wz1 - wz0 + 0.08], WOOD, { at: [X0, y, wm] });
    for (const z of [wz0, wm, wz1]) shell.box([0.07, wy1 - wy0, 0.05], WOOD, { at: [X0, (wy0 + wy1) / 2, z] });
    for (let i = 1; i < 10; i++)
      shell.rod([X0, wy0, wz0 + (i * (wz1 - wz0)) / 10], [X0, wy1, wz0 + (i * (wz1 - wz0)) / 10], 0.007, '#5d6a66');
    // A money plant in a bottle on the sill.
    k.turned(
      [
        [0, 0],
        [0.036, 0],
        [0.038, 0.09],
        [0.016, 0.13],
        [0.016, 0.16],
      ],
      '#9fc8bd',
      { at: [X0 + 0.07, wy0 + 0.03, wz1 - 0.16] },
    );
    for (let i = 0; i < 8; i++) {
      const a = i * 1.1;
      k.of('leaf').add(new THREE.CircleGeometry(0.045, 8).scale(0.8, 1.15, 1), i % 2 ? '#5f9a55' : '#86b765', {
        at: [X0 + 0.09 + 0.07 * Math.cos(a), wy0 + 0.2 + 0.018 * i, wz1 - 0.16 + 0.08 * Math.sin(a)],
        turn: [-35 + i * 9, a * 57, 0],
      });
    }
    k.of(null);

    // The mirrors: carved frames, a small shelf below each with a comb, powder, oil.
    const frame = (x: number, y: number, z: number, back: boolean) => {
      const f = back ? 1 : -1;
      for (const s of [-1, 1])
        k.soft([0.055, MH + 0.1, 0.045], 0.012, grain, { at: [x + s * (MW / 2 + 0.022), y, z] }).soft(
          [MW + 0.1, 0.055, 0.045],
          0.012,
          grain,
          { at: [x, y + s * (MH / 2 + 0.022), z] },
        );
      for (let i = -2; i <= 2; i++)
        k.ball(0.02, '#a87d55', { at: [x + i * 0.06, y + MH / 2 + 0.06 - Math.abs(i) * 0.008, z], scale: [1.2, 1, 0.8] });
      k.soft([MW + 0.06, 0.022, 0.11], 0.006, grain, { at: [x, y - MH / 2 - 0.09, z + f * 0.04] });
    };
    const panes: { mesh: THREE.Mesh; line: THREE.Mesh; low: THREE.MeshBasicMaterial; at: P3; f: number }[] = [];
    const hang = (at: P3, girl: boolean, back: boolean) => {
      const f = back ? 1 : -1,
        mesh = girl ? glass(u, '#a9c8ee', '#4e86a0', '#cfe2ea', true) : glass(u, '#f0c98a', '#4f8f7c', '#f3dcb4', false),
        low = drawing(girl),
        line = new THREE.Mesh(new THREE.PlaneGeometry(MH * 0.6, MH * 0.96).translate(0, MH * 0.48, 0), low);
      mesh.position.set(...at);
      mesh.rotation.y = back ? 0 : Math.PI;
      mesh.frustumCulled = false;
      line.position.set(at[0], at[1] - MH * 0.49, at[2] + f * 0.006);
      line.rotation.y = mesh.rotation.y;
      line.renderOrder = 4;
      group.add(mesh, line);
      frame(at[0], at[1], at[2], back);
      panes.push({ mesh, line, low, at, f });
    };
    if (sit) hang([-0.62, 1.58, Z0 + 0.03], true, true);
    else {
      hang([0, MY, Z1 - 0.025], false, false);
      hang([HER[0], MY, Z1 - 0.025], true, false);
    }
    if (!sit)
      for (const [x, c] of [
        [-0.13, '#5f8f86'],
        [0.1, '#d9a441'],
        [HER[0] - 0.12, '#d98a9a'],
        [HER[0] + 0.13, '#e9e2cf'],
      ] as const)
        k.turned(
          [
            [0, 0],
            [0.02, 0],
            [0.022, 0.07],
            [0.012, 0.085],
            [0.012, 0.1],
            [0, 0.1],
          ],
          c,
          { at: [x, MY - MH / 2 - 0.08, Z1 - 0.08] },
        );

    // The bed: across the back wall in the morning, under the two who sit on its edge in the afternoon.
    const bx = sit ? 0.2 : 1.42,
      bz = sit ? -0.52 : -1.82,
      bw = sit ? 2.1 : 1.9,
      bl = sit ? 1.6 : 0.9;
    k.box([bw, 0.07, bl], grain, { at: [bx, 0.29, bz] });
    for (const x of [-1, 1])
      for (const z of [-1, 1]) k.box([0.07, 0.3, 0.07], WOOD, { at: [bx + x * (bw / 2 - 0.06), 0.15, bz + z * (bl / 2 - 0.06)] });
    k.soft(
      [bw - 0.02, 0.1, bl - 0.02],
      0.04,
      (p) => {
        const a = Math.floor(p.x * 7 + 30) % 2 === Math.floor(p.z * 7 + 30) % 2;
        return a
          ? mix('#f1e6cd', '#e4d5b4', 0.5 + 0.5 * Math.sin(p.x * 3))
          : new THREE.Color(Math.floor(p.x * 7 + 30) % 3 ? '#d98a78' : '#7fae9f');
      },
      { at: [bx, BED - 0.05, bz], of: 'cloth' },
    );
    k.soft([0.46, 0.12, 0.3], 0.05, '#f7f1e2', { at: [bx + bw / 2 - 0.34, BED + 0.05, bz - bl / 2 + 0.24], turn: [0, 6, 0] });
    // A shelf of school books, a globe, a radio; a wall calendar with days marked; two school bags on pegs.
    const sx = sit ? 1.32 : -0.72,
      sz = Z0 + 0.13;
    k.soft([0.86, 0.03, 0.22], 0.008, grain, { at: [sx, 1.42, sz] });
    for (let i = 0; i < 11; i++) {
      const h = 0.17 + ((i * 7) % 5) * 0.012;
      k.box([0.036, h, 0.15], ['#3f6f86', '#c2713f', '#6a8650', '#a8483f', '#d8b35c'][i % 5]!, {
        at: [sx - 0.36 + i * 0.043, 1.435 + h / 2, sz],
        turn: [0, 0, i === 10 ? -14 : 0],
      });
    }
    k.ball(0.075, (p) => (Math.sin(p.x * 60) * Math.sin(p.y * 50) > 0.2 ? new THREE.Color('#8fb06a') : new THREE.Color('#5d9ab8')), {
      at: [sx + 0.28, 1.545, sz],
    }).turned(
      [
        [0, 0],
        [0.05, 0],
        [0.012, 0.02],
        [0.012, 0.04],
      ],
      WOOD,
      { at: [sx + 0.28, 1.435, sz] },
    );
    const cal: P3 = sit ? [0.86, 1.62, Z0 + 0.012] : [0.55, 1.62, Z0 + 0.012];
    k.box([0.34, 0.44, 0.008], '#fbf7ea', { at: cal }).box([0.34, 0.15, 0.01], '#6fa3b8', { at: [cal[0], cal[1] + 0.145, cal[2] + 0.002] });
    for (let i = 0; i < 28; i++)
      k.box([0.026, 0.02, 0.003], i > 8 && i < 13 ? '#d2705a' : i < 9 && i > 5 ? '#e9c46a' : '#c9c6b8', {
        at: [cal[0] - 0.126 + (i % 7) * 0.042, cal[1] + 0.03 - Math.floor(i / 7) * 0.052, cal[2] + 0.006],
      });
    for (const [x, c] of sit ? ([[-1.25, '#a8475a']] as const) : ([[-1.1, '#2f6f8f']] as const)) {
      m.rod([x, 1.36, Z0 + 0.01], [x, 1.37, Z0 + 0.09], 0.01, '#8f9a98');
      k.soft([0.28, 0.34, 0.12], 0.045, c, { at: [x, 1.13, Z0 + 0.09] }).soft([0.2, 0.14, 0.04], 0.018, '#e0c9a0', {
        at: [x, 1.05, Z0 + 0.16],
      });
    }
    const dial = clock();
    dial.position.set(sit ? 0.28 : 1.2, 2.12, Z0 + 0.03);
    dial.scale.setScalar(2);
    group.add(dial);

    // What helps, in the afternoon room: clean cloth drying in the sun, a small diary, a plate of real food, a ball.
    const KAPOR: P3 = [-1.34, 0.84, 1.2],
      DIARY: P3 = [0.98, BED + 0.045, -0.02],
      PLATE: P3 = [-0.66, 0.5, 0.62],
      BALL: P3 = [1.18, 0.11, 0.98],
      loose = new THREE.Group();
    group.add(loose);
    let cloths: THREE.Mesh | null = null,
      page: THREE.Mesh | null = null,
      ball: THREE.Mesh | null = null;
    const steam: THREE.Sprite[] = [];
    if (sit) {
      for (const z of [-0.4, 0.4]) {
        m.rod([KAPOR[0] - 0.16, 0, KAPOR[2] + z], [KAPOR[0] + 0.02, KAPOR[1], KAPOR[2] + z], 0.012, '#aeb6b2').rod(
          [KAPOR[0] + 0.18, 0, KAPOR[2] + z],
          [KAPOR[0], KAPOR[1], KAPOR[2] + z],
          0.012,
          '#aeb6b2',
        );
      }
      m.rod([KAPOR[0], KAPOR[1], KAPOR[2] - 0.44], [KAPOR[0], KAPOR[1], KAPOR[2] + 0.44], 0.011, '#aeb6b2').rod(
        [KAPOR[0] - 0.13, 0.12, KAPOR[2] - 0.4],
        [KAPOR[0] - 0.13, 0.12, KAPOR[2] + 0.4],
        0.009,
        '#aeb6b2',
      );
      const q = new Kit(high).of('cloth');
      for (const [z, c, d] of [
        [-0.25, '#f6f3e8', '#e6e2d2'],
        [0.02, '#f2dfe2', '#e2cbd0'],
        [0.27, '#e3ecef', '#cfdde2'],
      ] as const)
        for (const s of [-1, 1]) {
          const rows: P3[][] = [];
          for (let i = 0; i <= 8; i++)
            rows.push(
              Array.from(
                { length: 9 },
                (_, j) =>
                  [
                    s * (0.014 + 0.018 * (i / 8)) + 0.006 * Math.sin(j * 1.1 + i * 0.4),
                    -(i / 8) * (s > 0 ? 0.3 : 0.24),
                    z + (j / 8 - 0.5) * 0.21,
                  ] as P3,
              ),
            );
          q.sheet(rows, (p) => mix(c, d, 0.5 + 0.5 * Math.sin(p.z * 70)));
        }
      cloths = new THREE.Mesh(q.merge(), placeMaterial(u, { grain: 0.05, side: THREE.DoubleSide }));
      cloths.position.set(...KAPOR);
      cloths.castShadow = true;
      loose.add(cloths);
      // A small packet of pads on the sill beside it: no name, no fuss.
      k.soft([0.1, 0.11, 0.19], 0.02, '#8fb8d8', { at: [X0 + 0.09, wy0 + 0.085, wz0 + 0.3] }).box([0.102, 0.05, 0.12], '#f7f5ec', {
        at: [X0 + 0.0905, wy0 + 0.09, wz0 + 0.3],
      });
      const d = new Kit(high);
      d.soft([0.24, 0.018, 0.17], 0.005, '#4f7a6c').box([0.225, 0.014, 0.155], '#f7f1df', { at: [0, 0.011, 0] });
      for (let i = 0; i < 14; i++)
        d.box([0.02, 0.002, 0.017], i > 3 && i < 8 ? '#d2705a' : i > 1 && i < 4 ? '#e9c46a' : '#c8d0c6', {
          at: [-0.09 + (i % 7) * 0.03, 0.019, -0.035 + Math.floor(i / 7) * 0.045],
        });
      d.rod([0.06, 0.026, 0.05], [0.15, 0.024, 0.01], 0.004, '#2f4f7a');
      page = new THREE.Mesh(d.merge(), placeMaterial(u, { grain: 0 }));
      page.position.set(...DIARY);
      page.rotation.y = -0.35;
      page.castShadow = true;
      loose.add(page);
      k.soft([0.42, 0.03, 0.42], 0.01, grain, { at: [PLATE[0], PLATE[1] - 0.02, PLATE[2]] });
      for (const a of [-0.16, 0.16])
        for (const b of [-0.16, 0.16])
          k.rod([PLATE[0] + a * 1.1, 0, PLATE[2] + b * 1.1], [PLATE[0] + a, PLATE[1] - 0.03, PLATE[2] + b], 0.014, WOOD);
      m.turned(
        [
          [0, 0],
          [0.12, 0],
          [0.145, 0.018],
          [0.15, 0.024],
          [0.14, 0.02],
          [0.118, 0.006],
          [0, 0.006],
        ],
        '#c9d0cd',
        { at: PLATE },
        32,
      );
      k.ball(0.06, '#fbf8ec', { at: [PLATE[0] - 0.02, PLATE[1] + 0.012, PLATE[2] - 0.03], scale: [1.2, 0.62, 1.05] })
        .ball(0.028, '#fffdf4', { at: [PLATE[0] + 0.075, PLATE[1] + 0.022, PLATE[2] - 0.01], scale: [1, 0.7, 1.2] })
        .ball(0.014, '#eeb03f', { at: [PLATE[0] + 0.075, PLATE[1] + 0.037, PLATE[2] - 0.006] })
        .ball(0.032, '#c98a35', { at: [PLATE[0] - 0.075, PLATE[1] + 0.012, PLATE[2] + 0.045], scale: [1.2, 0.4, 1] });
      for (let i = 0; i < 9; i++)
        k.ball(0.014, i % 2 ? '#4f8a43' : '#6da552', {
          at: [
            PLATE[0] + 0.02 + 0.03 * Math.cos(i * 0.9),
            PLATE[1] + 0.014 + (i % 3) * 0.004,
            PLATE[2] + 0.066 + 0.018 * Math.sin(i * 1.7),
          ],
          scale: [1.5, 0.6, 1],
        });
      m.turned(
        [
          [0, 0],
          [0.03, 0],
          [0.036, 0.1],
          [0.033, 0.1],
          [0.028, 0.006],
        ],
        '#bcd3da',
        { at: [PLATE[0] + 0.16, PLATE[1] - 0.005, PLATE[2] - 0.13] },
      );
      ball = new THREE.Mesh(
        new Kit(high)
          .ball(0.11, (p) => (Math.sin(Math.atan2(p.z, p.x) * 3) > 0 ? new THREE.Color('#d96a4a') : new THREE.Color('#f3ead2')))
          .merge(),
        placeMaterial(u, { grain: 0.02, roughness: 0.6 }),
      );
      ball.castShadow = true;
      loose.add(ball);
      for (let i = 0; i < 3; i++) {
        const p = new THREE.Sprite(
          new THREE.SpriteMaterial({ map: softDot(), color: '#fff8ea', transparent: true, opacity: 0, depthWrite: false }),
        );
        p.renderOrder = 6;
        group.add(p);
        steam.push(p);
      }
    } else {
      // Morning: his bat in the corner, two pairs of school shoes, a stool with folded clothes.
      k.soft([0.1, 0.5, 0.035], 0.012, '#d8b479', { at: [2.28, 0.3, 0.5], turn: [0, 40, 8] }).rod(
        [2.31, 0.54, 0.5],
        [2.345, 0.84, 0.5],
        0.016,
        '#3a4a5c',
      );
      for (const [x, c] of [
        [-0.98, '#f1efe6'],
        [-0.87, '#f1efe6'],
        [1.86, '#26282b'],
        [1.96, '#26282b'],
      ] as const)
        k.soft([0.08, 0.06, 0.23], 0.025, c, { at: [x, 0.035, 0.6], turn: [0, x * 9, 0] });
      k.soft([0.36, 0.03, 0.34], 0.01, grain, { at: [-0.95, 0.46, -0.1] });
      for (const a of [-0.14, 0.14])
        for (const b of [-0.13, 0.13]) k.rod([-0.95 + a * 1.1, 0, -0.1 + b * 1.1], [-0.95 + a, 0.45, -0.1 + b], 0.014, WOOD);
      for (const [i, c] of ['#f4f1e6', '#7e8fb8', '#d9e6ee'].entries())
        k.soft([0.27, 0.04, 0.21], 0.016, c, { at: [-0.95, 0.495 + i * 0.04, -0.1], turn: [0, i * 5 - 4, 0] });
    }

    const walls = new THREE.Mesh(shell.merge(), placeMaterial(u, { grain: 0.07 })),
      things = new THREE.Mesh(k.merge(), placeMaterial(u, { grain: 0.06, side: THREE.DoubleSide })),
      metal = new THREE.Mesh(m.merge(), placeMaterial(u, { roughness: 0.4, metalness: 0.4, grain: 0 }));
    for (const x of [walls, things, metal]) {
      x.castShadow = x !== walls;
      x.receiveShadow = true;
      x.frustumCulled = false;
      group.add(x);
    }

    // Morning or afternoon outside, trees close to the window; the light falls in through it.
    const dome = sky(u, { top: '#86b4cf', low: '#f1e4c4', glow: '#ffd995', sun: new THREE.Vector3(-1, 0.35, 0.2), cloud: 0.5 }),
      green = new Kit(high);
    group.add(dome);
    for (let i = 0; i < (high ? 26 : 14); i++) {
      const a = i * 2.39996,
        q = Math.sqrt(i / 26);
      green.ball(0.42 + (i % 4) * 0.1, i % 3 ? '#7fa558' : '#98b966', {
        at: [X0 - 3.4 - (i % 3) * 0.4, 1.0 + 1.5 * q * Math.sin(a), wm + 2.3 * q * Math.cos(a)],
        scale: [0.7, 0.8, 1],
      });
    }
    green.rod([X0 - 3.5, -0.4, wm + 0.3], [X0 - 3.4, 1.4, wm + 0.1], 0.13, '#7a5d43');
    const leaves = new THREE.Mesh(green.merge(), placeMaterial(u, { grain: 0.16, roughness: 1 }));
    leaves.frustumCulled = false;
    group.add(leaves);
    const beam = beamMesh('#ffd9a0', X0, wz0, wz1, wy0, wy1);
    group.add(beam);
    const fall: P3[][] = [];
    for (let i = 0; i <= 12; i++)
      fall.push(
        Array.from(
          { length: 19 },
          (_, j) => [0.02 * Math.sin(j * 1.6), -(i / 12) * 1.26, -(j / 18) * 0.32 * (1 - 0.35 * Math.sin((i / 12) * Math.PI))] as P3,
        ),
      );
    const curtain = new THREE.Mesh(
      new Kit(high)
        .of('cloth')
        .sheet(fall, (p) => mix('#e2b45f', '#f3d999', 0.5 + 0.5 * Math.sin(p.z * 60)))
        .merge(),
      placeMaterial(u, { grain: 0.05, side: THREE.DoubleSide }),
    );
    curtain.position.set(X0 + 0.08, wy1 + 0.07, wz1 + 0.14);
    curtain.castShadow = true;
    group.add(curtain);

    // Her school bag, when she holds it before her.
    const bag = satchel(high, u);
    bag.position.set(sit ? 0 : HER[0], sit ? 0.84 : 1.09, sit ? 0.21 : 0.25);
    group.add(bag);
    // The pictures of the phone, round every frame.
    const card = perfect(),
      cards = panes.flatMap((p) =>
        [0, 1, 2, 3, 4, 5].map((i) => {
          const a = -0.5 + (i * Math.PI) / 3,
            q = new THREE.Mesh(
              new THREE.PlaneGeometry(0.15, 0.1875),
              new THREE.MeshBasicMaterial({ map: card, transparent: true, opacity: 0, depthWrite: false, side: THREE.DoubleSide }),
            );
          q.rotation.y = p.mesh.rotation.y;
          q.renderOrder = 6;
          group.add(q);
          return { q, p, a, i };
        }),
      );

    let grow = 0,
      shown = 0,
      stir = 0,
      roll = 0;
    return {
      group,
      hero: 'hero',
      cast: sit
        ? [
            { id: 'hero', who: 'meem', at: [0, 0, 0], turn: 4, pose: 'sit' },
            {
              id: 'near',
              who: 'khala',
              at: [0.56, 0, 0],
              turn: -8,
              pose: 'toRight',
              look: { tint: { cloth: '#ffd9b0', scarf: '#fff0d8' } },
            },
            { id: 'by', who: 'raju', at: [1.62, 0, 0.5], turn: 250, pose: 'stand' },
            { id: 'baba', who: 'karim', at: [-1.12, 0, 0.2], turn: 98, pose: 'stand' },
          ]
        : [
            { id: 'hero', who: 'raju', at: [0, 0, 0], turn: 0, pose: 'voice' },
            { id: 'by', who: 'meem', at: HER, turn: 0, pose: 'bagHeld' },
            {
              id: 'near',
              who: 'khala',
              at: [0.55, 0, -0.92],
              turn: 0,
              pose: 'standing',
              look: { tint: { cloth: '#ffd9b0', scarf: '#fff0d8' } },
            },
            { id: 'baba', who: 'karim', at: [-0.42, 0, -1.2], turn: 18, pose: 'stand' },
            {
              id: 'atithi',
              who: 'rahima',
              at: [1.95, 0, -0.72],
              turn: -48,
              pose: 'stand',
              look: { tint: { cloth: '#d7c2f0', scarf: '#efe2ff' } },
            },
          ],
      light: sit
        ? { sun: '#ffdca6', sunAt: [-3.2, 2.5, 2.5], sunPower: 3.0, sky: '#dfe6df', ground: '#97705c', fill: 1.05, air: 0.85 }
        : { sun: '#ffe6bf', sunAt: [-3.0, 2.4, 1.5], sunPower: 2.7, sky: '#e2ebe6', ground: '#a07c66', fill: 1.15, air: 0.9 },
      shots: {
        wide: {
          target: sit ? [0.2, 0.98, 0] : [0.55, 1.12, -0.1],
          dir: sit ? [0.24, 0.16, 1] : [0.05, 0.07, 1],
          radius: sit ? 1.3 : 1.25,
          fov: 52,
          tall: sit ? [0.2, 1.0, 0] : [0.55, 1.12, -0.1],
        },
        // Both faces through the two frames; then one frame; then over a shoulder into the glass.
        mirrors: { target: [0.55, 1.22, 0.55], dir: [0, 0.02, 1], radius: 0.92, fov: 44, tall: [0.55, 1.22, 0.55] },
        face: {
          target: sit ? [0, 1.12, 0.06] : [0, 1.34, 0.05],
          dir: sit ? [0.36, 0.0, 1] : [0.06, -0.02, 1],
          radius: sit ? 0.26 : 0.27,
          fov: 34,
        },
        her: { target: sit ? [0, 0.96, 0.08] : [HER[0], 1.3, 0.08], dir: sit ? [0.3, 0.1, 1] : [-0.06, 0, 1], radius: 0.36, fov: 36 },
        glass: {
          target: sit ? [-0.62, 1.58, Z0] : [0.02, 1.26, 0.8],
          dir: sit ? [0.2, 0.02, 1] : [-0.42, 0.14, -1],
          radius: sit ? 0.5 : 0.48,
          fov: 40,
        },
        glass2: {
          target: sit ? [-0.62, 1.58, Z0] : [HER[0], 1.26, 0.8],
          dir: sit ? [0.4, 0.04, 1] : [0.42, 0.14, -1],
          radius: sit ? 0.44 : 0.48,
          fov: 40,
        },
        over: {
          target: sit ? [0, 1.3, -0.6] : [0.55, 1.24, 0.6],
          dir: sit ? [0.16, 0.04, 1] : [0, 0.12, -1],
          radius: sit ? 0.78 : 0.98,
          fov: sit ? 46 : 54,
          tall: sit ? [-0.2, 1.32, -0.6] : [0.55, 1.24, 0.6],
        },
        room: { target: [0.75, 1.15, -0.5], dir: [-0.12, 0.1, 1], radius: 1.3, fov: 54, tall: [0.8, 1.15, -0.5] },
        guest: { target: sit ? [0.56, 1.1, 0] : [1.6, 1.32, -0.42], dir: [-0.5, 0.06, 1], radius: 0.6, fov: 42 },
        ma: { target: sit ? [0.56, 1.18, 0.04] : [0.55, 1.4, -0.9], dir: sit ? [-0.45, 0.01, 1] : [0, 0.02, 1], radius: 0.3, fov: 36 },
        pair: { target: sit ? [0.27, 0.97, 0.05] : [0.3, 1.25, -0.4], dir: [0.1, 0.09, 1], radius: 0.7, fov: 42 },
        all: { target: [0.2, 1.05, 0.1], dir: [0.1, 0.12, 1], radius: 1.45, fov: 54, tall: [0.25, 1.05, 0.1] },
        things: {
          target: sit ? [-0.1, 0.6, 0.6] : [0.5, 1, 0],
          dir: [0.12, 0.42, 1],
          radius: 1.55,
          fov: 56,
          tall: sit ? [-0.1, 0.62, 0.6] : [0.5, 1, 0],
        },
        kapor: { target: [KAPOR[0], 0.74, KAPOR[2]], dir: [0.9, 0.18, 0.5], radius: 0.45, fov: 42 },
        diary: { target: DIARY, dir: [-0.12, 0.85, 1], radius: 0.24, fov: 38 },
        plate: { target: [PLATE[0], PLATE[1] + 0.02, PLATE[2]], dir: [0.2, 0.8, 1], radius: 0.26, fov: 38 },
        ball: { target: [BALL[0] - 0.12, BALL[1], BALL[2]], dir: [-0.3, 0.5, 1], radius: 0.4, fov: 40 },
      },
      marks: {
        glass: sit ? [-0.62, 1.58, Z0 + 0.06] : [0, MY, Z1 - 0.06],
        glass2: sit ? [-0.62, 1.58, Z0 + 0.06] : [HER[0], MY, Z1 - 0.06],
        window: [X0 + 0.06, 1.5, wm],
        calendar: [cal[0], cal[1], cal[2] + 0.04],
        kapor: [KAPOR[0] + 0.04, KAPOR[1] - 0.12, KAPOR[2]],
        diary: [DIARY[0], DIARY[1] + 0.04, DIARY[2]],
        plate: [PLATE[0], PLATE[1] + 0.07, PLATE[2]],
        ball: BALL,
      },
      update(t, dt, moving, stretch, s, still) {
        const to = (now: number, want: number, rate: number) => (still ? want : THREE.MathUtils.damp(now, want, rate, dt)),
          dim = 1 - 0.85 * u.uDim.value,
          tick = moving ? t : 1.2,
          asked = s.touch.length > 0,
          done = (n: string) => asked && !s.touch.includes(n);
        (dome.material as THREE.ShaderMaterial).uniforms.uT!.value = t;
        stir = to(stir, stretch, 1.4);
        grow = to(grow, s.glow.includes('grow') ? 1 : 0, 0.8);
        shown = to(shown, s.glow.includes('chobi') ? 1 : 0, 1.4);
        const drawn = Math.min(1, grow * 3);
        for (const p of panes) {
          const q = (p.mesh.material as THREE.ShaderMaterial).uniforms;
          q.uT!.value = tick;
          q.uStir!.value = stir;
          q.uHush!.value = drawn;
          p.low.opacity = 0.95 * drawn * dim;
          p.line.visible = drawn > 0.01;
          const h = 0.68 + 0.32 * grow;
          p.line.scale.set(0.74 + 0.26 * grow, h, 1);
        }
        for (const { q, p, a, i } of cards) {
          const f = Math.min(1, Math.max(0, shown * 2.2 - i * 0.2));
          q.visible = f > 0.01;
          q.material.opacity = 0.92 * f * dim;
          q.position.set(
            p.at[0] + Math.cos(a) * 0.36,
            p.at[1] + Math.sin(a) * 0.46 + 0.006 * Math.sin(tick * 0.7 + i),
            p.at[2] + p.f * (0.05 + 0.004 * i),
          );
          q.scale.setScalar(0.6 + 0.4 * f);
        }
        const her = s.poses[sit ? 'hero' : 'by'] ?? (sit ? 'sit' : 'bagHeld');
        bag.visible = (her === 'bagHeld' || her === 'bagSit') && !s.away.includes(sit ? 'hero' : 'by');
        (beam.material as THREE.ShaderMaterial).uniforms.uOn!.value = 0.42 * dim;
        curtain.rotation.y = 0.06 * Math.sin(tick * 0.7);
        leaves.position.y = 0.03 * Math.sin(tick * 0.5);
        if (cloths) cloths.rotation.x = 0.03 * Math.sin(tick * 1.1);
        if (page) page.scale.setScalar(1 + 0.05 * (s.glow.includes('diary') || done('diary') ? 1 : 0));
        if (ball) {
          roll = to(roll, s.glow.includes('ball') || done('ball') ? 1 : 0, 1.6);
          ball.position.set(BALL[0] - 0.3 * roll, BALL[1], BALL[2]);
          ball.rotation.z = 2.7 * roll;
        }
        steam.forEach((q, i) => {
          const c = (tick * 0.22 + i / 3) % 1;
          q.position.set(PLATE[0] - 0.02 + 0.012 * Math.sin(tick + i * 2), PLATE[1] + 0.06 + 0.16 * c, PLATE[2] - 0.03);
          q.scale.setScalar(0.05 + 0.07 * c);
          q.material.opacity = 0.16 * Math.sin(Math.PI * c) * dim;
        });
      },
    };
  };
/** Morning: the two before their mirrors. Afternoon: she and her mother on the edge of the bed. */
export const ayna = make(false);
export const bichana = make(true);
