import React from 'react'

export function HaldiIllustration() {
  return (
    <svg viewBox="0 0 180 120" className="mx-auto h-28 w-44 overflow-visible" fill="none" aria-hidden="true">
      <defs>
        <radialGradient id="haldiGlow" cx="50%" cy="55%" r="50%">
          <stop offset="0%" stopColor="#FDEAB8" stopOpacity="0.8" />
          <stop offset="100%" stopColor="#FDF4F5" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="brassGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#F3D891" />
          <stop offset="45%" stopColor="#CE9B45" />
          <stop offset="100%" stopColor="#9C6E29" />
        </linearGradient>
        <linearGradient id="turmericGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#FFD25A" />
          <stop offset="100%" stopColor="#E69B25" />
        </linearGradient>
      </defs>

      <ellipse cx="90" cy="70" rx="76" ry="44" fill="url(#haldiGlow)" />

      {/* Draped saffron silk dupatta */}
      <path
        d="M96 34 C112 22, 134 26, 138 48 C142 70, 152 84, 156 96 C140 100, 118 98, 108 90 C100 72, 102 52, 96 34 Z"
        fill="#FBD36B"
        stroke="#DFAC3E"
        strokeWidth="0.9"
      />
      <path
        d="M112 36 C122 50, 128 74, 136 92"
        stroke="#FFF0B8"
        strokeWidth="2"
        opacity="0.7"
      />

      {/* Marigold blossoms behind bowl */}
      {[
        [46, 78, 11, '#F6A93B'],
        [58, 88, 10, '#F8C14B'],
        [36, 90, 9, '#EB8B30'],
        [114, 92, 11, '#F6B13E'],
        [128, 88, 9, '#EA8C2D'],
        [72, 48, 8, '#F6B944'],
      ].map(([cx, cy, r, fill], i) => (
        <g key={i}>
          <circle cx={cx} cy={cy} r={r} fill={fill} />
          <circle cx={cx} cy={cy} r={r * 0.56} fill="#FFD56A" opacity="0.85" />
        </g>
      ))}

      {/* Leaves */}
      <path d="M40 72 C24 60, 26 48, 46 54 Z" fill="#8EA680" />
      <path d="M138 78 C154 70, 158 58, 136 62 Z" fill="#8EA680" />

      {/* Central brass bowl filled with golden haldi paste */}
      <path
        d="M46 70 C46 96, 62 104, 84 104 C106 104, 122 96, 122 70 Z"
        fill="url(#brassGrad)"
        stroke="#9A6D27"
        strokeWidth="1"
      />
      <ellipse cx="84" cy="70" rx="38" ry="12" fill="url(#brassGrad)" />
      <ellipse cx="84" cy="69" rx="32" ry="9" fill="url(#turmericGrad)" />
      {/* Swirl texture in haldi */}
      <path d="M68 69 Q84 62 100 69" stroke="#FFE79A" strokeWidth="2" strokeLinecap="round" opacity="0.7" />
      {/* Tiny wooden applicator spoon */}
      <line x1="94" y1="68" x2="116" y2="48" stroke="#C59348" strokeWidth="4" strokeLinecap="round" />

      {/* Traditional brass kalash pot on back left */}
      <circle cx="58" cy="54" r="14" fill="url(#brassGrad)" />
      <rect x="51" y="36" width="14" height="6" rx="2" fill="url(#brassGrad)" />
      <circle cx="58" cy="34" r="4.5" fill="#F1C27B" />

      {/* Scattered blush rose petals */}
      <ellipse cx="64" cy="106" rx="6" ry="3.2" transform="rotate(-14 64 106)" fill="#F3BAC8" />
      <ellipse cx="102" cy="106" rx="5.5" ry="3" transform="rotate(18 102 106)" fill="#F3BAC8" />
    </svg>
  )
}

