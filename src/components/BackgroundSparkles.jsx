import React, { useState, useEffect } from 'react';

// Soft ambient bokeh orbs only (petals & gold flecks are rendered at 60fps in PetalsCanvas)
const ambientOrbs = [
  { id: 1, left: '14%', top: '18%', size: '34px', delay: '0.5s', dur: '9s' },
  { id: 2, left: '80%', top: '22%', size: '28px', delay: '2.1s', dur: '10s' },
  { id: 3, left: '24%', top: '65%', size: '30px', delay: '3.6s', dur: '11s' },
  { id: 4, left: '76%', top: '76%', size: '26px', delay: '1.4s', dur: '9.5s' },
];

export default function BackgroundSparkles() {
  const [tapBursts, setTapBursts] = useState([]);

  useEffect(() => {
    let burstId = 0;
    const motifs = [
      { char: '✦', color: '#FFE89A' },
      { char: '✧', color: '#F5C842' },
      { char: '◆', color: '#E5A500' },
      { char: '•', color: '#FFFDF7' },
    ];

    const handlePointerDown = (e) => {
      const target = e.target;
      if (target?.closest?.('input, textarea, select')) return;

      const x = e.clientX;
      const y = e.clientY;
      const count = 7;
      const particles = Array.from({ length: count }, (_, i) => {
        const angle = (i / count) * Math.PI * 2 + (Math.random() * 0.45 - 0.22);
        const dist = 28 + Math.random() * 34;
        const motif = motifs[Math.floor(Math.random() * motifs.length)];
        return {
          id: `${burstId}-${i}`,
          char: motif.char,
          color: motif.color,
          dx: Math.cos(angle) * dist,
          dy: Math.sin(angle) * dist - 22,
          rot: Math.floor(Math.random() * 90 - 45),
          size: 10 + Math.floor(Math.random() * 6),
        };
      });

      const newBurst = { id: burstId++, x, y, particles };
      setTapBursts((prev) => [...prev.slice(-4), newBurst]);
      setTimeout(() => setTapBursts((prev) => prev.filter((b) => b.id !== newBurst.id)), 850);
    };

    window.addEventListener('pointerdown', handlePointerDown, { capture: true, passive: true });
    return () => window.removeEventListener('pointerdown', handlePointerDown, { capture: true });
  }, []);

  return (
    <>
      <div className="ambient-sparkle-field" aria-hidden="true">
        {ambientOrbs.map((orb) => (
          <span
            key={orb.id}
            className="ambient-sparkle-item item-bokeh"
            style={{
              left: orb.left,
              top: orb.top,
              width: orb.size,
              height: orb.size,
              '--delay': orb.delay,
              '--dur': orb.dur,
              animationDelay: orb.delay,
              animationDuration: orb.dur,
            }}
          >
            <span className="bokeh-orb" />
          </span>
        ))}
      </div>

      <div className="tap-burst-layer" aria-hidden="true">
        {tapBursts.map((burst) => (
          <div
            key={burst.id}
            className="tap-burst-origin"
            style={{ left: `${burst.x}px`, top: `${burst.y}px` }}
          >
            {burst.particles.map((pt) => (
              <span
                key={pt.id}
                className="tap-burst-particle"
                style={{
                  '--dx': `${pt.dx}px`,
                  '--dy': `${pt.dy}px`,
                  '--rot': `${pt.rot}deg`,
                  fontSize: `${pt.size}px`,
                  color: pt.color,
                  textShadow: `0 0 8px ${pt.color}`,
                }}
              >
                {pt.char}
              </span>
            ))}
          </div>
        ))}
      </div>
    </>
  );
}
