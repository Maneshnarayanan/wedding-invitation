import React, { useId } from 'react';

/**
 * Traditional Kerala Nilavilakku (standing brass oil lamp) in metallic gold SVG.
 */
export function NilavilakkuSvg({ size = 24, className = '' }) {
  const uid = useId();
  const goldId = `nilavilakku-gold-${uid}`;
  const flameId = `nilavilakku-flame-${uid}`;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      className={`gold-svg-nilavilakku ${className}`}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={goldId} x1="12" y1="14" x2="36" y2="45" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFF5C3" />
          <stop offset="45%" stopColor="#F5C842" />
          <stop offset="100%" stopColor="#9B6610" />
        </linearGradient>
        <radialGradient id={flameId} cx="50%" cy="60%" r="55%">
          <stop offset="0%" stopColor="#FFFDF7" />
          <stop offset="45%" stopColor="#FFD15C" />
          <stop offset="100%" stopColor="#E56B00" stopOpacity="0.85" />
        </radialGradient>
      </defs>

      {/* Soft ambient flame halo */}
      <circle cx="24" cy="11" r="8" fill="#F5C842" opacity="0.22" />

      {/* Sacred flame */}
      <path
        d="M24 3.5C26.5 7.4 28 10.2 28 12.6C28 15 26.2 16.8 24 16.8C21.8 16.8 20 15 20 12.6C20 10.2 21.5 7.4 24 3.5Z"
        fill={`url(#${flameId})`}
      />
      <path
        d="M24 7.5C25.2 9.6 25.8 11.1 25.8 12.4C25.8 13.7 25 14.7 24 14.7C23 14.7 22.2 13.7 22.2 12.4C22.2 11.1 22.8 9.6 24 7.5Z"
        fill="#FFFDF7"
        opacity="0.9"
      />

      {/* Finial crown */}
      <path
        d="M24 16.5L25.6 19.5H22.4L24 16.5Z"
        fill={`url(#${goldId})`}
      />

      {/* Oil bowl (Thooku) */}
      <path
        d="M11 21C13.5 21 15 20.4 17 20.4H31C33 20.4 34.5 21 37 21C35.2 24.5 31.2 26.5 24 26.5C16.8 26.5 12.8 24.5 11 21Z"
        fill={`url(#${goldId})`}
        stroke="#FFF6DC"
        strokeWidth="0.6"
        strokeOpacity="0.55"
      />

      {/* Stem & collars */}
      <rect x="22.4" y="26.2" width="3.2" height="12.2" rx="1.2" fill={`url(#${goldId})`} />
      <ellipse cx="24" cy="30" rx="4.2" ry="1.3" fill={`url(#${goldId})`} />
      <ellipse cx="24" cy="34.5" rx="3.4" ry="1.1" fill={`url(#${goldId})`} />

      {/* Tiered pedestal */}
      <path
        d="M16.5 39.2C17.5 37.8 20 37.2 24 37.2C28 37.2 30.5 37.8 31.5 39.2L34.5 42.6C35 43.2 34.6 44 33.8 44H14.2C13.4 44 13 43.2 13.5 42.6L16.5 39.2Z"
        fill={`url(#${goldId})`}
        stroke="#FFF6DC"
        strokeWidth="0.6"
        strokeOpacity="0.4"
      />
    </svg>
  );
}

/**
 * Symmetrical sacred lotus crest for section dividers and card filigree.
 */
