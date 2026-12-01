import { SmokeCanvas } from '../components/SmokeCanvas';
import { ClaimText, LensBadge, Sources } from '../components/ui';
import { LENSES } from '../data';
import { ATTRIBUTION_LABEL, SHANKARA } from '../data/shankara';
import { useTitle } from '../lib/title';

export function Shankara() {
  useTitle('Ādi Śaṅkara');
  const { maxim } = SHANKARA;
  return (
    <>
      <SmokeCanvas epoch={0.8} dim />
      <section className="page-head master">
        <p className="eyebrow">{SHANKARA.epithet}</p>
        <h1>{SHANKARA.name}</h1>
        <p className="deva big" lang="sa">
          {SHANKARA.deva}
        </p>
        <p className="lede">{SHANKARA.dedication}</p>
      </section>

      <section className="section">
        <blockquote className="maxim glass">
          <p className="deva" lang="sa">
            {maxim.deva}
          </p>
          <p className="iast">{maxim.iast}</p>
          <p className="rendering">“{maxim.rendering}”</p>
          <p className="note">
            <LensBadge id="fact" /> {maxim.note} <Sources sources={maxim.sources} />
          </p>
        </blockquote>
      </section>

      <section className="lens-columns">
        {LENSES.map((l) => (
          <div key={l.id} className="lens-column glass" style={{ '--lens': l.color } as React.CSSProperties}>
            <LensBadge id={l.id} />
            <p className="lens-test">{l.test}</p>
            {SHANKARA.claims
              .filter((c) => c.lens === l.id)
              .map((c) => (
                <ClaimText key={c.text} claim={c} />
              ))}
          </div>
        ))}
      </section>

      <section className="section">
        <h2>What did he write?</h2>
        <p className="lede">Attribution is itself a fact-versus-lore question. Here is where scholarship stands.</p>
        <table className="works">
          <thead>
            <tr>
              <th>Work</th>
              <th>Kind</th>
              <th>Status</th>
              <th>Note</th>
            </tr>
          </thead>
          <tbody>
            {SHANKARA.works.map((w) => (
              <tr key={w.title}>
                <td>{w.title}</td>
                <td>{w.kind}</td>
                <td>
                  <span className={`status ${w.status}`}>{ATTRIBUTION_LABEL[w.status]}</span>
                </td>
                <td>{w.note}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </>
  );
}
