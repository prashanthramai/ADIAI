import {
  AdditiveBlending,
  BufferGeometry,
  Color,
  Float32BufferAttribute,
  FogExp2,
  LineBasicMaterial,
  LineSegments,
  PerspectiveCamera,
  Points,
  Raycaster,
  Scene,
  ShaderMaterial,
  Vector2,
  Vector3,
  WebGLRenderer,
} from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { CSS2DObject, CSS2DRenderer } from 'three/examples/jsm/renderers/CSS2DRenderer.js';
import { buildDust, type CosmosLayout, type Vec3 } from '../lib/cosmosLayout';

const POINT_VERT = /* glsl */ `
attribute float aSize;
attribute vec3 aColor;
attribute float aSeed;
varying vec3 vColor;
varying float vSeed;
void main() {
  vColor = aColor;
  vSeed = aSeed;
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  gl_PointSize = aSize * 420.0 / -mv.z;
  gl_Position = projectionMatrix * mv;
}
`;

const STAR_FRAG = /* glsl */ `
varying vec3 vColor;
void main() {
  float d = length(gl_PointCoord - 0.5);
  float core = smoothstep(0.18, 0.0, d);
  float halo = smoothstep(0.5, 0.0, d) * 0.45;
  float a = core + halo;
  gl_FragColor = vec4(vColor * a * 1.5, a);
}
`;

/** Each dust grain is a tiny wisp of noise, so together they read as smoke. */
const SMOKE_FRAG = /* glsl */ `
uniform float uTime;
varying vec3 vColor;
varying float vSeed;
float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), u.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), u.x), u.y);
}
void main() {
  vec2 c = gl_PointCoord - 0.5;
  float fall = smoothstep(0.5, 0.0, length(c));
  float n = noise(c * 4.0 + vSeed * 17.0 + uTime * 0.05);
  float a = fall * n * 0.16;
  gl_FragColor = vec4(vColor * a, a);
}
`;

export interface CosmosHandle {
  focus(slug: string | null): void;
  dispose(): void;
}

export interface CosmosOptions {
  onSelect(id: string | null): void;
  onFocus(slug: string): void;
  still: boolean;
}

function points(pos: Float32Array, colors: string[], sizes: number[], frag: string, time: { value: number }) {
  const geometry = new BufferGeometry();
  const c = new Color();
  geometry.setAttribute('position', new Float32BufferAttribute(pos, 3));
  geometry.setAttribute('aColor', new Float32BufferAttribute(colors.flatMap((h) => c.set(h).toArray()), 3));
  geometry.setAttribute('aSize', new Float32BufferAttribute(sizes, 1));
  geometry.setAttribute('aSeed', new Float32BufferAttribute(sizes.map((_, i) => (i * 0.618) % 1), 1));
  const material = new ShaderMaterial({
    vertexShader: POINT_VERT,
    fragmentShader: frag,
    uniforms: { uTime: time },
    transparent: true,
    depthWrite: false,
    blending: AdditiveBlending,
  });
  return new Points(geometry, material);
}

const HOME = new Vector3(0, 70, 190);

