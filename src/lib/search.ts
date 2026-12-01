import { CONCEPTS, TEXTS, VERSES } from '../data';

export interface SearchItem {
  kind: 'Stream' | 'Tattva' | 'Verse' | 'Page';
  title: string;
  subtitle: string;
  href: string;
  haystack: string;
}

/**
 * Fold IAST and common ASCII spellings to one form, so “shankara”,
 * “sankara” and “Śaṅkara” all match, as do “rigveda” and “Ṛgveda”.
 */
export function fold(s: string): string {
  return s
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/sh/g, 's')
    .replace(/ch/g, 'c')
    .replace(/ri/g, 'r');
}

const PAGES: Omit<SearchItem, 'haystack'>[] = [
  { kind: 'Page', title: 'Cosmic Evolution', subtitle: 'From Ādi to AI, told twice', href: '/evolution' },
  { kind: 'Page', title: '3D Cosmos', subtitle: 'Every verse as a star', href: '/cosmos' },
  { kind: 'Page', title: 'The Streams', subtitle: 'Vedas, Rudra–Śiva and Advaita', href: '/explore' },
  { kind: 'Page', title: 'Tattvas', subtitle: 'Ideas through six lenses', href: '/tattva' },
  { kind: 'Page', title: 'Ādi Śaṅkara', subtitle: 'The Master of this journey', href: '/shankara' },
  { kind: 'Page', title: 'Method', subtitle: 'How ADIAI labels every line', href: '/about' },
];

export const INDEX: SearchItem[] = [
  ...PAGES.map((p) => ({ ...p, haystack: fold(`${p.title} ${p.subtitle}`) })),
  ...TEXTS.map((t) => ({
    kind: 'Stream' as const,
    title: t.title,
    subtitle: t.stream,
    href: `/explore/${t.slug}`,
    haystack: fold(`${t.title} ${t.iast} ${t.stream}`),
  })),
  ...CONCEPTS.map((c) => ({
    kind: 'Tattva' as const,
    title: c.name,
    subtitle: c.gloss,
    href: `/tattva/${c.slug}`,
    haystack: fold(`${c.name} ${c.slug} ${c.gloss}`),
  })),
  ...VERSES.map((v) => ({
    kind: 'Verse' as const,
    title: v.locus,
    subtitle: v.rendering,
    href: `/explore/${v.text}#${v.id}`,
    haystack: fold(`${v.locus} ${v.iast} ${v.rendering}`),
  })),
];

export function search(query: string, limit = 12): SearchItem[] {
  const terms = fold(query).split(/\s+/).filter(Boolean);
  if (terms.length === 0) return [];
  return INDEX.filter((item) => terms.every((t) => item.haystack.includes(t))).slice(0, limit);
}
