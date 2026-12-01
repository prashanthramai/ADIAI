import { useEffect, useState } from 'react';
import { SmokeCanvas } from '../components/SmokeCanvas';
import { ClaimList, ClaimText, LensBadge, VerseCard } from '../components/ui';
import { EPOCHS, getVerse } from '../data';
import { useTitle } from '../lib/title';

/** Scroll progress through the page, 0 → 1. */
function useScrollProgress(): number {
  const [p, setP] = useState(0);
  useEffect(() => {
    const onScroll = () => {
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      setP(Math.min(1, window.scrollY / max));
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  return p;
}

export function Evolution() {
  useTitle('Cosmic Evolution');
  const progress = useScrollProgress();
  const active = Math.round(progress * (EPOCHS.length - 1));

  return (
    <>
      <SmokeCanvas epoch={progress} />
      <nav className="epoch-rail" aria-label="Epochs">
        {EPOCHS.map((e, i) => (
          <a key={e.id} href={`#${e.id}`} className={i === active ? 'active' : ''} aria-current={i === active}>
            <span>{e.title}</span>
          </a>
        ))}
      </nav>
      <section className="page-head">
        <p className="eyebrow">Cosmic evolution · told twice</p>
        <h1>From Ādi to AI</h1>
        <p className="lede">
          Scroll from before the beginning to the mind that builds machines. At every epoch, science speaks first and is always
          Fact; the Vedic voice follows with its own lens; any bridge between the two is marked Resonance, an echo and never a
          proof. Watch the smoke evolve with you.
        </p>
      </section>
      {EPOCHS.map((e, i) => {
        const verse = getVerse(e.verse)!;
        return (
          <section key={e.id} id={e.id} className="epoch">
            <div className="epoch-head">
              <span className="epoch-no">{String(i + 1).padStart(2, '0')}</span>
              <span className="epoch-when">{e.when}</span>
              <h2>{e.title}</h2>
              <span className="deva" lang="sa">
                {e.deva}
              </span>
            </div>
            <div className="epoch-body">
              <div className="science glass">
                <LensBadge id={e.science.lens} />
                <ClaimText claim={e.science} />
              </div>
              <VerseCard verse={verse} />
              <ClaimList claims={e.claims} />
            </div>
          </section>
        );
      })}
    </>
  );
}
