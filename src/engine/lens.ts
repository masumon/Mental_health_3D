import * as THREE from 'three';
import { FullScreenQuad } from 'three/examples/jsm/postprocessing/Pass.js';

/** Things that lie on the picture and not in the room: words, marks. The lens leaves them sharp. */
export const OVERLAY = 1;

const VERT = 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }';
const SEE = /* glsl */ `
  uniform sampler2D tDepth; uniform vec4 uCam; uniform vec2 uTan, uMid; varying vec2 vUv;
  float far(vec2 uv){ float d = texture2D(tDepth, uv).x; return uCam.x * uCam.y / (uCam.y - d * (uCam.y - uCam.x)); }
  float grain(vec2 p){ return fract(52.9829189 * fract(dot(p, vec2(.06711056, .00583715)))); }`;
const SHADE = /* glsl */ `${SEE}
  uniform vec2 uPix;
  vec3 at(vec2 uv){ float z = far(uv); return vec3(((uv * 2. - 1.) * uTan + uMid) * z, -z); }
  void main(){
    vec3 p = at(vUv); float z = -p.z;
    if (z > 24.) { gl_FragColor = vec4(1.); return; }
    vec3 r = at(vUv + vec2(uPix.x, 0.)) - p, l = p - at(vUv - vec2(uPix.x, 0.)), u = at(vUv + vec2(0., uPix.y)) - p, d = p - at(vUv - vec2(0., uPix.y));
    vec3 n = normalize(cross(abs(r.z) < abs(l.z) ? r : l, abs(u.z) < abs(d.z) ? u : d));
    float a = grain(gl_FragCoord.xy) * 6.2832, sum = 0., wide = min(.5, .34 / (z * uTan.y)) * .5;
    for (int i = 0; i < 14; i++) {
      float t = (float(i) + .5) / 14., s = a + float(i) * 2.39996; vec2 o = vec2(cos(s) * uTan.y / uTan.x, sin(s)) * wide * t * t;
      vec3 v = at(vUv + o) - p; float k = dot(v, v);
      sum += max(0., dot(v, n) - .006 * z - .002) / (k + .0009) * smoothstep(.16, .02, k) * (.12 + t * .5);
    }
    gl_FragColor = vec4(max(0., 1. - sum * .062), z / 50., 0., 1.);
  }`;
const CALM = /* glsl */ `
  uniform sampler2D tMap; uniform vec2 uPix; varying vec2 vUv;
  void main(){ vec2 c = texture2D(tMap, vUv).xy; float s = 0., w = 0.;
    for (int x = -2; x < 2; x++) for (int y = -2; y < 2; y++) { vec2 q = texture2D(tMap, vUv + (vec2(x, y) + .5) * uPix).xy; float k = 1. / (1. + abs(q.y - c.y) * 2200.) + 1e-3; s += q.x * k; w += k; }
    gl_FragColor = vec4(s / w, c.y, 0., 1.); }`;
/** How far out of focus a depth is: the way a real lens blurs, which grows fast behind a near face and stays small in a wide view. */
const BLUR = /* glsl */ ` uniform vec3 uFocus; float blur(float z){ float b = abs(1. / max(uFocus.x, .05) - 1. / z) * uFocus.x; b = max(0., b - uFocus.z); return min(1., b * uFocus.y); }`;
const SOFT = /* glsl */ `${SEE}${BLUR}
  uniform sampler2D tMap; uniform vec2 uPix;
  void main(){ float z = far(vUv), c = blur(z); vec4 s = texture2D(tMap, vUv); float w = 1., a = grain(gl_FragCoord.xy) * 6.2832; s.rgb = min(s.rgb, vec3(6.));
    if (uFocus.y > 0.) for (int i = 1; i < 26; i++) { float t = sqrt(float(i) / 25.), q = a + float(i) * 2.39996; vec2 uv = vUv + vec2(cos(q), sin(q)) * t * 9. * uPix; float zz = far(uv), cc = blur(zz); 
      float k = smoothstep(t - .25, t + .05, zz < z ? cc : min(cc, c + .05)); vec4 m = texture2D(tMap, uv); m.rgb = min(m.rgb, vec3(6.)); s += m * k; w += k; }
    gl_FragColor = s / w; }`;
