import { CONCEPTS } from './concepts';
import { EPOCHS } from './epochs';
import { LENSES } from './lenses';
import { TEXTS } from './texts';
import { VERSES } from './verses';
import type { Concept, LensId, SacredText, Verse } from './types';

export { CONCEPTS, EPOCHS, LENSES, TEXTS, VERSES };

const textBySlug = new Map(TEXTS.map((t) => [t.slug as string, t]));
const conceptBySlug = new Map(CONCEPTS.map((c) => [c.slug, c]));
const verseById = new Map(VERSES.map((v) => [v.id, v]));

export const getText = (slug: string): SacredText | undefined => textBySlug.get(slug);
export const getConcept = (slug: string): Concept | undefined => conceptBySlug.get(slug);
export const getVerse = (id: string): Verse | undefined => verseById.get(id);

export const versesOfText = (slug: string): Verse[] => VERSES.filter((v) => v.text === slug);
export const versesOfConcept = (slug: string): Verse[] =>
  VERSES.filter((v) => v.concepts.includes(slug));

/** Concepts a text speaks to, through its verses, in first-mention order. */
export const conceptsOfText = (slug: string): Concept[] => {
  const seen = new Set(versesOfText(slug).flatMap((v) => v.concepts));
  return CONCEPTS.filter((c) => seen.has(c.slug));
};

/** How many statements of each lens a list of lens-tagged items contains. */
export function lensMix(items: { lens: LensId }[]): Record<LensId, number> {
  const mix = Object.fromEntries(LENSES.map((l) => [l.id, 0])) as Record<LensId, number>;
  for (const item of items) mix[item.lens] += 1;
  return mix;
}

/** All counts shown on the site are computed here, never typed by hand. */
export const STATS = {
  texts: TEXTS.length,
  verses: VERSES.length,
  concepts: CONCEPTS.length,
  claims:
    CONCEPTS.reduce((n, c) => n + c.claims.length, 0) +
    TEXTS.reduce((n, t) => n + t.facts.length, 0) +
    EPOCHS.reduce((n, e) => n + e.claims.length + 1, 0),
  epochs: EPOCHS.length,
};
