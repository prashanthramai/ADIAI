import { useEffect, useRef } from 'react';
import type { Smoke } from '../gl/smoke';
import { prefersStill } from '../lib/motion';

/**
 * Full-screen smoke behind the page. three.js loads after first paint,
 * so the page never waits for WebGL; the CSS backdrop shows meanwhile.
 */
export function SmokeCanvas({ epoch, dim = false }: { epoch: number; dim?: boolean }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const smoke = useRef<Smoke | null>(null);
  const latest = useRef(epoch);

  useEffect(() => {
    let dead = false;
    void import('../gl/smoke').then(({ createSmoke }) => {
      if (dead) return;
      smoke.current = createSmoke(canvas.current!, { epoch: latest.current, dim, still: prefersStill() });
    });
    return () => {
      dead = true;
      smoke.current?.dispose();
      smoke.current = null;
    };
  }, [dim]);

  useEffect(() => {
    latest.current = epoch;
    smoke.current?.setEpoch(epoch);
  }, [epoch]);

  return <canvas ref={canvas} className="smoke" aria-hidden="true" />;
}