export function MehendiIllustration() {
  return (
    <svg viewBox="0 0 180 120" className="mx-auto h-28 w-44 overflow-visible" fill="none" aria-hidden="true">
      <defs>
        <radialGradient id="mehendiGlow" cx="50%" cy="55%" r="50%">
          <stop offset="0%" stopColor="#DCE6D3" stopOpacity="0.85" />
          <stop offset="100%" stopColor="#FDF4F5" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="hennaBowl" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#F0D28B" />
          <stop offset="50%" stopColor="#C89B4D" />
          <stop offset="100%" stopColor="#9A7130" />
        </linearGradient>
      </defs>

      <ellipse cx="90" cy="70" rx="76" ry="44" fill="url(#mehendiGlow)" />

      {/* Eucalyptus & lotus leaves backdrop */}
      <ellipse cx="48" cy="64" rx="18" ry="8" transform="rotate(-28 48 64)" fill="#9EB391" />
      <ellipse cx="58" cy="48" rx="16" ry="7" transform="rotate(-48 58 48)" fill="#879E7A" />
      <ellipse cx="132" cy="64" rx="18" ry="8" transform="rotate(28 132 64)" fill="#9EB391" />
      <ellipse cx="122" cy="48" rx="16" ry="7" transform="rotate(48 122 48)" fill="#879E7A" />

      {/* Decorated blush & gold mehendi cone resting right */}
      <g transform="translate(114, 72) rotate(-26)">
        <path d="M-8 -38 L8 -38 L2 28 L-2 28 Z" fill="#F2BDCB" stroke="#C99A57" strokeWidth="1.2" />
        <path d="M-6 -20 L6 -20 M-5 -8 L5 -8 M-4 4 L4 4" stroke="#E8C67D" strokeWidth="1.3" />
        <ellipse cx="0" cy="-38" rx="8" ry="3.5" fill="#E39BB0" stroke="#C99A57" strokeWidth="0.9" />
      </g>

      {/* Ornate bowl with fresh sage henna paste */}
      <path
        d="M44 68 C44 96, 60 104, 82 104 C104 104, 120 96, 120 68 Z"
        fill="url(#hennaBowl)"
        stroke="#9A7130"
        strokeWidth="1"
      />
      <ellipse cx="82" cy="68" rx="38" ry="12" fill="url(#hennaBowl)" />
      <ellipse cx="82" cy="67" rx="32" ry="9" fill="#6F8A5C" />
      <path d="M68 67 Q82 60 96 67" stroke="#A6BE92" strokeWidth="2" strokeLinecap="round" opacity="0.7" />

      {/* Delicate blooming blush lotus & jasmine buds */}
      <g transform="translate(50, 92)">
        <ellipse cx="-8" cy="0" rx="7" ry="4" transform="rotate(-24 -8 0)" fill="#F3BAC8" />
        <ellipse cx="8" cy="0" rx="7" ry="4" transform="rotate(24 8 0)" fill="#F3BAC8" />
        <ellipse cx="0" cy="-3" rx="6" ry="9" fill="#E99DB1" />
        <circle cx="0" cy="0" r="2.6" fill="#F4D37C" />
      </g>
      <circle cx="106" cy="100" r="5" fill="#FFFDFD" stroke="#E7C9CF" strokeWidth="0.8" />
      <circle cx="118" cy="96" r="4" fill="#FFFDFD" stroke="#E7C9CF" strokeWidth="0.8" />
      <circle cx="80" cy="36" r="3" fill="#E9B8C5" />
    </svg>
  )
}

export function SangeetIllustration() {
  return (
    <svg viewBox="0 0 180 120" className="mx-auto h-28 w-44 overflow-visible" fill="none" aria-hidden="true">
      <defs>
        <radialGradient id="sangeetGlow" cx="50%" cy="54%" r="52%">
          <stop offset="0%" stopColor="#FBE1B8" stopOpacity="0.9" />
          <stop offset="65%" stopColor="#F8D8E2" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#FDF4F5" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="palacePink" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#F4C3D0" />
          <stop offset="100%" stopColor="#E19FB1" />
        </linearGradient>
      </defs>

      <ellipse cx="90" cy="64" rx="80" ry="48" fill="url(#sangeetGlow)" />

      {/* Rajasthani palace silhouette domes illuminated with fairy lights */}
      <g>
        {/* Side domes */}
        <path d="M36 96 V60 C36 48, 48 44, 52 36 C56 44, 68 48, 68 60 V96 Z" fill="url(#palacePink)" stroke="#C99A57" strokeWidth="0.9" />
        <path d="M112 96 V60 C112 48, 124 44, 128 36 C132 44, 144 48, 144 60 V96 Z" fill="url(#palacePink)" stroke="#C99A57" strokeWidth="0.9" />
        {/* Main center pavilion */}
        <path d="M62 96 V48 C62 32, 82 26, 90 16 C98 26, 118 32, 118 48 V96 Z" fill="url(#palacePink)" stroke="#C99A57" strokeWidth="1.1" />
        {/* Glowing arched doorway */}
        <path d="M76 96 V72 C76 62, 86 58, 90 54 C94 58, 104 62, 104 72 V96 Z" fill="#FFE6AE" stroke="#D1A155" strokeWidth="1" />
        <path d="M44 96 V78 C44 72, 50 70, 52 67 C54 70, 60 72, 60 78 V96 Z" fill="#FFE6AE" />
        <path d="M120 96 V78 C120 72, 126 70, 128 67 C130 70, 136 72, 136 78 V96 Z" fill="#FFE6AE" />
      </g>

      {/* Draped twinkling golden fairy light strings */}
      <path d="M26 52 Q58 68 90 48 Q122 68 154 52" stroke="#D9AF5F" strokeWidth="1" fill="none" />
      {[
        [34, 56], [48, 60], [64, 59], [78, 53], [102, 53], [116, 59], [132, 60], [146, 56],
        [90, 26], [70, 34], [110, 34],
      ].map(([cx, cy], i) => (
        <circle key={i} cx={cx} cy={cy} r="2.2" fill="#FFF7C8" className="animate-twinkle" style={{ animationDelay: `${i * 0.25}s` }} />
      ))}

      {/* Decorative base garlands & tiny dholak */}
      <rect x="28" y="96" width="124" height="5" rx="2.5" fill="#E3B977" />
      <g transform="translate(90, 98)">
        <ellipse cx="0" cy="4" rx="18" ry="8" fill="#C9875D" stroke="#9B623D" strokeWidth="0.9" />
        <ellipse cx="-16" cy="4" rx="4" ry="7.5" fill="#F8E7CE" />
        <ellipse cx="16" cy="4" rx="4" ry="7.5" fill="#F8E7CE" />
        <path d="M-12 -3 L-6 11 L0 -3 L6 11 L12 -3" stroke="#E9C682" strokeWidth="1.2" fill="none" />
      </g>
    </svg>
  )
}

