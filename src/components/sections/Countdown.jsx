import React, { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { WEDDING_DATA } from '../../data/weddingData'
import { RoseCluster } from '../artwork/Ornamental'

function getTimeRemaining(targetIso) {
  const diff = new Date(targetIso).getTime() - Date.now()
  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0 }
  }
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  }
}

export function Countdown() {
  const [time, setTime] = useState(() => getTimeRemaining(WEDDING_DATA.weddingDate.iso))

  useEffect(() => {
    const id = window.setInterval(() => {
      setTime(getTimeRemaining(WEDDING_DATA.weddingDate.iso))
    }, 1000)
    return () => window.clearInterval(id)
  }, [])

  const units = [
    { label: 'DAYS', value: String(time.days).padStart(2, '0') },
    { label: 'HRS', value: String(time.hours).padStart(2, '0') },
    { label: 'MIN', value: String(time.minutes).padStart(2, '0') },
    { label: 'SEC', value: String(time.seconds).padStart(2, '0') },
  ]

  return (
    <section id="countdown" className="relative px-5 py-16 text-center">
      <motion.div
        initial={{ opacity: 0, y: 26 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.8 }}
      >
        <p className="font-label text-[10.5px] font-medium tracking-[0.26em] text-mauve">
          COUNTING DOWN TO
        </p>
        <h2 className="mt-1 font-script text-[56px] leading-tight text-plum">
          Our Forever
        </h2>

        {/* Blush Rose Floral Cluster resting atop the unified scalloped countdown frame */}
        <div className="relative z-10 mt-4 -mb-6">
          <RoseCluster className="w-[300px]" />
        </div>

        {/* Unified Scalloped Blush Countdown Tray matching reference video */}
        <div className="relative z-0 mx-auto max-w-[366px] rounded-[26px] border border-rosegold/75 bg-gradient-to-b from-[#FCEEF1]/92 via-[#F8DFE5]/88 to-[#F5D3DC]/90 p-2.5 pt-7 shadow-arch backdrop-blur-sm">
          <div className="grid grid-cols-4 gap-2">
            {units.map((unit) => (
              <div
                key={unit.label}
                className="rounded-b-[16px] rounded-t-[44px] border border-rosegold/75 bg-gradient-to-b from-white/90 via-[#FFF8F9]/85 to-[#F9E3E8]/85 px-1 pb-3.5 pt-5 shadow-[inset_0_1px_4px_rgba(255,255,255,0.9),0_4px_12px_-6px_rgba(93,59,68,0.18)]"
              >
                <p className="font-serif text-[32px] font-semibold leading-none tabular-nums text-plum">
                  {unit.value}
                </p>
                <span className="mx-auto my-2 block h-[1px] w-7 bg-rosegold/55" />
                <p className="font-label text-[8.5px] font-medium tracking-[0.2em] text-mauve">
                  {unit.label}
                </p>
              </div>
            ))}
          </div>
        </div>

        <p className="mt-5 font-serif text-[17px] italic tracking-wide text-mauve">
          until we say &ldquo;I do&rdquo;
        </p>
      </motion.div>
    </section>
  )
}
