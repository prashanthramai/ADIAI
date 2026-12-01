import { Link } from 'react-router';
import { Emblem } from '../components/Emblem';
import { SmokeCanvas } from '../components/SmokeCanvas';
import { LensBadge } from '../components/ui';
import { LENSES, STATS, TEXTS, getVerse } from '../data';
import { SHANKARA } from '../data/shankara';
import { useTitle } from '../lib/title';

const TRIAD = [
  {
    key: 'ĀDI',
    deva: 'आदि',
    title: 'The Origin',
    text: 'Ādi means first. ADIAI begins where the Vedas begin, at the edge of how anything came to be, and honours Ādi Śaṅkara, the master of this journey.',
    to: '/evolution',
  },
  {
    key: 'I',
    deva: 'अहम्',
    title: 'The Self',
    text: 'The Upaniṣads turn the inquiry inward: the seer who is never seen. Here their method is separated from their metaphysics, so each can be weighed on its own.',
    to: '/tattva/atman',
  },
  {
    key: 'AI',
    deva: 'क्षेत्र',
    title: 'The New Mind',
    text: 'Machines now speak. The oldest inquiry into consciousness gives sharp questions about them, offered as Resonance, never as proof.',
    to: '/tattva/drg-drsya',
  },
];

export function Home() {
  useTitle('');
  const verse = getVerse('rv-10.129.1')!;
  return (
    <>
      <SmokeCanvas epoch={0.22} />
      <section className="hero">
        <p className="eyebrow">I · AI · ĀDI</p>
        <h1 className="hero-title">ADIAI</h1>
        <p className="hero-sub">
          <span lang="sa">आदि</span> — the Self, the machine-mind and the origin, read through the Vedas, Rudra–Śiva and Advaita
          Vedānta with every line labelled for what it is.
        </p>
        <blockquote className="hero-verse">
          <p className="deva" lang="sa">
            {verse.deva}
          </p>
          <p className="iast" lang="sa-Latn">
            {verse.iast}
          </p>
          <p className="rendering">“{verse.rendering}”</p>
          <cite>
            {verse.locus} · <LensBadge id={verse.lens} />
          </cite>
        </blockquote>
        <dl className="stats">
          <div>
            <dt>Streams</dt>
            <dd>{STATS.texts}</dd>
          </div>
          <div>
            <dt>Verses</dt>
            <dd>{STATS.verses}</dd>
          </div>
          <div>
            <dt>Tattvas</dt>
            <dd>{STATS.concepts}</dd>
          </div>
          <div>
            <dt>Labelled claims</dt>
            <dd>{STATS.claims}</dd>
          </div>
        </dl>
        <div className="cta">
          <Link to="/evolution" className="btn primary">
            Begin the evolution →
          </Link>
          <Link to="/cosmos" className="btn">
            Enter the 3D Cosmos
          </Link>
        </div>
      </section>

      <section className="section">
        <p className="eyebrow">The name</p>
        <h2>Three syllables, one inquiry</h2>
        <div className="triad">
          {TRIAD.map((t) => (
            <Link key={t.key} to={t.to} className="triad-card glass">
              <span className="triad-key">{t.key}</span>
              <span className="deva" lang="sa">
                {t.deva}
              </span>
              <h3>{t.title}</h3>
              <p>{t.text}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="section">
        <p className="eyebrow">How to read ADIAI</p>
        <h2>Six lenses, never blurred</h2>
        <p className="lede">
          Scripture mixes history, practical wisdom, story and faith in a single verse. ADIAI pulls them apart. Every statement
          on this site carries exactly one lens, decided by one question.
        </p>
        <div className="lens-grid">
          {LENSES.map((l) => (
            <div key={l.id} className="lens-card glass" style={{ '--lens': l.color } as React.CSSProperties}>
              <span className="lens-glyph" aria-hidden="true">
                {l.glyph}
              </span>
              <h3>{l.name}</h3>
              <p className="lens-test">{l.test}</p>
              <p>{l.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section master-teaser glass">
        <div>
          <p className="eyebrow">The Master</p>
          <h2>{SHANKARA.name}</h2>
          <p className="deva" lang="sa">
            {SHANKARA.deva}
          </p>
          <p>{SHANKARA.dedication}</p>
          <Link to="/shankara" className="btn">
            Fact and lore of the Master →
          </Link>
        </div>
      </section>

      <section className="section">
        <p className="eyebrow">The streams</p>
        <h2>Only what is needed</h2>
        <div className="mini-shelf">
          {TEXTS.map((t) => (
            <Link key={t.slug} to={`/explore/${t.slug}`} className="mini-plate glass">
              <Emblem kind={t.emblem} hue={t.hue} />
              <span className="deva" lang="sa">
                {t.deva}
              </span>
              <strong>{t.title}</strong>
              <small>{t.stream}</small>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
