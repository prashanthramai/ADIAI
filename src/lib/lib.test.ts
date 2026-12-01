import { renderHook } from '@testing-library/react';
import { CONCEPTS, TEXTS, VERSES } from '../data';
import { buildDust, buildLayout, rng } from './cosmosLayout';
import { prefersStill } from './motion';
import { INDEX, fold, search } from './search';
import { useTitle } from './title';

describe('fold', () => {
  it('matches IAST to plain ASCII spellings', () => {
    expect(fold('Śaṅkara')).toBe(fold('shankara'));
    expect(fold('Ṛgveda')).toBe(fold('rigveda'));
    expect(fold('Chāndogya')).toBe(fold('chandogya'));
  });
});

describe('search', () => {
  it('finds streams, tattvas, verses and pages without diacritics', () => {
    expect(search('upanisads')[0]!.kind).toBe('Stream');
    expect(search('atman').some((r) => r.href === '/tattva/atman')).toBe(true);
    expect(search('7.59.12').some((r) => r.href === '/explore/rudra#rv-7.59.12')).toBe(true);
    expect(search('shankara').some((r) => r.href === '/shankara')).toBe(true);
  });

  it('requires every term to match', () => {
    expect(search('karma nonexistentword')).toEqual([]);
  });

  it('returns nothing for a blank query and respects the limit', () => {
    expect(search('   ')).toEqual([]);
    expect(search('a', 3)).toHaveLength(3);
  });

  it('indexes every verse and tattva', () => {
    expect(INDEX.filter((i) => i.kind === 'Verse')).toHaveLength(VERSES.length);
    expect(INDEX.filter((i) => i.kind === 'Tattva')).toHaveLength(CONCEPTS.length);
  });
});

describe('cosmos layout', () => {
  it('is deterministic', () => {
    expect(rng('x')()).toBe(rng('x')());
    expect(rng('x')()).not.toBe(rng('y')());
    expect(buildLayout()).toEqual(buildLayout());
  });

  it('places every verse and tattva and draws one thread per verse–tattva link', () => {
    const layout = buildLayout();
    expect(layout.galaxies).toHaveLength(TEXTS.length);
    expect(layout.nodes).toHaveLength(VERSES.length + CONCEPTS.length);
    expect(layout.edges).toHaveLength(VERSES.reduce((n, v) => n + v.concepts.length, 0));
    for (const n of layout.nodes) expect(n.position.every(Number.isFinite)).toBe(true);
  });

  it('wraps each galaxy in dust', () => {
    const dust = buildDust(buildLayout(), 10);
    expect(dust.positions).toHaveLength(TEXTS.length * 10 * 3);
    expect(dust.colors).toHaveLength(TEXTS.length * 10);
  });
});

describe('motion and title', () => {
  it('reads the reduced-motion preference', () => {
    expect(prefersStill()).toBe(false);
  });

  it('sets the document title', () => {
    const { rerender } = renderHook(({ t }) => useTitle(t), { initialProps: { t: 'Tattvas' } });
    expect(document.title).toBe('Tattvas · ADIAI');
    rerender({ t: '' });
    expect(document.title).toBe('ADIAI · I, AI and Ādi');
  });
});