const LAST = /* glsl */ `${SEE}${BLUR}
  uniform sampler2D tMap, tShade, tSoft; uniform vec2 uPix; uniform vec3 uHow; uniform float uTime;
  vec3 glow(vec2 uv, float lod){ vec2 o = uPix * exp2(lod) * .5; return (textureLod(tSoft, uv + o, lod).rgb + textureLod(tSoft, uv - o, lod).rgb + textureLod(tSoft, uv + vec2(o.x, -o.y), lod).rgb + textureLod(tSoft, uv + vec2(-o.x, o.y), lod).rgb) * .25; }
  void main(){
    vec4 c = texture2D(tMap, vUv); float z = far(vUv);
    // Corners take light away, and what little is left there is tinted by the thing itself.
    float ao = mix(1., texture2D(tShade, vUv).x, uHow.x); vec3 own = clamp(c.rgb / max(c.a, .001), 0., 1.);
    c.rgb *= mix(vec3(ao), vec3(1.), own * .28 * (1. - ao));
    float b = uHow.y * smoothstep(.12, .5, blur(z)); vec4 s = textureLod(tSoft, vUv, 1.1 * b); c = mix(c, s, b);
    c.rgb = mix(c.rgb, (glow(vUv, 2.) + glow(vUv, 3.6) + glow(vUv, 5.)) / 3., uHow.z);
    vec2 q = (vUv - .5) * vec2(1.02, 1.1); c.rgb *= 1. - .34 * uHow.y * smoothstep(.12, .75, dot(q, q) * 1.6);
    gl_FragColor = vec4(c.rgb / max(c.a, .001), 1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
    gl_FragColor.rgb += (grain(gl_FragCoord.xy + fract(uTime) * 61.) - .5) * (1. / 200.);
    gl_FragColor = vec4(gl_FragColor.rgb * c.a, c.a);
  }`;

/** For a phone that cannot keep up: the picture as it is, with no second look at it. The scene keeps its shaders, so the change is not felt. */
const PLAIN = /* glsl */ `uniform sampler2D tMap; varying vec2 vUv;
  void main(){ vec4 c = texture2D(tMap, vUv); gl_FragColor = vec4(c.rgb / max(c.a, .001), 1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
    gl_FragColor = vec4(gl_FragColor.rgb * c.a, c.a); }`;

const target = (type: THREE.TextureDataType, more: THREE.RenderTargetOptions = {}) =>
  new THREE.WebGLRenderTarget(4, 4, { type, depthBuffer: false, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter, ...more });

/**
 * Looks at the scene the way a camera does: corners and folds darken where little light reaches them, the background falls
 * out of focus behind a near face, bright things glow a little. Four small extra passes at half size; the engine drops them
 * first on a device that cannot keep up.
 */
export class Lens {
  /** What the scene is drawn into first. */
  readonly canvas = target(THREE.HalfFloatType, { depthBuffer: true, samples: 4 });
  private readonly shade = target(THREE.UnsignedByteType);
  private readonly calm = target(THREE.UnsignedByteType);
  private readonly soft = target(THREE.HalfFloatType, { generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter });
  private readonly shared = {
    tDepth: { value: null as THREE.Texture | null },
    uCam: { value: new THREE.Vector4() },
    uTan: { value: new THREE.Vector2() },
    uMid: { value: new THREE.Vector2() },
    uFocus: { value: new THREE.Vector3(1, 0, 0) },
  };
  private readonly passes: { shade: Quad; calm: Quad; soft: Quad; last: Quad; plain: Quad };
  /** Leaves out everything but the picture itself. */
  light = false;
  private tried = false;
  private readonly size = new THREE.Vector2();
  /** Share of the darkening in corners, of the blur, and of the glow. */
  readonly how = new THREE.Vector3(1, 1, 0.045);
  focus = 1;

