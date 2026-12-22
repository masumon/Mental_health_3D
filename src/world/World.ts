import * as THREE from 'three';
import { PALETTES, type WorldName } from './palettes';

/**
 * The calm place around the content: a wide wetland at first light, with a water lily that
 * opens and closes with the breathing guide. Everything is made by this code, so there is
 * no outside asset in it. The sky and hills are one function of direction, and the water
 * calls the same function for its reflection, which keeps the whole scene to a few draws.
 */
const SKY = /* glsl */ `
uniform vec3 uTop, uMid, uHorizon, uSun, uCloud, uHill0, uHill1, uHill2, uMist, uSunDir;
uniform float uTime, uBreath, uSunPower, uStars;
float h21(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float vn(vec2 x){ vec2 i = floor(x), f = fract(x); f = f*f*(3.-2.*f);
  return mix(mix(h21(i), h21(i+vec2(1,0)), f.x), mix(h21(i+vec2(0,1)), h21(i+vec2(1,1)), f.x), f.y); }
float fbm(vec2 p){ float v = 0., a = .5; for (int i = 0; i < OCT; i++) { v += a * vn(p); p = p * 2.03 + 17.1; a *= .5; } return v; }
vec3 hill(vec3 col, vec3 d, float az, float base, float amp, float freq, float seed, vec3 tint, float haze){
  float h = base + amp * (fbm(vec2(az * freq + seed, seed)) - .35);
  float m = smoothstep(-.0015, .0025, h - d.y);
  float fog = exp(-max(d.y, 0.) * haze);
  float drift = .82 + .3 * fbm(vec2(az * 5. + uTime * .012 + seed, d.y * 22.));
  return mix(col, mix(tint, uMist, clamp(fog * drift, 0., 1.)), m);
}
vec3 world(vec3 d){
  float t = clamp(d.y, 0., 1.);
  vec3 col = mix(uHorizon, uMid, smoothstep(0., .22, t));
  col = mix(col, uTop, smoothstep(.12, .72, t));
  float s = max(dot(d, uSunDir), 0.);
  float swell = .8 + .45 * uBreath;
  vec2 cp = d.xz / (d.y + .16);
  float c = fbm(cp * vec2(.75, 1.5) + vec2(uTime * .011, 0.));
  c = smoothstep(.46, .82, c) * smoothstep(.03, .3, d.y);
  col = mix(col, uCloud, c * .55);
  if (uStars > 0. && STARRY > 0) {
    vec2 g = floor(d.xy * 190.); float r = h21(g);
    col += step(.9972, r) * smoothstep(.12, .4, d.y) * (.45 + .3 * sin(uTime * .6 + r * 900.)) * (1. - c);
  }
  col += uSun * uSunPower * swell * (.26 * pow(s, 40.) + .13 * pow(s, 6.));
  col = mix(col, uSun * 1.12, smoothstep(.99895, .9992, s) * .92);
  float az = atan(d.x, -d.z);
  col = hill(col, d, az, .092, .11, 2.3, 3.7, uHill0, 13.);
  col = hill(col, d, az, .052, .085, 3.4, 9.1, uHill1, 24.);
  col = hill(col, d, az, .018, .05, 6.5, 21.3, uHill2, 60.);
  return col;
}`;