export function LotusOrnamentSvg({ size = 22, className = '' }) {
  const uid = useId();
  const goldId = `lotus-gold-${uid}`;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 36 36"
      fill="none"
      className={`gold-svg-lotus ${className}`}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={goldId} x1="4" y1="6" x2="32" y2="30" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFF5C3" />
          <stop offset="50%" stopColor="#F5C842" />
          <stop offset="100%" stopColor="#A06810" />
        </linearGradient>
      </defs>

      {/* Center petal */}
      <path
        d="M18 5C20.9 10.2 22 14.8 22 18.5C22 21.6 20.2 24 18 24C15.8 24 14 21.6 14 18.5C14 14.8 15.1 10.2 18 5Z"
        fill={`url(#${goldId})`}
      />
      {/* Left & Right inner petals */}
      <path
        d="M9.5 10.5C13.3 12.2 15.6 15.8 15.8 20C15.8 22.3 14.2 24 12.2 23.6C9.5 23 8 18.5 9.5 10.5Z"
        fill={`url(#${goldId})`}
        opacity="0.88"
      />
      <path
        d="M26.5 10.5C22.7 12.2 20.4 15.8 20.2 20C20.2 22.3 21.8 24 23.8 23.6C26.5 23 28 18.5 26.5 10.5Z"
        fill={`url(#${goldId})`}
        opacity="0.88"
      />
      {/* Outer leaves */}
      <path
        d="M4.5 17.5C8.5 18 11.4 20.4 12.6 23.8C9 25 5.8 22.8 4.5 17.5Z"
        fill={`url(#${goldId})`}
        opacity="0.65"
      />
      <path
        d="M31.5 17.5C27.5 18 24.6 20.4 23.4 23.8C27 25 30.2 22.8 31.5 17.5Z"
        fill={`url(#${goldId})`}
        opacity="0.65"
      />
      {/* Base stem & jewel */}
      <path
        d="M11 26.8C13.5 28.2 16 28.8 18 28.8C20 28.8 22.5 28.2 25 26.8"
        stroke={`url(#${goldId})`}
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <circle cx="18" cy="31" r="1.4" fill="#FFE89A" />
    </svg>
  );
}

/**
 * Faceted 4-point royal gold star sparkle.
 */
export function GoldSparkleSvg({ size = 18, className = '' }) {
  const uid = useId();
  const goldId = `sparkle-gold-${uid}`;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      className={`gold-svg-sparkle ${className}`}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={goldId} x1="2" y1="2" x2="22" y2="22" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFDF7" />
          <stop offset="50%" stopColor="#F5C842" />
          <stop offset="100%" stopColor="#C8870A" />
        </linearGradient>
      </defs>
      <path
        d="M12 2L14.3 9.7L22 12L14.3 14.3L12 22L9.7 14.3L2 12L9.7 9.7L12 2Z"
        fill={`url(#${goldId})`}
      />
    </svg>
  );
}

/**
 * Floral jasmine/rose blossom icon in gold & rose tones for Bless actions.
 */
export function BlossomPetalSvg({ size = 22, className = '' }) {
  const uid = useId();
  const goldId = `blossom-gold-${uid}`;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      className={`gold-svg-blossom ${className}`}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={goldId} x1="4" y1="4" x2="28" y2="28" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFF5C3" />
          <stop offset="50%" stopColor="#F5C842" />
          <stop offset="100%" stopColor="#E11D48" />
        </linearGradient>
      </defs>
      {[0, 72, 144, 216, 288].map((deg) => (
        <path
          key={deg}
          d="M16 4.5C18.8 7.5 19.2 11.4 16 14.2C12.8 11.4 13.2 7.5 16 4.5Z"
          fill={`url(#${goldId})`}
          opacity="0.92"
          transform={`rotate(${deg} 16 16)`}
        />
      ))}
      <circle cx="16" cy="16" r="3" fill="#FFFDF7" />
      <circle cx="16" cy="16" r="1.6" fill="#E5A500" />
    </svg>
  );
}

/**
 * Minimal gold concentric touch seal icon for the opening ceremony.
 */
export function TapTouchSvg({ size = 18, className = '' }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="8.5" stroke="#FFE89A" strokeWidth="1.2" strokeOpacity="0.5" strokeDasharray="3 3" />
      <circle cx="12" cy="12" r="4.5" fill="#F5C842" fillOpacity="0.25" stroke="#F5C842" strokeWidth="1.4" />
      <circle cx="12" cy="12" r="1.8" fill="#FFFDF7" />
    </svg>
  );
}
