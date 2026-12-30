import React from 'react'
import { motion } from 'framer-motion'
import { CoverHalfRelief } from '../artwork/BotanicalRelief'

// Exact scalloped jharokha emblem SVG contour (symmetrical left/right halves)
const EMBLEM_LEFT =
  'M215 0 C180 0, 174 30, 144 36 C112 42, 92 66, 94 94 C96 116, 70 128, 70 145 C70 162, 96 174, 94 196 C92 224, 112 248, 144 254 C174 260, 180 290, 215 290 Z'
const EMBLEM_RIGHT =
  'M0 0 C35 0, 41 30, 71 36 C103 42, 123 66, 121 94 C119 116, 145 128, 145 145 C145 162, 119 174, 121 196 C123 224, 103 248, 71 254 C41 260, 35 290, 0 290 Z'

export function CoverGate({ isOpen, onOpen, onSkip }) {
  const doorTransition = {
    duration: 1.4,
    ease: [0.65, 0, 0.25, 1],
  }

  return (
    <div
      className={`fixed inset-y-0 left-1/2 z-50 flex w-full max-w-[430px] -translate-x-1/2 overflow-hidden ${
        isOpen ? 'pointer-events-none' : ''
      }`}
      aria-hidden={isOpen}
    >
      {/* Left Palace Door */}
      <motion.div
        initial={{ x: '0%' }}
        animate={{ x: isOpen ? '-102%' : '0%' }}
        transition={doorTransition}
        className="embossed-sage-surface relative h-full w-1/2 overflow-hidden border-r border-rosegold/70 shadow-[6px_0_24px_rgba(93,59,68,0.22)]"
        onClick={!isOpen ? onOpen : undefined}
      >
        <div className="paper-grain absolute inset-0 opacity-70" />
        <CoverHalfRelief side="left" />

        {/* Left half of center blush scalloped emblem */}
        <svg
          viewBox="0 0 215 290"
          className="pointer-events-none absolute right-0 top-1/2 h-[220px] w-[163px] -translate-y-1/2 overflow-visible drop-shadow-[-4px_8px_14px_rgba(74,84,64,0.28)]"
          fill="none"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="blushLeft" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FDF1F3" />
              <stop offset="55%" stopColor="#F5D7DD" />
              <stop offset="100%" stopColor="#EBC3CC" />
            </linearGradient>
          </defs>
          <path d={EMBLEM_LEFT} fill="url(#blushLeft)" stroke="#FFF6F7" strokeWidth="2" />
          <path
            d={EMBLEM_LEFT}
            transform="translate(14, 16) scale(0.935, 0.89)"
            fill="none"
            stroke="#D4A59A"
            strokeWidth="1.2"
          />
        </svg>

        {/* Pixel-perfect left half of "TAP TO OPEN" clipped cleanly at door seam */}
        <div
          className="pointer-events-none absolute top-1/2 left-0 w-[200%] -translate-y-1/2 text-center"
          style={{ clipPath: 'inset(0 50% 0 0)' }}
        >
          <span className="font-label text-[13px] font-medium tracking-[0.26em] text-mauve">
            TAP TO OPEN
          </span>
        </div>

        {/* Rose-gold vertical center seam strip (left edge) */}
        <div className="absolute inset-y-0 right-0 w-[2px] bg-gradient-to-b from-[#DFB8AC] via-[#F2D5C9] to-[#C89688]" />
        <div className="absolute inset-y-0 right-[6px] w-[1px] bg-rosegold/45" />
      </motion.div>

      {/* Right Palace Door */}
      <motion.div
        initial={{ x: '0%' }}
        animate={{ x: isOpen ? '102%' : '0%' }}
        transition={doorTransition}
        className="embossed-sage-surface relative h-full w-1/2 overflow-hidden border-l border-rosegold/70 shadow-[-6px_0_24px_rgba(93,59,68,0.22)]"
        onClick={!isOpen ? onOpen : undefined}
      >
        <div className="paper-grain absolute inset-0 opacity-70" />
        <CoverHalfRelief side="right" />

        {/* Right half of center blush scalloped emblem */}
        <svg
          viewBox="0 0 215 290"
          className="pointer-events-none absolute left-0 top-1/2 h-[220px] w-[163px] -translate-y-1/2 overflow-visible drop-shadow-[4px_8px_14px_rgba(74,84,64,0.28)]"
          fill="none"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="blushRight" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#F9DFE5" />
              <stop offset="55%" stopColor="#F3CFD7" />
              <stop offset="100%" stopColor="#E7BAC5" />
            </linearGradient>
          </defs>
          <path d={EMBLEM_RIGHT} fill="url(#blushRight)" stroke="#FFF6F7" strokeWidth="2" />
          <path
            d={EMBLEM_RIGHT}
            transform="translate(0, 16) scale(0.935, 0.89)"
            fill="none"
            stroke="#D4A59A"
            strokeWidth="1.2"
          />
        </svg>

        {/* Pixel-perfect right half of "TAP TO OPEN" clipped cleanly at door seam */}
        <div
          className="pointer-events-none absolute top-1/2 right-0 w-[200%] -translate-y-1/2 text-center"
          style={{ clipPath: 'inset(0 0 0 50%)' }}
        >
          <span className="font-label text-[13px] font-medium tracking-[0.26em] text-mauve">
            TAP TO OPEN
          </span>
        </div>

        {/* Rose-gold vertical center seam strip (right edge) */}
        <div className="absolute inset-y-0 left-0 w-[2px] bg-gradient-to-b from-[#DFB8AC] via-[#F2D5C9] to-[#C89688]" />
        <div className="absolute inset-y-0 left-[6px] w-[1px] bg-rosegold/45" />
      </motion.div>

      {/* Center clickable hit area with subtle breathing invitation cue */}
      {!isOpen && (
        <button
          type="button"
          onClick={onOpen}
          aria-label="Tap to open wedding invitation"
          className="absolute left-1/2 top-1/2 z-20 h-[210px] w-[230px] -translate-x-1/2 -translate-y-1/2 cursor-pointer rounded-full focus:outline-none"
        >
          <span className="sr-only">Tap to open</span>
        </button>
      )}

      {/* Subtle golden vertical sparkle pulse along center seam */}
      {!isOpen && (
        <motion.div
          animate={{ opacity: [0.3, 0.9, 0.3] }}
          transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
          className="pointer-events-none absolute inset-y-0 left-1/2 z-10 w-[1.5px] -translate-x-1/2 bg-gradient-to-b from-transparent via-[#FFF0CF] to-transparent"
        />
      )}

      {/* Bottom Frosted "SKIP INTRO" pill */}
      {!isOpen && (
        <motion.button
          type="button"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45, duration: 0.6 }}
          onClick={(e) => {
            e.stopPropagation()
            onSkip()
          }}
          className="frosted-pill absolute bottom-7 left-1/2 z-30 -translate-x-1/2 rounded-full px-5 py-2 font-label text-[10px] font-medium tracking-[0.22em] text-plum transition-transform hover:scale-105 active:scale-95"
        >
          SKIP INTRO
        </motion.button>
      )}
    </div>
  )
}
