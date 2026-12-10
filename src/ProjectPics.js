import React from 'react';

// Small drawn pictures for the project cards, one per project.
// To use a real screenshot instead, give the project an `image` in PROJECTS (e.g. '/projects/medicure.png').

const P = '#f4f1ea'; // paper
const INK = '#23302a';
const CLAY = '#c2643f';
const SAGE = '#5f7f6a';
const MIST = '#b9cbb8';

const box = { viewBox: '0 0 400 180', preserveAspectRatio: 'xMidYMid slice', 'aria-hidden': true };

// Burn-care model: feature-importance bars, a heartbeat line and a medical cross.
function MediCure() {
  const bars = [150, 118, 92, 70, 48];
  return (
    <svg {...box}>
      {bars.map((w, i) => (
        <g key={i}>
          <rect x="28" y={30 + i * 24} width="40" height="8" rx="4" fill={P} opacity="0.45" />
          <rect className="pic-grow" style={{ animationDelay: `${i * 0.12}s` }} x="78" y={28 + i * 24} width={w} height="12" rx="6" fill={i === 0 ? CLAY : P} />
        </g>
      ))}
      <path className="pic-draw" d="M262 128 h22 l8 -16 l10 34 l10 -58 l9 40 h40" fill="none" stroke={P} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="318" cy="56" r="30" fill={P} />
      <rect x="311" y="38" width="14" height="36" rx="3" fill={CLAY} />
      <rect x="300" y="49" width="36" height="14" rx="3" fill={CLAY} />
    </svg>
  );
}

// Traffic simulation: a street grid, a river, and cars moving along the roads.
function Gridlock() {
  return (
    <svg {...box}>
      <path d="M-10 150 C 80 120, 150 175, 240 140 S 360 110, 420 135 L420 190 L-10 190 Z" fill={MIST} opacity="0.55" />
      {[70, 170, 270, 350].map((x) => (
        <rect key={x} x={x} y="0" width="14" height="180" fill={INK} opacity="0.85" />
      ))}
      {[30, 90].map((y) => (
        <rect key={y} x="0" y={y} width="400" height="14" fill={INK} opacity="0.85" />
      ))}
      {[70, 170, 270, 350].map((x) => [30, 90].map((y) => <circle key={x + '-' + y} cx={x + 7} cy={y + 7} r="3" fill={CLAY} />))}
      <g className="pic-car-x">
        <rect x="0" y="33" width="16" height="8" rx="2" fill={P} />
        <rect x="120" y="93" width="16" height="8" rx="2" fill={P} />
      </g>
      <g className="pic-car-y">
        <rect x="173" y="0" width="8" height="16" rx="2" fill={P} />
        <rect x="353" y="60" width="8" height="16" rx="2" fill={P} />
      </g>
    </svg>
  );
}

// VS Code extension: an editor window above a timeline of snapshots.
function CodeTrace() {
  const lines = [
    [0, 90, SAGE],
    [16, 130, INK],
    [16, 70, CLAY],
    [32, 110, INK],
    [16, 60, SAGE],
  ];
  return (
    <svg {...box}>
      <rect x="40" y="16" width="320" height="110" rx="10" fill={P} />
      <rect x="40" y="16" width="320" height="20" rx="10" fill={INK} />
      <rect x="40" y="28" width="320" height="8" fill={INK} />
      {[0, 1, 2].map((i) => (
        <circle key={i} cx={54 + i * 12} cy="26" r="3.5" fill={i === 0 ? CLAY : MIST} />
      ))}
      {lines.map(([indent, w, c], i) => (
        <rect key={i} x={60 + indent} y={48 + i * 14} width={w} height="7" rx="3.5" fill={c} opacity={c === INK ? 0.7 : 1} />
      ))}
      <rect className="pic-blink" x={60 + 16 + 60 + 6} y="104" width="3" height="11" fill={INK} />
      <line x1="40" y1="154" x2="360" y2="154" stroke={INK} strokeWidth="3" strokeLinecap="round" />
      {[60, 130, 200, 270, 340].map((x, i) => (
        <circle key={x} cx={x} cy="154" r={i === 4 ? 9 : 6} fill={i === 4 ? CLAY : INK} />
      ))}
    </svg>
  );
}

// Recipe adapter: a bowl, with one ingredient swapped for another.
function Recipe() {
  return (
    <svg {...box}>
      <circle cx="92" cy="62" r="20" fill={CLAY} />
      <path d="M92 42 q6 -12 16 -10" stroke={SAGE} strokeWidth="4" fill="none" strokeLinecap="round" />
      <path d="M150 62 h40" stroke={INK} strokeWidth="4" strokeLinecap="round" />
      <path d="M180 50 l12 12 l-12 12" stroke={INK} strokeWidth="4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <ellipse cx="240" cy="62" rx="22" ry="16" fill={SAGE} />
      <path d="M240 46 v-8" stroke={SAGE} strokeWidth="4" strokeLinecap="round" />
      <path d="M100 112 h200 a100 56 0 0 1 -200 0 z" fill={INK} opacity="0.85" transform="translate(0 0)" />
      <circle className="pic-bob" cx="150" cy="106" r="14" fill={CLAY} />
      <circle className="pic-bob" style={{ animationDelay: '0.3s' }} cx="200" cy="102" r="16" fill={SAGE} />
      <circle className="pic-bob" style={{ animationDelay: '0.6s' }} cx="248" cy="107" r="12" fill={MIST} />
      <rect x="300" y="40" width="66" height="44" rx="8" fill={P} />
      <rect x="310" y="52" width="40" height="6" rx="3" fill={INK} opacity="0.6" />
      <rect x="310" y="66" width="28" height="6" rx="3" fill={CLAY} />
    </svg>
  );
}

// Credit-building app: a card and a score that climbs.
function Credit() {
  const bars = [30, 46, 58, 76, 98];
  return (
    <svg {...box}>
      <g transform="rotate(-8 120 90)">
        <rect x="40" y="40" width="160" height="100" rx="12" fill={CLAY} />
        <rect x="58" y="64" width="28" height="20" rx="4" fill={P} opacity="0.85" />
        <rect x="58" y="104" width="90" height="7" rx="3.5" fill={P} opacity="0.7" />
        <rect x="58" y="118" width="50" height="7" rx="3.5" fill={P} opacity="0.5" />
      </g>
      {bars.map((h, i) => (
        <rect key={i} className="pic-rise" style={{ animationDelay: `${i * 0.12}s` }} x={240 + i * 26} y={150 - h} width="16" height={h} rx="4" fill={i === bars.length - 1 ? MIST : P} opacity={i === bars.length - 1 ? 1 : 0.55} />
      ))}
      <line x1="232" y1="152" x2="372" y2="152" stroke={P} strokeWidth="2" opacity="0.5" />
    </svg>
  );
}

const PICS = {
  MediCure,
  GridlockLondon: Gridlock,
  CodeTrace,
  RecipeRemixer: Recipe,
  'Credit Kickstart': Credit,
};

export default function ProjectPic({ project }) {
  if (project.image) return <img src={project.image} alt="" />;
  const Pic = PICS[project.name];
  return Pic ? <Pic /> : null;
}
