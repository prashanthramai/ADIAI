import { CONCEPTS, TEXTS, VERSES } from '../data';
import { lens } from '../data/lenses';

export type Vec3 = [number, number, number];

export interface CosmosNode {
  id: string;
  kind: 'verse' | 'concept';
  label: string;
  position: Vec3;
  color: string;
  size: number;
}

export interface CosmosLayout {
  galaxies: { slug: string; title: string; position: Vec3; hue: string }[];
  nodes: CosmosNode[];
  edges: [Vec3, Vec3][];
}

/** Small deterministic PRNG, so the cosmos is identical on every load. */
export function rng(seed: string): () => number {
  let h = 2166136261;
  for (let i = 0; i < seed.length; i++) h = Math.imul(h ^ seed.charCodeAt(i), 16777619);
  return () => {
    h = (h + 0x6d2b79f5) | 0;
    let t = Math.imul(h ^ (h >>> 15), 1 | h);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const RING = 70;

export function buildLayout(): CosmosLayout {
  const galaxies = TEXTS.map((t, i) => {
    const a = (i / TEXTS.length) * Math.PI * 2;
    const position: Vec3 = [Math.cos(a) * RING, Math.sin(i * 1.7) * 10, Math.sin(a) * RING];
    return { slug: t.slug, title: t.title, position, hue: t.hue };
  });
  const centre = new Map(galaxies.map((g) => [g.slug, g.position]));

  const verses: CosmosNode[] = VERSES.map((v, i) => {
    const r = rng(v.id);
    const [cx, cy, cz] = centre.get(v.text)!;
    const theta = i * 2.39996; // golden angle spreads verses evenly
    const phi = Math.acos(1 - 2 * r());
    const d = 9 + r() * 14;
    return {
      id: v.id,
      kind: 'verse',
      label: v.locus,
      position: [
        cx + d * Math.sin(phi) * Math.cos(theta),
        cy + d * Math.cos(phi) * 0.6,
        cz + d * Math.sin(phi) * Math.sin(theta),
      ],
      color: lens(v.lens).color,
      size: 3.2,
    };
  });

  const concepts: CosmosNode[] = CONCEPTS.map((c) => {
    const homes = VERSES.filter((v) => v.concepts.includes(c.slug)).map((v) => centre.get(v.text)!);
    const r = rng(c.slug);
    const n = Math.max(homes.length, 1);
    const sum = homes.reduce<Vec3>((s, p) => [s[0] + p[0], s[1] + p[1], s[2] + p[2]], [0, 0, 0]);
    // Ideas shared by many streams sink toward the golden core.
    const pull = 0.55 / Math.sqrt(n);
    return {
      id: c.slug,
      kind: 'concept',
      label: c.name,
      position: [
        (sum[0] / n) * pull + (r() - 0.5) * 16,
        (sum[1] / n) * pull + (r() - 0.5) * 12,
        (sum[2] / n) * pull + (r() - 0.5) * 16,
      ],
      color: '#ffd27a',
      size: 4 + Math.min(homes.length, 10) * 0.5,
    };
  });

  const at = new Map([...verses, ...concepts].map((n) => [n.id, n.position]));
  const edges: [Vec3, Vec3][] = VERSES.flatMap((v) =>
    v.concepts.map((c) => [at.get(v.id)!, at.get(c)!] as [Vec3, Vec3]),
  );

  return { galaxies, nodes: [...verses, ...concepts], edges };
}

/** Soft gaussian-ish dust around each galaxy: the smoke of the cosmos. */
export function buildDust(layout: CosmosLayout, perGalaxy: number): { positions: Float32Array; colors: string[] } {
  const positions = new Float32Array(layout.galaxies.length * perGalaxy * 3);
  const colors: string[] = [];
  layout.galaxies.forEach((g, gi) => {
    const r = rng(`dust-${g.slug}`);
    for (let i = 0; i < perGalaxy; i++) {
      const k = (gi * perGalaxy + i) * 3;
      const spread = 6 + 26 * (r() + r() + r()) / 3;
      const a = r() * Math.PI * 2;
      positions[k] = g.position[0] + Math.cos(a) * spread;
      positions[k + 1] = g.position[1] + (r() - 0.5) * spread * 0.5;
      positions[k + 2] = g.position[2] + Math.sin(a) * spread;
      colors.push(g.hue);
    }
  });
  return { positions, colors };
}
