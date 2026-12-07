import { useEffect, useRef } from 'react';
import bgMusic from '../assets/bgmusic.m4a';

/**
 * Headless background audio player using src/assets/bgmusic.m4a.
 * Attempts immediate playback on mount and automatically unlocks/starts
 * on the first user gesture anywhere on the page if browser autoplay blocks it.
 */
export default function MusicPlayer() {
  const audioRef = useRef(null);

  useEffect(() => {
    const audio = new Audio(bgMusic);
    audio.loop = true;
    audio.preload = 'auto';
    audio.playsInline = true;
    audio.volume = 0.7;
    audioRef.current = audio;

    let active = true;

    const removeUnlockListeners = () => {
      window.removeEventListener('pointerdown', tryPlay, true);
      window.removeEventListener('touchstart', tryPlay, true);
      window.removeEventListener('touchend', tryPlay, true);
      window.removeEventListener('click', tryPlay, true);
      window.removeEventListener('keydown', tryPlay, true);
    };

    const tryPlay = () => {
      if (!active || document.hidden || !audioRef.current) return;
      const playPromise = audioRef.current.play();
      if (playPromise && typeof playPromise.then === 'function') {
        playPromise
          .then(() => {
            removeUnlockListeners();
          })
          .catch(() => {
            // Autoplay blocked until a real user gesture; listeners remain active
          });
      } else {
        removeUnlockListeners();
      }
    };

    // Attempt immediate background playback on mount
    tryPlay();

    // Unlock on the first touch, tap, click, or key press anywhere
    window.addEventListener('pointerdown', tryPlay, { capture: true, passive: true });
    window.addEventListener('touchstart', tryPlay, { capture: true, passive: true });
    window.addEventListener('touchend', tryPlay, { capture: true, passive: true });
    window.addEventListener('click', tryPlay, { capture: true, passive: true });
    window.addEventListener('keydown', tryPlay, { capture: true, passive: true });

    const onVisibilityChange = () => {
      if (!audioRef.current) return;
      if (document.hidden) {
        audioRef.current.pause();
      } else {
        tryPlay();
      }
    };

    document.addEventListener('visibilitychange', onVisibilityChange);

    return () => {
      active = false;
      removeUnlockListeners();
      document.removeEventListener('visibilitychange', onVisibilityChange);
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current.src = '';
        audioRef.current = null;
      }
    };
  }, []);

  return null;
}
