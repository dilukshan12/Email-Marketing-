import { useId } from 'react';

/**
 * Vedha brand mark — a high-contrast serif "V" monogram.
 *
 * variant:
 *  - "tile"   : rounded-square app icon (navbar, footer)
 *  - "avatar" : circular sender avatar (email previews)
 *  - "seal"   : wax-seal style emblem (envelope flap)
 */

// Didone-style V: thick left stem, hairline right stem, fine top serifs.
const V_PATH =
  'M9.2 11.2 L15.1 11.2 L20.9 26.4 L27.2 11.2 L29.6 11.2 L21.9 30.6 L19.3 30.6 Z';
const SERIF_LEFT = 'M7.6 10.5 H16.8 V11.5 H7.6 Z';
const SERIF_RIGHT = 'M25.6 10.5 H31.4 V11.5 H25.6 Z';

const BrandMark = ({ size = 40, variant = 'tile', className = '' }) => {
  const uid = useId().replace(/:/g, '');
  const ids = {
    bg: `vb-bg-${uid}`,
    gloss: `vb-gl-${uid}`,
    glyph: `vb-gy-${uid}`,
    rim: `vb-rm-${uid}`,
    shadow: `vb-sh-${uid}`,
  };

  const isSeal = variant === 'seal';
  const isCircle = variant === 'avatar' || isSeal;

  const bgStops = isSeal
    ? ['#F2675A', '#D93A2B', '#9E2418']
    : ['#1B2B4B', '#0E1A33', '#060D1C'];
  const glyphStops = isSeal
    ? ['#FFF8EE', '#FBE7D3', '#F2CFB0']
    : ['#E9FBFF', '#5FD8F5', '#2F7BFF'];
  const rimStops = isSeal
    ? ['rgba(255,255,255,0.55)', 'rgba(120,20,10,0.6)']
    : ['rgba(160,230,255,0.55)', 'rgba(255,255,255,0.04)'];

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      role="img"
      aria-label="Vedha"
      className={`shrink-0 drop-shadow-[0_6px_16px_rgba(8,20,45,0.35)] ${className}`}
    >
      <defs>
        <linearGradient id={ids.bg} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={bgStops[0]} />
          <stop offset="55%" stopColor={bgStops[1]} />
          <stop offset="100%" stopColor={bgStops[2]} />
        </linearGradient>
        <radialGradient id={ids.gloss} cx="30%" cy="0%" r="85%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity={isSeal ? 0.35 : 0.22} />
          <stop offset="60%" stopColor="#FFFFFF" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={ids.glyph} x1="0.2" y1="0" x2="0.8" y2="1">
          <stop offset="0%" stopColor={glyphStops[0]} />
          <stop offset="50%" stopColor={glyphStops[1]} />
          <stop offset="100%" stopColor={glyphStops[2]} />
        </linearGradient>
        <linearGradient id={ids.rim} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={rimStops[0]} />
          <stop offset="100%" stopColor={rimStops[1]} />
        </linearGradient>
        <filter id={ids.shadow} x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="0.8" stdDeviation="0.6" floodColor="#000" floodOpacity="0.45" />
        </filter>
      </defs>

      {/* Base */}
      {isCircle ? (
        <circle cx="20" cy="20" r="19.5" fill={`url(#${ids.bg})`} />
      ) : (
        <rect x="0.5" y="0.5" width="39" height="39" rx="11" fill={`url(#${ids.bg})`} />
      )}

      {/* Top gloss */}
      {isCircle ? (
        <circle cx="20" cy="20" r="19.5" fill={`url(#${ids.gloss})`} />
      ) : (
        <rect x="0.5" y="0.5" width="39" height="39" rx="11" fill={`url(#${ids.gloss})`} />
      )}

      {/* Hairline rim */}
      {isCircle ? (
        <circle cx="20" cy="20" r="19" fill="none" stroke={`url(#${ids.rim})`} strokeWidth="0.8" />
      ) : (
        <rect x="1" y="1" width="38" height="38" rx="10.5" fill="none" stroke={`url(#${ids.rim})`} strokeWidth="0.8" />
      )}

      {/* Seal: embossed inner ring */}
      {isSeal && (
        <circle cx="20" cy="20" r="15.2" fill="none" stroke="rgba(255,240,225,0.45)" strokeWidth="0.5" strokeDasharray="0.6 1.2" />
      )}

      {/* Monogram */}
      <g filter={`url(#${ids.shadow})`} fill={`url(#${ids.glyph})`}>
        <path d={V_PATH} />
        <path d={SERIF_LEFT} />
        <path d={SERIF_RIGHT} />
      </g>

      {/* Tile: small accent dot under the vertex */}
      {!isSeal && <circle cx="20.6" cy="33.6" r="0.9" fill="#5FD8F5" opacity="0.85" />}
    </svg>
  );
};

export default BrandMark;
