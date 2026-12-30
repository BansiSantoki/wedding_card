import React from 'react'

function Lantern({ chainHeight = 44, size = 1, className = '', idSuffix = '1' }) {
  return (
    <div className={`flex flex-col items-center ${className}`}>
      {/* Rose-gold beaded chain */}
      <svg width="8" height={chainHeight} viewBox={`0 0 8 ${chainHeight}`} fill="none">
        <line x1="4" y1="0" x2="4" y2={chainHeight} stroke="#C9A45C" strokeWidth="1.4" />
        {Array.from({ length: Math.floor(chainHeight / 10) }).map((_, i) => (
          <circle key={i} cx="4" cy={i * 10 + 5} r="1.4" fill="#E6C987" />
        ))}
      </svg>

      {/* Ornate dome palace lantern */}
      <svg
        width={58 * size}
        height={102 * size}
        viewBox="0 0 58 102"
        className="overflow-visible"
        fill="none"
        aria-hidden="true"
      >
        <defs>
          <radialGradient id={`glow-${idSuffix}`} cx="50%" cy="50%" r="55%">
            <stop offset="0%" stopColor="#FFF7DC" stopOpacity="0.98" />
            <stop offset="45%" stopColor="#F5C97B" stopOpacity="0.82" />
            <stop offset="85%" stopColor="#D69553" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#D69553" stopOpacity="0" />
          </radialGradient>
          <linearGradient id={`metal-${idSuffix}`} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#A87E3B" />
            <stop offset="42%" stopColor="#F0D796" />
            <stop offset="72%" stopColor="#C4964B" />
            <stop offset="100%" stopColor="#8F692D" />
          </linearGradient>
        </defs>

        {/* Warm ambient halo behind lantern */}
        <circle cx="29" cy="48" r="34" fill={`url(#glow-${idSuffix})`} opacity="0.55" />

        {/* Hanging loop */}
        <circle cx="29" cy="5" r="3.2" stroke={`url(#metal-${idSuffix})`} strokeWidth="1.6" />

        {/* Scalloped brass dome */}
        <path
          d="M29 8 C26 14, 15 18, 12 27 L46 27 C43 18, 32 14, 29 8 Z"
          fill={`url(#metal-${idSuffix})`}
          stroke="#9E7433"
          strokeWidth="0.9"
        />
        <ellipse cx="29" cy="27" rx="19" ry="3.2" fill={`url(#metal-${idSuffix})`} />

        {/* Glowing glass body with filigree lattice */}
        <path
          d="M14 29 L44 29 L41 64 L17 64 Z"
          fill="#FCE2AC"
          stroke={`url(#metal-${idSuffix})`}
          strokeWidth="2.2"
        />
        <path d="M14 29 L44 29 L41 64 L17 64 Z" fill={`url(#glow-${idSuffix})`} />
        {/* Arch lattice bars */}
        <path d="M22 29 L23 64" stroke="#B6873D" strokeWidth="1.3" />
        <path d="M36 29 L35 64" stroke="#B6873D" strokeWidth="1.3" />
        <path d="M17 42 Q29 33 41 42" stroke="#B6873D" strokeWidth="1.1" fill="none" />
        <circle cx="29" cy="49" r="3.5" fill="#FFF9E6" opacity="0.92" />

        {/* Lower base & pointed finial */}
        <ellipse cx="29" cy="64" rx="14.5" ry="2.8" fill={`url(#metal-${idSuffix})`} />
        <path
          d="M16 65 L42 65 L35 73 L23 73 Z"
          fill={`url(#metal-${idSuffix})`}
        />
        <circle cx="29" cy="75.5" r="2.6" fill="#E7C882" />

        {/* Delicate hanging blush & gold tassel */}
        <path d="M29 78 L25 95 M29 78 L29 98 M29 78 L33 95" stroke="#D4959E" strokeWidth="1.4" strokeLinecap="round" />
        <circle cx="20" cy="68" r="1.4" fill="#F2D99B" />
        <circle cx="38" cy="68" r="1.4" fill="#F2D99B" />
        <path d="M20 69 L20 77 M38 69 L38 77" stroke="#E0BE74" strokeWidth="0.9" />
        <circle cx="20" cy="78" r="1.8" fill="#E6B2BC" />
        <circle cx="38" cy="78" r="1.8" fill="#E6B2BC" />
      </svg>
    </div>
  )
}

export function OrnateLanterns() {
  return (
    <div className="pointer-events-none flex items-start justify-between px-4 -mt-1">
      <Lantern chainHeight={38} size={0.92} className="animate-lantern-slow" idSuffix="l" />
      <Lantern chainHeight={20} size={1.06} className="animate-lantern-mid" idSuffix="c" />
      <Lantern chainHeight={46} size={0.88} className="animate-lantern-fast" idSuffix="r" />
    </div>
  )
}
