import React from 'react'

export function ClosingPathwayScene({ className = '' }) {
  const petals = [
    [182, 290, -25, 4.5], [244, 296, 18, 4.2], [198, 316, 40, 5],
    [228, 326, -15, 4.8], [164, 344, 12, 5.2], [262, 346, -30, 4.6],
    [146, 378, 35, 5.5], [276, 374, -22, 5.4], [190, 366, -12, 5.2],
    [232, 372, 28, 4.8], [134, 412, -18, 6], [292, 414, 22, 5.8],
    [172, 424, 14, 5.5], [250, 428, -32, 5.6], [214, 398, 12, 4.6],
    [118, 444, 24, 6.2], [308, 442, -14, 6.2], [156, 456, -28, 5.2],
    [270, 454, 30, 5.5], [202, 448, 8, 5.4], [228, 466, -20, 5.1],
    [104, 474, -15, 6.2], [326, 476, 15, 6.2],
  ]

  return (
    <div className={`relative w-full overflow-hidden ${className}`}>
      <svg
        viewBox="0 0 430 480"
        className="block w-full"
        fill="none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="closeSky" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#FDF4F5" stopOpacity="1" />
            <stop offset="48%" stopColor="#FCE7EC" stopOpacity="0.96" />
            <stop offset="100%" stopColor="#F4D7DE" stopOpacity="1" />
          </linearGradient>
          <linearGradient id="pathwayMarble" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#FFF7F8" />
            <stop offset="55%" stopColor="#F6E3E7" />
            <stop offset="100%" stopColor="#E9CDD4" />
          </linearGradient>
          <linearGradient id="closeCypress" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#6D8569" />
            <stop offset="50%" stopColor="#93AA8C" />
            <stop offset="100%" stopColor="#5D7459" />
          </linearGradient>
          <linearGradient id="closeMarble" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#E8D2D7" />
            <stop offset="50%" stopColor="#FFF8F9" />
            <stop offset="100%" stopColor="#DDBEC5" />
          </linearGradient>
        </defs>

        <rect width="430" height="480" fill="url(#closeSky)" />

        {/* Distant arched courtyard backdrop fading upward */}
        <path d="M0 198 H430 V290 H0 Z" fill="#F2DCE1" opacity="0.55" />
        <ellipse cx="215" cy="186" rx="160" ry="70" fill="#FFF9F4" opacity="0.7" />

        {/* Soft garden lawns on left and right */}
        <path d="M0 245 L196 245 L72 480 L0 480 Z" fill="#C9D4BF" opacity="0.55" />
        <path d="M430 245 L234 245 L358 480 L430 480 Z" fill="#C9D4BF" opacity="0.55" />

        {/* Perspective white marble garden pathway */}
        <path d="M192 246 L238 246 L378 480 L52 480 Z" fill="url(#pathwayMarble)" />
        {/* Marble edge curbing */}
        <path d="M192 246 L52 480" stroke="#DFC0C7" strokeWidth="3.5" />
        <path d="M238 246 L378 480" stroke="#DFC0C7" strokeWidth="3.5" />
        {/* Tile lines */}
        <line x1="168" y1="286" x2="262" y2="286" stroke="#E5CBD1" strokeWidth="1" />
        <line x1="142" y1="328" x2="288" y2="328" stroke="#E5CBD1" strokeWidth="1" />
        <line x1="112" y1="378" x2="318" y2="378" stroke="#E5CBD1" strokeWidth="1" />
        <line x1="78" y1="432" x2="352" y2="432" stroke="#E5CBD1" strokeWidth="1.2" />

        {/* Tall cypress trees framing fountain */}
        {[
          [66, 232, 1.05],
          [116, 224, 0.78],
          [314, 224, 0.78],
          [364, 232, 1.05],
        ].map(([x, y, s], i) => (
          <g key={i} transform={`translate(${x}, ${y}) scale(${s})`}>
            <path
              d="M0 -98 C12 -70, 18 -30, 16 14 C14 34, 8 44, 0 46 C-8 44, -14 34, -16 14 C-18 -30, -12 -70, 0 -98 Z"
              fill="url(#closeCypress)"
            />
          </g>
        ))}

        {/* Distant central tiered palace fountain */}
        <g transform="translate(215, 226)">
          <ellipse cx="0" cy="18" rx="46" ry="12" fill="url(#closeMarble)" stroke="#D4B8BE" strokeWidth="1" />
          <ellipse cx="0" cy="15" rx="39" ry="8" fill="#C9E0E6" />
          <path d="M-8 14 L-5 -12 L5 -12 L8 14 Z" fill="url(#closeMarble)" />
          <ellipse cx="0" cy="-12" rx="22" ry="6" fill="url(#closeMarble)" />
          <path d="M-4 -12 L-2 -30 L2 -30 L4 -12 Z" fill="url(#closeMarble)" />
          <ellipse cx="0" cy="-30" rx="11" ry="3.5" fill="url(#closeMarble)" />
          {/* Tiny sparkling jets */}
          <path d="M0 -31 Q-10 -44 -14 -28" stroke="#FFFFFF" strokeWidth="1.2" opacity="0.8" />
          <path d="M0 -31 Q10 -44 14 -28" stroke="#FFFFFF" strokeWidth="1.2" opacity="0.8" />
          <path d="M-14 -12 Q-26 -4 -28 14" stroke="#FFFFFF" strokeWidth="1.1" opacity="0.7" />
          <path d="M14 -12 Q26 -4 28 14" stroke="#FFFFFF" strokeWidth="1.1" opacity="0.7" />
        </g>

        {/* Left & right blooming blush rose bushes lining pathway */}
        {[
          [148, 266, 18], [130, 294, 22], [108, 328, 26], [82, 366, 30], [50, 412, 36], [18, 456, 38],
          [282, 266, 18], [300, 294, 22], [322, 328, 26], [348, 366, 30], [380, 412, 36], [412, 456, 38],
        ].map(([cx, cy, r], i) => (
          <g key={i}>
            <circle cx={cx} cy={cy + 6} r={r} fill="#8FA686" opacity="0.9" />
            <circle cx={cx + (cx < 215 ? 8 : -8)} cy={cy - 2} r={r * 0.52} fill="#F2B8C6" />
            <circle cx={cx - (cx < 215 ? 6 : -6)} cy={cy + 2} r={r * 0.42} fill="#E695AB" />
            <circle cx={cx} cy={cy - 8} r={r * 0.36} fill="#F9DAE2" />
          </g>
        ))}

        {/* Stone urns flanking entrance */}
        {[
          [116, 312, 0.72],
          [314, 312, 0.72],
        ].map(([x, y, s], i) => (
          <g key={i} transform={`translate(${x}, ${y}) scale(${s})`}>
            <circle cx="-12" cy="-24" r="9" fill="#EFAFC0" />
            <circle cx="12" cy="-24" r="9" fill="#EFAFC0" />
            <circle cx="0" cy="-30" r="12" fill="#F8D2DC" />
            <path d="M-16 -14 L16 -14 L10 4 L-10 4 Z" fill="url(#closeMarble)" />
            <rect x="-12" y="4" width="24" height="32" fill="url(#closeMarble)" />
          </g>
        ))}

        {/* Scattered rose petals carpeting the marble pathway */}
        {petals.map(([x, y, r, rx], i) => (
          <ellipse
            key={i}
            cx={x}
            cy={y}
            rx={rx}
            ry={rx * 0.62}
            transform={`rotate(${r} ${x} ${y})`}
            fill={i % 3 === 0 ? '#E89EB2' : i % 3 === 1 ? '#F4C1CE' : '#FADBE3'}
            opacity="0.9"
          />
        ))}

        {/* Soft ivory fade at top & bottom for seamless section blending */}
        <rect width="430" height="90" fill="url(#closeFadeTop)" />
        <defs>
          <linearGradient id="closeFadeTop" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#FDF4F5" stopOpacity="1" />
            <stop offset="100%" stopColor="#FDF4F5" stopOpacity="0" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  )
}
