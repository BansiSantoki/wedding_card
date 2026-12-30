import React, { useState, useCallback, useEffect } from 'react'
import { CoverGate } from './components/sections/CoverGate'
import { HeroCurtain } from './components/sections/HeroCurtain'
import { BlessingsCard } from './components/sections/BlessingsCard'
import { SaveTheDateScratch } from './components/sections/SaveTheDateScratch'
import { Celebrations } from './components/sections/Celebrations'
import { Countdown } from './components/sections/Countdown'
import { OurMoments } from './components/sections/OurMoments'
import { RsvpCard } from './components/sections/RsvpCard'
import { ClosingThankYou } from './components/sections/ClosingThankYou'
import { MusicToggle } from './components/MusicToggle'
import { BlushBackdropEmbossed } from './components/artwork/BotanicalRelief'
import { weddingAudio } from './utils/audio'

export default function App() {
  const [doorOpen, setDoorOpen] = useState(false)
  const [doorUnmounted, setDoorUnmounted] = useState(false)
  const [curtainOpen, setCurtainOpen] = useState(false)
  const [showHeroText, setShowHeroText] = useState(false)
  const [introFinished, setIntroFinished] = useState(false)
  const [isPlaying, setIsPlaying] = useState(false)

  // Lock page scroll during intro gate & curtain opening sequence
  useEffect(() => {
    if (!introFinished) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [introFinished])

  const handleOpenInvitation = useCallback(() => {
    if (doorOpen) return
    setDoorOpen(true)

    // Gently start romantic Web Audio chime music on user interaction
    weddingAudio.play().then((ok) => {
      if (ok) setIsPlaying(true)
    }).catch(() => {})

    // After doors glide halfway apart, sweep silk curtains open
    window.setTimeout(() => {
      setCurtainOpen(true)
    }, 950)

    // Unmount cover doors after animation finishes
    window.setTimeout(() => {
      setDoorUnmounted(true)
    }, 1550)

    // Fade in staggered hero typography over the garden sky
    window.setTimeout(() => {
      setShowHeroText(true)
    }, 2050)

    // Unlock scroll and show floating SCROLL pill
    window.setTimeout(() => {
      setIntroFinished(true)
    }, 2800)
  }, [doorOpen])

  const handleSkipIntro = useCallback(() => {
    setDoorOpen(true)
    setDoorUnmounted(true)
    setCurtainOpen(true)
    setShowHeroText(true)
    setIntroFinished(true)
  }, [])

  const handleToggleMusic = useCallback(async () => {
    const playing = await weddingAudio.toggle()
    setIsPlaying(playing)
  }, [])

  const handleScrollToBlessings = useCallback(() => {
    const el = document.getElementById('blessings')
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' })
    }
  }, [])

  return (
    <div className="desktop-stage-bg min-h-screen w-full md:flex md:justify-center">
      {/* Centered Mobile-First Frame (430px max on desktop, full viewport on mobile) */}
      <main className="embossed-blush-surface relative min-h-screen w-full max-w-[430px] overflow-x-clip shadow-frame">
        {/* Subtle Global Paper Grain Texture */}
        <div className="paper-grain pointer-events-none fixed inset-y-0 left-1/2 z-30 w-full max-w-[430px] -translate-x-1/2 opacity-60" />

        {/* 1. Interactive 3D Embossed Cover Gate (Landing Overlay) */}
        {!doorUnmounted && (
          <CoverGate
            isOpen={doorOpen}
            onOpen={handleOpenInvitation}
            onSkip={handleSkipIntro}
          />
        )}

        {/* 2. Draped Silk Curtain Reveal & Palace Garden Hero Scene */}
        <HeroCurtain
          curtainOpen={curtainOpen}
          showTypography={showHeroText}
          onScrollDown={handleScrollToBlessings}
          onSkip={handleSkipIntro}
          introFinished={introFinished}
        />

        {/* Scrollable Editorial Body Sections with Embossed Blush Floral Texture */}
        <div className="relative">
          <BlushBackdropEmbossed />

          <div className="relative z-10">
            {/* 3. Blessings & Formal Invitation Arch Card */}
            <BlessingsCard />

            {/* 4. Interactive Scratch-to-Reveal "Save the Date" */}
            <SaveTheDateScratch />

            {/* 5. The Celebrations (Event Cards Stack) */}
            <Celebrations />

            {/* 6. Live Countdown Timer */}
            <Countdown />

            {/* 7. Our Moments (Photo Gallery Carousel) */}
            <OurMoments />

            {/* 8. RSVP Card & Interactive Form */}
            <RsvpCard />

            {/* 9. Closing Thank You & Send a Blessing */}
            <ClosingThankYou />
          </div>
        </div>
      </main>

      {/* Persistent Floating Circular Music Toggle (bottom-right) */}
      <MusicToggle
        isPlaying={isPlaying}
        onToggle={handleToggleMusic}
        visible={curtainOpen}
      />
    </div>
  )
}
