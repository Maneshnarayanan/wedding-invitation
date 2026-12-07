import { useEffect } from 'react';

/**
 * Applies subtle scroll-driven 3D perspective tilt (--scroll-tilt) and
 * center-focus intensity (--scroll-focus) to `.card-3d-scroll` elements
 * so mobile touch users experience tactile 3D depth without mouse hover.
 */
export default function useScroll3DDepth() {
  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;

    const cards = Array.from(document.querySelectorAll('.card-3d-scroll'));
    if (!cards.length) return;

    const visibleCards = new Set();
    let rafId = null;

    const updateTransforms = () => {
      rafId = null;
      const vh = window.innerHeight || 800;
      const centerY = vh * 0.52;

      visibleCards.forEach((card) => {
        const rect = card.getBoundingClientRect();
        const cardCenter = rect.top + rect.height * 0.5;
        // Normalized offset from viewport center: -1 (top) to +1 (bottom)
        const offset = Math.max(-1, Math.min(1, (cardCenter - centerY) / (vh * 0.65)));
        const tiltDeg = (offset * -4.2).toFixed(2);
        const focus = Math.max(0, 1 - Math.abs(offset)).toFixed(3);

        card.style.setProperty('--scroll-tilt', `${tiltDeg}deg`);
        card.style.setProperty('--scroll-focus', focus);
      });
    };

    const scheduleUpdate = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(updateTransforms);
      }
    };

    let observer;
    if ('IntersectionObserver' in window) {
      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) visibleCards.add(entry.target);
            else visibleCards.delete(entry.target);
          });
          scheduleUpdate();
        },
        { rootMargin: '80px 0px' }
      );
      cards.forEach((c) => observer.observe(c));
    } else {
      cards.forEach((c) => visibleCards.add(c));
    }

    scheduleUpdate();
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate, { passive: true });

    return () => {
      if (observer) observer.disconnect();
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
    };
  }, []);
}
