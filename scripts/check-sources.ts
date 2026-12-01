/**
 * Re-verifies every cited source: downloads the page and checks that it still
 * contains the evidence words for the claims that cite it.
 * Run with: npm run check:sources   (needs network)
 */
import { S } from '../src/data/sources.ts';

const fold = (s: string) =>
  s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/&#160;|\u00a0|\u2009/g, ' ');

const results = await Promise.all(
  Object.entries(S).map(async ([id, src]) => {
    try {
      const res = await fetch(src.url, { headers: { 'user-agent': 'Mozilla/5.0 (adiai-source-check)' } });
      const page = fold(await res.text());
      const missing = src.evidence.filter((w) => !page.includes(fold(w)));
      return { id, ok: res.ok && missing.length === 0, detail: res.ok ? missing.join(', ') : `HTTP ${res.status}` };
    } catch (e) {
      return { id, ok: false, detail: String(e) };
    }
  }),
);

for (const r of results) if (!r.ok) console.error(`✗ ${r.id}: ${r.detail}`);
const passed = results.filter((r) => r.ok).length;
console.log(`${passed}/${results.length} sources verified`);
process.exit(passed === results.length ? 0 : 1);
