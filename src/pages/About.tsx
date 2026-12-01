import { Link } from 'react-router';
import { SmokeCanvas } from '../components/SmokeCanvas';
import { LENSES } from '../data';
import { useTitle } from '../lib/title';

export function About() {
  useTitle('Method');
  return (
    <>
      <SmokeCanvas epoch={0.35} dim />
      <section className="page-head">
        <p className="eyebrow">Method</p>
        <h1>How ADIAI labels every line</h1>
        <p className="lede">
          ADIAI does not ask you to believe anything. It asks you to see what kind of statement you are reading before you
          decide what to do with it, the way Ādi Śaṅkara asked students to separate the real from the apparent.
        </p>
      </section>
      <section className="section prose glass">
        <h2>The six lenses</h2>
        <dl className="lens-defs">
          {LENSES.map((l) => (
            <div key={l.id} style={{ '--lens': l.color } as React.CSSProperties}>
              <dt>
                <span aria-hidden="true">{l.glyph}</span> {l.name} · <em>{l.test}</em>
              </dt>
              <dd>{l.description}</dd>
            </div>
          ))}
        </dl>
        <h2>Principles</h2>
        <ul>
          <li>One lens per statement. When a verse mixes kinds, the note says which part is which.</li>
          <li>Dates for ancient texts are scholarly ranges. Where scholars disagree, ADIAI says so.</li>
          <li>Resonance is never evidence. ADIAI rejects claims that the Vedas “predicted” modern science.</li>
          <li>Every Sanskrit verse is checked against an edition on Sanskrit Wikisource and links to it. Every English line is ADIAI’s own short study rendering.</li>
          <li>Every count on the site is computed from the data, never typed by hand.</li>
          <li>
            Scope: the Vedas, Shiva as Vedic Rudra and the Śvetāśvatara, and Advaita Vedānta. The Bhagavad Gītā
            appears only through Śaṅkara’s commentary. See <Link to="/explore">the streams</Link>.
          </li>
        </ul>
        <h2>Credits</h2>
        <p>
          ADIAI’s structure (a shelf of texts, verse cards, concept pages and a 3D cosmos) is inspired by{' '}
          <a href="https://github.com/HimanshuMohanty-Git24/visvarupa" target="_blank" rel="noreferrer">
            Viśvarūpa
          </a>{' '}
          by Himanshu Mohanty (code MIT, graph data CC BY 4.0). No text or artwork was copied; ADIAI’s content, renderings
          and procedural art are original.
        </p>
        <p>
          ADIAI is offered in homage to Ādi Śaṅkarācārya, the accepted Master of this journey.{' '}
          <Link to="/shankara">Read his page</Link>, which applies the same lenses to his own story.
        </p>
      </section>
    </>
  );
}
