import React from 'react'

function CypressTree({ x, y, scale = 1 }) {
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      <ellipse cx="0" cy="48" rx="9" ry="4" fill="#6D7D63" opacity="0.28" />
      <path d="M-2 46 L2 46 L1 22 L-1 22 Z" fill="#8C7B6E" />
      <path
        d="M0 -88 C10 -66, 17 -32, 16 4 C15 26, 9 36, 0 38 C-9 36, -15 26, -16 4 C-17 -32, -10 -66, 0 -88 Z"
        fill="url(#cypressGrad)"
      />
      <path
        d="M0 -88 C5 -62, 7 -28, 6 12 C5 26, 2 34, 0 38"
        fill="#A4B899"
        opacity="0.32"
      />
    </g>
  )
}

function UrnPlanter({ x, y, scale = 1 }) {
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      {/* Soft blush rose mound */}
      <circle cx="-18" cy="-42" r="10" fill="#E8A2B4" />
      <circle cx="18" cy="-42" r="10" fill="#E8A2B4" />
      <circle cx="0" cy="-50" r="14" fill="#F2BDCB" />
      <circle cx="-10" cy="-48" r="11" fill="#F7CFD9" />
      <circle cx="11" cy="-48" r="11" fill="#EFAFC0" />
      <circle cx="-22" cy="-34" r="6.5" fill="#9BB08E" />
      <circle cx="22" cy="-34" r="6.5" fill="#9BB08E" />
      <circle cx="-4" cy="-38" r="8" fill="#FFF0F3" opacity="0.82" />
      <circle cx="8" cy="-40" r="6" fill="#DE8CA1" />
      <circle cx="-14" cy="-42" r="5" fill="#DE8CA1" />
      <circle cx="0" cy="-54" r="6" fill="#FFF4F6" opacity="0.7" />
      {/* Sculpted classical marble urn */}
      <path d="M-24 -32 L24 -32 L18 -26 L-18 -26 Z" fill="#F8ECEF" stroke="#D5BCBF" strokeWidth="0.8" />
      <path d="M-20 -26 C-18 -8, -8 -4, -6 2 L6 2 C8 -4, 18 -8, 20 -26 Z" fill="url(#marbleGrad)" />
      <path d="M-11 2 L11 2 L14 8 L-14 8 Z" fill="#EAD7DB" />
      {/* Pedestal */}
      <rect x="-20" y="8" width="40" height="44" rx="2" fill="url(#marbleGrad)" stroke="#D9C3C7" strokeWidth="0.7" />
      <rect x="-14" y="14" width="28" height="32" fill="none" stroke="#DFCACD" strokeWidth="0.9" />
      <rect x="-24" y="52" width="48" height="7" rx="1" fill="#E9D6DA" />
    </g>
  )
}

