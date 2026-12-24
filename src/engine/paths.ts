import * as THREE from 'three';
import { SHAPE_GLSL, shapeUniforms } from './shape';
import type { PathSpec } from './types';

/** A schematic nerve or hormone route: a thin tube with pulses that travel first point to last. */
export class FlowPath {
  readonly group = new THREE.Group();
  private readonly mats: THREE.ShaderMaterial[] = [];
  private level = 0;
  target = 0;

  constructor(readonly spec: PathSpec) {
    for (const branch of spec.branches) {
      const curve = new THREE.CatmullRomCurve3(
        branch.map((p) => new THREE.Vector3(...p)),
        false,
        'centripetal',
      );
      const length = curve.getLength();
      const geometry = new THREE.TubeGeometry(curve, Math.max(24, Math.round(length * 220), branch.length * 4), spec.width, 7);
      for (const through of [true, false]) {
        const material = new THREE.ShaderMaterial({
          transparent: true,
          depthWrite: false,
          depthTest: !through,
          uniforms: {
            ...shapeUniforms,
            uColor: { value: new THREE.Color(spec.color) },
            uShift: { value: 0 },
            uLevel: { value: 0 },
            uRepeat: { value: Math.max(1, length * spec.density) },
            uThrough: { value: through ? 0.6 : 1 },
          },
          vertexShader: `${SHAPE_GLSL}
            varying float vU; varying vec3 vN, vV;
            void main(){ vU = uv.x; vec3 p = position, n = normal; bend(p, n, 0.); vec4 mv = modelViewMatrix * vec4(p,1.); vN = normalMatrix * n; vV = -mv.xyz; gl_Position = projectionMatrix * mv; }`,
          fragmentShader: `uniform vec3 uColor; uniform float uShift,uLevel,uRepeat,uThrough; varying float vU; varying vec3 vN,vV;
            void main(){ float f = fract(vU * uRepeat - uShift); float pulse = smoothstep(.55,.92,f) * (1. - smoothstep(.96,1.,f));
              float body = .35 + .65 * abs(dot(normalize(vN), normalize(vV)));
              float reveal = smoothstep(vU - .02, vU + .02, uLevel * 1.05);
              gl_FragColor = vec4(mix(uColor * (.6 + .5 * body), vec3(1.), .75 * pulse), (.5 + .5 * pulse) * uThrough * reveal * min(1., uLevel * 3.));
              #include <colorspace_fragment>
            }`,
        });
        const mesh = new THREE.Mesh(geometry, material);
        mesh.renderOrder = through ? 20 : 21;
        this.mats.push(material);
        this.group.add(mesh);
      }
    }
    this.group.visible = false;
  }

  /** @returns true while something still changes. */
  update(dt: number, motion: boolean, instant: boolean): boolean {
    const before = this.level;
    this.level = instant
      ? this.target
      : THREE.MathUtils.clamp(
          this.level + Math.sign(this.target - this.level) * dt * 0.9,
          Math.min(this.level, this.target),
          Math.max(this.level, this.target),
        );
    this.group.visible = this.level > 0.001;
    for (const m of this.mats) {
      m.uniforms.uLevel!.value = this.level;
      if (motion) m.uniforms.uShift!.value += dt * this.spec.speed * this.spec.density;
    }
    return before !== this.level || (motion && this.group.visible);
  }

  dispose() {
    for (const child of this.group.children) (child as THREE.Mesh).geometry.dispose();
    for (const m of this.mats) m.dispose();
  }
}