  constructor(private readonly r: THREE.WebGLRenderer) {
    const depth = new THREE.DepthTexture(4, 4, THREE.UnsignedIntType);
    this.canvas.depthTexture = depth;
    this.shared.tDepth.value = depth;
    const quad = (fragmentShader: string, uniforms: Record<string, { value: unknown }>, toneMapped = false): Quad =>
      new FullScreenQuad(
        new THREE.ShaderMaterial({
          vertexShader: VERT,
          fragmentShader,
          uniforms: { ...this.shared, uPix: { value: new THREE.Vector2() }, ...uniforms },
          depthTest: false,
          depthWrite: false,
          blending: THREE.NoBlending,
          toneMapped,
        }),
      ) as Quad;
    this.passes = {
      shade: quad(SHADE, {}),
      calm: quad(CALM, { tMap: { value: this.shade.texture } }),
      soft: quad(SOFT, { tMap: { value: this.canvas.texture } }),
      last: quad(
        LAST,
        {
          tMap: { value: this.canvas.texture },
          tShade: { value: this.calm.texture },
          tSoft: { value: this.soft.texture },
          uHow: { value: this.how },
          uTime: { value: 0 },
        },
        true,
      ),
      plain: quad(PLAIN, { tMap: { value: this.canvas.texture } }, true),
    };
  }

  private fit() {
    const { x, y } = this.r.getDrawingBufferSize(new THREE.Vector2());
    if (x === this.size.x && y === this.size.y) return;
    this.size.set(x, y);
    const w = Math.max(1, x >> 1),
      h = Math.max(1, y >> 1);
    this.canvas.setSize(x, y);
    for (const t of [this.shade, this.calm, this.soft]) t.setSize(w, h);
    for (const p of Object.values(this.passes)) (p.material.uniforms.uPix!.value as THREE.Vector2).set(1 / w, 1 / h);
  }

  render(scene: THREE.Scene, camera: THREE.PerspectiveCamera, time: number) {
    this.fit();
    const { r } = this,
      e = camera.projectionMatrix.elements,
      mask = camera.layers.mask,
      auto = r.autoClear,
      shadows = r.shadowMap.autoUpdate;
    camera.layers.disable(OVERLAY);
    r.setRenderTarget(this.canvas);
    r.clear();
    r.render(scene, camera);
    this.shared.uCam.value.set(camera.near, camera.far, 0, 0);
    this.shared.uTan.value.set(1 / e[0]!, 1 / e[5]!);
    this.shared.uMid.value.set(e[8]! / e[0]!, e[9]! / e[5]!);
    const open = this.how.y > 0.01 ? 0.12 + 1.15 * (1 - THREE.MathUtils.smoothstep(camera.fov, 32, 62)) : 0;
    this.shared.uFocus.value.set(this.focus, open, 0.1);
    this.passes.last.material.uniforms.uTime!.value = time;
    const draw = (q: Quad, to: THREE.WebGLRenderTarget | null) => {
      r.setRenderTarget(to);
      q.render(r);
    };
    if (this.light) draw(this.passes.plain, null);
    else {
      draw(this.passes.shade, this.shade);
      draw(this.passes.calm, this.calm);
      draw(this.passes.soft, this.soft);
      draw(this.passes.last, null);
    }
    if (!this.tried) {
      this.tried = true;
      draw(this.passes.plain, this.shade);
    }
    r.autoClear = false;
    r.shadowMap.autoUpdate = r.shadowMap.needsUpdate = false;
    camera.layers.set(OVERLAY);
    r.render(scene, camera);
    camera.layers.mask = mask;
    r.autoClear = auto;
    r.shadowMap.autoUpdate = shadows;
  }

  dispose() {
    for (const t of [this.canvas, this.shade, this.calm, this.soft]) t.dispose();
    for (const p of Object.values(this.passes)) {
      p.material.dispose();
      p.dispose();
    }
  }
}
type Quad = Omit<FullScreenQuad, 'material'> & { material: THREE.ShaderMaterial };
