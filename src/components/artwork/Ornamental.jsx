import React from 'react'

/**
 * Thin antique gold / rose gold ornamental filigree divider with center diamond & leaves.
 */
export function FiligreeDivider({ className = '', color = '#C9A45C', compact = false }) {
  return (
    <svg
      viewBox="0 0 260 22"
      className={`mx-auto ${compact ? 'w-36' : 'w-52'} h-5 ${className}`}
      fill="none"
      aria-hidden="true"
    >
      <path d="M6 11 H102" stroke={color} strokeWidth="0.9" strokeLinecap="round" opacity="0.75" />
      <path d="M158 11 H254" stroke={color} strokeWidth="0.9" strokeLinecap="round" opacity="0.75" />
      <circle cx="96" cy="11" r="1.5" fill={color} opacity="0.8" />
      <circle cx="164" cy="11" r="1.5" fill={color} opacity="0.8" />
      {/* Center diamond & tiny swirls */}
      <path
        d="M130 4 L136 11 L130 18 L124 11 Z"
        stroke={color}
        strokeWidth="1"
        fill={`${color}22`}
      />
      <circle cx="130" cy="11" r="1.8" fill={color} />
      <path
        d="M104 11 C110 5, 117 5, 121 11 C117 17, 110 17, 104 11 Z"
        stroke={color}
        strokeWidth="0.9"
        fill={`${color}18`}
      />
      <path
        d="M156 11 C150 5, 143 5, 139 11 C143 17, 150 17, 156 11 Z"
        stroke={color}
        strokeWidth="0.9"
        fill={`${color}18`}
      />
    </svg>
  )
}

/**
 * Pastel fluttering butterfly with animated wings.
 */
export function Butterfly({ className = '', size = 34, tint = 'blush' }) {
  const palette =
    tint === 'gold'
      ? { top: '#F5E1B8', bottom: '#E6C282', edge: '#C59656', body: '#8C6B43' }
      : tint === 'peach'
        ? { top: '#FCE2D9', bottom: '#F1B8AE', edge: '#D48E82', body: '#7C534E' }
        : { top: '#FDE4EA', bottom: '#F1BBC8', edge: '#D48E9F', body: '#7B545E' }

  return (
    <svg
      width={size}
      height={size * 0.85}
      viewBox="0 0 48 40"
      className={`overflow-visible ${className}`}
      fill="none"
      aria-hidden="true"
    >
      <g className="wing-left">
        <path
          d="M23 19 C17 6, 4 3, 4 14 C4 22, 14 25, 23 20 Z"
          fill={palette.top}
          stroke={palette.edge}
          strokeWidth="0.8"
          opacity="0.92"
        />
        <path
          d="M23 21 C16 22, 8 27, 10 33 C12 37, 20 33, 23 23 Z"
          fill={palette.bottom}
          stroke={palette.edge}
          strokeWidth="0.7"
          opacity="0.9"
        />
        <circle cx="11" cy="14" r="1.4" fill="white" opacity="0.65" />
      </g>
      <g className="wing-right">
        <path
          d="M25 19 C31 6, 44 3, 44 14 C44 22, 34 25, 25 20 Z"
          fill={palette.top}
          stroke={palette.edge}
          strokeWidth="0.8"
          opacity="0.92"
        />
        <path
          d="M25 21 C32 22, 40 27, 38 33 C36 37, 28 33, 25 23 Z"
          fill={palette.bottom}
          stroke={palette.edge}
          strokeWidth="0.7"
          opacity="0.9"
        />
        <circle cx="37" cy="14" r="1.4" fill="white" opacity="0.65" />
      </g>
      <ellipse cx="24" cy="21" rx="1.4" ry="7" fill={palette.body} />
      <path d="M23.5 14 Q20 9 18 8" stroke={palette.body} strokeWidth="0.7" strokeLinecap="round" />
      <path d="M24.5 14 Q28 9 30 8" stroke={palette.body} strokeWidth="0.7" strokeLinecap="round" />
    </svg>
  )
}

