import React from 'react'
import { motion } from 'framer-motion'
import { Music2, VolumeX } from 'lucide-react'

export function MusicToggle({ isPlaying, onToggle, visible }) {
  if (!visible) return null

  return (
    <motion.button
      type="button"
      initial={{ opacity: 0, scale: 0.7 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.45 }}
      onClick={onToggle}
      aria-label={isPlaying ? 'Pause background music' : 'Play background music'}
      title={isPlaying ? 'Pause music' : 'Play music'}
      className="frosted-pill fixed bottom-5 right-5 z-40 flex h-11 w-11 items-center justify-center rounded-full bg-white/85 text-plum transition-transform hover:scale-105 active:scale-95 md:right-[max(1.25rem,calc(50%-215px+1.25rem))]"
    >
      {isPlaying ? (
        <span className="relative flex items-center justify-center">
          <motion.span
            animate={{ scale: [1, 1.45, 1], opacity: [0.45, 0, 0.45] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute h-7 w-7 rounded-full border border-rosegold"
          />
          <Music2 className="h-4 w-4 text-plum" strokeWidth={1.8} />
        </span>
      ) : (
        <VolumeX className="h-4 w-4 text-mauve" strokeWidth={1.8} />
      )}
    </motion.button>
  )
}
