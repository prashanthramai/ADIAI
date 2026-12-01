import { Link } from 'react-router';
import { lens } from '../data/lenses';
import type { Claim, LensId, Source, Verse } from '../data/types';
import { LENSES } from '../data';

export function LensBadge({ id }: { id: LensId }) {
  const l = lens(id);
  return (
    <span className="lens-badge" style={{ '--lens': l.color } as React.CSSProperties} title={l.test}>
      <span aria-hidden="true">{l.glyph}</span> {l.name}
    </span>
  );
}

/** Links to the evidence behind a claim; renders nothing for claims without sources. */
export function Sources({ sources = [] }: { sources?: Source[] }) {
  if (sources.length === 0) return null;
  return (
    <span className="sources">
      {sources.map((s) => (
        <a key={s.url} href={s.url} target="_blank" rel="noreferrer">
          {s.name} ↗
        </a>
      ))}
    </span>
  );
}

/** A claim's text followed by its sources. */
export function ClaimText({ claim }: { claim: Claim }) {
  return (
    <p>
      {claim.text} <Sources sources={claim.sources} />
    </p>
  );
}

export function ClaimList({ claims }: { claims: Claim[] }) {
  return (
    <ul className="claims">
      {claims.map((c) => (
        <li key={c.text} className="claim" style={{ '--lens': lens(c.lens).color } as React.CSSProperties}>
          <LensBadge id={c.lens} />
          <ClaimText claim={c} />
        </li>
      ))}
    </ul>
  );
}

/** Single-select lens filter; `null` means every lens. */
export function LensFilter({
  value,
  onChange,
  counts,
}: {
  value: LensId | null;
  onChange(v: LensId | null): void;
  counts: Record<LensId, number>;
}) {
  return (
    <div className="lens-filter" role="group" aria-label="Filter by lens">
      <button type="button" aria-pressed={value === null} onClick={() => onChange(null)}>
        All
      </button>
      {LENSES.map((l) => (
        <button
          key={l.id}
          type="button"
          aria-pressed={value === l.id}
          disabled={counts[l.id] === 0}
          style={{ '--lens': l.color } as React.CSSProperties}
          onClick={() => onChange(l.id)}
        >
          <span aria-hidden="true">{l.glyph}</span> {l.name} <small>{counts[l.id]}</small>
        </button>
      ))}
    </div>
  );
}

/** A stacked bar showing the share of each lens. */
export function LensBar({ mix }: { mix: Record<LensId, number> }) {
  const total = Object.values(mix).reduce((a, b) => a + b, 0);
  return (
    <div className="lens-bar" aria-label="Lens mix">
      {LENSES.filter((l) => mix[l.id] > 0).map((l) => (
        <span key={l.id} title={`${l.name}: ${mix[l.id]}`} style={{ flexGrow: mix[l.id], background: l.color }} />
      ))}
      <span className="sr-only">{LENSES.map((l) => `${l.name} ${mix[l.id]} of ${total}`).join(', ')}</span>
    </div>
  );
}

export function VerseCard({ verse }: { verse: Verse }) {
  return (
    <article className="verse" id={verse.id} style={{ '--lens': lens(verse.lens).color } as React.CSSProperties}>
      <header>
        <span className="locus">{verse.locus}</span>
        <LensBadge id={verse.lens} />
      </header>
      <p className="deva" lang="sa">
        {verse.deva}
      </p>
      <p className="iast" lang="sa-Latn">
        {verse.iast}
      </p>
      <p className="rendering">{verse.rendering}</p>
      <p className="note">{verse.note}</p>
      <footer>
        {verse.concepts.map((c) => (
          <Link key={c} to={`/tattva/${c}`} className="chip">
            {c}
          </Link>
        ))}
        <a className="by" href={verse.source.url} target="_blank" rel="noreferrer" title={verse.source.name}>
          Sanskrit verified · source ↗
        </a>
      </footer>
    </article>
  );
}

/** The ADIAI mark: the bindu (Ādi), the stroke of “I”, and the orbit of mind. */
export function Mark({ size = 28 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true" className="mark">
      <circle cx="16" cy="16" r="14" fill="none" stroke="currentColor" strokeOpacity="0.55" />
      <ellipse cx="16" cy="16" rx="14" ry="5" fill="none" stroke="currentColor" strokeOpacity="0.35" transform="rotate(-24 16 16)" />
      <line x1="16" y1="8" x2="16" y2="24" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <circle cx="16" cy="5.2" r="1.8" fill="currentColor" />
    </svg>
  );
}
