import type { Lens, LensId } from './types';

export const LENSES: Lens[] = [
  {
    id: 'fact',
    name: 'Fact',
    glyph: '◆',
    test: 'Can it be checked by evidence?',
    description:
      'History, philology or science: dates, counts, attributions and findings that evidence can confirm or overturn. Dates for ancient texts are scholarly ranges, not certainties.',
    color: '#8fd3e8',
  },
  {
    id: 'wisdom',
    name: 'Wisdom',
    glyph: '◉',
    test: 'Can you test it in your own life?',
    description:
      'A practice, method or insight that anyone can examine in lived experience, whether or not they accept any doctrine.',
    color: '#f0b54a',
  },
  {
    id: 'lore',
    name: 'Lore',
    glyph: '✦',
    test: 'Is it told as a story?',
    description:
      'Myth, legend and symbol: narratives that carry meaning. Read as story and image, not as literal history.',
    color: '#ee8a66',
  },
  {
    id: 'religion',
    name: 'Religion',
    glyph: '▲',
    test: 'Is it held on faith, scripture or tradition?',
    description:
      'Metaphysical doctrine, devotion and ritual: claims accepted on the authority of scripture or tradition, which evidence and experience alone cannot settle.',
    color: '#b79cff',
  },
  {
    id: 'realisation',
    name: 'Realisation',
    glyph: '☉',
    test: 'Is it claimed to be known directly, by inquiry alone?',
    description:
      'Advaita’s central claims, such as “you are that”: offered neither as belief nor as evidence, but as something each person is invited to verify by direct inquiry. ADIAI can point; only you can check.',
    color: '#eef0ff',
  },
  {
    id: 'resonance',
    name: 'Resonance',
    glyph: '≈',
    test: 'Is it a modern parallel?',
    description:
      'An echo between ancient ideas and modern science or AI. Suggestive and worth thinking with, but never proof that the ancients knew modern science.',
    color: '#6fd6b0',
  },
];

const BY_ID = new Map(LENSES.map((l) => [l.id, l]));

export function lens(id: LensId): Lens {
  return BY_ID.get(id)!;
}