/**
 * Corner floral blush rose sprig for scalloped Mughal event cards.
 */
function CornerFlower({ className = '', flipX = false, flipY = false }) {
  const sx = flipX ? -1 : 1
  const sy = flipY ? -1 : 1
  return (
    <svg
      viewBox="0 0 64 64"
      className={`pointer-events-none h-11 w-11 ${className}`}
      style={{ transform: `scale(${sx}, ${sy})` }}
      fill="none"
      aria-hidden="true"
    >
      {/* Leaves */}
      <path d="M12 22 C4 20, 4 30, 14 30 Z" fill="#9DAE92" opacity="0.85" />
      <path d="M22 12 C20 4, 30 4, 30 14 Z" fill="#B2C0A8" opacity="0.85" />
      <path d="M28 18 C36 14, 42 20, 32 26 Z" fill="#9DAE92" opacity="0.7" />
      {/* Tiny rose */}
      <circle cx="20" cy="20" r="8.5" fill="#F2BAC6" />
      <circle cx="20" cy="20" r="5.5" fill="#E89DB0" />
      <path
        d="M16 19 C18 16, 22 16, 23 20 C22 23, 18 23, 17 20"
        stroke="#FDF4F5"
        strokeWidth="1"
        strokeLinecap="round"
        opacity="0.75"
      />
      {/* Mini bud */}
      <circle cx="32" cy="12" r="3.6" fill="#F8CDD7" />
      <circle cx="12" cy="32" r="3.6" fill="#F8CDD7" />
      <circle cx="39" cy="16" r="1.5" fill="#FDF4F5" />
    </svg>
  )
}

/**
 * Reusable scalloped Mughal / Rajasthani jharokha arch card frame with double rose-gold borders.
 */
export function JharokhaCard({ children, className = '', showCorners = false }) {
  return (
    <div className={`relative ${className}`}>
      {/* Outer sculpted arch border */}
      <div className="relative rounded-b-[26px] rounded-t-[165px] border border-rosegold/70 bg-gradient-to-b from-[#FFF9FA] via-[#FDF1F3] to-[#F9E3E8] p-[6px] shadow-arch">
        {/* Inner thin rose-gold double frame */}
        <div className="relative overflow-hidden rounded-b-[21px] rounded-t-[158px] border border-rosegold/55 bg-gradient-to-b from-[#FFFDFD]/95 via-[#FDF3F5]/95 to-[#FAE8EC]/95">
          {children}
        </div>
        {/* Subtle Mughal crown finial at apex */}
        <div className="pointer-events-none absolute -top-2.5 left-1/2 -translate-x-1/2">
          <svg width="42" height="18" viewBox="0 0 42 18" fill="none" aria-hidden="true">
            <path d="M21 1 L26 9 L21 15 L16 9 Z" fill="#F8DFE5" stroke="#D4A59A" strokeWidth="1" />
            <circle cx="21" cy="8.5" r="2" fill="#C9A45C" />
            <circle cx="9" cy="11" r="1.4" fill="#D4A59A" />
            <circle cx="33" cy="11" r="1.4" fill="#D4A59A" />
          </svg>
        </div>
        {showCorners && (
          <>
            <CornerFlower className="absolute -bottom-1 -left-1" flipY />
            <CornerFlower className="absolute -bottom-1 -right-1" flipX flipY />
          </>
        )}
      </div>
    </div>
  )
}

/**
 * Lush watercolor blush rose & sage eucalyptus cluster resting above the Countdown cards.
 */
