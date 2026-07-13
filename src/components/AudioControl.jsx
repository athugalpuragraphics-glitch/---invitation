import React from 'react'
import { motion } from 'framer-motion'
import { FaVolumeUp, FaVolumeMute } from 'react-icons/fa'

export default function AudioControl({ isMuted, onToggleMute, show }) {
  if (!show) return null

  return (
    <motion.button
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      exit={{ scale: 0, opacity: 0 }}
      transition={{ duration: 0.5, delay: 0.5 }}
      onClick={onToggleMute}
      className="fixed bottom-6 right-6 z-45 w-12 h-12 rounded-full bg-[#120e0b]/90 border border-temple-gold/40 flex items-center justify-center text-temple-gold hover:text-temple-goldLight hover:border-temple-gold shadow-lg shadow-black/50 cursor-pointer backdrop-blur-sm transition-all focus:outline-none"
      aria-label={isMuted ? 'Unmute music' : 'Mute music'}
    >
      <motion.div
        key={isMuted ? 'muted' : 'playing'}
        initial={{ rotate: -30, opacity: 0 }}
        animate={{ rotate: 0, opacity: 1 }}
        transition={{ duration: 0.3 }}
      >
        {isMuted ? (
          <FaVolumeMute className="text-xl" />
        ) : (
          <div className="relative">
            <FaVolumeUp className="text-xl" />
            {/* Subtle active sound waves */}
            <span className="absolute -top-1 -right-1 flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-temple-goldLight opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-temple-gold"></span>
            </span>
          </div>
        )}
      </motion.div>
    </motion.button>
  )
}
