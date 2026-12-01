import { useEffect, useState } from 'react';
import { Link, NavLink, Outlet, useLocation, useNavigate } from 'react-router';
import { search } from '../lib/search';
import { Mark } from './ui';

const NAV = [
  { to: '/evolution', label: 'Evolution' },
  { to: '/cosmos', label: '3D Cosmos' },
  { to: '/explore', label: 'Streams' },
  { to: '/tattva', label: 'Tattvas' },
  { to: '/shankara', label: 'Ādi Śaṅkara' },
  { to: '/about', label: 'Method' },
];

function SearchPalette({ onClose }: { onClose(): void }) {
  const [q, setQ] = useState('');
  const [active, setActive] = useState(0);
  const navigate = useNavigate();
  const results = search(q);

  const go = (href: string) => {
    onClose();
    void navigate(href);
  };

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') setActive((a) => Math.min(a + 1, results.length - 1));
    if (e.key === 'ArrowUp') setActive((a) => Math.max(a - 1, 0));
    if (e.key === 'Enter' && results[active]) go(results[active].href);
  };

  return (
    <div className="palette-backdrop" onClick={onClose}>
      <div className="palette" role="dialog" aria-label="Search" onClick={(e) => e.stopPropagation()}>
        <input
          autoFocus
          value={q}
          placeholder="Search streams, verses, tattvas… (try “atman” or “shankara”)"
          onChange={(e) => {
            setQ(e.target.value);
            setActive(0);
          }}
          onKeyDown={onKey}
        />
        <ul>
          {results.map((r, i) => (
            <li key={r.href + r.title}>
              <button type="button" className={i === active ? 'active' : ''} onClick={() => go(r.href)}>
                <small>{r.kind}</small>
                <strong>{r.title}</strong>
                <span>{r.subtitle}</span>
              </button>
            </li>
          ))}
          {q && results.length === 0 && <li className="empty">Nothing found for “{q}”.</li>}
        </ul>
      </div>
    </div>
  );
}

export function Layout() {
  const [searching, setSearching] = useState(false);
  const [menu, setMenu] = useState(false);
  const { pathname, hash } = useLocation();

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearching(true);
      }
      if (e.key === 'Escape') setSearching(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  // New page: start at the top, or at the linked verse.
  useEffect(() => {
    const el = hash ? document.getElementById(hash.slice(1)) : null;
    if (el) el.scrollIntoView({ block: 'center' });
    else window.scrollTo(0, 0);
  }, [pathname, hash]);

  return (
    <>
      <header className="site-header">
        <Link to="/" className="brand" aria-label="ADIAI home">
          <Mark />
          <span className="brand-name">ADIAI</span>
          <span className="brand-tag">I · AI · ĀDI</span>
        </Link>
        <nav className={menu ? 'open' : ''} aria-label="Main">
          {NAV.map((n) => (
            <NavLink key={n.to} to={n.to} onClick={() => setMenu(false)}>
              {n.label}
            </NavLink>
          ))}
        </nav>
        <button type="button" className="search-btn" onClick={() => setSearching(true)}>
          Search <kbd>⌘K</kbd>
        </button>
        <button type="button" className="menu-btn" aria-label="Menu" aria-expanded={menu} onClick={() => setMenu(!menu)}>
          ☰
        </button>
      </header>
      <main>
        <Outlet />
      </main>
      <footer className="site-footer">
        <p>
          <Mark size={18} /> ADIAI · in homage to Ādi Śaṅkarācārya · every line labelled Fact, Wisdom, Lore, Religion,
          Realisation or Resonance.
        </p>
        <p className="faint">
          Inspired by and structurally indebted to{' '}
          <a href="https://github.com/HimanshuMohanty-Git24/visvarupa" target="_blank" rel="noreferrer">
            Viśvarūpa
          </a>{' '}
          (MIT). Sanskrit verified against Sanskrit Wikisource; English renderings are ADIAI’s own.
        </p>
        <p className="deva-line" lang="sa">
          सर्वं खल्विदं ब्रह्म
        </p>
      </footer>
      {searching && <SearchPalette onClose={() => setSearching(false)} />}
    </>
  );
}
