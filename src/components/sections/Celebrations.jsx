import React from 'react'
import { motion } from 'framer-motion'
import { Calendar, Clock, MapPin, Shirt } from 'lucide-react'
import { WEDDING_DATA } from '../../data/weddingData'
import { EventIllustration } from '../artwork/EventIllustrations'
import { Butterfly, JharokhaCard } from '../artwork/Ornamental'

export function Celebrations() {
  return (
    <section id="celebrations" className="relative px-5 py-10">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.75 }}
        className="mb-10 text-center"
      >
        <p className="font-label text-[10.5px] font-medium tracking-[0.26em] text-mauve">
          JOIN US FOR
        </p>
        <h2 className="mt-1 font-script text-[56px] leading-tight text-plum">
          The Celebrations
        </h2>
      </motion.div>

      <div className="space-y-12">
        {WEDDING_DATA.celebrations.map((event, idx) => (
          <motion.div
            key={event.id}
            initial={{ opacity: 0, y: 34 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, delay: 0.06, ease: 'easeOut' }}
            className="relative"
          >
            {/* Floating Pastel Butterfly beside arch card */}
            <motion.div
              animate={{
                y: [-4, 6, -4],
                x: event.butterflySide === 'left' ? [-2, 4, -2] : [2, -4, 2],
                rotate: event.butterflySide === 'left' ? [-8, 4, -8] : [8, -4, 8],
              }}
              transition={{
                duration: 4.8 + idx * 0.4,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className={`pointer-events-none absolute top-14 z-20 ${
                event.butterflySide === 'left' ? '-left-2' : '-right-2'
              }`}
            >
              <Butterfly
                size={38}
                tint={idx % 2 === 0 ? 'blush' : 'peach'}
              />
            </motion.div>

            <JharokhaCard showCorners>
              <div className="px-6 pb-8 pt-10 text-center">
                {/* Pastel Watercolor Illustration */}
                <div className="mb-1 flex justify-center">
                  <EventIllustration id={event.id} />
                </div>

                {/* Script Title */}
                <h3 className="font-script text-[54px] leading-none text-plum">
                  {event.title}
                </h3>

                {event.subtitle && (
                  <p className="mt-1.5 font-label text-[10px] font-medium tracking-[0.26em] text-gold-warm">
                    {event.subtitle}
                  </p>
                )}

                {/* Thin Divider Line with Colored Event Dot */}
                <div className="mx-auto my-4 flex w-40 items-center gap-2.5">
                  <span className="h-[1px] flex-1 bg-rosegold/55" />
                  <span
                    className="h-2 w-2 rounded-full shadow-sm"
                    style={{ backgroundColor: event.accentDot }}
                  />
                  <span className="h-[1px] flex-1 bg-rosegold/55" />
                </div>

                {/* Structured Icon Rows */}
                <div className="space-y-4">
                  {/* Weekday & Date */}
                  <div>
                    <p className="font-label text-[9.5px] font-medium tracking-[0.24em] text-mauve">
                      {event.weekday}
                    </p>
                    <p className="mt-1 inline-flex items-center gap-1.5 font-label text-[11px] font-semibold tracking-[0.18em] text-plum">
                      <Calendar className="h-3.5 w-3.5 text-rosegold-dark" strokeWidth={1.6} />
                      {event.date}
                    </p>
                    <p className="mt-1.5 inline-flex w-full items-center justify-center gap-1.5 font-serif text-[16px] italic text-plum/85">
                      <Clock className="h-3.5 w-3.5 text-rosegold-dark" strokeWidth={1.6} />
                      {event.time}
                    </p>
                  </div>

                  {/* Venue */}
                  <div className="space-y-0.5">
                    <p className="inline-flex items-center gap-1.5 font-serif text-[16.5px] font-medium text-plum">
                      <MapPin className="h-3.5 w-3.5 text-rosegold-dark" strokeWidth={1.6} />
                      {event.venueLine1}
                    </p>
                    <p className="font-serif text-[15px] italic text-mauve">
                      {event.venueLine2}
                    </p>
                  </div>

                  {/* Dress Code */}
                  <div className="space-y-0.5 pt-0.5">
                    <p className="inline-flex items-center gap-1.5 font-label text-[9px] font-medium tracking-[0.22em] text-mauve">
                      <Shirt className="h-3.5 w-3.5 text-rosegold-dark" strokeWidth={1.6} />
                      DRESS CODE
                    </p>
                    <p className="font-serif text-[16px] italic text-plum/90">
                      {event.dressCode}
                    </p>
                  </div>
                </div>

                {/* Outlined Pill Button */}
                <a
                  href={event.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex items-center gap-2 rounded-full border border-rosegold/80 bg-white/65 px-6 py-2 font-label text-[9.5px] font-medium tracking-[0.22em] text-plum shadow-sm transition-all hover:border-sage hover:bg-sage hover:text-white active:scale-95"
                >
                  <MapPin className="h-3 w-3" strokeWidth={1.8} />
                  VIEW ON MAP
                </a>
              </div>
            </JharokhaCard>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
