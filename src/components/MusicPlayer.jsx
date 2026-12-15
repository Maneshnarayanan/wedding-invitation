import React, { useEffect, useImperativeHandle, useRef, forwardRef } from 'react';
import bgMusic from '../assets/bgmusic.m4a';

/**
 * Headless background audio player using faststart src/assets/bgmusic.m4a.
 * - Exposes startMusic() so OpeningCeremony's tap-to-open gesture can unlock
 *   playback synchronously inside the trusted click event.
 * - Falls back to capture listeners on touchend/click/keydown and auto-resumes
 *   after network buffering on slow mobile connections.
 */
const MusicPlayer = forwardRef(function MusicPlayer(_, ref) {
  const audioRef = useRef(null);
  const isPlayingRef = useRef(false);
  const playInFlightRef = useRef(false);
  const userUnlockedRef = useRef(false);

  const attemptPlay = (fromUserGesture = false) => {
    const audio = audioRef.current;
    if (!audio || document.hidden) return;
    if (fromUserGesture) {
      userUnlockedRef.current = true;
    }
    if (!audio.paused && audio.currentTime > 0) {
      isPlayingRef.current = true;
      return;
    }
    if (playInFlightRef.current) return;

    playInFlightRef.current = true;
    try {
      const playPromise = audio.play();
      if (playPromise && typeof playPromise.then === 'function') {
        playPromise
          .then(() => {
            playInFlightRef.current = false;
            isPlayingRef.current = true;
          })
          .catch(() => {
            playInFlightRef.current = false;
            // Keep listeners active until a valid user gesture succeeds
          });
      } else {
        playInFlightRef.current = false;
        isPlayingRef.current = true;
      }
    } catch (_) {
      playInFlightRef.current = false;
    }
  };

  useImperativeHandle(ref, () => ({
    startMusic: () => attemptPlay(true),
  }));

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    audio.volume = 0.72;
    audio.setAttribute('webkit-playsinline', 'true');

    const handleGesture = () => attemptPlay(true);

    const removeGestureListeners = () => {
      window.removeEventListener('touchend', handleGesture, true);
      window.removeEventListener('click', handleGesture, true);
      window.removeEventListener('keydown', handleGesture, true);
    };

    const onPlaying = () => {
      isPlayingRef.current = true;
      playInFlightRef.current = false;
      removeGestureListeners();
    };

    const onCanPlay = () => {
      // If the user already tapped while the track was still buffering on slow mobile data, resume now
      if (userUnlockedRef.current && audio.paused && !document.hidden) {
        attemptPlay(false);
      }
    };

    const onVisibilityChange = () => {
      if (!audioRef.current) return;
      if (document.hidden) {
        audioRef.current.pause();
      } else if (isPlayingRef.current || userUnlockedRef.current) {
        attemptPlay(false);
      }
    };

    audio.addEventListener('playing', onPlaying);
    audio.addEventListener('canplay', onCanPlay);
    document.addEventListener('visibilitychange', onVisibilityChange);

    // Only use trusted activation events (touchend, click, keydown) — avoids pointerdown/touchstart AbortError on iOS
    window.addEventListener('touchend', handleGesture, { capture: true, passive: true });
    window.addEventListener('click', handleGesture, { capture: true, passive: true });
    window.addEventListener('keydown', handleGesture, { capture: true, passive: true });

    // Attempt immediate playback for browsers that allow unmuted autoplay;
    // otherwise load metadata so faststart header buffers right away.
    attemptPlay(false);

    return () => {
      removeGestureListeners();
      audio.removeEventListener('playing', onPlaying);
      audio.removeEventListener('canplay', onCanPlay);
      document.removeEventListener('visibilitychange', onVisibilityChange);
      audio.pause();
    };
  }, []);

  return (
    <audio
      ref={audioRef}
      src={bgMusic}
      loop
      preload="auto"
      playsInline
      style={{ display: 'none' }}
      aria-hidden="true"
    />
  );
});

export default MusicPlayer;
