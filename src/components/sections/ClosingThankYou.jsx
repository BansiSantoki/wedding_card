import React, { useState, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { WEDDING_DATA } from '../../data/weddingData'
import { ClosingPathwayScene } from '../artwork/ClosingPathwayScene'
import { Butterfly, FiligreeDivider } from '../artwork/Ornamental'

export function ClosingThankYou() {
  const [launchedButterflies, setLaunchedButterflies] = useState([])
  const [quoteIdx, setQuoteIdx] = useState(-1)

  const handleSendBlessing = useCallback(() => {
    const batchId = Date.now()
    const newFlock = Array.from({ length: 7 }).map((_, i) => ({
      id: `${batchId}-${i}`,
      startX: 15 + Math.random() * 70,
      driftX: (Math.random() - 0.5) * 140,
      size: 24 + Math.random() * 18,
      duration: 2.8 + Math.random() * 1.4,
      delay: i * 0.12,
      tint: i % 3 === 0 ? 'blush' : i % 3 === 1 ? 'gold' : 'peach',
    }))

    setLaunchedButterflies((prev) => [...prev, ...newFlock])
    setQuoteIdx((prev) => (prev + 1) % WEDDING_DATA.blessingQuotes.length)

    window.setTimeout(() => {
      setLaunchedButterflies((prev) => prev.filter((b) => !b.id.startsWith(`${batchId}-`)))
    }, 4800)
  }, [])

  return (
    <section id="thank-you" className="relative overflow-hidden pt-12 text-center">
      {/* Top Gratitude Message */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.8 }}
        className="relative z-10 px-8"
      >
        <p className="font-label text-[10px] font-medium tracking-[0.26em] text-mauve">
          WITH LOVE &amp; GRATITUDE
        </p>
        <h2 className="mt-1 font-script text-[62px] leading-tight text-plum">
          Thank You
        </h2>
        <p className="mx-auto mt-2 max-w-[285px] font-serif text-[16.5px] italic leading-relaxed text-mauve">
          for your love and blessings. Our celebration will not be complete without you.
        </p>

        <div className="my-4">
          <FiligreeDivider color="#D4A59A" compact />
        </div>

        <p className="font-serif text-[15px] italic text-mauve">With love,</p>
        <p className="mt-0.5 font-script text-[42px] leading-tight text-plum">
          {WEDDING_DATA.coupleLabel}
        </p>
        <p className="mt-0.5 font-serif text-[15px] italic text-mauve">
          &amp; {WEDDING_DATA.familiesLabel}
        </p>
      </motion.div>

      {/* Illustrated Rose-Petal Marble Pathway Leading to Palace Fountain */}
      <div className="relative -mt-4">
        <ClosingPathwayScene />

        {/* Ambient gentle butterflies perched softly near roses */}
        <motion.div
          animate={{ y: [-4, 5, -4], x: [-3, 3, -3] }}
          transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
          className="pointer-events-none absolute left-10 top-[54%] z-10"
        >
          <Butterfly size={28} tint="blush" />
        </motion.div>
        <motion.div
          animate={{ y: [5, -5, 5], x: [3, -3, 3] }}
          transition={{ duration: 6.2, repeat: Infinity, ease: 'easeInOut' }}
          className="pointer-events-none absolute right-10 top-[46%] z-10"
        >
          <Butterfly size={26} tint="gold" />
        </motion.div>

        {/* Bottom Interactive Blessing Overlay */}
        <div className="absolute inset-x-0 bottom-6 z-20 flex flex-col items-center px-6">
          <p className="font-label text-[9.5px] font-medium tracking-[0.26em] text-plum/80 drop-shadow-[0_1px_6px_rgba(255,255,255,0.9)]">
            LEAVE US A BLESSING
          </p>

          <button
            type="button"
            onClick={handleSendBlessing}
            className="frosted-pill mt-2.5 inline-flex items-center gap-2 rounded-full bg-white/85 px-6 py-2.5 font-label text-[10px] font-medium tracking-[0.22em] text-plum transition-all hover:scale-105 hover:border-gold active:scale-95"
          >
            <Butterfly size={20} tint="blush" />
            SEND A BLESSING
          </button>

          <p className="mt-2 font-serif text-[14.5px] italic text-plum/80 drop-shadow-[0_1px_4px_rgba(255,255,255,0.9)]">
            A butterfly will carry it up to us.
          </p>

          <AnimatePresence mode="wait">
            {quoteIdx >= 0 && (
              <motion.p
                key={quoteIdx}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.45 }}
                className="mt-2.5 max-w-[290px] rounded-full bg-white/75 px-4 py-1.5 font-serif text-[14.5px] italic text-plum shadow-sm backdrop-blur-sm"
              >
                {WEDDING_DATA.blessingQuotes[quoteIdx]}
              </motion.p>
            )}
          </AnimatePresence>

          <p className="mt-5 font-serif text-[14px] tracking-wide text-plum/80">
            {WEDDING_DATA.weddingDate.displayFooter}
          </p>
        </div>
      </div>

      {/* Launched Floating Butterflies Animation Layer */}
      <div className="pointer-events-none fixed inset-y-0 left-1/2 z-40 w-full max-w-[430px] -translate-x-1/2 overflow-hidden">
        {launchedButterflies.map((b) => (
          <motion.div
            key={b.id}
            initial={{ bottom: '12%', left: `${b.startX}%`, opacity: 0, scale: 0.55 }}
            animate={{
              bottom: '108%',
              left: `calc(${b.startX}% + ${b.driftX}px)`,
              opacity: [0, 1, 1, 0],
              scale: [0.55, 1.05, 0.9, 0.75],
            }}
            transition={{ duration: b.duration, delay: b.delay, ease: 'easeOut' }}
            className="absolute"
          >
            <Butterfly size={b.size} tint={b.tint} />
          </motion.div>
        ))}
      </div>
    </section>
  )
}
