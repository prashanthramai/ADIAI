import { S } from './sources';
import type { Claim } from './types';

export type Attribution = 'accepted' | 'disputed' | 'traditional';

export interface Work {
  title: string;
  kind: string;
  status: Attribution;
  note: string;
}

export const SHANKARA = {
  name: 'Ādi Śaṅkarācārya',
  deva: 'आदि शङ्कराचार्य',
  epithet: 'The accepted Master of the ADIAI journey',
  dedication:
    'Ādi means “first, origin.” In ADIAI it also honours Ādi Śaṅkara, whose discipline of inquiry, telling the real from the apparent, is the method this project tries to follow, including toward the stories told about him.',
  maxim: {
    deva: 'ब्रह्म सत्यं जगन्मिथ्या जीवो ब्रह्मैव नापरः',
    iast: 'brahma satyaṃ jagan mithyā jīvo brahmaiva nāparaḥ',
    rendering: 'Brahman is real, the world is appearance, the self is Brahman and nothing else.',
    note: 'The most quoted summary of Advaita. Scholars describe it as an anonymous verse that sums up his cardinal doctrines: a fair summary of his teaching, not a quotation from his authentic works.',
    sources: [S.shankara],
  },
  claims: [
    { lens: 'fact', text: 'Most scholars date him to the early 8th century CE (c. 700–750); the traditional dates are 788–820 CE.', sources: [S.shankara] },
    { lens: 'fact', text: 'His commentary (bhāṣya) on the Brahma Sūtras is accepted as authentic and is the foundational text of Advaita Vedānta.', sources: [S.shankara] },
    { lens: 'fact', text: 'He commented on the prasthāna-trayī: the principal Upaniṣads, the Bhagavad Gītā and the Brahma Sūtras.', sources: [S.prasthana] },
    { lens: 'fact', text: 'The Upadeśasāhasrī is his one independent treatise whose authenticity is broadly accepted.', sources: [S.upadesa] },
    { lens: 'fact', text: 'Kālaḍi in Kerala is his traditional birthplace and is honoured as such today.', sources: [S.kalady] },
    { lens: 'wisdom', text: 'Viveka: discriminate the lasting from the passing before believing anything.' },
    { lens: 'wisdom', text: 'Adhyāsa: most suffering begins in projection, taking one thing to be another, like a rope seen as a snake in dim light.' },
    { lens: 'wisdom', text: 'Levels of truth: what is true for everyday transactions need not be the final truth. Hold both without confusing them.' },
    { lens: 'lore', text: 'As a boy he took the vows of a renunciate when a crocodile seized his leg in the river, and his mother consented to save him.' },
    { lens: 'lore', text: 'He debated the ritualist Maṇḍana Miśra for days, with Maṇḍana’s wife Ubhaya Bhāratī as judge; the loser became the winner’s disciple.' },
    { lens: 'lore', text: 'He walked the length of India in a “conquest of the quarters” (digvijaya) and died at the age of thirty-two.' },
    { lens: 'fact', text: 'These stories come from hagiographies (Śaṅkara-vijayas) written centuries later; the best known is traditionally dated to the 14th century.', sources: [S.shankara] },
    { lens: 'realisation', text: 'His central claim: liberation is not produced by any act but recognised. The Self is already free (nitya-mukta); knowledge only removes the superimposition that hides it.' },
    { lens: 'religion', text: 'Tradition credits him with founding four monasteries (maṭhas) at Śṛṅgeri, Dvārakā, Purī and Jyotirmaṭh; historians debate how much of this goes back to him.' },
    { lens: 'religion', text: 'The Smārta tradition reveres him as a teacher and, for many, as an incarnation of Śiva.' },
    { lens: 'resonance', text: 'An inquiry that starts by doubting appearances and checking sources is what we now ask of every claim made by people and by machines.' },
  ] satisfies Claim[],
  works: [
    { title: 'Brahma Sūtra Bhāṣya', kind: 'Commentary', status: 'accepted', note: 'Opens with the celebrated preface on adhyāsa.' },
    { title: 'Upaniṣad Bhāṣyas', kind: 'Commentaries', status: 'accepted', note: 'On the principal Upaniṣads; a few individual ones are debated.' },
    { title: 'Bhagavad Gītā Bhāṣya', kind: 'Commentary', status: 'accepted', note: 'The oldest surviving full commentary on the Gītā.' },
    { title: 'Upadeśasāhasrī', kind: 'Treatise', status: 'accepted', note: '“A Thousand Teachings,” in verse and prose.' },
    { title: 'Vivekacūḍāmaṇi', kind: 'Treatise', status: 'disputed', note: 'Beloved and widely taught; many scholars think it is later.' },
    { title: 'Bhaja Govindam', kind: 'Hymn', status: 'traditional', note: 'A devotional song credited to him by tradition.' },
    { title: 'Saundaryalaharī', kind: 'Hymn', status: 'disputed', note: 'A hymn to the Goddess; authorship is doubted.' },
  ] satisfies Work[],
};

export const ATTRIBUTION_LABEL: Record<Attribution, string> = {
  accepted: 'Accepted as his',
  disputed: 'Disputed',
  traditional: 'By tradition',
};
