import { useId } from 'react';
import type { Emblem as Kind } from '../data/types';

/** Line-art motifs, drawn on a 200×140 plate. */
const MOTIFS: Record<Kind, React.ReactNode> = {
  fire: (
    <>
      {Array.from({ length: 16 }, (_, i) => (
        <line key={i} x1="100" y1="58" x2={100 + Math.cos((i / 16) * Math.PI * 2) * 44} y2={58 + Math.sin((i / 16) * Math.PI * 2) * 44} />
      ))}
      <path d="M100 118 C78 98 88 82 96 70 C98 84 106 84 104 68 C118 84 124 102 100 118 Z" className="fill" />
    </>
  ),
  tree: (
    <>
      <path d="M100 124 V74 M100 92 C84 80 70 82 58 70 M100 86 C116 74 132 78 142 64 M100 76 C92 60 98 50 92 38 M100 78 C110 62 106 50 114 40" />
      <ellipse cx="100" cy="56" rx="62" ry="32" />
      <circle cx="78" cy="70" r="5" className="fill" />
      <circle cx="124" cy="66" r="5" />
    </>
  ),
  chariot: (
    <>
      <circle cx="100" cy="70" r="40" />
      <circle cx="100" cy="70" r="8" className="fill" />
      {Array.from({ length: 12 }, (_, i) => (
        <line key={i} x1="100" y1="70" x2={100 + Math.cos((i / 12) * Math.PI * 2) * 40} y2={70 + Math.sin((i / 12) * Math.PI * 2) * 40} />
      ))}
    </>
  ),
  thread: (
    <>
      {Array.from({ length: 4 }, (_, i) => (
        <path key={i} d={`M30 ${46 + i * 16} C70 ${26 + i * 16} 130 ${86 + i * 16} 170 ${46 + i * 16}`} />
      ))}
      <circle cx="100" cy="70" r="10" className="fill" />
    </>
  ),
  lotus: (
    <>
      {[-60, -30, 0, 30, 60].map((a) => (
        <path key={a} d="M100 104 C84 84 88 60 100 40 C112 60 116 84 100 104 Z" transform={`rotate(${a} 100 104)`} />
      ))}
      <circle cx="100" cy="34" r="4" className="fill" />
    </>
  ),
  mirror: (
    <>
      <ellipse cx="100" cy="70" rx="34" ry="44" />
      <ellipse cx="100" cy="70" rx="22" ry="30" />
      <path d="M86 54 Q100 40 114 54" />
      <circle cx="100" cy="70" r="5" className="fill" />
    </>
  ),
};

export function Emblem({ kind, hue }: { kind: Kind; hue: string }) {
  const id = useId().replace(/:/g, '');
  return (
    <svg viewBox="0 0 200 140" className="emblem" style={{ color: hue }} aria-hidden="true">
      <defs>
        <radialGradient id={`g${id}`} cx="50%" cy="45%" r="60%">
          <stop offset="0" stopColor={hue} stopOpacity="0.45" />
          <stop offset="1" stopColor={hue} stopOpacity="0" />
        </radialGradient>
        <filter id={`s${id}`} x="-20%" y="-20%" width="140%" height="140%">
          <feTurbulence type="fractalNoise" baseFrequency="0.012 0.03" numOctaves="4" seed="7">
            <animate attributeName="baseFrequency" dur="24s" values="0.012 0.03;0.018 0.05;0.012 0.03" repeatCount="indefinite" />
          </feTurbulence>
          <feDisplacementMap in="SourceGraphic" scale="34" />
          <feGaussianBlur stdDeviation="3" />
        </filter>
      </defs>
      <rect width="200" height="140" fill={`url(#g${id})`} />
      <g filter={`url(#s${id})`} opacity="0.55">
        <ellipse cx="60" cy="120" rx="70" ry="18" fill={hue} opacity="0.35" />
        <ellipse cx="150" cy="112" rx="60" ry="16" fill={hue} opacity="0.25" />
        <ellipse cx="100" cy="30" rx="80" ry="12" fill="#fff" opacity="0.08" />
      </g>
      <g className="motif" fill="none" stroke="currentColor" strokeWidth="1.1">
        {MOTIFS[kind]}
      </g>
    </svg>
  );
}
