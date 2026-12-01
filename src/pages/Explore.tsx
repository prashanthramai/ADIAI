import { Link } from 'react-router';
import { Emblem } from '../components/Emblem';
import { SmokeCanvas } from '../components/SmokeCanvas';
import { LensBar } from '../components/ui';
import { STATS, TEXTS, conceptsOfText, lensMix, versesOfText } from '../data';
import { useTitle } from '../lib/title';

const LEFT_OUT = [
  'Bhagavad Gītā (cited only through Śaṅkara’s commentary)',
  'Yoga Sūtras',
  'Mahābhārata and Rāmāyaṇa',
  'Purāṇas and devotional literature',
  'Tantra and Kashmir Śaivism',
];

export function Explore() {
  useTitle('The Streams');
  return (
    <>
      <SmokeCanvas epoch={0.5} dim />
      <section className="page-head">
        <p className="eyebrow">Explorer · the streams, shelved</p>
        <h1>{STATS.texts} streams, one inquiry</h1>
        <p className="lede">
          Only what this inquiry needs: the Vedic hymns, Rudra becoming Śiva, the Upaniṣads, Śaṅkara’s reading of the Brahma
          Sūtras, and the Advaita tradition around him. Each bookplate shows its lens mix: how much of what we drew from it is
          fact, wisdom, lore, religion or realisation.
        </p>
      </section>
      <section className="shelf">
        {TEXTS.map((t) => {
          const verses = versesOfText(t.slug);
          return (
            <Link key={t.slug} to={`/explore/${t.slug}`} className="plate">
              <div className="plate-art">
                <Emblem kind={t.emblem} hue={t.hue} />
                <span className="plate-stream">{t.stream}</span>
                <span className="plate-no">No. {t.numeral}</span>
                <span className="plate-deva deva" lang="sa">
                  {t.deva}
                </span>
              </div>
              <h2>{t.title}</h2>
              <p className="iast">{t.iast}</p>
              <p className="plate-summary">{t.summary}</p>
              <LensBar mix={lensMix([...t.facts, ...verses])} />
              <dl className="plate-stats">
                <div>
                  <dt>Verses</dt>
                  <dd>{verses.length}</dd>
                </div>
                <div>
                  <dt>Tattvas</dt>
                  <dd>{conceptsOfText(t.slug).length}</dd>
                </div>
                <div>
                  <dt>Dated</dt>
                  <dd className="small">{t.dating}</dd>
                </div>
              </dl>
              <span className="plate-open">Open the stream →</span>
            </Link>
          );
        })}
      </section>
      <section className="section left-out glass">
        <h2>Left out by design</h2>
        <p>
          These are rich traditions, but they fall outside ADIAI’s scope of the Vedas, Rudra–Śiva and Advaita Vedānta:
        </p>
        <ul>
          {LEFT_OUT.map((x) => (
            <li key={x}>{x}</li>
          ))}
        </ul>
      </section>
    </>
  );
}