export function RoseCluster({ className = '' }) {
  const drawRose = (cx, cy, r, core, mid, outer, key) => (
    <g key={key}>
      <circle cx={cx} cy={cy} r={r} fill={outer} />
      <circle cx={cx - r * 0.1} cy={cy + r * 0.05} r={r * 0.78} fill={mid} />
      <circle cx={cx + r * 0.08} cy={cy - r * 0.06} r={r * 0.54} fill={core} />
      <path
        d={`M${cx - r * 0.35} ${cy} C${cx - r * 0.15} ${cy - r * 0.45}, ${cx + r * 0.35} ${cy - r * 0.35}, ${cx + r * 0.3} ${cy + r * 0.12}`}
        stroke="#FFF6F7"
        strokeWidth="1.2"
        strokeLinecap="round"
        opacity="0.7"
      />
      <path
        d={`M${cx - r * 0.2} ${cy + r * 0.2} C${cx} ${cy + r * 0.42}, ${cx + r * 0.3} ${cy + r * 0.2}, ${cx + r * 0.12} ${cy - r * 0.1}`}
        stroke="#FFF6F7"
        strokeWidth="1"
        strokeLinecap="round"
        opacity="0.65"
      />
    </g>
  )

  return (
    <svg
      viewBox="0 0 320 96"
      className={`mx-auto w-72 ${className}`}
      fill="none"
      style={{ filter: 'drop-shadow(0 8px 14px rgba(130, 74, 88, 0.16))' }}
      aria-hidden="true"
    >
      {/* Sage eucalyptus sprigs fanning left & right */}
      <g opacity="0.92">
        <path d="M160 66 C125 60, 82 54, 34 72" stroke="#7E9272" strokeWidth="1.8" />
        <path d="M160 66 C195 60, 238 54, 286 72" stroke="#7E9272" strokeWidth="1.8" />
        <ellipse cx="62" cy="60" rx="16" ry="7" transform="rotate(-22 62 60)" fill="#9BB08E" />
        <ellipse cx="44" cy="70" rx="14" ry="6" transform="rotate(-8 44 70)" fill="#899F7C" />
        <ellipse cx="86" cy="54" rx="17" ry="8" transform="rotate(-28 86 54)" fill="#A8BBA0" />
        <ellipse cx="116" cy="40" rx="16" ry="8" transform="rotate(-38 116 40)" fill="#94AA88" />
        <ellipse cx="258" cy="60" rx="16" ry="7" transform="rotate(22 258 60)" fill="#9BB08E" />
        <ellipse cx="276" cy="70" rx="14" ry="6" transform="rotate(8 276 70)" fill="#899F7C" />
        <ellipse cx="234" cy="54" rx="17" ry="8" transform="rotate(28 234 54)" fill="#A8BBA0" />
        <ellipse cx="204" cy="40" rx="16" ry="8" transform="rotate(38 204 40)" fill="#94AA88" />
        <ellipse cx="160" cy="24" rx="10" ry="16" fill="#9BB08E" />
      </g>

      {/* Delicate white baby's breath dots */}
      {[
        [72, 46], [68, 39], [95, 36], [134, 24], [186, 24], [225, 36], [248, 46], [254, 40],
        [105, 62], [215, 62],
      ].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="3" fill="#FFFDFD" opacity="0.92" />
      ))}

      {/* Layered garden roses */}
      {drawRose(88, 62, 16, '#E290A5', '#F1BAC7', '#FADCE3', 'r1')}
      {drawRose(232, 62, 16, '#E290A5', '#F1BAC7', '#FADCE3', 'r2')}
      {drawRose(122, 54, 20, '#D87E96', '#ECAFC0', '#F9D6DF', 'r3')}
      {drawRose(198, 54, 20, '#D87E96', '#ECAFC0', '#F9D6DF', 'r4')}
      {drawRose(160, 48, 25, '#CE6F8A', '#E8A5B8', '#F8CED9', 'r5')}
      {drawRose(141, 66, 13, '#F2C3CE', '#F8DCE3', '#FFF0F3', 'r6')}
      {drawRose(180, 66, 13, '#F2C3CE', '#F8DCE3', '#FFF0F3', 'r7')}
    </svg>
  )
}

/**
 * Ornate scalloped antique gold filigree frame for the "Our Moments" portrait gallery.
 */
