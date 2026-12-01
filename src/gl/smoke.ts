import { Mesh, OrthographicCamera, PlaneGeometry, Scene, ShaderMaterial, Vector2, WebGLRenderer } from 'three';

/**
 * The smoky field behind ADIAI. One uniform, `uEpoch` (0 → 1), carries it
 * through the cosmic evolution: void, the first stir, the bindu of light,
 * a gold nebula, starlight, and finally the violet haze of mind.
 */
const VERT = /* glsl */ `
varying vec2 vUv;
void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }
`;

const FRAG = /* glsl */ `
precision highp float;
uniform float uTime;
uniform vec2 uRes;
uniform float uEpoch;
uniform float uDim;

float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), u.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), u.x), u.y);
}
float fbm(vec2 p) {
  float v = 0.0, a = 0.5;
  mat2 m = mat2(1.6, 1.2, -1.2, 1.6);
  for (int i = 0; i < 6; i++) { v += a * noise(p); p = m * p; a *= 0.5; }
  return v;
}

void main() {
  vec2 uv = (gl_FragCoord.xy - 0.5 * uRes) / uRes.y;
  float t = uTime * 0.035;
  float e = uEpoch;
  float r = length(uv);

  // The smoke begins to spiral as the cosmos gathers into galaxies.
  float sw = smoothstep(0.2, 0.7, e) * 1.4 * r;
  vec2 p = mat2(cos(sw), -sin(sw), sin(sw), cos(sw)) * uv * 1.6;

  // Domain-warped fbm: smoke folding into smoke.
  vec2 q = vec2(fbm(p + t), fbm(p + vec2(5.2, 1.3) - t));
  vec2 w = vec2(fbm(p + 3.0 * q + vec2(1.7, 9.2) + 0.6 * t), fbm(p + 3.0 * q + vec2(8.3, 2.8) - 0.4 * t));
  float f = fbm(p + 2.5 * w);

  vec3 ink = vec3(0.02, 0.018, 0.03);
  vec3 ember = mix(vec3(0.10, 0.08, 0.16), vec3(0.55, 0.22, 0.08), smoothstep(0.05, 0.3, e));
  vec3 gold = mix(vec3(0.25, 0.20, 0.35), vec3(0.95, 0.68, 0.32), smoothstep(0.15, 0.45, e));
  vec3 mind = mix(vec3(0.20, 0.30, 0.45), vec3(0.42, 0.30, 0.75), smoothstep(0.55, 0.95, e));

  vec3 col = mix(ink, ember, smoothstep(0.25, 0.75, f));
  col = mix(col, gold, smoothstep(0.55, 0.95, f * length(q)) * (0.35 + 0.65 * smoothstep(0.1, 0.4, e)));
  col = mix(col, mind, smoothstep(0.4, 0.9, w.y) * smoothstep(0.5, 1.0, e) * 0.6);

  // The bindu: the first point of light, swelling then dispersing.
  float bindu = exp(-r * r * mix(60.0, 9.0, smoothstep(0.08, 0.3, e))) * smoothstep(0.04, 0.2, e) * (1.0 - 0.6 * smoothstep(0.45, 0.7, e));
  col += vec3(1.0, 0.78, 0.45) * bindu * 0.75;

  // Stars kindle at cosmic dawn.
  float s = hash(floor(gl_FragCoord.xy / 2.5));
  col += vec3(0.9, 0.85, 1.0) * step(0.9965, s) * smoothstep(0.3, 0.5, e) * (0.6 + 0.4 * sin(uTime * 2.0 + s * 40.0)) * 0.8;

  col *= 1.0 - 0.55 * smoothstep(0.4, 1.3, r);
  col *= mix(1.0, 0.45, uDim);
  gl_FragColor = vec4(col, 1.0);
}
`;

export interface Smoke {
  setEpoch(epoch: number): void;
  dispose(): void;
}

export interface SmokeOptions {
  epoch: number;
  dim: boolean;
  still: boolean;
}

export function createSmoke(canvas: HTMLCanvasElement, opts: SmokeOptions): Smoke | null {
  let renderer: WebGLRenderer;
  try {
    renderer = new WebGLRenderer({ canvas, antialias: false, powerPreference: 'low-power' });
  } catch {
    return null; // No WebGL: the CSS gradient behind the canvas remains.
  }
  // Smoke is soft by nature, so render it at reduced resolution.
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5) * 0.6);

  const uniforms = {
    uTime: { value: 0 },
    uRes: { value: new Vector2(1, 1) },
    uEpoch: { value: opts.epoch },
    uDim: { value: opts.dim ? 1 : 0 },
  };
  const material = new ShaderMaterial({ vertexShader: VERT, fragmentShader: FRAG, uniforms });
  const geometry = new PlaneGeometry(2, 2);
  const scene = new Scene();
  scene.add(new Mesh(geometry, material));
  const camera = new OrthographicCamera(-1, 1, 1, -1, 0, 1);

  let target = opts.epoch;
  let frame = 0;
  const start = performance.now();

  const draw = () => {
    uniforms.uTime.value = (performance.now() - start) / 1000;
    renderer.render(scene, camera);
  };
  const resize = () => {
    renderer.setSize(window.innerWidth, window.innerHeight, false);
    renderer.getDrawingBufferSize(uniforms.uRes.value);
    draw();
  };
  const tick = () => {
    uniforms.uEpoch.value += (target - uniforms.uEpoch.value) * 0.06;
    draw();
    frame = requestAnimationFrame(tick);
  };

  window.addEventListener('resize', resize);
  resize();
  if (!opts.still) frame = requestAnimationFrame(tick);

  return {
    setEpoch(epoch) {
      target = epoch;
      if (opts.still) {
        uniforms.uEpoch.value = epoch;
        draw();
      }
    },
    dispose() {
      cancelAnimationFrame(frame);
      window.removeEventListener('resize', resize);
      geometry.dispose();
      material.dispose();
      renderer.dispose();
    },
  };
}
