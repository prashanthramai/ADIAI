import { Link } from 'react-router';
import { useTitle } from '../lib/title';

export function NotFound() {
  useTitle('Not found');
  return (
    <section className="page-head not-found">
      <p className="eyebrow">404 · neti neti</p>
      <h1>Not this, not this</h1>
      <p className="lede">This page does not exist. Perhaps it was only ever an appearance.</p>
      <Link to="/" className="btn primary">
        Return to Ādi
      </Link>
    </section>
  );
}
