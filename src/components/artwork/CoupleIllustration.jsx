import React from 'react'

/**
 * Editorial pastel Udaipur palace couple portrait illustrations.
 * Whenever `image` is provided in weddingData.js, the real photograph seamlessly replaces the artwork.
 */
export function CouplePortrait({ moment }) {
  if (moment.image) {
    return (
      <div className="relative h-full w-full overflow-hidden bg-[#F7E6EA]">
        <img
          src={moment.image}
          alt={moment.caption}
          loading="eager"
          style={{ objectPosition: moment.position || '50% 30%' }}
          className="h-full w-full object-cover brightness-[1.03] contrast-[0.98] saturate-[0.95] transition-transform duration-700"
        />
        {/* Subtle warm blush editorial veil for palette harmony */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#FDF4F5]/10 via-transparent to-[#5D3B44]/15" />
      </div>
    )
  }

  const themes = {
    'arch-steps': {
      sky: ['#FCE7DB', '#F4C9BC', '#E5B8A5'],
      arch: '#D8A985',
      archDark: '#B98560',
      bride: '#FDF6F0',
      brideAccent: '#E7B9AE',
      groom: '#F4EBE1',
      glow: '#FFF3DF',
    },
    'arch-courtyard': {
      sky: ['#FCE8DC', '#F5CDBB', '#DFB69D'],
      arch: '#D4A17A',
      archDark: '#AD7B55',
      bride: '#BFE0D4',
      brideAccent: '#F0C7CF',
      groom: '#FBF3E8',
      glow: '#FFF5E1',
    },
    'arch-balcony': {
      sky: ['#FDE4D8', '#F2B8B8', '#D8A4AC'],
      arch: '#CFA28C',
      archDark: '#A77B66',
      bride: '#F9CFD9',
      brideAccent: '#E8C587',
      groom: '#F7EFE6',
      glow: '#FFF0DC',
    },
    'arch-jharokha': {
      sky: ['#FBE0DC', '#EAB7BE', '#CE949E'],
      arch: '#C99679',
      archDark: '#9D6E55',
      bride: '#F6DCE2',
      brideAccent: '#D8AC63',
      groom: '#F3EAE0',
      glow: '#FFEEC8',
    },
  }

  const t = themes[moment.variant] || themes['arch-courtyard']

  return (
    <svg
      viewBox="0 0 280 330"
      className="h-full w-full"
      preserveAspectRatio="xMidYMid slice"
      aria-label={moment.caption}
    >
      <defs>
        <linearGradient id={`bg-${moment.id}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor={t.sky[0]} />
          <stop offset="52%" stopColor={t.sky[1]} />
          <stop offset="100%" stopColor={t.sky[2]} />
        </linearGradient>
        <radialGradient id={`glow-${moment.id}`} cx="50%" cy="42%" r="50%">
          <stop offset="0%" stopColor={t.glow} stopOpacity="0.95" />
          <stop offset="100%" stopColor={t.sky[1]} stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Warm golden-hour sky */}
      <rect width="280" height="330" fill={`url(#bg-${moment.id})`} />
      <circle cx="140" cy="145" r="128" fill={`url(#glow-${moment.id})`} />

      {/* Outer carved sandstone Udaipur palace arches */}
      <path
        d="M0 0 H280 V330 H0 Z M34 330 V135 C34 95, 76 78, 140 50 C204 78, 246 95, 246 135 V330 Z"
        fill={t.arch}
        fillRule="evenodd"
      />
      {/* Carved arch inner shadow */}
      <path
        d="M34 330 V135 C34 95, 76 78, 140 50 C204 78, 246 95, 246 135 V330"
        fill="none"
        stroke={t.archDark}
        strokeWidth="6"
        opacity="0.55"
      />
      {/* Side pillars */}
      <rect x="0" y="0" width="26" height="330" fill={t.archDark} opacity="0.22" />
      <rect x="254" y="0" width="26" height="330" fill={t.archDark} opacity="0.22" />
      {/* Scalloped inner arch molding */}
      <path
        d="M52 330 V146 C52 114, 86 98, 140 72 C194 98, 228 114, 228 146 V330"
        fill="none"
        stroke="#F6E5D6"
        strokeWidth="2.5"
        opacity="0.55"
      />

      {/* Palace sandstone courtyard steps */}
      <rect x="26" y="276" width="228" height="54" fill={t.arch} opacity="0.55" />
      <rect x="26" y="294" width="228" height="36" fill={t.archDark} opacity="0.22" />

      {/* Romantic stylized Indian couple */}
      {moment.variant === 'arch-steps' ? (
        /* Seated couple silhouette */
        <g transform="translate(140, 220)">
          {/* Groom seated */}
          <ellipse cx="28" cy="-42" rx="14" ry="17" fill="#5D3B44" />
          <path d="M18 -46 C18 -58, 38 -58, 38 -46" fill="#3D262D" />
          <path d="M8 -22 C16 -26, 40 -26, 48 -18 L54 58 L2 58 Z" fill={t.groom} />
          <path d="M22 -24 L28 10 L34 -24" stroke="#DEC9AE" strokeWidth="2" fill="none" />
          {/* Bride leaning affectionately */}
          <ellipse cx="-22" cy="-24" rx="13" ry="15" fill="#633F49" />
          <path d="M-36 -26 C-36 -40, -10 -40, -10 -24 C-10 -12, -26 -10, -34 -16 Z" fill="#382228" />
          {/* Flowing ivory chikankari lehenga skirt */}
          <path d="M-40 -6 C-28 -12, -8 -10, 4 0 L18 68 L-76 68 Z" fill={t.bride} />
          <path d="M-24 -8 C-10 8, 2 22, 16 58" stroke={t.brideAccent} strokeWidth="2" fill="none" opacity="0.65" />
          {/* Blush dupatta drape */}
          <path d="M-36 -8 Q-12 2 10 -4" stroke={t.brideAccent} strokeWidth="7" strokeLinecap="round" opacity="0.7" />
        </g>
      ) : moment.variant === 'arch-jharokha' ? (
        /* Close romantic forehead-touch embrace */
        <g transform="translate(140, 212)">
          {/* Groom */}
          <ellipse cx="24" cy="-38" rx="18" ry="21" fill="#5D3B44" />
          <path d="M10 -44 C12 -60, 40 -60, 42 -40 C36 -44, 22 -48, 10 -44 Z" fill="#331E25" />
          <path d="M2 -14 C16 -22, 42 -20, 56 -6 L68 118 L-10 118 Z" fill={t.groom} />
          {/* Bride */}
          <ellipse cx="-16" cy="-30" rx="16" ry="19" fill="#66404A" />
          <path d="M-32 -32 C-34 -50, -4 -52, -2 -32 C-12 -38, -22 -40, -32 -32 Z" fill="#331E25" />
          {/* Dupatta veil over head */}
          <path d="M-34 -38 C-28 -58, -4 -58, 2 -32 L-38 36 Z" fill={t.bride} opacity="0.72" />
          <path d="M-34 -6 C-20 -14, 0 -12, 12 4 L18 118 L-68 118 Z" fill={t.bride} />
          {/* Gold embroidery arcs */}
          <path d="M-26 12 Q-8 24 6 14" stroke={t.brideAccent} strokeWidth="2.2" fill="none" />
          {/* Hanging blush roses above couple */}
          <circle cx="-48" cy="-108" r="10" fill="#F2B8C6" />
          <circle cx="-26" cy="-118" r="12" fill="#E89BB0" />
          <circle cx="0" cy="-126" r="11" fill="#F7CFD9" />
          <circle cx="28" cy="-118" r="12" fill="#E89BB0" />
          <circle cx="50" cy="-108" r="10" fill="#F2B8C6" />
        </g>
      ) : (
        /* Standing hand-in-hand royal palace portrait */
        <g transform="translate(140, 210)">
          {/* Groom standing */}
          <ellipse cx="26" cy="-58" rx="14" ry="17" fill="#5D3B44" />
          <path d="M12 -62 C14 -76, 38 -76, 40 -60 Z" fill="#362127" />
          <path d="M8 -36 C18 -42, 38 -42, 46 -32 L50 38 L2 38 Z" fill={t.groom} />
          <path d="M10 38 L24 38 L22 96 L10 96 Z" fill="#EFE2D3" />
          <path d="M28 38 L44 38 L42 96 L30 96 Z" fill="#EFE2D3" />
          <path d="M24 -36 L26 24" stroke="#E2C79A" strokeWidth="1.8" />
          {/* Bride standing holding hand */}
          <ellipse cx="-24" cy="-48" rx="13" ry="15" fill="#633E48" />
          <path d="M-38 -52 C-38 -66, -12 -66, -12 -50 Z" fill="#362127" />
          <circle cx="-38" cy="-44" r="5" fill="#362127" />
          {/* Choli & grand flared pastel lehenga */}
          <path d="M-36 -28 C-26 -34, -14 -32, -8 -24 L-12 -6 L-36 -6 Z" fill={t.bride} />
          <path d="M-38 -6 L-10 -6 L22 96 L-76 96 Z" fill={t.bride} />
          {/* Embroidered hemline */}
          <path d="M-70 84 Q-26 92 16 84" stroke="#D7B26A" strokeWidth="3" fill="none" opacity="0.7" />
          {/* Flowing blush dupatta */}
          <path d="M-38 -24 Q-54 14 -62 56" stroke={t.brideAccent} strokeWidth="9" strokeLinecap="round" opacity="0.72" />
          <path d="M-12 -22 Q0 -4 8 -2" stroke={t.brideAccent} strokeWidth="5" strokeLinecap="round" opacity="0.78" />
        </g>
      )}

      {/* Subtle golden bokeh sparkles */}
      {[
        [72, 118, 2.5], [208, 126, 2], [96, 178, 1.8], [192, 168, 2.2],
      ].map(([x, y, r], i) => (
        <circle key={i} cx={x} cy={y} r={r} fill="#FFF7DA" opacity="0.7" />
      ))}

      {/* Falling rose petals foreground */}
      <ellipse cx="64" cy="298" rx="5" ry="2.5" transform="rotate(-22 64 298)" fill="#F3BAC8" opacity="0.85" />
      <ellipse cx="212" cy="306" rx="4.5" ry="2.5" transform="rotate(18 212 306)" fill="#F3BAC8" opacity="0.85" />
    </svg>
  )
}
