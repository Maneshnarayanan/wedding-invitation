import React, { useEffect, useRef } from 'react';

export default function PetalsCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const configureSize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    configureSize();
    window.addEventListener('resize', configureSize, { passive: true });

    const isMobile = width < 768;
    const particleCount = isMobile ? 22 : 42;

    const palette = [
      { fill: 'rgba(245, 200, 66, 0.42)', glow: 'rgba(229, 165, 0, 0.45)' },   // Kasavu Gold
      { fill: 'rgba(255, 243, 195, 0.48)', glow: 'rgba(255, 232, 154, 0.5)' }, // Champagne Ivory
      { fill: 'rgba(225, 29, 72, 0.34)', glow: 'rgba(225, 29, 72, 0.35)' },    // Deep Rose
      { fill: 'rgba(255, 215, 110, 0.36)', glow: 'rgba(229, 165, 0, 0.4)' },   // Warm Gold
    ];

    const particles = Array.from({ length: particleCount }, () => {
      const tone = palette[Math.floor(Math.random() * palette.length)];
      const kind = Math.random() > 0.38 ? 'petal' : 'foil';
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        size: kind === 'petal' ? Math.random() * (isMobile ? 4.2 : 5.2) + 3.2 : Math.random() * 2.2 + 1.4,
        speedY: Math.random() * 0.65 + 0.28,
        swayAmp: Math.random() * 0.45 + 0.15,
        phase: Math.random() * Math.PI * 2,
        rotation: Math.random() * Math.PI * 2,
        rotationSpeed: (Math.random() - 0.5) * 0.022,
        tilt: Math.random() * Math.PI * 2,
        tiltSpeed: Math.random() * 0.035 + 0.015,
        pulse: Math.random() * Math.PI * 2,
        tone,
        kind,
      };
    });

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.y += p.speedY;
        p.x += Math.sin(p.y * 0.008 + p.phase) * p.swayAmp;
        p.rotation += p.rotationSpeed;
        p.tilt += p.tiltSpeed;
        p.pulse += 0.03;

        if (p.y > height + 24) {
          p.y = -20;
          p.x = Math.random() * width;
        }
        if (p.x > width + 24) p.x = -20;
        if (p.x < -24) p.x = width + 20;

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);

        if (p.kind === 'petal') {
          // 3D tumbling foreshortening along local X axis
          const flipScale = 0.28 + 0.72 * Math.abs(Math.cos(p.tilt));
          ctx.scale(flipScale, 1);

          ctx.beginPath();
          ctx.moveTo(0, -p.size);
          ctx.bezierCurveTo(
            p.size * 1.15, -p.size * 0.4,
            p.size * 0.9, p.size * 1.1,
            0, p.size * 1.35
          );
          ctx.bezierCurveTo(
            -p.size * 0.9, p.size * 1.1,
            -p.size * 1.15, -p.size * 0.4,
            0, -p.size
          );
          ctx.fillStyle = p.tone.fill;
          ctx.fill();
        } else {
          // Glinting gold leaf / stardust diamond
          const glint = 0.45 + 0.55 * Math.abs(Math.sin(p.pulse));
          const s = p.size * glint;
          ctx.globalAlpha = 0.4 + 0.55 * glint;
          ctx.beginPath();
          ctx.moveTo(0, -s * 1.8);
          ctx.lineTo(s * 0.65, 0);
          ctx.lineTo(0, s * 1.8);
          ctx.lineTo(-s * 0.65, 0);
          ctx.closePath();
          ctx.fillStyle = '#FFE89A';
          ctx.shadowBlur = 8;
          ctx.shadowColor = p.tone.glow;
          ctx.fill();
        }

        ctx.restore();
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', configureSize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return <canvas id="petals-canvas" ref={canvasRef} aria-hidden="true" />;
}