export function AntiqueGoldFrame({ children, className = '' }) {
  // SVG scalloped baroque/jharokha gold clip contour
  const clipPathD =
    'M 0.5 0.03 C 0.58 0.03, 0.62 0.08, 0.72 0.075 C 0.84 0.07, 0.92 0.14, 0.93 0.25 C 0.94 0.34, 0.98 0.41, 0.98 0.5 C 0.98 0.59, 0.94 0.66, 0.93 0.75 C 0.92 0.86, 0.84 0.93, 0.72 0.925 C 0.62 0.92, 0.58 0.97, 0.5 0.97 C 0.42 0.97, 0.38 0.92, 0.28 0.925 C 0.16 0.93, 0.08 0.86, 0.07 0.75 C 0.06 0.66, 0.02 0.59, 0.02 0.5 C 0.02 0.41, 0.06 0.34, 0.07 0.25 C 0.08 0.14, 0.16 0.07, 0.28 0.075 C 0.38 0.08, 0.42 0.03, 0.5 0.03 Z'

  return (
    <div className={`relative mx-auto w-[290px] h-[340px] ${className}`}>
      <svg width="0" height="0" className="absolute">
        <defs>
          <clipPath id="goldScallopClip" clipPathUnits="objectBoundingBox">
            <path d={clipPathD} />
          </clipPath>
        </defs>
      </svg>

      {/* Outer metallic gold shadow & scalloped contour */}
      <svg
        viewBox="0 0 290 340"
        className="pointer-events-none absolute inset-0 h-full w-full drop-shadow-[0_14px_24px_rgba(93,59,68,0.22)]"
        fill="none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="antiqueGoldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#F0D89B" />
            <stop offset="28%" stopColor="#C5984E" />
            <stop offset="52%" stopColor="#E9CC87" />
            <stop offset="78%" stopColor="#A87F3A" />
            <stop offset="100%" stopColor="#DFC078" />
          </linearGradient>
        </defs>
        {/* Outer gold rim */}
        <path
          d="M145 7 C170 7, 182 24, 212 22 C248 20, 272 44, 274 82 C276 113, 286 138, 286 170 C286 202, 276 227, 274 258 C272 296, 248 320, 212 318 C182 316, 170 333, 145 333 C120 333, 108 316, 78 318 C42 320, 18 296, 16 258 C14 227, 4 202, 4 170 C4 138, 14 113, 16 82 C18 44, 42 20, 78 22 C108 24, 120 7, 145 7 Z"
          fill="url(#antiqueGoldGrad)"
          stroke="#9A7434"
          strokeWidth="1.2"
        />
        {/* Filigree dots along frame */}
        {[
          [145, 13], [145, 327], [13, 170], [277, 170],
          [54, 34], [236, 34], [54, 306], [236, 306],
        ].map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r="3.2" fill="#FFF3CE" stroke="#9A7434" strokeWidth="0.8" />
        ))}
        {/* Crown flourishes */}
        <path
          d="M126 12 Q145 -2 164 12"
          stroke="#C5984E"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <path
          d="M126 328 Q145 342 164 328"
          stroke="#C5984E"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
      </svg>

      {/* Clipped portrait slot */}
      <div
        className="absolute inset-[10px] overflow-hidden bg-petal/60"
        style={{ clipPath: 'url(#goldScallopClip)' }}
      >
        {children}
      </div>

      {/* Subtle inner gold highlight bezel */}
      <svg
        viewBox="0 0 290 340"
        className="pointer-events-none absolute inset-0 h-full w-full"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M145 19 C167 19, 178 34, 206 32 C239 30, 261 52, 263 87 C265 116, 274 140, 274 170 C274 200, 265 224, 263 253 C261 288, 239 310, 206 308 C178 306, 167 321, 145 321 C123 321, 112 306, 84 308 C51 310, 29 288, 27 253 C25 224, 16 200, 16 170 C16 140, 25 116, 27 87 C29 52, 51 30, 84 32 C112 34, 123 19, 145 19 Z"
          stroke="#F8E7B9"
          strokeWidth="1.5"
          opacity="0.85"
        />
      </svg>
    </div>
  )
}
