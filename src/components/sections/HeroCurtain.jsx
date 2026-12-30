import React from 'react'
import { motion } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import { PalaceGardenScene } from '../artwork/PalaceGardenScene'
import { FiligreeDivider } from '../artwork/Ornamental'
import { WEDDING_DATA } from '../../data/weddingData'

export function HeroCurtain({ curtainOpen, showTypography, onScrollDown, onSkip, introFinished }) {
  const curtainEase = [0.68, 0, 0.2, 1]

  return (
    <section
      id="hero"
      className="relative flex h-[100dvh] min-h-[700px] max-h-[900px] w-full flex-col overflow-hidden bg-[#FBEAEF]"
    >
      {/* Dreamy Pastel Palace Balcony Garden Scene */}
      <div className="absolute inset-0">
        <PalaceGardenScene />
      </div>

      {/* Staggered Hero Typography Over Sky Gradient */}
      <div className="relative z-10 flex flex-1 flex-col items-center justify-center px-6 pb-36 pt-16 text-center">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={showTypography ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
          transition={{ duration: 0.85, delay: 0.1, ease: 'easeOut' }}
          className="font-serif text-[19px] italic tracking-wide text-mauve"
        >
          Together with their families
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.96 }}
          animate={showTypography ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 20, scale: 0.96 }}
          transition={{ duration: 1.0, delay: 0.35, ease: 'easeOut' }}
          className="mt-3 flex flex-col items-center leading-none"
        >
          <h1 className="font-script text-[70px] leading-[0.95] text-plum drop-shadow-[0_2px_10px_rgba(255,255,255,0.85)]">
            {WEDDING_DATA.groom.firstName}
          </h1>
          <span className="my-0.5 font-script text-[38px] leading-none text-gold-warm">&amp;</span>
          <h1 className="font-script text-[70px] leading-[0.95] text-plum drop-shadow-[0_2px_10px_rgba(255,255,255,0.85)]">
            {WEDDING_DATA.bride.firstName}
          </h1>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scaleX: 0.6 }}
          animate={showTypography ? { opacity: 1, scaleX: 1 } : { opacity: 0, scaleX: 0.6 }}
          transition={{ duration: 0.75, delay: 0.65, ease: 'easeOut' }}
          className="my-4"
        >
          <FiligreeDivider color="#C9A45C" compact />
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={showTypography ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
          transition={{ duration: 0.75, delay: 0.85, ease: 'easeOut' }}
          className="font-label text-[11px] font-medium tracking-[0.28em] text-plum/85"
        >
          ARE GETTING MARRIED
        </motion.p>
      </div>

      {/* Bottom Frosted Pill: SKIP INTRO during curtain sweep, SCROLL once settled */}
      <div className="pointer-events-none absolute inset-x-0 bottom-7 z-30 flex justify-center">
        {!introFinished ? (
          <button
            type="button"
            onClick={onSkip}
            className="frosted-pill pointer-events-auto rounded-full px-5 py-2 font-label text-[10px] font-medium tracking-[0.22em] text-plum transition-transform hover:scale-105 active:scale-95"
          >
            SKIP INTRO
          </button>
        ) : (
          <motion.button
            type="button"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: [0, -4, 0] }}
            transition={{
              opacity: { duration: 0.6 },
              y: { duration: 2.2, repeat: Infinity, ease: 'easeInOut' },
            }}
            onClick={onScrollDown}
            className="frosted-pill pointer-events-auto flex items-center gap-1.5 rounded-full px-5 py-2 font-label text-[10px] font-medium tracking-[0.22em] text-plum transition-transform hover:scale-105 active:scale-95"
          >
            SCROLL
            <ChevronDown className="h-3 w-3 text-rosegold-dark" />
          </motion.button>
        )}
      </div>

      {/* Left Draped Blush Silk Curtain */}
      <motion.div
        initial={{ x: '0%', skewX: 0 }}
        animate={
          curtainOpen
            ? { x: '-62%', scaleX: 0.64, skewX: -9 }
            : { x: '0%', scaleX: 1, skewX: 0 }
        }
        transition={{ duration: 1.9, ease: curtainEase }}
        style={{ transformOrigin: 'top left' }}
        className="silk-curtain-left pointer-events-none absolute inset-y-0 left-0 z-20 w-[53%] rounded-br-[90px]"
      >
        {/* Subtle gold braided inner trim & tassel tieback */}
        <div className="absolute inset-y-0 right-0 w-[3px] bg-gradient-to-b from-[#DFB78D] via-[#F2D9B3] to-[#C89C68]" />
        <div className="absolute right-1 top-[44%] flex items-center">
          <div className="h-[3px] w-16 rounded-full bg-gradient-to-l from-[#E8C587] to-[#B78946]" />
          <div className="-ml-1 flex flex-col items-center">
            <div className="h-3.5 w-3.5 rounded-full bg-gradient-to-b from-[#F4DC9F] to-[#B98B44]" />
            <div className="h-9 w-4 rounded-b-full bg-gradient-to-b from-[#E5C17A] via-[#CFA052] to-[#A67834]" />
          </div>
        </div>
      </motion.div>

      {/* Right Draped Blush Silk Curtain */}
      <motion.div
        initial={{ x: '0%', skewX: 0 }}
        animate={
          curtainOpen
            ? { x: '62%', scaleX: 0.64, skewX: 9 }
            : { x: '0%', scaleX: 1, skewX: 0 }
        }
        transition={{ duration: 1.9, ease: curtainEase }}
        style={{ transformOrigin: 'top right' }}
        className="silk-curtain-right pointer-events-none absolute inset-y-0 right-0 z-20 w-[53%] rounded-bl-[90px]"
      >
        {/* Subtle gold braided inner trim & tassel tieback */}
        <div className="absolute inset-y-0 left-0 w-[3px] bg-gradient-to-b from-[#DFB78D] via-[#F2D9B3] to-[#C89C68]" />
        <div className="absolute left-1 top-[44%] flex items-center">
          <div className="-mr-1 flex flex-col items-center">
            <div className="h-3.5 w-3.5 rounded-full bg-gradient-to-b from-[#F4DC9F] to-[#B98B44]" />
            <div className="h-9 w-4 rounded-b-full bg-gradient-to-b from-[#E5C17A] via-[#CFA052] to-[#A67834]" />
          </div>
          <div className="h-[3px] w-16 rounded-full bg-gradient-to-r from-[#E8C587] to-[#B78946]" />
        </div>
      </motion.div>

      {/* Top Scalloped Satin Valance / Pelmet */}
      <div className="pointer-events-none absolute inset-x-0 top-0 z-20">
        <svg viewBox="0 0 430 72" className="block w-full drop-shadow-[0_6px_12px_rgba(93,59,68,0.18)]" fill="none" aria-hidden="true">
          <defs>
            <linearGradient id="valanceGrad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#EAC1CA" />
              <stop offset="48%" stopColor="#F8DEE4" />
              <stop offset="100%" stopColor="#DDAAB6" />
            </linearGradient>
          </defs>
          <path
            d="M0 0 H430 V24 Q388 64 344 26 Q298 68 258 26 Q215 72 172 26 Q132 68 86 26 Q42 64 0 24 Z"
            fill="url(#valanceGrad)"
          />
          <path
            d="M0 24 Q42 64 86 26 Q132 68 172 26 Q215 72 258 26 Q298 68 344 26 Q388 64 430 24"
            stroke="#D9AC75"
            strokeWidth="2"
            strokeDasharray="4 2"
            fill="none"
          />
        </svg>
      </div>
    </section>
  )
}
