/**
 * Content gates: the data must be internally consistent and every
 * statement must carry a valid lens. These run on every commit.
 */
import {
  CONCEPTS,
  EPOCHS,
  LENSES,
  STATS,
  TEXTS,
  VERSES,
  conceptsOfText,
  getConcept,
  getText,
  getVerse,
  lensMix,
  versesOfConcept,
  versesOfText,
} from '.';
import { lens } from './lenses';
import { ATTRIBUTION_LABEL, SHANKARA } from './shankara';
import { S } from './sources';
import type { Claim } from './types';

/** Every lens-tagged statement on the site, with where it lives. */
const ALL_CLAIMS: [string, Claim][] = [
  ...TEXTS.flatMap((t) => t.facts.map((c) => [`text:${t.slug}`, c] as [string, Claim])),
  ...CONCEPTS.flatMap((x) => x.claims.map((c) => [`tattva:${x.slug}`, c] as [string, Claim])),
  ...EPOCHS.flatMap((e) => [e.science, ...e.claims].map((c) => [`epoch:${e.id}`, c] as [string, Claim])),
  ...SHANKARA.claims.map((c) => ['shankara', c] as [string, Claim]),
  ['shankara:maxim', { lens: 'fact', text: SHANKARA.maxim.note, sources: SHANKARA.maxim.sources }],
];

const LENS_IDS = new Set(LENSES.map((l) => l.id));
const DEVANAGARI = /[ऀ-ॿ]/;
const unique = (xs: string[]) => new Set(xs).size === xs.length;

describe('lenses', () => {
  it('defines six distinct lenses, each with a test question', () => {
    expect(LENSES.map((l) => l.id)).toEqual(['fact', 'wisdom', 'lore', 'religion', 'realisation', 'resonance']);
    expect(unique(LENSES.map((l) => l.color))).toBe(true);
    for (const l of LENSES) expect(l.test).toMatch(/\?$/);
  });

  it('looks a lens up by id', () => {
    expect(lens('lore').name).toBe('Lore');
  });
});

describe('texts', () => {
  it('has unique slugs and only Fact-lens facts', () => {
    expect(unique(TEXTS.map((t) => t.slug))).toBe(true);
    for (const t of TEXTS) {
      expect(t.facts.length).toBeGreaterThan(0);
      expect(t.facts.every((f) => f.lens === 'fact')).toBe(true);
      expect(t.deva).toMatch(DEVANAGARI);
    }
  });

  it('gives every text at least three verses', () => {
    for (const t of TEXTS) expect(versesOfText(t.slug).length).toBeGreaterThanOrEqual(3);
  });
});

describe('verses', () => {
  it('has unique ids that point at real texts and concepts', () => {
    expect(unique(VERSES.map((v) => v.id))).toBe(true);
    for (const v of VERSES) {
      expect(getText(v.text), v.id).toBeDefined();
      expect(LENS_IDS.has(v.lens), v.id).toBe(true);
      expect(v.concepts.length, v.id).toBeGreaterThan(0);
      for (const c of v.concepts) expect(getConcept(c), `${v.id} → ${c}`).toBeDefined();
    }
  });

  it('cites the Sanskrit Wikisource edition each verse was verified against', () => {
    for (const v of VERSES) {
      expect(v.source.url, v.id).toMatch(/^https:\/\/sa\.wikisource\.org\/wiki\/\S+$/);
      expect(v.source.name, v.id).toMatch(/^Sanskrit Wikisource · /);
    }
  });

  it('stays in scope: no Bhagavad Gītā or Yoga Sūtra verses', () => {
    expect(VERSES.filter((v) => /^(bg|ys)-/.test(v.id))).toEqual([]);
    expect(TEXTS.map((t) => t.slug)).toEqual(['vedas', 'rudra', 'upanishads', 'brahma-sutras', 'advaita']);
  });

  it('labels the Mahāvākyas Realisation', () => {
    for (const id of ['cu-6.8.7', 'bu-1.4.10']) expect(getVerse(id)!.lens).toBe('realisation');
  });

  it('keeps Devanāgarī and IAST apart and never labels a verse Resonance', () => {
    for (const v of VERSES) {
      expect(v.deva, v.id).toMatch(DEVANAGARI);
      expect(v.iast, v.id).not.toMatch(DEVANAGARI);
      expect(v.lens, v.id).not.toBe('resonance');
    }
  });
});