const WATER = /* glsl */ `
uniform vec3 uDeep; varying vec3 vW;
float height(vec2 p){
  float r = length(p);
  float w = .55 * vn(p * vec2(1.1, 2.3) + vec2(uTime * .16, uTime * .11)) + .3 * vn(p * vec2(3.1, 5.7) - vec2(uTime * .2, uTime * .13)) + .1 * vn(p * 13. + uTime * .35);
  return w + .34 * sin(r * 8.5 - uTime * 1.25) * exp(-r * .85) * (.35 + .65 * uBreath);
}
void main(){
  vec3 v = normalize(vW - cameraPosition);
  float dist = length(vW - cameraPosition);
  vec2 p = vW.xz; float e = .012 + dist * .004;
  float h = height(p);
  vec2 g = vec2(height(p + vec2(e, 0.)) - h, height(p + vec2(0., e)) - h) / e;
  float calm = .05 / (1. + dist * .09 + dist * dist * .02);
  vec3 n = normalize(vec3(-g.x * calm, 1., -g.y * calm));
  vec3 r = reflect(v, n); r.y = abs(r.y);
  float f = .05 + .95 * pow(1. - max(dot(-v, n), 0.), 4.);
  vec3 col = mix(uDeep, world(normalize(r)), clamp(.32 + f, 0., 1.));
  float s = max(dot(normalize(r), uSunDir), 0.);
  col += uSun * uSunPower * min(pow(s, 260.), .8) * .22;
  col = mix(col, mix(uHorizon, uMist, .5), smoothstep(6., 46., dist) * .72);
  gl_FragColor = vec4(col, mix(.72, 1., smoothstep(1.5, 9., dist)));
  #include <colorspace_fragment>
}`;

const PETALS = [
  { n: 9, len: 0.36, wide: 0.115, shut: 1.12, open: 0.1, twist: 0 },
  { n: 9, len: 0.34, wide: 0.105, shut: 1.22, open: 0.42, twist: 0.35 },
  { n: 7, len: 0.3, wide: 0.09, shut: 1.3, open: 0.74, twist: 0.1 },
  { n: 6, len: 0.24, wide: 0.07, shut: 1.4, open: 1.02, twist: 0.5 },
];

export interface WorldOptions { canvas: HTMLCanvasElement; world: WorldName; place?: Place; lite: boolean; still?: boolean }
type Place = 'home' | 'calm';
/** Where the camera looks, as height at the flower: tall screens, wide screens. */
const LOOK: Record<Place, [number, number]> = { home: [0.63, 0.5], calm: [0.7, 0.52] };

export class World {
  private renderer: THREE.WebGLRenderer;
  private scene = new THREE.Scene();
  private camera = new THREE.PerspectiveCamera(42, 1, 0.1, 120);
  private u: Record<string, { value: any }>;
  private flowers: { group: THREE.Group; petals: THREE.InstancedMesh[]; lag: number; most: number; size: number; at: THREE.Vector3 }[] = [];
  private pads!: THREE.InstancedMesh;
  private padAt: { x: number; z: number; s: number; r: number; p: number }[] = [];
  private petalColor = new THREE.Color();
  private petalMat: THREE.MeshStandardMaterial;
  private padMat: THREE.MeshStandardMaterial;
  private boat = new THREE.Group();
  private boatMat = new THREE.MeshBasicMaterial({ side: THREE.DoubleSide });
  private boatTwin = new THREE.MeshBasicMaterial({ side: THREE.DoubleSide, transparent: true, opacity: 0.35 });
  private sun = new THREE.DirectionalLight('#fff', 2);
  private sky = new THREE.HemisphereLight('#fff', '#888', 1.6);
  private breath = 0.7;
  private tween: { from: number; to: number; at: number; seconds: number } | null = null;
  private height: number[] = [...LOOK.home];
  private place: Place = 'home';
  private raf = 0;
  private last = 0;
  private time = 40;
  private visible = true;
  private watch: ResizeObserver;
  private look = { x: 0, y: 0, tx: 0, ty: 0 };
  private slow = 0;
  private scale: number;
  private readonly onVisible = () => { this.visible = !document.hidden; if (this.visible) this.start(); };
  onLost?: () => void;

