import { useState } from 'react';
import { Link, useParams } from 'react-router';
import { Emblem } from '../components/Emblem';
import { SmokeCanvas } from '../components/SmokeCanvas';
import { ClaimList, LensFilter, VerseCard } from '../components/ui';
import { conceptsOfText, getText, lensMix, versesOfText } from '../data';
import type { LensId } from '../data/types';
import { useTitle } from '../lib/title';
import { NotFound } from './NotFound';

export function TextPage() {
  const { slug } = useParams();
  const text = getText(slug!);
  const [lens, setLens] = useState<LensId | null>(null);
  useTitle(text?.title ?? 'Not found');
  if (!text) return <NotFound />;

  const verses = versesOfText(text.slug);
  const shown = lens ? verses.filter((v) => v.lens === lens) : verses;

  return (
    <>
      <SmokeCanvas epoch={0.45} dim />
      <nav className="crumbs">
        <Link to="/explore">All streams</Link> / <span>{text.title}</span>
      </nav>
      <section className="text-hero">
        <div>
          <p className="eyebrow">{text.stream}</p>
          <h1>{text.title}</h1>
          <p className="deva big" lang="sa">
            {text.deva} <span className="iast">{text.iast}</span>
          </p>
          <p className="lede">{text.summary}</p>
        </div>
        <Emblem kind={text.emblem} hue={text.hue} />
      </section>
      <section className="section two-col">
        <div>
          <h2>What history can say</h2>
          <ClaimList claims={text.facts} />
        </div>
        <div>
          <h2>Tattvas it speaks to</h2>
          <div className="chips">
            {conceptsOfText(text.slug).map((c) => (
              <Link key={c.slug} to={`/tattva/${c.slug}`} className="chip">
                {c.name}
              </Link>
            ))}
          </div>
        </div>
      </section>
      <section className="section">
        <h2>Key verses</h2>
        <LensFilter value={lens} onChange={setLens} counts={lensMix(verses)} />
        <div className="verses">
          {shown.map((v) => (
            <VerseCard key={v.id} verse={v} />
          ))}
        </div>
      </section>
    </>
  );
}
