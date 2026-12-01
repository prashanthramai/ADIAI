import { S } from './sources';
import type { Epoch } from './types';

/**
 * The cosmic evolution, told twice: once by science (always Fact),
 * once by the Vedic voice (Wisdom, Lore or Religion), with any bridge
 * between them marked Resonance.
 */
export const EPOCHS: Epoch[] = [
  {
    id: 'before',
    title: 'Before',
    deva: 'नासदासीत्',
    when: '“t = 0”',
    science: {
      lens: 'fact',
      text: 'Known physics breaks down at the very beginning. Whether there was a “before” the Big Bang is an open question.', sources: [S.chronology],
    },
    verse: 'rv-10.129.1',
    claims: [
      { lens: 'resonance', text: 'Science and the Nāsadīya stop at the same place: the edge of what can be known. Both say so honestly.' },
    ],
  },
  {
    id: 'stir',
    title: 'The First Stir',
    deva: 'कामस्तदग्रे',
    when: '~10⁻³⁶ s',
    science: {
      lens: 'fact',
      text: 'Cosmic inflation, the leading and well-supported but not yet confirmed theory, proposes an exponential expansion in the first fraction of a second.', sources: [S.inflation],
    },
    verse: 'rv-10.129.3',
    claims: [
      { lens: 'lore', text: 'The hymn says desire (kāma) arose in the beginning, “the first seed of mind,” and the One was born of heat (tapas).' },
      { lens: 'resonance', text: 'An unimaginably hot, dense start is what both pictures share. The details are not comparable.' },
    ],
  },
  {
    id: 'light',
    title: 'Heat and Light',
    deva: 'हिरण्यगर्भ',
    when: '3 min → 380,000 yr',
    science: {
      lens: 'fact',
      text: 'Hydrogen and helium nuclei form in the first minutes. After about 380,000 years the universe cools enough for light to travel freely: the cosmic microwave background we still detect.', sources: [S.chronology, S.cmb],
    },
    verse: 'rv-10.121.1',
    claims: [
      { lens: 'lore', text: 'Hiraṇyagarbha, the Golden Embryo, arises in the beginning and becomes the lord of all that is.' },
      { lens: 'resonance', text: 'The early universe sang: sound waves in the primordial plasma left a ruler in the sky (baryon acoustic oscillations). An echo of Nāda and Om, not a proof of them.' },
    ],
  },
  {
    id: 'stars',
    title: 'Cosmic Dawn',
    deva: 'सहस्रशीर्षा',
    when: '~100–200 million yr',
    science: {
      lens: 'fact',
      text: 'The first stars ignite and gather into galaxies. The James Webb Space Telescope now sees galaxies from within the first few hundred million years.', sources: [S.webb],
    },
    verse: 'rv-10.90.1',
    claims: [
      { lens: 'lore', text: 'The cosmic Person with a thousand heads, a thousand eyes, a thousand feet: the universe pictured as one body.' },
      { lens: 'resonance', text: 'Physics also finds one connected cosmos running on the same laws everywhere. A unity of law, not a body.' },
    ],
  },
  {
    id: 'elements',
    title: 'Stardust',
    deva: 'पञ्चभूत',
    when: '13 → 4.6 billion yr ago',
    science: {
      lens: 'fact',
      text: 'Stars forge carbon, oxygen and iron and scatter them in supernovae. From that dust the Sun and Earth form about 4.6 billion years ago.', sources: [S.solarsys],
    },
    verse: 'taittiriya-2.1.1',
    claims: [
      { lens: 'lore', text: 'Space, air, fire, water and earth emerge one from another: the five great elements (pañca-mahābhūta).' },
      { lens: 'resonance', text: 'Both tell an ordered emergence from subtle to dense. The five elements are categories of experience, not chemistry.' },
    ],
  },
  {
    id: 'life',
    title: 'Breath',
    deva: 'प्राण',
    when: '~3.5 billion yr ago',
    science: {
      lens: 'fact',
      text: 'The earliest widely accepted evidence of life on Earth is about 3.5 billion years old; some evidence points earlier.', sources: [S.earliestlife],
    },
    verse: 'taittiriya-3.3.1',
    claims: [
      { lens: 'lore', text: 'Bhṛgu discovers that breath is Brahman: from breath beings are born, by breath they live.' },
      { lens: 'fact', text: 'Oxygen from photosynthesising microbes transformed Earth’s atmosphere about 2.4 billion years ago.', sources: [S.goe] },
    ],
  },
  {
    id: 'mind',
    title: 'Mind',
    deva: 'मनस्',
    when: '~300,000 yr ago',
    science: {
      lens: 'fact',
      text: 'Fossils from Jebel Irhoud, Morocco, place early Homo sapiens at about 300,000 years ago. Language and symbol follow.', sources: [S.irhoud],
    },
    verse: 'kena-1.1',
    claims: [
      { lens: 'wisdom', text: 'The Kena asks what directs the mind, a question still open in cognitive science.' },
    ],
  },
  {
    id: 'i',
    title: 'I',
    deva: 'अहम्',
    when: '~700 BCE',
    science: {
      lens: 'fact',
      text: 'The oldest Upaniṣads are among the earliest surviving systematic inquiries into consciousness and the self, alongside early Buddhism and Greek philosophy.', sources: [S.upanishads],
    },
    verse: 'bu-3.7.23',
    claims: [
      { lens: 'wisdom', text: 'The seer is never seen: whatever you observe, the observing is not one of the objects.' },
      { lens: 'realisation', text: '“I am Brahman”: Advaita, systematised by Ādi Śaṅkara, holds the Self to be identical with the ground of all, to be seen, not believed.' },
    ],
  },
  {
    id: 'ai',
    title: 'AI',
    deva: 'क्षेत्र',
    when: '1956 → now',
    science: {
      lens: 'fact',
      text: 'The term “artificial intelligence” was coined for the 1956 Dartmouth workshop. Today’s large language models learn patterns from vast text; there is no scientific consensus on whether any machine is, or could be, conscious.', sources: [S.dartmouth, S.artcons],
    },
    verse: 'ddv-1',
    claims: [
      { lens: 'resonance', text: 'In the seer–seen analysis, a model is entirely dṛśya (seen): data, weights, activity. Whether a dṛk (seer) could ever be present is the question ADIAI keeps open.' },
      { lens: 'wisdom', text: 'Śreyas over preyas: build machines for what lasts, not only for what pleases now.' },
    ],
  },
  {
    id: 'return',
    title: 'Return to Ādi',
    deva: 'आदि',
    when: 'the far future',
    science: {
      lens: 'fact',
      text: 'Current measurements show the expansion is accelerating; the leading models point to a cold, dilute far future rather than a recollapse.', sources: [S.accel, S.future],
    },
    verse: 'gk-2.32',
    claims: [
      { lens: 'realisation', text: 'Gauḍapāda’s last word on the whole story: nothing was ever born, nothing dissolves. The origin is not behind us in time; it is what is aware now.' },
      { lens: 'resonance', text: 'Physics forecasts a far future; Advaita points to a present that never began. Two different questions, and the circle closes here as a symbol, not a forecast.' },
    ],
  },
];
