import type { SacredText } from './types';

export const TEXTS: SacredText[] = [
  {
    slug: 'vedas',
    numeral: 'I',
    title: 'Vedic Saṃhitās',
    deva: 'वेदसंहिता',
    iast: 'vedasaṃhitā',
    stream: 'Śruti · Saṃhitā',
    dating: 'Ṛgveda c. 1500–1200 BCE',
    summary:
      'The oldest layer: hymns that praise, petition and, at their boldest, admit they do not know how the world began.',
    emblem: 'fire',
    hue: '#f0a24a',
    facts: [
      {
        lens: 'fact',
        text: 'Four Saṃhitās: the Ṛgveda (hymns), Sāmaveda (chants, mostly drawn from the Ṛgveda), Yajurveda (ritual formulas) and Atharvaveda (charms, healing and speculative hymns).',
      },
      {
        lens: 'fact',
        text: 'The Ṛgveda has 10 maṇḍalas, 1,028 hymns (including 11 Vālakhilya hymns) and about 10,550 verses.',
      },
      {
        lens: 'fact',
        text: 'Scholars place the Ṛgveda’s composition at roughly 1500–1200 BCE. It was transmitted orally for centuries before it was written down.',
      },
      {
        lens: 'fact',
        text: 'UNESCO recognised the tradition of Vedic chanting as Intangible Cultural Heritage (proclaimed 2003). Ṛgveda manuscripts held in Pune were added to the Memory of the World Register in 2007.',
      },
    ],
  },
  {
    slug: 'upanishads',
    numeral: 'II',
    title: 'The Principal Upaniṣads',
    deva: 'उपनिषदः',
    iast: 'upaniṣadaḥ',
    stream: 'Śruti · Vedānta',
    dating: 'oldest c. 700–500 BCE',
    summary:
      'The inquiry turns inward: what is the Self, what is the ground of everything, and are they the same?',
    emblem: 'tree',
    hue: '#e8c46a',
    facts: [
      {
        lens: 'fact',
        text: 'More than 200 texts carry the name Upaniṣad. The Muktikā canon lists 108; about a dozen older ones are called “principal” (mukhya).',
      },
      {
        lens: 'fact',
        text: 'The Bṛhadāraṇyaka and Chāndogya are generally held to be the oldest, composed around the 7th–6th centuries BCE.',
      },
      {
        lens: 'fact',
        text: 'They form the closing layer of the Vedas, which is why their teaching is called Vedānta, “the end of the Veda.”',
      },
      {
        lens: 'fact',
        text: 'Ādi Śaṅkara’s commentaries on ten or more of them became the foundation of Advaita Vedānta.',
      },
    ],
  },
  {
    slug: 'gita',
    numeral: 'III',
    title: 'Bhagavad Gītā',
    deva: 'भगवद्गीता',
    iast: 'bhagavadgītā',
    stream: 'Smṛti · Prasthāna-trayī',
    dating: 'c. 400 BCE – 200 CE',
    summary:
      'Seven hundred verses on acting well when every option costs something, spoken on a battlefield.',
    emblem: 'chariot',
    hue: '#f2c879',
    facts: [
      {
        lens: 'fact',
        text: '700 verses in 18 chapters, embedded in the Bhīṣma Parva of the Mahābhārata.',
      },
      {
        lens: 'fact',
        text: 'Scholarly dates range widely, roughly from the 4th century BCE to the 2nd century CE.',
      },
      {
        lens: 'fact',
        text: 'With the Upaniṣads and the Brahma Sūtras it forms the prasthāna-trayī, the three sources every school of Vedānta must interpret.',
      },
      {
        lens: 'fact',
        text: 'J. Robert Oppenheimer recalled verse 11.32 when describing the first nuclear test (1945) in a 1965 television interview.',
      },
    ],
  },
  {
    slug: 'brahma-sutras',
    numeral: 'IV',
    title: 'Brahma Sūtras',
    deva: 'ब्रह्मसूत्राणि',
    iast: 'brahmasūtrāṇi',
    stream: 'Vedānta · Darśana',
    dating: 'c. 200 BCE – 450 CE',
    summary:
      'Bādarāyaṇa’s terse threads that systematise the Upaniṣads, read three ways by three great schools.',
    emblem: 'thread',
    hue: '#d9b25c',
    facts: [
      {
        lens: 'fact',
        text: 'About 555 sūtras (counts vary by recension) in 4 chapters of 4 parts each, attributed to Bādarāyaṇa.',
      },
      {
        lens: 'fact',
        text: 'Its final form is dated anywhere from about 200 BCE to 450 CE; scholars do not agree.',
      },
      {
        lens: 'fact',
        text: 'The sūtras are too brief to stand alone. Śaṅkara (Advaita, 8th c.), Rāmānuja (Viśiṣṭādvaita, 11th–12th c.) and Madhva (Dvaita, 13th c.) read them into three different philosophies.',
      },
    ],
  },
  {
    slug: 'yoga-sutras',
    numeral: 'V',
    title: 'Patañjali’s Yoga Sūtras',
    deva: 'योगसूत्राणि',
    iast: 'yogasūtrāṇi',
    stream: 'Darśana · Yoga',
    dating: 'c. 2nd c. BCE – 5th c. CE',
    summary:
      'A manual of attention: how the movements of the mind are stilled until the seer rests in itself.',
    emblem: 'lotus',
    hue: '#c9a7ff',
    facts: [
      {
        lens: 'fact',
        text: 'About 195 sūtras in four pādas: Samādhi, Sādhana, Vibhūti and Kaivalya.',
      },
      {
        lens: 'fact',
        text: 'Dates proposed range from the 2nd century BCE to the 5th century CE; many scholars now favour c. 325–425 CE.',
      },
      {
        lens: 'fact',
        text: 'Yoga is one of the six orthodox darśanas and shares its map of matter and spirit with Sāṅkhya.',
      },
      {
        lens: 'fact',
        text: 'Modern postural yoga draws mainly on later traditions; the Yoga Sūtras say very little about physical postures.',
      },
    ],
  },
  {
    slug: 'ashtavakra',
    numeral: 'VI',
    title: 'Aṣṭāvakra Gītā',
    deva: 'अष्टावक्रगीता',
    iast: 'aṣṭāvakragītā',
    stream: 'Vedānta · Advaita',
    dating: 'date uncertain, likely after 8th c. CE',
    summary:
      'A dialogue in which the sage tells King Janaka he is already free: Advaita without ritual or argument.',
    emblem: 'mirror',
    hue: '#9fd8e6',
    facts: [
      {
        lens: 'fact',
        text: 'About 298 verses in 20 chapters, framed as a dialogue between the sage Aṣṭāvakra and King Janaka of Videha.',
      },
      {
        lens: 'fact',
        text: 'Its date and author are unknown; its language and doctrine suggest a composition after Śaṅkara.',
      },
      {
        lens: 'fact',
        text: 'It was valued in the modern era by teachers such as Ramakrishna and Vivekananda.',
      },
    ],
  },
];