export function PalaceGardenScene({ className = '' }) {
  return (
    <div className={`relative h-full w-full overflow-hidden ${className}`}>
      <svg
        viewBox="0 0 430 820"
        preserveAspectRatio="xMidYMax slice"
        className="h-full w-full"
        fill="none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="skyGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#F8DEE4" />
            <stop offset="42%" stopColor="#FBEAEF" />
            <stop offset="72%" stopColor="#FDF4F5" />
            <stop offset="100%" stopColor="#F4E2E6" />
          </linearGradient>
          <radialGradient id="sunGlow" cx="50%" cy="46%" r="52%">
            <stop offset="0%" stopColor="#FFF9F2" stopOpacity="0.95" />
            <stop offset="55%" stopColor="#FCE7EC" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#F7DCE1" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="cypressGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#657D62" />
            <stop offset="50%" stopColor="#89A183" />
            <stop offset="100%" stopColor="#586E55" />
          </linearGradient>
          <linearGradient id="marbleGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#EAD7DB" />
            <stop offset="45%" stopColor="#FFF8F9" />
            <stop offset="100%" stopColor="#DFC6CB" />
          </linearGradient>
          <linearGradient id="poolWater" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#D6E6EA" />
            <stop offset="55%" stopColor="#B8D5DE" />
            <stop offset="100%" stopColor="#EBF5F7" />
          </linearGradient>
          <linearGradient id="floorMarble" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#F8EBEE" />
            <stop offset="55%" stopColor="#F2DCE1" />
            <stop offset="100%" stopColor="#E6C8CF" />
          </linearGradient>
        </defs>

        {/* Soft pastel blush sky */}
        <rect width="430" height="820" fill="url(#skyGrad)" />
        <ellipse cx="215" cy="390" rx="260" ry="250" fill="url(#sunGlow)" />

        {/* Distant dreamy palace silhouette domes */}
        <g opacity="0.28">
          <path
            d="M40 605 V555 C40 538, 60 530, 68 518 C76 530, 96 538, 96 555 V605 Z"
            fill="#E7C9D0"
          />
          <path
            d="M334 605 V555 C334 538, 354 530, 362 518 C370 530, 390 538, 390 555 V605 Z"
            fill="#E7C9D0"
          />
          <path
            d="M158 605 V545 C158 518, 195 508, 215 485 C235 508, 272 518, 272 545 V605 Z"
            fill="#E8CBD2"
          />
          <rect x="0" y="592" width="430" height="45" fill="#EBD0D6" />
        </g>

        {/* Tall symmetrical cypress trees */}
        <CypressTree x={44} y={588} scale={1.18} />
        <CypressTree x={102} y={592} scale={0.92} />
        <CypressTree x={328} y={592} scale={0.92} />
        <CypressTree x={386} y={588} scale={1.18} />

        {/* Lush rounded sage garden topiary hedges */}
        <ellipse cx="86" cy="662" rx="46" ry="26" fill="#89A080" />
        <ellipse cx="122" cy="672" rx="34" ry="22" fill="#9BB192" />
        <ellipse cx="344" cy="662" rx="46" ry="26" fill="#89A080" />
        <ellipse cx="308" cy="672" rx="34" ry="22" fill="#9BB192" />

        {/* Symmetrical white marble balcony balustrade */}
        <g>
          <rect x="0" y="646" width="430" height="8" fill="url(#marbleGrad)" stroke="#D9C3C7" strokeWidth="0.6" />
          <rect x="0" y="694" width="430" height="10" fill="url(#marbleGrad)" stroke="#D9C3C7" strokeWidth="0.6" />
          {Array.from({ length: 19 }).map((_, i) => {
            const bx = 14 + i * 22
            if (bx > 152 && bx < 278) return null
            return (
              <path
                key={i}
                d={`M${bx - 4} 654 L${bx + 4} 654 C${bx + 7} 668, ${bx + 7} 680, ${bx + 4} 694 L${bx - 4} 694 C${bx - 7} 680, ${bx - 7} 668, ${bx - 4} 654 Z`}
                fill="url(#marbleGrad)"
                stroke="#D8C1C5"
                strokeWidth="0.5"
              />
            )
          })}
        </g>

        {/* Marble terrace floor */}
        <rect x="0" y="704" width="430" height="116" fill="url(#floorMarble)" />
        {/* Perspective tile seams */}
        <path d="M215 704 L10 820 M215 704 L125 820 M215 704 L305 820 M215 704 L420 820" stroke="#DFC3C9" strokeWidth="0.9" opacity="0.65" />
        <line x1="0" y1="744" x2="430" y2="744" stroke="#DFC3C9" strokeWidth="0.8" opacity="0.55" />
        <line x1="0" y1="786" x2="430" y2="786" stroke="#DFC3C9" strokeWidth="0.8" opacity="0.55" />

        {/* Central tiered ornate marble water fountain */}
        <g transform="translate(215, 706)">
          {/* Outer basin rim */}
          <ellipse cx="0" cy="18" rx="92" ry="26" fill="url(#marbleGrad)" stroke="#D4B8BE" strokeWidth="1.4" />
          <ellipse cx="0" cy="13" rx="82" ry="20" fill="url(#poolWater)" stroke="#FFF8F9" strokeWidth="2" />
          <ellipse cx="0" cy="13" rx="64" ry="13" stroke="#FFFFFF" strokeWidth="1" opacity="0.65" className="animate-water-ripple" />
          <ellipse cx="0" cy="13" rx="42" ry="8" stroke="#FFFFFF" strokeWidth="0.9" opacity="0.7" className="animate-water-ripple" />

          {/* Lower carved pedestal */}
          <path d="M-18 12 C-15 -10, -10 -20, -10 -34 L10 -34 C10 -20, 15 -10, 18 12 Z" fill="url(#marbleGrad)" stroke="#D2B7BC" strokeWidth="0.8" />
          {/* Middle basin */}
          <ellipse cx="0" cy="-34" rx="44" ry="11" fill="url(#marbleGrad)" stroke="#D2B7BC" strokeWidth="1" />
          <ellipse cx="0" cy="-37" rx="38" ry="8" fill="url(#poolWater)" />
          {/* Upper stem & top bowl */}
          <path d="M-8 -37 C-7 -52, -5 -60, -5 -69 L5 -69 C5 -60, 7 -52, 8 -37 Z" fill="url(#marbleGrad)" stroke="#D2B7BC" strokeWidth="0.7" />
          <ellipse cx="0" cy="-69" rx="22" ry="6" fill="url(#marbleGrad)" stroke="#D2B7BC" strokeWidth="0.9" />
          <path d="M-3 -69 L3 -69 L0 -80 Z" fill="#F4E3E7" />

          {/* Graceful shimmering water arcs */}
          <g stroke="#FFFFFF" strokeWidth="1.5" opacity="0.78" strokeLinecap="round">
            <path d="M0 -80 Q-16 -96 -20 -68" />
            <path d="M0 -80 Q16 -96 20 -68" />
            <path d="M-16 -67 Q-34 -62 -36 -37" />
            <path d="M16 -67 Q34 -62 36 -37" />
            <path d="M-32 -34 Q-58 -22 -64 12" />
            <path d="M32 -34 Q58 -22 64 12" />
          </g>
          {/* Splash mist */}
          <circle cx="-64" cy="11" r="4" fill="#FFFFFF" opacity="0.55" />
          <circle cx="64" cy="11" r="4" fill="#FFFFFF" opacity="0.55" />
          <circle cx="-36" cy="-37" r="3" fill="#FFFFFF" opacity="0.6" />
          <circle cx="36" cy="-37" r="3" fill="#FFFFFF" opacity="0.6" />
        </g>

        {/* Classical stone urn planters with overflowing blush roses */}
        <UrnPlanter x={64} y={666} scale={0.95} />
        <UrnPlanter x={366} y={666} scale={0.95} />

        {/* Low foreground blush rose garlands */}
        <g>
          <circle cx="18" cy="768" r="14" fill="#F2C0CC" />
          <circle cx="38" cy="778" r="16" fill="#EBA6B8" />
          <circle cx="64" cy="790" r="13" fill="#F6CFD9" />
          <circle cx="28" cy="788" r="10" fill="#9BB08E" />
          <circle cx="412" cy="768" r="14" fill="#F2C0CC" />
          <circle cx="392" cy="778" r="16" fill="#EBA6B8" />
          <circle cx="366" cy="790" r="13" fill="#F6CFD9" />
          <circle cx="402" cy="788" r="10" fill="#9BB08E" />
        </g>

        {/* Subtle golden floating sparkle particles */}
        {[
          [82, 515, 2.4, '0s'],
          [148, 460, 1.8, '0.7s'],
          [285, 472, 2.1, '1.2s'],
          [348, 526, 2.3, '0.4s'],
          [216, 560, 2.5, '1.8s'],
          [168, 608, 1.9, '0.9s'],
          [265, 616, 1.9, '1.5s'],
          [116, 636, 2.2, '2.1s'],
          [314, 632, 2.1, '0.3s'],
        ].map(([cx, cy, r, delay], i) => (
          <circle
            key={i}
            cx={cx}
            cy={cy}
            r={r}
            fill="#F4D78B"
            className="animate-twinkle"
            style={{ animationDelay: delay }}
          />
        ))}
      </svg>
    </div>
  )
}
