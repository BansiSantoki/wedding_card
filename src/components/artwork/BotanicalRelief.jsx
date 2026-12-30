import React from 'react'

// Reusable botanical leaf sprig rendered with bas-relief drop-shadow & highlight
function ReliefBranch({ className = '', flip = false, lightMode = false }) {
  const fillColor = lightMode ? '#F7E7EA' : '#DCE0D1'
  const veinColor = lightMode ? '#FBF3F5' : '#EFF1E8'
  const shadowColor = lightMode ? 'rgba(182, 134, 146, 0.24)' : 'rgba(92, 102, 82, 0.34)'
  const highlightColor = lightMode ? 'rgba(255, 255, 255, 0.9)' : 'rgba(255, 255, 245, 0.65)'

  const leaves = [
    { x: 18, y: 200, r: -48, s: 1.05 },
    { x: 42, y: 180, r: 22, s: 0.92 },
    { x: 35, y: 152, r: -55, s: 1.1 },
    { x: 65, y: 136, r: 12, s: 0.95 },
    { x: 56, y: 108, r: -50, s: 1.0 },
    { x: 86, y: 95, r: 10, s: 0.88 },
    { x: 80, y: 68, r: -42, s: 0.92 },
    { x: 112, y: 58, r: 8, s: 0.78 },
    { x: 108, y: 36, r: -30, s: 0.72 },
    { x: 136, y: 24, r: -10, s: 0.62 },
  ]

  return (
    <svg
      viewBox="0 0 180 240"
      className={className}
      style={{
        transform: flip ? 'scaleX(-1)' : undefined,
        filter: `drop-shadow(1.5px 2.5px 2.5px ${shadowColor}) drop-shadow(-1px -1px 1.2px ${highlightColor})`,
      }}
      fill="none"
      aria-hidden="true"
    >
      {/* Curved main stem */}
      <path
        d="M-6 232 C 26 175, 58 118, 138 22"
        stroke={fillColor}
        strokeWidth="4.2"
        strokeLinecap="round"
      />
      <path
        d="M-6 232 C 26 175, 58 118, 138 22"
        stroke={veinColor}
        strokeWidth="1.2"
        strokeLinecap="round"
      />

      {/* Leaves along stem */}
      {leaves.map((l, idx) => (
        <g
          key={idx}
          transform={`translate(${l.x}, ${l.y}) rotate(${l.r}) scale(${l.s})`}
        >
          <path
            d="M0 0 C 12 -14, 34 -16, 48 -2 C 34 12, 14 14, 0 0 Z"
            fill={fillColor}
          />
          <path
            d="M2 -1 C 16 -5, 30 -5, 44 -2"
            stroke={veinColor}
            strokeWidth="1.15"
            strokeLinecap="round"
          />
        </g>
      ))}
    </svg>
  )
}

/**
 * Embossed relief overlay for one half ('left' or 'right') of the 3D cover gate.
 */
export function CoverHalfRelief({ side = 'left' }) {
  const isRight = side === 'right'
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {/* Subtle top and bottom scalloped Mughal arch relief moldings */}
      <svg
        viewBox="0 0 215 900"
        preserveAspectRatio="none"
        className="absolute inset-0 h-full w-full"
        style={{ transform: isRight ? 'scaleX(-1)' : undefined }}
        aria-hidden="true"
      >
        <defs>
          <filter id={`emboss-${side}`} x="-10%" y="-10%" width="120%" height="120%">
            <feDropShadow dx="1.5" dy="2.5" stdDeviation="2.5" floodColor="#69755D" floodOpacity="0.34" />
            <feDropShadow dx="-1.2" dy="-1.2" stdDeviation="1.5" floodColor="#FFFFFF" floodOpacity="0.58" />
          </filter>
        </defs>
        {/* Top half-scalloped arch */}
        <path
          d="M0 165 C 48 165, 62 128, 108 118 C 148 109, 178 65, 215 36"
          stroke="#DCE1D2"
          strokeWidth="11"
          fill="none"
          filter={`url(#emboss-${side})`}
        />
        <path
          d="M0 184 C 55 184, 72 146, 120 134 C 160 124, 188 86, 215 58"
          stroke="#CBD2BF"
          strokeWidth="3.5"
          fill="none"
          opacity="0.7"
        />
        {/* Bottom half-scalloped arch */}
        <path
          d="M0 735 C 48 735, 62 772, 108 782 C 148 791, 178 835, 215 864"
          stroke="#DCE1D2"
          strokeWidth="11"
          fill="none"
          filter={`url(#emboss-${side})`}
        />
        <path
          d="M0 716 C 55 716, 72 754, 120 766 C 160 776, 188 814, 215 842"
          stroke="#CBD2BF"
          strokeWidth="3.5"
          fill="none"
          opacity="0.7"
        />
        {/* Soft recessed double vertical molding near the door seam */}
        <line
          x1="198"
          y1="0"
          x2="198"
          y2="900"
          stroke="rgba(255,255,248,0.45)"
          strokeWidth="1"
        />
        <line
          x1="205"
          y1="0"
          x2="205"
          y2="900"
          stroke="rgba(100,112,90,0.22)"
          strokeWidth="1"
        />
      </svg>

      {/* Raised botanical branches around edges */}
      <ReliefBranch
        className={`absolute top-3 h-48 w-36 opacity-90 ${isRight ? '-right-5' : '-left-5'}`}
        flip={isRight}
      />
      <ReliefBranch
        className={`absolute top-[28%] h-52 w-40 opacity-85 ${
          isRight ? '-right-7 rotate-[18deg]' : '-left-7 -rotate-[18deg]'
        }`}
        flip={isRight}
      />
      <ReliefBranch
        className={`absolute bottom-[20%] h-56 w-40 opacity-90 ${
          isRight ? '-right-6 -rotate-[10deg]' : '-left-6 rotate-[10deg]'
        }`}
        flip={isRight}
      />
      <ReliefBranch
        className={`absolute -bottom-6 h-48 w-36 opacity-85 ${
          isRight ? '-right-4 rotate-[28deg]' : '-left-4 -rotate-[28deg]'
        }`}
        flip={isRight}
      />
    </div>
  )
}

/**
 * Delicate blush-ivory embossed floral sprigs scattered softly along the scrollable card body.
 */
export function BlushBackdropEmbossed() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden opacity-75">
      <ReliefBranch lightMode className="absolute -left-6 top-[4%] h-44 w-36 rotate-[8deg]" />
      <ReliefBranch lightMode flip className="absolute -right-6 top-[8%] h-44 w-36 -rotate-[8deg]" />
      <ReliefBranch lightMode className="absolute -left-8 top-[28%] h-48 w-40 rotate-[24deg]" />
      <ReliefBranch lightMode flip className="absolute -right-8 top-[36%] h-48 w-40 -rotate-[18deg]" />
      <ReliefBranch lightMode className="absolute -left-8 top-[58%] h-52 w-40 rotate-[10deg]" />
      <ReliefBranch lightMode flip className="absolute -right-8 top-[64%] h-48 w-36 -rotate-[20deg]" />
      <ReliefBranch lightMode className="absolute -left-6 top-[82%] h-44 w-36 rotate-[18deg]" />
      <ReliefBranch lightMode flip className="absolute -right-6 top-[86%] h-44 w-36 -rotate-[12deg]" />
    </div>
  )
}
