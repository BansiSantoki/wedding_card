import React from 'react'
import { motion } from 'framer-motion'
import { OrnateLanterns } from '../artwork/OrnateLanterns'
import { FiligreeDivider, JharokhaCard } from '../artwork/Ornamental'
import { WEDDING_DATA } from '../../data/weddingData'

export function BlessingsCard() {
  return (
    <section id="blessings" className="relative px-5 pb-16 pt-2">
      {/* 3 Hanging Golden Ornate Palace Lanterns */}
      <OrnateLanterns />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.85, ease: 'easeOut' }}
        className="-mt-4"
      >
        <JharokhaCard>
          <div className="px-6 pb-10 pt-14 text-center">
            {/* Devanagari Ganesha Invocation */}
            <p className="font-devanagari text-[20px] font-semibold tracking-wide text-gold-warm">
              {WEDDING_DATA.shloka.heading}
            </p>

            {/* Sanskrit Shloka */}
            <div className="mt-3 space-y-1 font-devanagari text-[13.5px] leading-relaxed text-gold-dark/90">
              {WEDDING_DATA.shloka.lines.map((line, i) => (
                <p key={i}>{line}</p>
              ))}
            </div>

            <div className="my-5">
              <FiligreeDivider color="#D4A59A" compact />
            </div>

            {/* Formal Invitation Copy */}
            <p className="mx-auto max-w-[280px] font-serif text-[16px] italic leading-relaxed text-mauve">
              With the blessings of Lord Ganesha, we request the honour of your
              presence at the wedding celebration of
            </p>

            {/* Groom */}
            <div className="mt-6">
              <h2 className="font-script text-[58px] leading-tight text-plum">
                {WEDDING_DATA.groom.firstName}
              </h2>
              <p className="mt-0.5 font-serif text-[14px] italic text-mauve">
                {WEDDING_DATA.groom.parents}
              </p>
            </div>

            <p className="my-1.5 font-script text-[32px] text-gold-warm">&amp;</p>

            {/* Bride */}
            <div>
              <h2 className="font-script text-[58px] leading-tight text-plum">
                {WEDDING_DATA.bride.firstName}
              </h2>
              <p className="mt-0.5 font-serif text-[14px] italic text-mauve">
                {WEDDING_DATA.bride.parents}
              </p>
            </div>

            <div className="my-6">
              <FiligreeDivider color="#C9A45C" />
            </div>

            {/* Date & Venue Block */}
            <p className="font-serif text-[19px] italic font-medium text-plum">
              {WEDDING_DATA.weddingDate.displayFull}
            </p>
            <p className="mt-1.5 font-label text-[10.5px] font-semibold tracking-[0.26em] text-gold-warm">
              {WEDDING_DATA.weddingDate.ceremonyLabel}
            </p>
            <p className="mt-1.5 font-serif text-[16.5px] italic text-mauve">
              {WEDDING_DATA.weddingDate.venue}
            </p>
          </div>
        </JharokhaCard>
      </motion.div>
    </section>
  )
}
