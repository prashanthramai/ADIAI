import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router';
import { ClaimList, LensBadge } from '../components/ui';
import { LENSES, STATS, getConcept, getText, getVerse } from '../data';
import { createCosmos, type CosmosHandle } from '../gl/cosmos';
import { buildLayout } from '../lib/cosmosLayout';
import { prefersStill } from '../lib/motion';
import { useTitle } from '../lib/title';

function Inspector({ id }: { id: string | null }) {
  const verse = id ? getVerse(id) : undefined;
  const concept = id ? getConcept(id) : undefined;
  if (verse) {
    return (
      <>
        <p className="eyebrow">Verse · {getText(verse.text)!.title}</p>
        <h2>{verse.locus}</h2>
        <LensBadge id={verse.lens} />
        <p className="deva" lang="sa">
          {verse.deva}
        </p>
        <p className="rendering">{verse.rendering}</p>
        <p className="note">{verse.note}</p>
        <Link to={`/explore/${verse.text}#${verse.id}`}>Read it in its stream →</Link>
      </>
    );
  }
  if (concept) {
    return (
      <>
        <p className="eyebrow">Tattva · {concept.gloss}</p>
        <h2>{concept.name}</h2>
        <ClaimList claims={concept.claims} />
        <Link to={`/tattva/${concept.slug}`}>Open the tattva →</Link>
      </>
    );
  }
  return (
    <>
      <p className="eyebrow">3D Cosmos</p>
      <h2>Every verse a star</h2>
      <p>
        Each of the {STATS.texts} streams is a galaxy wrapped in its own smoke. Its {STATS.verses} verses are stars coloured by
        lens; the {STATS.concepts} tattvas are the golden stars that gather toward the core, and gold threads join every verse
        to the ideas it names.
      </p>
      <ul className="legend">
        {LENSES.filter((l) => l.id !== 'resonance').map((l) => (
          <li key={l.id} style={{ '--lens': l.color } as React.CSSProperties}>
            {l.glyph} {l.name} verse
          </li>
        ))}
        <li style={{ '--lens': '#ffd27a' } as React.CSSProperties}>● Tattva</li>
      </ul>
      <p className="faint">Drag to orbit · scroll to zoom · click a star to study it.</p>
    </>
  );
}

export function Cosmos() {
  useTitle('3D Cosmos');
  const stage = useRef<HTMLDivElement>(null);
  const handle = useRef<CosmosHandle | null>(null);
  const layout = useMemo(() => buildLayout(), []);
  const [selected, setSelected] = useState<string | null>(null);
  const [focus, setFocus] = useState<string | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    handle.current = createCosmos(stage.current!, layout, {
      onSelect: setSelected,
      onFocus: setFocus,
      still: prefersStill(),
    });
    if (!handle.current) setFailed(true);
    return () => handle.current?.dispose();
  }, [layout]);

  useEffect(() => {
    handle.current?.focus(focus);
  }, [focus]);

  return (
    <div className="cosmos">
      <div ref={stage} className="cosmos-stage" />
      {failed && <p className="cosmos-fallback">This browser cannot show WebGL. The streams are still on the shelf.</p>}
      <div className="galaxy-bar" role="group" aria-label="Fly to a stream">
        <button type="button" aria-pressed={focus === null} onClick={() => setFocus(null)}>
          All streams
        </button>
        {layout.galaxies.map((g) => (
          <button key={g.slug} type="button" aria-pressed={focus === g.slug} onClick={() => setFocus(g.slug)}>
            {g.title}
          </button>
        ))}
      </div>
      <aside className="inspector glass">
        {selected && (
          <button type="button" className="close" aria-label="Clear selection" onClick={() => setSelected(null)}>
            ×
          </button>
        )}
        <Inspector id={selected} />
      </aside>
    </div>
  );
}
