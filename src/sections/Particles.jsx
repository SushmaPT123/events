import React, { useMemo } from 'react';

const ROSE = ['#c8102e', '#a50d26', '#d8283f', '#b3162f', '#e0485c']; // red rose petals

// kind: petal | star | leaf | rice (fall)   bubble | ember (rise)
// rice = thalambralu: turmeric-coloured rice grains with a few pearls
export default function Particles({ kind = 'petal', count = 22 }) {
  const items = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => {
        const size = kind === 'ember' ? 3 + Math.random() * 4 : 8 + Math.random() * 10;
        if (kind === 'rice') {
          const pearl = Math.random() < 0.22;
          const tint = ['#e0a020', '#d28a0c', '#f1b52e', '#fffbe8', '#c7780a'][Math.floor(Math.random() * 5)];
          const g = 4.5 + Math.random() * 2.5;
          return {
            id: i, left: Math.random() * 100, pearl, tint,
            w: pearl ? 8 + Math.random() * 4 : g,
            h: pearl ? 8 + Math.random() * 4 : g * 2.1,
            rot: Math.random() * 180,
            dur: 5 + Math.random() * 5, delay: -Math.random() * 10, drift: -30 + Math.random() * 60,
          };
        }
        return {
          tint: ROSE[Math.floor(Math.random() * ROSE.length)],
          id: i,
          left: Math.random() * 100,
          w: size,
          h: kind === 'petal' || kind === 'leaf' ? size * 1.3 : size,
          dur: 8 + Math.random() * 8,
          delay: -Math.random() * 14,
          drift: -40 + Math.random() * 80,
        };
      }),
    [count, kind]
  );
  return (
    <div className="particles" aria-hidden="true">
      {items.map((p) => (
        <span
          key={`${kind}-${p.id}`}
          className={kind === 'rice' ? (p.pearl ? 'p-pearl' : 'p-grain') : `p-${kind}`}
          style={{
            left: `${p.left}%`,
            width: p.w,
            height: p.h,
            animationDuration: `${p.dur}s`,
            animationDelay: `${p.delay}s`,
            '--drift': `${p.drift}px`,
            ...(kind === 'rice' && !p.pearl ? { background: p.tint, rotate: `${p.rot}deg` } : {}),
            ...(kind === 'petal' ? { background: p.tint } : {}),
          }}
        />
      ))}
    </div>
  );
}
