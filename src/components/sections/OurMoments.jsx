import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { WEDDING_DATA } from '../../data/weddingData'
import { AntiqueGoldFrame, FiligreeDivider } from '../artwork/Ornamental'
import { CouplePortrait } from '../artwork/CoupleIllustration'

export function OurMoments() {
  const moments = WEDDING_DATA.moments
  const [activeIndex, setActiveIndex] = useState(0)
  const active = moments[activeIndex]

  const goPrev = () => {
    setActiveIndex((prev) => (prev - 1 + moments.length) % moments.length)
  }

  const goNext = () => {
    setActiveIndex((prev) => (prev + 1) % moments.length)
  }

  return (
    <section id="moments" className="relative px-5 py-14 text-center">
      <motion.div
        initial={{ opacity: 0, y: 26 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.8 }}
      >
        <p className="font-label text-[10.5px] font-medium tracking-[0.26em] text-mauve">
          CAPTURED WITH LOVE
        </p>
        <h2 className="mt-1 font-script text-[56px] leading-tight text-plum">
          Our Moments
        </h2>

        {/* Ornate Scalloped Antique Gold Frame Carousel */}
        <div className="relative mt-6 flex items-center justify-center">
          {/* Left Arrow */}
          <button
            type="button"
            onClick={goPrev}
            aria-label="Previous photo"
            className="frosted-pill absolute left-0 z-20 flex h-9 w-9 items-center justify-center rounded-full text-plum transition-transform hover:scale-105 active:scale-95"
          >
            <ChevronLeft className="h-4 w-4" strokeWidth={1.8} />
          </button>

          <AntiqueGoldFrame>
            <AnimatePresence mode="wait">
              <motion.div
                key={active.id}
                initial={{ opacity: 0, scale: 1.04 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.45, ease: 'easeOut' }}
                className="h-full w-full"
              >
                <CouplePortrait moment={active} />
              </motion.div>
            </AnimatePresence>
          </AntiqueGoldFrame>

          {/* Right Arrow */}
          <button
            type="button"
            onClick={goNext}
            aria-label="Next photo"
            className="absolute right-0 z-20 flex h-9 w-9 items-center justify-center rounded-full border border-sage/30 bg-sage text-white shadow-pill transition-transform hover:scale-105 hover:bg-sage-dark active:scale-95"
          >
            <ChevronRight className="h-4 w-4" strokeWidth={1.8} />
          </button>
        </div>

        {/* Caption & Pagination Dots */}
        <AnimatePresence mode="wait">
          <motion.p
            key={active.caption}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.35 }}
            className="mt-5 font-serif text-[18px] italic text-plum"
          >
            {active.caption}
          </motion.p>
        </AnimatePresence>

        <div className="mt-3 flex items-center justify-center gap-2">
          {moments.map((m, idx) => (
            <button
              key={m.id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              aria-label={`View moment ${idx + 1}: ${m.caption}`}
              className={`h-2 rounded-full transition-all ${
                idx === activeIndex
                  ? 'w-6 bg-gold'
                  : 'w-2 bg-rosegold/45 hover:bg-rosegold'
              }`}
            />
          ))}
        </div>

        {/* "Our little world" 4 Arched Thumbnail Strip */}
        <div className="mt-7">
          <p className="font-serif text-[15px] italic text-mauve">
            Our little world
          </p>
          <div className="mx-auto mt-3.5 grid max-w-[332px] grid-cols-4 gap-3">
            {moments.map((m, idx) => {
              const isSelected = idx === activeIndex
              return (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className={`group relative overflow-hidden rounded-b-[10px] rounded-t-[42px] border-2 transition-all duration-300 ${
                    isSelected
                      ? 'scale-105 border-gold shadow-gold'
                      : 'border-rosegold/50 opacity-75 hover:opacity-100'
                  }`}
                  style={{ aspectRatio: '3 / 4' }}
                >
                  <CouplePortrait moment={m} />
                </button>
              )
            })}
          </div>
        </div>

        <div className="mt-10">
          <FiligreeDivider color="#C9A45C" compact />
        </div>
      </motion.div>
    </section>
  )
}
