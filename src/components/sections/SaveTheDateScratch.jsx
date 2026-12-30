import React, { useEffect, useRef, useState, useCallback } from 'react'
import { motion } from 'framer-motion'
import { CalendarPlus, Sparkles } from 'lucide-react'
import { WEDDING_DATA } from '../../data/weddingData'
import { downloadWeddingICS } from '../../utils/ics'
import { FiligreeDivider } from '../artwork/Ornamental'

const HEART_CLIP_PATH =
  'M 0.5 0.92 C 0.44 0.88, 0.06 0.62, 0.06 0.34 C 0.06 0.14, 0.22 0.05, 0.36 0.08 C 0.43 0.095, 0.48 0.15, 0.5 0.21 C 0.52 0.15, 0.57 0.095, 0.64 0.08 C 0.78 0.05, 0.94 0.14, 0.94 0.34 C 0.94 0.62, 0.56 0.88, 0.5 0.92 Z'

export function SaveTheDateScratch() {
  const canvasRef = useRef(null)
  const isDrawingRef = useRef(false)
  const lastPointRef = useRef(null)
  const [revealed, setRevealed] = useState(false)
  const [scratchPercent, setScratchPercent] = useState(0)
  const [calendarSaved, setCalendarSaved] = useState(false)

  // Paint shimmering muted sage-green foil with fine sparkles
  const paintFoil = useCallback(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    const width = canvas.width
    const height = canvas.height

    ctx.globalCompositeOperation = 'source-over'
    ctx.clearRect(0, 0, width, height)

    // Base metallic sage-green gradient
    const grad = ctx.createLinearGradient(0, 0, width, height)
    grad.addColorStop(0, '#96A98B')
    grad.addColorStop(0.32, '#869A7B')
    grad.addColorStop(0.55, '#A2B497')
    grad.addColorStop(0.82, '#7B8F70')
    grad.addColorStop(1, '#92A586')
    ctx.fillStyle = grad
    ctx.fillRect(0, 0, width, height)

    // Subtle sheen band
    const sheen = ctx.createLinearGradient(0, 0, width, 0)
    sheen.addColorStop(0, 'rgba(255,255,255,0)')
    sheen.addColorStop(0.45, 'rgba(255,252,240,0.22)')
    sheen.addColorStop(0.55, 'rgba(255,252,240,0.08)')
    sheen.addColorStop(1, 'rgba(255,255,255,0)')
    ctx.fillStyle = sheen
    ctx.fillRect(0, 0, width, height)

    // Glittering fine foil speckles (gold, pearl, sage dark)
    const speckleCount = 1350
    for (let i = 0; i < speckleCount; i++) {
      const x = Math.random() * width
      const y = Math.random() * height
      const r = Math.random() * 1.45 + 0.35
      const pick = Math.random()
      if (pick < 0.25) {
        ctx.fillStyle = `rgba(255, 250, 232, ${Math.random() * 0.72 + 0.18})`
      } else if (pick < 0.5) {
        ctx.fillStyle = `rgba(232, 206, 138, ${Math.random() * 0.65 + 0.15})`
      } else if (pick < 0.75) {
        ctx.fillStyle = `rgba(195, 210, 184, ${Math.random() * 0.55 + 0.15})`
      } else {
        ctx.fillStyle = `rgba(92, 108, 82, ${Math.random() * 0.35 + 0.12})`
      }
      ctx.beginPath()
      ctx.arc(x, y, r, 0, Math.PI * 2)
      ctx.fill()
    }

    // Subtle engraved shimmer stars
    for (let s = 0; s < 14; s++) {
      const sx = Math.random() * (width - 60) + 30
      const sy = Math.random() * (height - 60) + 30
      ctx.strokeStyle = 'rgba(255, 252, 235, 0.75)'
      ctx.lineWidth = 1.1
      ctx.beginPath()
      ctx.moveTo(sx - 4, sy)
      ctx.lineTo(sx + 4, sy)
      ctx.moveTo(sx, sy - 4)
      ctx.lineTo(sx, sy + 4)
      ctx.stroke()
    }
  }, [])

  useEffect(() => {
    paintFoil()
  }, [paintFoil])

  const getPointerPos = (e) => {
    const canvas = canvasRef.current
    if (!canvas) return null
    const rect = canvas.getBoundingClientRect()
    const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX
    const clientY = 'touches' in e ? e.touches[0].clientY : e.clientY
    const scaleX = canvas.width / rect.width
    const scaleY = canvas.height / rect.height
    return {
      x: (clientX - rect.left) * scaleX,
      y: (clientY - rect.top) * scaleY,
    }
  }

  const measureScratched = () => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    const data = ctx.getImageData(0, 0, canvas.width, canvas.height).data
    let transparent = 0
    let sampled = 0
    // Sample every 16th pixel for fast calculation
    for (let i = 3; i < data.length; i += 64) {
      sampled += 1
      if (data[i] < 120) transparent += 1
    }
    const pct = Math.round((transparent / sampled) * 100)
    setScratchPercent(pct)
    if (pct >= 42) {
      setRevealed(true)
    }
  }

  const scratchAt = (pos) => {
    const canvas = canvasRef.current
    if (!canvas || !pos) return
    const ctx = canvas.getContext('2d')
    ctx.globalCompositeOperation = 'destination-out'
    ctx.lineCap = 'round'
    ctx.lineJoin = 'round'
    ctx.lineWidth = 46

    if (lastPointRef.current) {
      ctx.beginPath()
      ctx.moveTo(lastPointRef.current.x, lastPointRef.current.y)
      ctx.lineTo(pos.x, pos.y)
      ctx.stroke()
    } else {
      ctx.beginPath()
      ctx.arc(pos.x, pos.y, 24, 0, Math.PI * 2)
      ctx.fill()
    }
    lastPointRef.current = pos
  }

  const handleStart = (e) => {
    if (revealed) return
    isDrawingRef.current = true
    lastPointRef.current = null
    scratchAt(getPointerPos(e))
  }

  const handleMove = (e) => {
    if (!isDrawingRef.current || revealed) return
    if ('touches' in e) {
      e.preventDefault()
    }
    scratchAt(getPointerPos(e))
  }

  const handleEnd = () => {
    if (!isDrawingRef.current) return
    isDrawingRef.current = false
    lastPointRef.current = null
    measureScratched()
  }

  const handleSaveCalendar = () => {
    downloadWeddingICS()
    setCalendarSaved(true)
    setTimeout(() => setCalendarSaved(false), 3000)
  }

  return (
    <section id="save-the-date" className="relative px-6 py-14 text-center">
      {/* Inline SVG clip definition for heart */}
      <svg width="0" height="0" className="absolute" aria-hidden="true">
        <defs>
          <clipPath id="scratchHeartClip" clipPathUnits="objectBoundingBox">
            <path d={HEART_CLIP_PATH} />
          </clipPath>
        </defs>
      </svg>

      <motion.div
        initial={{ opacity: 0, y: 26 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
      >
        <p className="font-label text-[10.5px] font-medium tracking-[0.26em] text-mauve">
          SAVE THE DATE
        </p>
        <h2 className="mt-1 font-script text-[52px] leading-tight text-plum">
          Scratch to Reveal
        </h2>

        {/* Layered Blush Framed Heart */}
        <div className="relative mx-auto mt-6 h-[272px] w-[290px] select-none">
          {/* Outer embossed pastel heart halo */}
          <svg
            viewBox="0 0 290 272"
            className="pointer-events-none absolute -inset-3 h-[calc(100%+24px)] w-[calc(100%+24px)] drop-shadow-[0_14px_26px_rgba(142,109,118,0.18)]"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M145 256 C128 244, 14 170, 14 92 C14 34, 62 8, 104 18 C124 23, 138 38, 145 56 C152 38, 166 23, 186 18 C228 8, 276 34, 276 92 C276 170, 162 244, 145 256 Z"
              fill="#F8E2E7"
              stroke="#E6C6C1"
              strokeWidth="1.5"
            />
          </svg>

          {/* Clipped Heart Inner Reveal + Canvas Scratch Layer */}
          <div
            className="relative h-full w-full overflow-hidden bg-gradient-to-b from-[#FFFDFD] via-[#FBF0F2] to-[#F6DFE4]"
            style={{ clipPath: 'url(#scratchHeartClip)' }}
          >
            {/* Revealed Date Content */}
            <div className="flex h-full w-full flex-col items-center justify-center pb-5 pt-4 text-center">
              <p className="font-label text-[10.5px] font-medium tracking-[0.26em] text-mauve">
                {WEDDING_DATA.weddingDate.dayName}
              </p>
              <p className="mt-0.5 font-serif text-[70px] font-semibold leading-[0.9] text-plum">
                {WEDDING_DATA.weddingDate.dayNum}
              </p>
              <p className="mt-1 font-script text-[36px] leading-none text-gold-warm">
                {WEDDING_DATA.weddingDate.month}
              </p>
              <p className="mt-2 font-label text-[12px] tracking-[0.26em] text-plum/80">
                {WEDDING_DATA.weddingDate.year}
              </p>
            </div>

            {/* Glittering Sage Foil Scratch Canvas */}
            <motion.canvas
              ref={canvasRef}
              width={290}
              height={272}
              animate={{ opacity: revealed ? 0 : 1 }}
              transition={{ duration: 0.75, ease: 'easeOut' }}
              onMouseDown={handleStart}
              onMouseMove={handleMove}
              onMouseUp={handleEnd}
              onMouseLeave={handleEnd}
              onTouchStart={handleStart}
              onTouchMove={handleMove}
              onTouchEnd={handleEnd}
              className={`absolute inset-0 h-full w-full touch-none ${
                revealed ? 'pointer-events-none' : 'cursor-pointer'
              }`}
              aria-label="Scratch this sage green heart to reveal the wedding date"
            />
          </div>

          {/* Rose-gold delicate inner heart contour overlay */}
          <svg
            viewBox="0 0 290 272"
            className="pointer-events-none absolute inset-0 h-full w-full"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M145 250 C128 239, 17 168, 17 92 C17 38, 64 14, 104 22 C125 26, 139 41, 145 57 C151 41, 165 26, 186 22 C226 14, 273 38, 273 92 C273 168, 162 239, 145 250 Z"
              stroke="#D4A59A"
              strokeWidth="1.5"
              opacity="0.85"
            />
          </svg>
        </div>

        {/* Dynamic hint caption */}
        <p className="mt-4 font-serif text-[16px] italic text-mauve">
          {revealed
            ? "We can't wait to celebrate with you"
            : scratchPercent > 5
              ? 'Keep scratching to reveal our special day…'
              : 'Scratch the heart to reveal our date'}
        </p>

        {/* Save the Date (.ics download) button */}
        <div className="mt-5 flex flex-col items-center gap-2">
          <button
            type="button"
            onClick={handleSaveCalendar}
            className="inline-flex items-center gap-2 rounded-full bg-sage px-7 py-2.5 font-label text-[10.5px] font-medium tracking-[0.2em] text-white shadow-pill transition-all hover:bg-sage-dark active:scale-95"
          >
            <CalendarPlus className="h-3.5 w-3.5" />
            {calendarSaved ? 'ADDED TO CALENDAR' : 'SAVE THE DATE'}
          </button>

          {!revealed && (
            <button
              type="button"
              onClick={() => setRevealed(true)}
              className="mt-1 inline-flex items-center gap-1 font-sans text-[10px] tracking-[0.14em] text-mauve/80 underline decoration-rosegold/60 underline-offset-4 transition-colors hover:text-plum"
            >
              <Sparkles className="h-3 w-3 text-gold" />
              Tap to reveal instantly
            </button>
          )}
        </div>

        <div className="mt-10">
          <FiligreeDivider color="#D4A59A" compact />
        </div>
      </motion.div>
    </section>
  )
}
