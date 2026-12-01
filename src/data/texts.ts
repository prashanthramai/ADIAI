import { S } from './sources';
import type { SacredText } from './types';

/**
 * Scope: the Vedas, Shiva as Vedic Rudra and the Śvetāśvatara, and Advaita
 * Vedānta. The Bhagavad Gītā appears only through Śaṅkara's commentary.
 */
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
        text: 'Four Saṃhitās: the Ṛgveda (hymns), Sāmaveda (chants, mostly drawn from the Ṛgveda), Yajurveda (ritual formulas) and Atharvaveda (charms, healing and speculative hymns).', sources: [S.vedas],
      },
      {
        lens: 'fact',
        text: 'The Ṛgveda has 10 maṇḍalas, 1,028 hymns (including 11 Vālakhilya hymns) and about 10,550 verses.', sources: [S.rigveda],
      },
      {
        lens: 'fact',
        text: 'Scholars place the Ṛgveda’s composition at roughly 1500–1200 BCE. It was transmitted orally for centuries before it was written down.', sources: [S.rigveda],
      },
      {
        lens: 'fact',
        text: 'UNESCO recognised the tradition of Vedic chanting as Intangible Cultural Heritage (proclaimed 2003). Ṛgveda manuscripts held in Pune were added to the Memory of the World Register in 2007.', sources: [S.unescoChant, S.rigveda],
      },
    ],
  },
  {
    slug: 'rudra',
    numeral: 'II',
    title: 'Rudra–Śiva',
    deva: 'रुद्रः शिवः',
    iast: 'rudraḥ śivaḥ',
    stream: 'Śruti · Rudra to Śiva',
    dating: 'Ṛgveda to c. last centuries BCE',
    summary:
      'How the fierce Vedic storm-god Rudra, “the auspicious one,” became Śiva: the one Lord hidden in every being.',
    emblem: 'trident',
    hue: '#8fb8ff',
    facts: [
      {
        lens: 'fact',
        text: 'In the Ṛgveda Rudra is a minor deity with only a handful of hymns: a fierce archer of the storm who is also called upon as a healer.', sources: [S.rudra],
      },
      {
        lens: 'fact',
        text: 'Śiva, “auspicious,” begins as a placating epithet of Rudra and only later becomes his name.', sources: [S.shiva],
      },
      {
        lens: 'fact',
        text: 'The Śrī Rudram (Namakam and Chamakam) stands in the Taittirīya Saṃhitā of the Kṛṣṇa Yajurveda (4.5 and 4.7). It contains the formula namaḥ śivāya.', sources: [S.rudram],
      },
      {
        lens: 'fact',
        text: 'The Śvetāśvatara Upaniṣad, generally dated to the last centuries BCE, is the first text to present Rudra-Śiva as the one supreme reality.', sources: [S.svet],
      },
    ],
  },
  {
    slug: 'upanishads',
    numeral: 'III',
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
        text: 'More than 200 texts carry the name Upaniṣad. The Muktikā canon lists 108; about a dozen older ones are called “principal” (mukhya).', sources: [S.upanishads],
      },
      {
        lens: 'fact',
        text: 'The Bṛhadāraṇyaka and Chāndogya are generally held to be the oldest, composed around the 7th–6th centuries BCE.', sources: [S.upanishads],
      },
      {
        lens: 'fact',
        text: 'They form the closing layer of the Vedas, which is why their teaching is called Vedānta, “the end of the Veda.”', sources: [S.vedanta],
      },
      {
        lens: 'fact',
        text: 'Ādi Śaṅkara’s commentaries on ten or more of them became the foundation of Advaita Vedānta.', sources: [S.shankara],
      },
    ],
  },
  {
    slug: 'brahma-sutras',
    numeral: 'IV',
    title: 'Brahma Sūtras with Śaṅkara',
    deva: 'ब्रह्मसूत्रशाङ्करभाष्यम्',
    iast: 'brahmasūtra-śāṅkarabhāṣyam',
    stream: 'Vedānta · Śaṅkara',
    dating: 'sūtras c. 200 BCE – 450 CE; commentary 8th c.',
    summary:
      'Bādarāyaṇa’s terse threads, read by Ādi Śaṅkara into the system of Advaita, beginning with a preface on why we mistake one thing for another.',
    emblem: 'thread',
    hue: '#d9b25c',
    facts: [
      {
        lens: 'fact',
        text: 'About 555 sūtras (counts vary by recension) in 4 chapters of 4 parts each, attributed to Bādarāyaṇa; their final form is dated anywhere from about 200 BCE to 450 CE.', sources: [S.bs],
      },
      {
        lens: 'fact',
        text: 'The sūtras are too brief to stand alone. Śaṅkara (Advaita), Rāmānuja (Viśiṣṭādvaita) and Madhva (Dvaita) read them into three different philosophies.', sources: [S.bs],
      },
      {
        lens: 'fact',
        text: 'Śaṅkara’s commentary (bhāṣya) is accepted as authentic. George Thibaut’s English translation (Sacred Books of the East, vols 34 and 38, 1890 and 1896) is in the public domain.', sources: [S.shankara, S.sbe],
      },
      {
        lens: 'fact',
        text: 'Śaṅkara also commented on the Bhagavad Gītā. ADIAI cites the Gītā only through that commentary, which reads it as teaching that liberation comes from knowledge, not from action alone.', sources: [S.prasthana, S.iepShankara],
      },
    ],
  },
  {
    slug: 'advaita',
    numeral: 'V',
    title: 'The Advaita Tradition',
    deva: 'अद्वैतसम्प्रदायः',
    iast: 'advaitasampradāyaḥ',
    stream: 'Advaita · before and after Śaṅkara',
    dating: 'c. 6th c. CE to the 20th century',
    summary:
      'From Gauḍapāda’s “nothing was ever born” to Ramana’s “Who am I?”: the non-dual inquiry as it was carried forward.',
    emblem: 'mirror',
    hue: '#9fd8e6',
    facts: [
      {
        lens: 'fact',
        text: 'Gauḍapāda’s Kārikā on the Māṇḍūkya Upaniṣad (c. 6th–7th c. CE) is the earliest surviving Advaita treatise; tradition makes him the teacher of Śaṅkara’s teacher.', sources: [S.gaudapada],
      },
      {
        lens: 'fact',
        text: 'Later classics are labelled “after Śaṅkara”: Vidyāraṇya’s Pañcadaśī (14th c.), the Dṛg-Dṛśya-Viveka (attribution disputed) and the Aṣṭāvakra Gītā (date and author unknown, likely after Śaṅkara).', sources: [S.panchadasi, S.ddv, S.ashtavakra],
      },
      {
        lens: 'fact',
        text: 'Swami Vivekananda (1863–1902) presented Vedānta to the West at the 1893 Parliament of the World’s Religions in Chicago; his Complete Works are in the public domain.', sources: [S.vivekananda],
      },
      {
        lens: 'fact',
        text: 'Ramana Maharshi (1879–1950) taught self-inquiry through the single question “Who am I?” Nisargadatta Maharaj’s talks were published as I Am That (1973); both are cited here only briefly, as their published English texts remain under copyright.', sources: [S.ramana, S.iamthat],
      },
    ],
  },
];