describe('concepts', () => {
  it('has unique slugs and every claim has a valid lens', () => {
    expect(unique(CONCEPTS.map((c) => c.slug))).toBe(true);
    for (const c of CONCEPTS) {
      expect(c.claims.length, c.slug).toBeGreaterThanOrEqual(2);
      for (const claim of c.claims) expect(LENS_IDS.has(claim.lens), c.slug).toBe(true);
    }
  });

  it('views every concept through more than one lens', () => {
    for (const c of CONCEPTS) expect(new Set(c.claims.map((x) => x.lens)).size, c.slug).toBeGreaterThan(1);
  });
});

describe('epochs', () => {
  it('always lets science speak as Fact, and cites a real verse', () => {
    expect(unique(EPOCHS.map((e) => e.id))).toBe(true);
    for (const e of EPOCHS) {
      expect(e.science.lens).toBe('fact');
      expect(getVerse(e.verse), e.id).toBeDefined();
    }
  });
});

describe('Ādi Śaṅkara', () => {
  it('is read through all six lenses', () => {
    expect(new Set(SHANKARA.claims.map((c) => c.lens))).toEqual(LENS_IDS);
  });

  it('labels the attribution of every work', () => {
    for (const w of SHANKARA.works) expect(ATTRIBUTION_LABEL[w.status]).toBeTruthy();
  });
});

describe('sources', () => {
  it('cites at least one https source for every Fact', () => {
    const facts = ALL_CLAIMS.filter(([, c]) => c.lens === 'fact');
    expect(facts.length).toBeGreaterThan(50);
    for (const [where, c] of facts) {
      expect(c.sources?.length, `${where}: ${c.text}`).toBeGreaterThan(0);
      for (const s of c.sources!) expect(s.url, where).toMatch(/^https:\/\//);
    }
  });

  it('has evidence words for every source, and every source is cited', () => {
    const cited = new Set(ALL_CLAIMS.flatMap(([, c]) => c.sources ?? []).map((s) => s.url));
    for (const [id, s] of Object.entries(S)) {
      expect(s.evidence.length, id).toBeGreaterThan(0);
      expect(cited.has(s.url), `${id} is never cited`).toBe(true);
    }
  });
});

describe('lookups and stats', () => {
  it('returns undefined for unknown ids', () => {
    expect(getText('nope')).toBeUndefined();
    expect(getConcept('nope')).toBeUndefined();
    expect(getVerse('nope')).toBeUndefined();
  });

  it('finds the concepts a text speaks to and the verses that name a concept', () => {
    expect(conceptsOfText('rudra').map((c) => c.slug)).toContain('rudra-shiva');
    expect(versesOfConcept('drg-drsya').map((v) => v.id)).toEqual(['ddv-1']);
  });

  it('counts lenses', () => {
    expect(lensMix([{ lens: 'fact' }, { lens: 'fact' }, { lens: 'lore' }])).toEqual({
      fact: 2,
      wisdom: 0,
      lore: 1,
      religion: 0,
      realisation: 0,
      resonance: 0,
    });
  });

  it('computes every count from the data', () => {
    expect(STATS).toEqual({
      texts: TEXTS.length,
      verses: VERSES.length,
      concepts: CONCEPTS.length,
      epochs: EPOCHS.length,
      claims:
        CONCEPTS.flatMap((c) => c.claims).length +
        TEXTS.flatMap((t) => t.facts).length +
        EPOCHS.flatMap((e) => [e.science, ...e.claims]).length,
    });
  });
});