export function WeddingIllustration() {
  return (
    <svg viewBox="0 0 180 120" className="mx-auto h-28 w-44 overflow-visible" fill="none" aria-hidden="true">
      <defs>
        <radialGradient id="mandapGlow" cx="50%" cy="62%" r="50%">
          <stop offset="0%" stopColor="#FFE9BD" stopOpacity="0.92" />
          <stop offset="65%" stopColor="#FAD7E0" stopOpacity="0.5" />
          <stop offset="100%" stopColor="#FDF4F5" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="pillarGold" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#A87E3B" />
          <stop offset="50%" stopColor="#F2D99A" />
          <stop offset="100%" stopColor="#A87E3B" />
        </linearGradient>
      </defs>

      <ellipse cx="90" cy="64" rx="78" ry="48" fill="url(#mandapGlow)" />

      {/* Ornate pastel royal wedding mandap */}
      <rect x="40" y="96" width="100" height="8" rx="2" fill="#F0D0D8" stroke="#C99B58" strokeWidth="0.9" />
      <rect x="48" y="42" width="5" height="54" fill="url(#pillarGold)" />
      <rect x="127" y="42" width="5" height="54" fill="url(#pillarGold)" />
      <rect x="60" y="46" width="3.5" height="50" fill="url(#pillarGold)" opacity="0.7" />
      <rect x="116.5" y="46" width="3.5" height="50" fill="url(#pillarGold)" opacity="0.7" />

      {/* Blush silk scalloped canopy roof */}
      <path d="M36 42 Q90 10 144 42 Z" fill="#F3BAC8" stroke="#C99B58" strokeWidth="1.2" />
      <path d="M40 42 Q56 54 72 42 Q90 56 108 42 Q124 54 140 42" fill="#F9DAE2" stroke="#D1A25A" strokeWidth="1" />
      {/* Crown finial */}
      <circle cx="90" cy="18" r="4" fill="#E8C67D" stroke="#A67D38" strokeWidth="0.8" />
      <path d="M90 10 L93 15 L87 15 Z" fill="#E8C67D" />

      {/* Floral rose & marigold garlands */}
      {[56, 70, 84, 96, 110, 124].map((x, i) => (
        <circle key={i} cx={x} cy={43 + (i % 2 === 0 ? 4 : 7)} r="4" fill={i % 2 === 0 ? '#E88FA6' : '#F8C45E'} />
      ))}

      {/* Warm sacred havan fire at center */}
      <g transform="translate(90, 92)">
        <rect x="-12" y="-3" width="24" height="7" rx="1.5" fill="#B67C4D" stroke="#8C5932" strokeWidth="0.8" />
        <path d="M0 -28 C10 -16, 10 -6, 0 -2 C-10 -6, -10 -16, 0 -28 Z" fill="#F59F40" />
        <path d="M0 -21 C6 -13, 5 -7, 0 -4 C-5 -7, -6 -13, 0 -21 Z" fill="#FFE68E" />
      </g>

      {/* Floral corner blooms */}
      <circle cx="44" cy="96" r="7" fill="#F1B2C3" />
      <circle cx="136" cy="96" r="7" fill="#F1B2C3" />
      <circle cx="52" cy="98" r="5" fill="#9EB391" />
      <circle cx="128" cy="98" r="5" fill="#9EB391" />
    </svg>
  )
}

export function EventIllustration({ id }) {
  switch (id) {
    case 'haldi':
      return <HaldiIllustration />
    case 'mehendi':
      return <MehendiIllustration />
    case 'sangeet':
      return <SangeetIllustration />
    case 'wedding':
      return <WeddingIllustration />
    default:
      return null
  }
}
