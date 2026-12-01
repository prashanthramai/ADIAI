import type { Source } from './types';

/**
 * Every Fact claim cites one or more of these. `evidence` lists words the page
 * must contain for the claims that cite it; `npm run check:sources` downloads
 * each page and fails if any are missing.
 */
export const S = {
  rigveda: {
    name: 'Wikipedia · Rigveda',
    url: 'https://en.wikipedia.org/wiki/Rigveda',
    evidence: ['1,028', '10,552', '1500', 'Memory of the World', 'oral'],
  },
  vedas: {
    name: 'Wikipedia · Vedas',
    url: 'https://en.wikipedia.org/wiki/Vedas',
    evidence: ['Samaveda', 'Yajurveda', 'Atharvaveda', 'Samhita'],
  },
  unescoChant: {
    name: 'UNESCO · Tradition of Vedic chanting',
    url: 'https://ich.unesco.org/en/RL/tradition-of-vedic-chanting-00062',
    evidence: ['Vedic chanting', '2008'],
  },
  rudra: {
    name: 'Wikipedia · Rudra',
    url: 'https://en.wikipedia.org/wiki/Rudra',
    evidence: ['Rigveda', 'hymns', 'heal', 'storm'],
  },
  shiva: {
    name: 'Wikipedia · Shiva',
    url: 'https://en.wikipedia.org/wiki/Shiva',
    evidence: ['auspicious', 'epithet', 'Rudra'],
  },
  rudram: {
    name: 'Wikipedia · Shri Rudram Chamakam',
    url: 'https://en.wikipedia.org/wiki/Shri_Rudram_Chamakam',
    evidence: ['Taittiriya Samhita', '4.5', '4.7', 'Namah Shivaya'],
  },
  svet: {
    name: 'Wikipedia · Shvetashvatara Upanishad',
    url: 'https://en.wikipedia.org/wiki/Shvetashvatara_Upanishad',
    evidence: ['Rudra', 'BCE', 'Shiva'],
  },
  upanishads: {
    name: 'Wikipedia · Upanishads',
    url: 'https://en.wikipedia.org/wiki/Upanishads',
    evidence: ['108', 'Muktika', 'mukhya', 'Brihadaranyaka', 'Chandogya', 'oldest', 'consciousness', 'Atman'],
  },
  vedanta: {
    name: 'Wikipedia · Vedanta',
    url: 'https://en.wikipedia.org/wiki/Vedanta',
    evidence: ['end of the Vedas', 'Vishishtadvaita', 'Dvaita'],
  },
  shankara: {
    name: 'Wikipedia · Adi Shankara',
    url: 'https://en.wikipedia.org/wiki/Adi_Shankara',
    evidence: ['Brahma Sutra', 'Upanishad', 'Bhagavad Gita', '788', '820', 'Kaladi', 'Upadesasahasri', 'Vijaya', '700', '8th century', 'anonymous verse', 'jagan mithya'],
  },
  bs: {
    name: 'Wikipedia · Brahma Sutras',
    url: 'https://en.wikipedia.org/wiki/Brahma_Sutras',
    evidence: ['555', 'Badarayana', '450', 'Ramanuja', 'Madhva'],
  },
  sbe: {
    name: 'Wikipedia · Sacred Books of the East',
    url: 'https://en.wikipedia.org/wiki/Sacred_Books_of_the_East',
    evidence: ['Thibaut', '1890', '1896'],
  },
  iepShankara: {
    name: 'Internet Encyclopedia of Philosophy · Advaita Vedānta',
    url: 'https://iep.utm.edu/advaita-vedanta/',
    evidence: ['knowledge', 'action', 'liberation', 'Sankara'],
  },
  gaudapada: {
    name: 'Wikipedia · Gaudapada',
    url: 'https://en.wikipedia.org/wiki/Gaudapada',
    evidence: ['Mandukya', 'Govinda', 'century'],
  },
  panchadasi: {
    name: 'Wikipedia · Panchadasi',
    url: 'https://en.wikipedia.org/wiki/Panchadasi',
    evidence: ['Vidyaranya', '14th'],
  },
  ddv: {
    name: 'Wikipedia · Drg-Drsya-Viveka',
    url: 'https://en.wikipedia.org/wiki/Drg-Drsya-Viveka',
    evidence: ['Bharati Tirtha', 'Shankara'],
  },
  ashtavakra: {
    name: 'Wikipedia · Ashtavakra Gita',
    url: 'https://en.wikipedia.org/wiki/Ashtavakra_Gita',
    evidence: ['Janaka', 'date'],
  },
  vivekananda: {
    name: 'Wikipedia · Swami Vivekananda',
    url: 'https://en.wikipedia.org/wiki/Swami_Vivekananda',
    evidence: ['1863', '1902', '1893', 'Parliament'],
  },
  ramana: {
    name: 'Wikipedia · Ramana Maharshi',
    url: 'https://en.wikipedia.org/wiki/Ramana_Maharshi',
    evidence: ['1879', '1950', 'Who am I'],
  },
  iamthat: {
    name: 'Wikipedia · I Am That',
    url: 'https://en.wikipedia.org/wiki/I_Am_That',
    evidence: ['Nisargadatta', '1973'],
  },
  rta: {
    name: 'Wikipedia · Ṛta',
    url: 'https://en.wikipedia.org/wiki/Rta',
    evidence: ['Asha', 'dharma', 'Rigveda'],
  },
  nasadiya: {
    name: 'Wikipedia · Nasadiya Sukta',
    url: 'https://en.wikipedia.org/wiki/Nasadiya_Sukta',
    evidence: ['10.129'],
  },
  hiranya: {
    name: 'Wikipedia · Hiranyagarbha',
    url: 'https://en.wikipedia.org/wiki/Hiranyagarbha',
    evidence: ['10.121'],
  },
  purusha: {
    name: 'Wikipedia · Purusha Sukta',
    url: 'https://en.wikipedia.org/wiki/Purusha_Sukta',
    evidence: ['10.90'],
  },
  brahman: {
    name: 'Wikipedia · Brahman',
    url: 'https://en.wikipedia.org/wiki/Brahman',
    evidence: ['Rigveda', 'Upanishad', 'ultimate reality'],
  },
  atman: {
    name: 'Wikipedia · Ātman (Hinduism)',
    url: 'https://en.wikipedia.org/wiki/%C4%80tman_(Hinduism)',
    evidence: ['breath', 'self'],
  },
  mbct: {
    name: 'Wikipedia · Mindfulness-based cognitive therapy',
    url: 'https://en.wikipedia.org/wiki/Mindfulness-based_cognitive_therapy',
    evidence: ['decentering'],
  },
  maya: {
    name: 'Wikipedia · Maya (religion)',
    url: 'https://en.wikipedia.org/wiki/Maya_(religion)',
    evidence: ['Rigveda', 'Indra', 'Shvetashvatara', 'Shankara'],
  },
  karma: {
    name: 'Wikipedia · Karma',
    url: 'https://en.wikipedia.org/wiki/Karma',
    evidence: ['Brihadaranyaka', 'Jainism', 'Buddhism', 'ritual'],
  },
  dharma: {
    name: 'Wikipedia · Dharma',
    url: 'https://en.wikipedia.org/wiki/Dharma',
    evidence: ['dhr', 'to hold'],
  },
  purushartha: {
    name: 'Wikipedia · Puruṣārtha',
    url: 'https://en.wikipedia.org/wiki/Puru%E1%B9%A3%C4%81rtha',
    evidence: ['dharma', 'artha', 'kama', 'moksha'],
  },
  samsara: {
    name: 'Wikipedia · Saṃsāra',
    url: 'https://en.wikipedia.org/wiki/Sa%E1%B9%83s%C4%81ra',
    evidence: ['Upanishad', 'Rigveda', 'rebirth'],
  },
  breath: {
    name: 'Zaccaro et al. 2018 · Frontiers in Human Neuroscience',
    url: 'https://www.frontiersin.org/articles/10.3389/fnhum.2018.00353/full',
    evidence: ['slow breathing', 'heart rate'],
  },
  samkhya: {
    name: 'Wikipedia · Samkhya',
    url: 'https://en.wikipedia.org/wiki/Samkhya',
    evidence: ['Purusha', 'Prakriti', 'dualis', 'Shankara'],
  },
  mandukya: {
    name: 'Wikipedia · Mandukya Upanishad',
    url: 'https://en.wikipedia.org/wiki/Mandukya_Upanishad',
    evidence: ['twelve', 'Turiya', 'waking', 'dream'],
  },
  agnicayana: {
    name: 'Wikipedia · Agnicayana',
    url: 'https://en.wikipedia.org/wiki/Agnicayana',
    evidence: ['Staal', '1975', 'Kerala', '12'],
  },
  antahkarana: {
    name: 'Wikipedia · Antahkarana',
    url: 'https://en.wikipedia.org/wiki/Antahkarana',
    evidence: ['manas', 'buddhi', 'ahamkara', 'chitta'],
  },
  ahimsa: {
    name: 'Wikipedia · Ahimsa',
    url: 'https://en.wikipedia.org/wiki/Ahimsa',
    evidence: ['Chandogya', '3.17.4', 'Gandhi'],
  },
  adhyasa: {
    name: 'Wikipedia · Adhyasa',
    url: 'https://en.wikipedia.org/wiki/Adhyasa',
    evidence: ['Shankara', 'superimposition'],
  },
  chronology: {
    name: 'Wikipedia · Chronology of the universe',
    url: 'https://en.wikipedia.org/wiki/Chronology_of_the_universe',
    evidence: ['Planck epoch', 'inflation', 'nucleosynthesis', 'recombination'],
  },
  inflation: {
    name: 'Wikipedia · Cosmic inflation',
    url: 'https://en.wikipedia.org/wiki/Cosmic_inflation',
    evidence: ['inflation', 'exponential'],
  },
  cmb: {
    name: 'Wikipedia · Cosmic microwave background',
    url: 'https://en.wikipedia.org/wiki/Cosmic_microwave_background',
    evidence: ['380,000', 'recombination'],
  },
  webb: {
    name: 'NASA · Webb: Early Universe',
    url: 'https://science.nasa.gov/mission/webb/early-universe/',
    evidence: ['galaxies', 'first'],
  },
  solarsys: {
    name: 'Wikipedia · Formation and evolution of the Solar System',
    url: 'https://en.wikipedia.org/wiki/Formation_and_evolution_of_the_Solar_System',
    evidence: ['4.6 billion', 'supernova'],
  },
  earliestlife: {
    name: 'Wikipedia · Earliest known life forms',
    url: 'https://en.wikipedia.org/wiki/Earliest_known_life_forms',
    evidence: ['3.5 billion', 'stromatolite'],
  },
  goe: {
    name: 'Wikipedia · Great Oxidation Event',
    url: 'https://en.wikipedia.org/wiki/Great_Oxidation_Event',
    evidence: ['2.4', 'cyanobacteria'],
  },
  irhoud: {
    name: 'Hublin et al. 2017 · Nature',
    url: 'https://www.nature.com/articles/nature22336',
    evidence: ['Jebel Irhoud', 'Homo sapiens', '300'],
  },
  dartmouth: {
    name: 'Wikipedia · Dartmouth workshop',
    url: 'https://en.wikipedia.org/wiki/Dartmouth_workshop',
    evidence: ['1956', 'artificial intelligence'],
  },
  artcons: {
    name: 'Wikipedia · Artificial consciousness',
    url: 'https://en.wikipedia.org/wiki/Artificial_consciousness',
    evidence: ['consensus'],
  },
  accel: {
    name: 'Wikipedia · Accelerating expansion of the universe',
    url: 'https://en.wikipedia.org/wiki/Accelerating_expansion_of_the_universe',
    evidence: ['accelerat', '1998', 'dark energy'],
  },
  future: {
    name: 'Wikipedia · Future of an expanding universe',
    url: 'https://en.wikipedia.org/wiki/Future_of_an_expanding_universe',
    evidence: ['heat death', 'Big Crunch'],
  },
  prasthana: {
    name: 'Wikipedia · Prasthanatrayi',
    url: 'https://en.wikipedia.org/wiki/Prasthanatrayi',
    evidence: ['Upanishad', 'Bhagavad Gita', 'Brahma Sutra'],
  },
  upadesa: {
    name: 'Wikipedia · Upadesasahasri',
    url: 'https://en.wikipedia.org/wiki/Upadesasahasri',
    evidence: ['Shankara', 'authentic'],
  },
  kalady: {
    name: 'Wikipedia · Kalady',
    url: 'https://en.wikipedia.org/wiki/Kalady',
    evidence: ['Adi Shankara', 'birthplace'],
  },
} satisfies Record<string, Source & { evidence: string[] }>;
