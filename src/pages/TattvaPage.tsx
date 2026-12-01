import { Link, useParams } from 'react-router';
import { SmokeCanvas } from '../components/SmokeCanvas';
import { ClaimText, LensBadge, VerseCard } from '../components/ui';
import { LENSES, getConcept, getText, versesOfConcept } from '../data';
import { useTitle } from '../lib/title';
import { NotFound } from './NotFound';

export function TattvaPage() {
  const { slug } = useParams();
  const concept = getConcept(slug!);
  useTitle(concept?.name ?? 'Not found');
  if (!concept) return <NotFound />;

  const verses = versesOfConcept(concept.slug);
  const streams = [...new Set(verses.map((v) => v.text))].map((s) => getText(s)!);

  return (
    <>
      <SmokeCanvas epoch={0.6} dim />
      <nav className="crumbs">
        <Link to="/tattva">All tattvas</Link> / <span>{concept.name}</span>
      </nav>
      <section className="page-head">
        <p className="eyebrow">Tattva · {concept.gloss}</p>
        <h1>{concept.name}</h1>
        <p className="deva big" lang="sa">
          {concept.deva}
        </p>
        {streams.length > 0 && (
          <p className="lede">
            Named in {streams.length} {streams.length === 1 ? 'stream' : 'streams'}:{' '}
            {streams.map((t, i) => (
              <span key={t.slug}>
                {i > 0 && ' · '}
                <Link to={`/explore/${t.slug}`}>{t.title}</Link>
              </span>
            ))}
          </p>
        )}
      </section>
      <section className="lens-columns">
        {LENSES.map((l) => {
          const claims = concept.claims.filter((c) => c.lens === l.id);
          if (claims.length === 0) return null;
          return (
            <div key={l.id} className="lens-column glass" style={{ '--lens': l.color } as React.CSSProperties}>
              <LensBadge id={l.id} />
              <p className="lens-test">{l.test}</p>
              {claims.map((c) => (
                <ClaimText key={c.text} claim={c} />
              ))}
            </div>
          );
        })}
      </section>
      {verses.length > 0 && (
        <section className="section">
          <h2>Verses that name it</h2>
          <div className="verses">
            {verses.map((v) => (
              <VerseCard key={v.id} verse={v} />
            ))}
          </div>
        </section>
      )}
    </>
  );
}