export function createCosmos(container: HTMLElement, layout: CosmosLayout, opts: CosmosOptions): CosmosHandle | null {
  let renderer: WebGLRenderer;
  try {
    renderer = new WebGLRenderer({ antialias: true });
  } catch {
    return null;
  }
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setClearColor('#07060a');
  container.appendChild(renderer.domElement);

  const labels = new CSS2DRenderer();
  labels.domElement.className = 'cosmos-labels';
  container.appendChild(labels.domElement);

  const scene = new Scene();
  scene.fog = new FogExp2('#07060a', 0.0028);
  const camera = new PerspectiveCamera(55, 1, 0.1, 2000);
  camera.position.copy(HOME);

  const controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;
  controls.autoRotate = !opts.still;
  controls.autoRotateSpeed = 0.25;
  controls.minDistance = 20;
  controls.maxDistance = 420;

  const time = { value: 0 };
  const dust = buildDust(layout, 900);
  const smoke = points(
    dust.positions,
    dust.colors,
    dust.colors.map((_, i) => 18 + (i % 7) * 6),
    SMOKE_FRAG,
    time,
  );
  scene.add(smoke);

  const stars = points(
    new Float32Array(layout.nodes.flatMap((n) => n.position)),
    layout.nodes.map((n) => n.color),
    layout.nodes.map((n) => n.size),
    STAR_FRAG,
    time,
  );
  scene.add(stars);

  const edgeGeometry = new BufferGeometry();
  edgeGeometry.setAttribute('position', new Float32BufferAttribute(layout.edges.flat(2), 3));
  const edgeMaterial = new LineBasicMaterial({
    color: '#d9a650',
    transparent: true,
    opacity: 0.16,
    blending: AdditiveBlending,
    depthWrite: false,
  });
  scene.add(new LineSegments(edgeGeometry, edgeMaterial));

  for (const g of layout.galaxies) {
    const el = document.createElement('button');
    el.className = 'cosmos-label';
    el.textContent = g.title;
    el.addEventListener('click', () => opts.onFocus(g.slug));
    const label = new CSS2DObject(el);
    label.position.set(g.position[0], g.position[1] + 30, g.position[2]);
    scene.add(label);
  }

  // Click (not drag) picks the nearest star.
  const raycaster = new Raycaster();
  raycaster.params.Points.threshold = 2.5;
  const down = new Vector2();
  const onDown = (e: PointerEvent) => down.set(e.clientX, e.clientY);
  const onUp = (e: PointerEvent) => {
    if (Math.hypot(e.clientX - down.x, e.clientY - down.y) > 5) return;
    const rect = renderer.domElement.getBoundingClientRect();
    const ndc = new Vector2(((e.clientX - rect.left) / rect.width) * 2 - 1, -((e.clientY - rect.top) / rect.height) * 2 + 1);
    raycaster.setFromCamera(ndc, camera);
    const hit = raycaster.intersectObject(stars)[0];
    opts.onSelect(hit?.index === undefined ? null : layout.nodes[hit.index]!.id);
  };
  renderer.domElement.addEventListener('pointerdown', onDown);
  renderer.domElement.addEventListener('pointerup', onUp);

  const resize = () => {
    const w = container.clientWidth || window.innerWidth;
    const h = container.clientHeight || window.innerHeight;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h);
    labels.setSize(w, h);
  };
  window.addEventListener('resize', resize);
  resize();

  // Flying: ease the orbit target and camera toward a galaxy.
  const flyTarget = new Vector3();
  const flyCamera = HOME.clone();
  let flying = false;

  let frame = 0;
  const start = performance.now();
  const tick = () => {
    time.value = (performance.now() - start) / 1000;
    if (flying) {
      controls.target.lerp(flyTarget, 0.06);
      camera.position.lerp(flyCamera, 0.06);
      if (camera.position.distanceTo(flyCamera) < 0.5) flying = false;
    }
    controls.update();
    renderer.render(scene, camera);
    labels.render(scene, camera);
    frame = requestAnimationFrame(tick);
  };
  frame = requestAnimationFrame(tick);

  return {
    focus(slug) {
      const g = layout.galaxies.find((x) => x.slug === slug);
      const at: Vec3 = g ? g.position : [0, 0, 0];
      flyTarget.set(...at);
      flyCamera.copy(g ? flyTarget.clone().add(new Vector3(0, 28, 70)) : HOME);
      flying = true;
    },
    dispose() {
      cancelAnimationFrame(frame);
      window.removeEventListener('resize', resize);
      renderer.domElement.removeEventListener('pointerdown', onDown);
      renderer.domElement.removeEventListener('pointerup', onUp);
      controls.dispose();
      for (const obj of [smoke, stars]) {
        obj.geometry.dispose();
        obj.material.dispose();
      }
      edgeGeometry.dispose();
      edgeMaterial.dispose();
      renderer.dispose();
      container.replaceChildren();
    },
  };
}