  constructor(private o: WorldOptions) {
    this.renderer = new THREE.WebGLRenderer({ canvas: o.canvas, antialias: true, powerPreference: 'low-power' });
    this.scale = Math.min(devicePixelRatio || 1, o.lite ? 1.1 : 1.75);
    this.renderer.setPixelRatio(this.scale);
    o.canvas.addEventListener('webglcontextlost', (e) => { e.preventDefault(); this.stop(); this.onLost?.(); });
    const v = () => ({ value: new THREE.Color() });
    this.u = {
      uTop: v(), uMid: v(), uHorizon: v(), uSun: v(), uCloud: v(), uHill0: v(), uHill1: v(), uHill2: v(), uMist: v(), uDeep: v(),
      uSunDir: { value: new THREE.Vector3() }, uTime: { value: 0 }, uBreath: { value: 0 }, uSunPower: { value: 1 }, uStars: { value: 0 },
      uReed: v(), uMote: v(),
    };
    const defines = { OCT: o.lite ? 3 : 4 };
    const dome = new THREE.Mesh(new THREE.SphereGeometry(100, 24, 16), new THREE.ShaderMaterial({
      uniforms: this.u, defines, side: THREE.BackSide, depthWrite: false,
      vertexShader: 'varying vec3 vD; void main(){ vD = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }',
      fragmentShader: `#define STARRY 1\n${SKY} varying vec3 vD; void main(){ gl_FragColor = vec4(world(normalize(vD)), 1.);\n#include <colorspace_fragment>\n}`,
    }));
    dome.renderOrder = -10;
    const water = new THREE.Mesh(new THREE.PlaneGeometry(200, 200).rotateX(-Math.PI / 2), new THREE.ShaderMaterial({
      uniforms: this.u, defines, transparent: true,
      vertexShader: 'varying vec3 vW; void main(){ vW = (modelMatrix * vec4(position, 1.)).xyz; gl_Position = projectionMatrix * viewMatrix * vec4(vW, 1.); }',
      fragmentShader: `#define STARRY 0\n${SKY}${WATER}`,
    }));
    this.petalMat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.62, side: THREE.DoubleSide });
    this.padMat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.42, side: THREE.DoubleSide });
    this.makeReeds();
    this.makeMotes(o.lite ? 26 : 60);
    this.makePads(o.lite ? 16 : 26);
    this.makeFlower(new THREE.Vector3(0, 0.03, 0), 1, 0, 1);
    this.makeFlower(new THREE.Vector3(-1.35, 0.02, -2.1), 0.8, 0.7, 0.7);
    this.makeFlower(new THREE.Vector3(1.75, 0.02, -3.6), 0.85, 1.3, 0.55);
    this.makeBoat();
    this.scene.add(dome, water, this.sun, this.sky);
    this.setPlace(o.place ?? 'home');
    this.height = [...LOOK[this.place]];
    this.setWorld(o.world);
    this.watch = new ResizeObserver(() => this.resize());
    this.watch.observe(o.canvas);
    this.resize();
    document.addEventListener('visibilitychange', this.onVisible);
    if (!o.still) this.start();
  }

  setWorld(name: WorldName) {
    const p = PALETTES[name];
    const set = (k: string, c: string) => (this.u[k]!.value as THREE.Color).set(c);
    set('uTop', p.top); set('uMid', p.mid); set('uHorizon', p.horizon); set('uSun', p.sun); set('uCloud', p.cloud); set('uMist', p.mist); set('uDeep', p.deep);
    p.hills.forEach((c, i) => set(`uHill${i}`, c));
    set('uReed', p.reed); set('uMote', p.mote);
    this.u.uSunDir!.value.set(...p.sunDir).normalize();
    this.u.uSunPower!.value = p.sunPower;
    this.u.uStars!.value = p.stars;
    this.sun.color.set(p.sun); this.sun.intensity = 2.2 * p.light;
    this.sun.position.set(p.sunDir[0] * 4, 3.2, 1.2);
    this.sky.color.set(p.cloud); this.sky.groundColor.set(p.deep); this.sky.intensity = 2.3 * p.light;
    this.petalColor.set(p.petal);
    this.petalMat.emissive.set(p.petalTip); this.petalMat.emissiveIntensity = 0.24 * p.light + 0.1 * p.stars;
    this.padMat.color.set(p.leaf);
    this.boatMat.color.set(p.hills[2]).multiplyScalar(0.62); this.boatTwin.color.copy(this.boatMat.color);
    const tip = new THREE.Color(p.petalTip), warm = new THREE.Color('#f5e7b4'), c = new THREE.Color();
    for (const f of this.flowers) for (const m of f.petals) {
      const at = m.geometry.getAttribute('position'), col = m.geometry.getAttribute('color'), t = m.geometry.getAttribute('along');
      for (let i = 0; i < at.count; i++) {
        const k = t.getX(i);
        c.copy(warm).lerp(this.petalColor, THREE.MathUtils.smoothstep(k, 0, 0.22)).lerp(tip, THREE.MathUtils.smoothstep(k, 0.55, 1) * 0.75);
        col.setXYZ(i, c.r, c.g, c.b);
      }
      col.needsUpdate = true;
    }
    if (this.o.still) this.draw();
  }

  /** 0 is breathed out, 1 is breathed in. The scene follows this guide and nothing about the person. */
  guide(g: { to: number; seconds: number } | null) {
    this.tween = g && { from: this.breath, to: g.to, at: this.time, seconds: g.seconds };
    if (this.o.still) { this.breath = g ? 0.35 + 0.65 * g.to : 0.7; this.draw(); }
  }
  setPlace(place: Place) { this.place = place; if (this.o.still) { this.height = [...LOOK[place]]; this.draw(); } }
  tilt(x: number, y: number) { this.look.tx = x; this.look.ty = y; }

  private petalGeometry(len: number, wide: number) {
    const g = new THREE.PlaneGeometry(1, 1, 6, 10);
    const p = g.getAttribute('position');
    const along = new Float32Array(p.count);
    for (let i = 0; i < p.count; i++) {
      const s = p.getX(i) * 2, t = p.getY(i) + 0.5;
      const w = wide * Math.pow(Math.sin(Math.PI * Math.min(1, 0.06 + t * 0.94)), 0.6) * (1 - 0.18 * t);
      p.setXYZ(i, t * len, 0.17 * len * Math.sin(t * Math.PI * 0.5) * t + s * s * w * 0.42, s * w);
      along[i] = t;
    }
    g.setAttribute('along', new THREE.BufferAttribute(along, 1));
    g.setAttribute('color', new THREE.BufferAttribute(new Float32Array(p.count * 3), 3));
    g.computeVertexNormals();
    return g;
  }

  private makeFlower(at: THREE.Vector3, size: number, lag: number, most: number) {
    const group = new THREE.Group();
    const petals = PETALS.map((r) => new THREE.InstancedMesh(this.petalGeometry(r.len, r.wide), this.petalMat, r.n));
    const threads = new THREE.InstancedMesh(new THREE.CapsuleGeometry(0.0065, 0.075, 2, 5).translate(0, 0.045, 0), new THREE.MeshStandardMaterial({ color: '#e9b949', roughness: 0.7 }), 34);
    const o = new THREE.Object3D();
    for (let i = 0; i < 34; i++) {
      const r = 0.05 * Math.sqrt((i + 0.5) / 34), a = i * 2.39996;
      o.position.set(r * Math.cos(a), 0.02, r * Math.sin(a)); o.rotation.set(r * 9 * Math.sin(a), 0, -r * 9 * Math.cos(a)); o.updateMatrix();
      threads.setMatrixAt(i, o.matrix);
    }
    group.add(...petals, threads);
    group.position.copy(at); group.scale.setScalar(size); group.rotation.y = lag * 2;
    // The reflection is the same flower upside down under half-clear water.
    const twin = new THREE.Group();
    twin.add(...petals.map((m) => { const t = new THREE.InstancedMesh(m.geometry, this.petalMat, m.count); t.instanceMatrix = m.instanceMatrix; t.frustumCulled = false; return t; }));
    twin.scale.set(1, -1, 1); twin.position.y = -0.05;
    group.add(twin);
    for (const m of petals) m.frustumCulled = false;
    this.scene.add(group);
    this.flowers.push({ group, petals, lag, most, size, at });
  }

  private makePads(count: number) {
    const g = new THREE.RingGeometry(0.001, 1, 40, 5, 0.16, Math.PI * 2 - 0.32).rotateX(-Math.PI / 2);
    const p = g.getAttribute('position'), c = new Float32Array(p.count * 3);
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i), z = p.getZ(i), r = Math.hypot(x, z), a = Math.atan2(z, x);
      p.setY(i, 0.055 * Math.pow(r, 5) * (1 + 0.5 * Math.sin(a * 5)));
      const k = 0.78 + 0.3 * Math.pow(Math.abs(Math.cos(a * 9)), 14) + 0.12 * (1 - r) + 0.18 * Math.pow(r, 8);
      c.set([k * (1 + 0.25 * Math.pow(r, 6)), k, k * 0.92], i * 3);
    }
    g.setAttribute('color', new THREE.BufferAttribute(c, 3));
    g.computeVertexNormals();
    this.pads = new THREE.InstancedMesh(g, this.padMat, count);
    this.pads.frustumCulled = false;
    const rnd = (n: number) => { const x = Math.sin(n * 127.1) * 43758.5453; return x - Math.floor(x); };
    this.padAt = [{ x: 0.34, z: 0.16, s: 0.4, r: 0.6, p: 0 }, { x: -0.42, z: -0.1, s: 0.46, r: 3.5, p: 2 }, { x: 0.1, z: -0.5, s: 0.36, r: 5, p: 4 }];
    for (let i = 3; i < count; i++) {
      const z = -1.3 - 9 * rnd(i) ** 1.3, side = rnd(i + 50) < 0.5 ? -1 : 1;
      this.padAt.push({ x: side * (0.55 + (1.4 - z * 0.42) * rnd(i + 90)), z, s: 0.24 + 0.3 * rnd(i + 20), r: rnd(i + 7) * 6.28, p: rnd(i + 3) * 6.28 });
    }
    this.scene.add(this.pads);
  }

  private makeReeds() {
    const n = this.o.lite ? 70 : 130;
    const g = new THREE.InstancedBufferGeometry();
    const blade = new THREE.PlaneGeometry(1, 1, 1, 8).translate(0, 0.5, 0);
    g.index = blade.index; g.setAttribute('position', blade.getAttribute('position'));
    const a = new Float32Array(n * 4), b = new Float32Array(n * 2);
    const rnd = (k: number) => { const x = Math.sin(k * 91.7 + 4) * 24634.6345; return x - Math.floor(x); };
    for (let i = 0; i < n; i++) {
      const side = i % 5 < 3 ? -1 : 1, d = rnd(i);
      const z = 0.5 - 6 * d;
      a.set([side * (0.95 + (2.6 - z) * 0.24 + rnd(i + 200) * 0.7), z, 0.5 + 0.75 * rnd(i + 300), rnd(i + 400) * 6.28], i * 4);
      b.set([side * -(0.05 + 0.4 * rnd(i + 500)), 0.010 + 0.012 * rnd(i + 600)], i * 2);
    }
    g.setAttribute('aAt', new THREE.InstancedBufferAttribute(a, 4));
    g.setAttribute('aLean', new THREE.InstancedBufferAttribute(b, 2));
    g.instanceCount = n;
    const m = new THREE.ShaderMaterial({
      uniforms: this.u, side: THREE.DoubleSide,
      vertexShader: `attribute vec4 aAt; attribute vec2 aLean; uniform float uTime; varying float vT, vZ;
        void main(){ float t = position.y; float sway = .05 * sin(uTime * .55 + aAt.w + aAt.x) + .02 * sin(uTime * 1.3 + aAt.w * 2.);
          vec3 p = vec3(aAt.x + position.x * aLean.y * (1. - t * .92) + (aLean.x + sway) * t * t * aAt.z, t * aAt.z * (1. - .18 * t * abs(aLean.x)), aAt.y);
          vT = t; vZ = aAt.y; gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.); }`,
      fragmentShader: `uniform vec3 uReed, uMist, uSun; varying float vT, vZ;
        void main(){ vec3 c = mix(uReed * .62, mix(uReed, uSun, .3), vT); c = mix(c, uMist, smoothstep(-1., -7., vZ) * .6); gl_FragColor = vec4(c, 1.);\n#include <colorspace_fragment>\n}`,
    });
    const mesh = new THREE.Mesh(g, m);
    mesh.frustumCulled = false;
    this.scene.add(mesh);
  }

  /** A small covered country boat resting far out on the water. */
  private makeBoat() {
    const g = new THREE.PlaneGeometry(1, 1, 24, 6), p = g.getAttribute('position');
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i) * 2, a = (p.getY(i) + 0.5) * Math.PI;
      const beam = 0.17 * Math.pow(1 - Math.min(1, Math.abs(x) ** 2.6), 0.6) + 0.004, lift = 0.3 * Math.abs(x) ** 3.2;
      p.setXYZ(i, x * 1.15, 0.13 + lift - Math.sin(a) * (0.17 + lift * 0.45), Math.cos(a) * beam);
    }
    g.computeVertexNormals();
    const roof = new THREE.CylinderGeometry(0.17, 0.17, 0.72, 16, 1, true, -Math.PI / 2, Math.PI).rotateZ(Math.PI / 2).rotateX(-Math.PI / 2).scale(1, 1.25, 1).translate(0.05, 0.13, 0);
    this.boat.add(new THREE.Mesh(g, this.boatMat), new THREE.Mesh(roof, this.boatMat));
    const twin = this.boat.clone(); twin.scale.y = -0.8; twin.position.y = -0.02;
    twin.traverse((m) => { if (m instanceof THREE.Mesh) m.material = this.boatTwin; });
    this.boat.add(twin);
    this.boat.position.set(-1.75, 0, -8.5); this.boat.rotation.y = 0.35;
    this.scene.add(this.boat);
  }

  private makeMotes(n: number) {
    const g = new THREE.BufferGeometry(), p = new Float32Array(n * 3);
    for (let i = 0; i < n * 3; i += 3) p.set([(Math.sin(i * 12.9) * 0.5) * 5, 0.15 + Math.abs(Math.sin(i * 7.3)) * 1.5, 1 - Math.abs(Math.sin(i * 3.1)) * 5], i);
    g.setAttribute('position', new THREE.BufferAttribute(p, 3));
    const m = new THREE.ShaderMaterial({
      uniforms: this.u, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
      vertexShader: `uniform float uTime; varying float vA; void main(){ vec3 p = position; float s = p.x * 9. + p.z * 5.;
        p.x += .25 * sin(uTime * .09 + s); p.y += .14 * sin(uTime * .13 + s * 1.7); vA = .35 + .35 * sin(uTime * .5 + s * 3.);
        vec4 v = viewMatrix * vec4(p, 1.); gl_PointSize = 16. / -v.z; gl_Position = projectionMatrix * v; }`,
      fragmentShader: `uniform vec3 uMote; varying float vA; void main(){ float d = length(gl_PointCoord - .5); gl_FragColor = vec4(uMote, smoothstep(.5, 0., d) * vA * .55); }`,
    });
    const points = new THREE.Points(g, m);
    points.frustumCulled = false; points.renderOrder = 5;
    this.scene.add(points);
  }

  private resize() {
    const { clientWidth: w, clientHeight: h } = this.o.canvas;
    if (!w || !h) return;
    this.renderer.setSize(w, h, false);
    this.camera.aspect = w / h;
    this.camera.fov = w < h ? 50 : 36;
    this.camera.updateProjectionMatrix();
    if (this.o.still || !this.raf) this.draw();
  }

  private step(dt: number) {
    this.time += dt;
    if (this.tween) {
      const k = THREE.MathUtils.clamp((this.time - this.tween.at) / this.tween.seconds, 0, 1);
      this.breath = THREE.MathUtils.lerp(this.tween.from, this.tween.to, 0.5 - 0.5 * Math.cos(Math.PI * k));
    } else this.breath = THREE.MathUtils.damp(this.breath, 0.68 + 0.16 * Math.sin(this.time * 0.36), 0.8, dt);
    this.height = this.height.map((h, i) => THREE.MathUtils.damp(h, LOOK[this.place][i]!, 1.1, dt));
    this.look.x = THREE.MathUtils.damp(this.look.x, this.look.tx, 1.2, dt);
    this.look.y = THREE.MathUtils.damp(this.look.y, this.look.ty, 1.2, dt);
  }

  private draw() {
    const t = this.time, b = this.breath;
    this.u.uTime!.value = t; this.u.uBreath!.value = b;
    const tall = this.camera.aspect < 1;
    this.camera.position.set(this.look.x * 0.22 + 0.05 * Math.sin(t * 0.07), 0.98 + this.look.y * 0.08 + 0.015 * Math.sin(t * 0.21), tall ? 2.75 : 2.5);
    this.camera.lookAt(this.look.x * 0.06, this.height[tall ? 0 : 1]!, 0);
    const o = new THREE.Object3D();
    for (const f of this.flowers) {
      const open = f.most * THREE.MathUtils.smootherstep(b, -0.12, 1.05);
      f.petals.forEach((m, k) => {
        const r = PETALS[k]!;
        for (let i = 0; i < r.n; i++) {
          const j = 0.06 * Math.sin(i * 5.3 + k);
          o.rotation.set(0, (i / r.n) * Math.PI * 2 + r.twist, THREE.MathUtils.lerp(r.shut, r.open, open) + j, 'YXZ');
          o.position.set(0.018 * Math.cos(o.rotation.y), 0.012 * k, -0.018 * Math.sin(o.rotation.y));
          o.updateMatrix(); m.setMatrixAt(i, o.matrix);
        }
        m.instanceMatrix.needsUpdate = true;
      });
      f.group.position.y = f.at.y + 0.008 * Math.sin(t * 0.7 + f.lag * 3);
      f.group.rotation.z = 0.02 * Math.sin(t * 0.45 + f.lag);
    }
    this.boat.position.y = 0.01 * Math.sin(t * 0.5); this.boat.rotation.x = 0.03 * Math.sin(t * 0.42); this.boat.position.x = -1.75 + 0.25 * Math.sin(t * 0.018);
    this.padAt.forEach((p, i) => {
      o.position.set(p.x, 0.012 + 0.006 * Math.sin(t * 0.7 + p.p), p.z);
      o.rotation.set(0.012 * Math.sin(t * 0.5 + p.p), p.r + 0.03 * Math.sin(t * 0.1 + p.p), 0.012 * Math.cos(t * 0.6 + p.p));
      o.scale.setScalar(p.s); o.updateMatrix(); this.pads.setMatrixAt(i, o.matrix);
    });
    this.pads.instanceMatrix.needsUpdate = true;
    this.renderer.render(this.scene, this.camera);
  }

  private readonly loop = (now: number) => {
    this.raf = requestAnimationFrame(this.loop);
    const dt = (now - this.last) / 1000;
    // Thirty frames a second is smooth at this slow pace and saves battery.
    if (dt < 0.03) return;
    this.last = now;
    this.step(Math.min(dt, 0.12));
    this.draw();
    this.slow = dt > 0.055 ? this.slow + 1 : Math.max(0, this.slow - 1);
    if (this.slow > 30 && this.scale > 0.5) { this.slow = 0; this.scale *= 0.8; this.renderer.setPixelRatio(this.scale); }
  };
  start() { if (!this.raf && this.visible && !this.o.still) { this.last = performance.now(); this.raf = requestAnimationFrame(this.loop); } }
  stop() { cancelAnimationFrame(this.raf); this.raf = 0; }

  /** For still pictures and tests: one frame at a given breath and time. */
  freeze(breath: number, time = 40) { this.stop(); this.tween = null; this.breath = breath; this.time = time; this.draw(); }

  dispose() {
    this.stop();
    this.watch.disconnect();
    document.removeEventListener('visibilitychange', this.onVisible);
    this.scene.traverse((m) => { if (m instanceof THREE.Mesh || m instanceof THREE.Points) { m.geometry.dispose(); (m.material as THREE.Material).dispose(); } });
    this.renderer.dispose();
  }
}
