export type LensId = 'fact' | 'wisdom' | 'lore' | 'religion' | 'resonance';

export interface Lens {
  id: LensId;
  name: string;
  glyph: string;
  /** One-line test that decides whether a statement belongs to this lens. */
  test: string;
  description: string;
  color: string;
}

/** A single statement, always labelled with the lens it belongs to. */
export interface Claim {
  lens: LensId;
  text: string;
  /** Where the statement comes from: a verse id, or a short source note. */
  source?: string;
}

export type TextSlug =
  | 'vedas'
  | 'upanishads'
  | 'gita'
  | 'brahma-sutras'
  | 'yoga-sutras'
  | 'ashtavakra';

export type Emblem = 'fire' | 'tree' | 'chariot' | 'thread' | 'lotus' | 'mirror';

export interface SacredText {
  slug: TextSlug;
  numeral: string;
  title: string;
  deva: string;
  iast: string;
  stream: string;
  dating: string;
  summary: string;
  emblem: Emblem;
  hue: string;
  facts: Claim[];
}

export interface Verse {
  id: string;
  text: TextSlug;
  locus: string;
  deva: string;
  iast: string;
  /** ADIAI's own study rendering of the Sanskrit. */
  rendering: string;
  lens: LensId;
  note: string;
  concepts: string[];
}

export interface Concept {
  slug: string;
  name: string;
  deva: string;
  gloss: string;
  claims: Claim[];
}

export interface Epoch {
  id: string;
  title: string;
  deva: string;
  when: string;
  science: Claim;
  verse: string;
  claims: Claim[];
}
