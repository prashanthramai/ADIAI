import { useState } from 'react';
import { Link } from 'react-router';
import { SmokeCanvas } from '../components/SmokeCanvas';
import { LensBar, LensFilter } from '../components/ui';
import { CONCEPTS, lensMix } from '../data';
import type { LensId } from '../data/types';
import { useTitle } from '../lib/title';

export function Tattvas() {
  useTitle('Tattvas');
  const [lens, setLens] = useState<LensId | null>(null);
  const counts = lensMix(CONCEPTS.flatMap((c) => c.claims));
  const shown = lens ? CONCEPTS.filter((c) => c.claims.some((x) => x.lens === lens)) : CONCEPTS;

  return (
    <>
      <SmokeCanvas epoch={0.65} dim />
      <section className="page-head">
        <p className="eyebrow">Tattvas · principles</p>
        <h1>Ideas through six lenses</h1>
        <p className="lede">
          Each tattva is shown as history knows it, as wisdom you can test, as the stories told about it, as the faith that
          holds it, as what Advaita says can be directly realised and, where it applies, as an echo in science or AI. Filter to read one lens across every idea.
        </p>
        <LensFilter value={lens} onChange={setLens} counts={counts} />
      </section>
      <section className="tattva-grid">
        {shown.map((c) => (
          <Link key={c.slug} to={`/tattva/${c.slug}`} className="tattva-card glass">
            <span className="deva" lang="sa">
              {c.deva}
            </span>
            <h2>{c.name}</h2>
            <p>{c.gloss}</p>
            <LensBar mix={lensMix(c.claims)} />
            {lens && <p className="preview">{c.claims.find((x) => x.lens === lens)!.text}</p>}
          </Link>
        ))}
      </section>
    </>
  );
}
