import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

// SVG Dharma Chakra with detailed royal golden accents
const DharmaChakra = () => (
  <svg
    width="120"
    height="120"
    viewBox="0 0 100 100"
    className="text-temple-gold fill-current filter drop-shadow-[0_0_15px_rgba(197,160,89,0.5)]"
  >
    {/* Outer Rim */}
    <circle cx="50" cy="50" r="40" stroke="currentColor" strokeWidth="2.5" fill="none" />
    <circle cx="50" cy="50" r="37" stroke="currentColor" strokeWidth="1" fill="none" opacity="0.7" />
    {/* Inner Hub */}
    <circle cx="50" cy="50" r="10" stroke="currentColor" strokeWidth="2" fill="none" />
    <circle cx="50" cy="50" r="4" fill="currentColor" />
    {/* 24 Spokes representing Dhamma */}
    {[...Array(24)].map((_, i) => {
      const angle = (i * 360) / 24
      return (
        <line
          key={i}
          x1="50"
          y1="50"
          x2={50 + 37 * Math.sin((angle * Math.PI) / 180)}
          y2={50 - 37 * Math.cos((angle * Math.PI) / 180)}
          stroke="currentColor"
          strokeWidth="1.5"
        />
      )
    })}
    {/* Decorative outer knobs/points */}
    {[...Array(8)].map((_, i) => {
      const angle = (i * 360) / 8
      const x = 50 + 41 * Math.sin((angle * Math.PI) / 180)
      const y = 50 - 41 * Math.cos((angle * Math.PI) / 180)
      return <circle key={i} cx={x} cy={y} r="1.8" fill="currentColor" />
    })}
  </svg>
)

// SVG Sandakada Pahana (Moonstone) decorative motif
const MoonstoneSVG = () => (
  <svg
    viewBox="0 0 200 100"
    className="w-full max-w-[400px] text-temple-gold/30 fill-none stroke-current"
  >
    {/* Concentric semi-circles representing ancient carvings */}
    <path d="M 10 100 A 90 90 0 0 1 190 100" strokeWidth="2" />
    <path d="M 25 100 A 75 75 0 0 1 175 100" strokeWidth="1" strokeDasharray="3 3" />
    <path d="M 40 100 A 60 60 0 0 1 160 100" strokeWidth="1.5" />
    <path d="M 55 100 A 45 45 0 0 1 145 100" strokeWidth="1" />
    {/* Central Lotus carving half */}
    <path d="M 80 100 A 20 20 0 0 1 120 100" strokeWidth="2" fill="currentColor" opacity="0.1" />
    <line x1="10" y1="100" x2="190" y2="100" strokeWidth="2.5" />
  </svg>
)

// SVG Muragala (Guard Stone) simple authentic shape
const GuardStoneSVG = ({ isLeft }) => (
  <svg
    viewBox="0 0 60 140"
    className={`w-16 md:w-24 text-temple-stone/40 fill-none stroke-current ${
      isLeft ? 'scale-x-100' : '-scale-x-100'
    }`}
  >
    {/* Arched top stone slab */}
    <path d="M 10 130 L 10 50 A 20 20 0 0 1 50 50 L 50 130 Z" strokeWidth="2" fill="rgba(28,21,16,0.5)" />
    {/* Carving outline mimicking Nagaraja guard stone */}
    <path d="M 20 130 L 20 60 A 10 10 0 0 1 40 60 L 40 130" strokeWidth="1" strokeDasharray="2 2" />
    {/* Base step */}
    <rect x="5" y="130" width="50" height="8" rx="2" strokeWidth="1.5" fill="currentColor" opacity="0.1" />
  </svg>
)

export default function TempleOpening({ onOpened, onPlayMusic }) {
  const [isLoading, setIsLoading] = useState(true)
  const [isOpening, setIsOpening] = useState(false)
  const [dustParticles, setDustParticles] = useState([])

  // Simulate loading screen
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false)
    }, 2800)
    return () => clearTimeout(timer)
  }, [])

  // Generate dust particles for premium atmospheric feel
  useEffect(() => {
    if (!isLoading) {
      const particles = Array.from({ length: 25 }).map((_, i) => ({
        id: i,
        x: Math.random() * 100,
        y: Math.random() * 100,
        size: Math.random() * 3 + 1,
        duration: Math.random() * 10 + 10,
        delay: Math.random() * -20,
      }))
      setDustParticles(particles)
    }
  }, [isLoading])

  const handleOpen = () => {
    if (isOpening) return
    setIsOpening(true)
    onPlayMusic() // Trigger music playback early to match the door action
    
    // Complete door opening experience after 3.2 seconds
    setTimeout(() => {
      onOpened()
    }, 3200)
  }

  return (
    <div className="fixed inset-0 w-full h-full z-50 overflow-hidden bg-temple-dark select-none">
      <AnimatePresence mode="wait">
        {isLoading ? (
          /* 1. LOADING SCREEN */
          <motion.div
            key="loader"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8 }}
            className="absolute inset-0 w-full h-full flex items-center justify-center bg-black"
          >
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 15, ease: 'linear' }}
            >
              <DharmaChakra />
            </motion.div>
          </motion.div>
        ) : (
          /* 2. ANCIENT TEMPLE ENTRANCE */
          <motion.div
            key="entrance"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.5 }}
            className="absolute inset-0 w-full h-full flex items-center justify-center bg-[#0d0907]"
          >
            {/* Camera Zoom/Forward movement wrapper */}
            <motion.div
              animate={isOpening ? { scale: 1.18, filter: 'brightness(1.5)' } : {}}
              transition={{ duration: 3.2, ease: [0.25, 1, 0.5, 1] }}
              className="relative w-full h-full flex items-center justify-center"
            >
              {/* Volumetric Light Glow leaking from center */}
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <motion.div
                  animate={
                    isOpening
                      ? { scale: 8, opacity: [0.15, 0.8, 0.4] }
                      : { scale: 1, opacity: [0.1, 0.15, 0.1] }
                  }
                  transition={{ duration: 3.2, ease: 'easeInOut' }}
                  className="w-48 h-48 rounded-full bg-gradient-radial from-[#c5a059] to-transparent filter blur-3xl opacity-15"
                />
              </div>

              {/* Floating Dust Particles */}
              <div className="absolute inset-0 pointer-events-none overflow-hidden">
                {dustParticles.map((p) => (
                  <motion.div
                    key={p.id}
                    className="absolute rounded-full bg-temple-gold/40"
                    style={{
                      left: `${p.x}%`,
                      top: `${p.y}%`,
                      width: p.size,
                      height: p.size,
                    }}
                    animate={{
                      y: ['0px', '-120px'],
                      x: ['0px', '40px'],
                      opacity: [0, 0.8, 0],
                    }}
                    transition={{
                      duration: p.duration,
                      repeat: Infinity,
                      delay: p.delay,
                      ease: 'easeInOut',
                    }}
                  />
                ))}
              </div>

              {/* Ambient Mist */}
              <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-temple-dark/90 via-transparent to-temple-dark/40 z-10" />
              <div className="absolute bottom-0 left-0 w-full h-1/2 pointer-events-none bg-gradient-radial from-[#2c1e15]/20 to-transparent filter blur-2xl animate-mist z-10" />

              {/* Massive Stone Doorway Frame & Pillars */}
              <div className="relative w-full max-w-[600px] h-[80vh] flex items-center justify-center px-4">
                {/* Ancient Pillars (Left and Right borders) */}
                <div className="absolute left-0 top-0 bottom-0 w-8 md:w-12 bg-gradient-to-r from-[#1c1410] via-[#2c1e15] to-[#1c1410] border-l border-r border-temple-gold/10 shadow-[5px_0_15px_rgba(0,0,0,0.5)] z-20 flex flex-col justify-between py-12">
                  <div className="h-4 bg-temple-gold/20 border-b border-temple-gold/10" />
                  <div className="h-4 bg-temple-gold/20 border-t border-temple-gold/10" />
                </div>
                <div className="absolute right-0 top-0 bottom-0 w-8 md:w-12 bg-gradient-to-l from-[#1c1410] via-[#2c1e15] to-[#1c1410] border-l border-r border-temple-gold/10 shadow-[-5px_0_15px_rgba(0,0,0,0.5)] z-20 flex flex-col justify-between py-12">
                  <div className="h-4 bg-temple-gold/20 border-b border-temple-gold/10" />
                  <div className="h-4 bg-temple-gold/20 border-t border-temple-gold/10" />
                </div>

                {/* Guard Stones (Muragala) & Moonstone (Sandakada Pahana) */}
                <div className="absolute -left-12 md:-left-20 bottom-0 z-25 pointer-events-none hidden xs:block">
                  <GuardStoneSVG isLeft={true} />
                </div>
                <div className="absolute -right-12 md:-right-20 bottom-0 z-25 pointer-events-none hidden xs:block">
                  <GuardStoneSVG isLeft={false} />
                </div>
                <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 z-25 pointer-events-none w-full flex justify-center">
                  <MoonstoneSVG />
                </div>

                {/* TWO HEAVY STONE DOORS */}
                <div className="absolute inset-x-8 md:inset-x-12 top-0 bottom-0 overflow-hidden flex z-15 border-t border-temple-gold/20">
                  {/* Left Door */}
                  <motion.div
                    animate={isOpening ? { x: '-102%' } : { x: 0 }}
                    transition={{ duration: 3.0, ease: [0.645, 0.045, 0.355, 1] }}
                    className="w-1/2 h-full bg-gradient-to-r from-[#201611] via-[#2c1e15] to-[#1c130e] border-r border-temple-gold/30 flex items-center justify-end relative shadow-[10px_0_20px_rgba(0,0,0,0.8)]"
                    style={{
                      backgroundImage: `radial-gradient(circle at 100% 50%, rgba(197, 160, 89, 0.04) 0%, transparent 60%)`,
                    }}
                  >
                    {/* Ring pull door handle */}
                    <div className="w-8 h-8 rounded-full border-2 border-temple-gold/30 flex items-center justify-center mr-2 opacity-60">
                      <div className="w-2 h-2 rounded-full bg-temple-gold" />
                    </div>
                  </motion.div>

                  {/* Right Door */}
                  <motion.div
                    animate={isOpening ? { x: '102%' } : { x: 0 }}
                    transition={{ duration: 3.0, ease: [0.645, 0.045, 0.355, 1] }}
                    className="w-1/2 h-full bg-gradient-to-l from-[#201611] via-[#2c1e15] to-[#1c130e] border-l border-temple-gold/30 flex items-center justify-start relative shadow-[-10px_0_20px_rgba(0,0,0,0.8)]"
                    style={{
                      backgroundImage: `radial-gradient(circle at 0% 50%, rgba(197, 160, 89, 0.04) 0%, transparent 60%)`,
                    }}
                  >
                    {/* Ring pull door handle */}
                    <div className="w-8 h-8 rounded-full border-2 border-temple-gold/30 flex items-center justify-center ml-2 opacity-60">
                      <div className="w-2 h-2 rounded-full bg-temple-gold" />
                    </div>
                  </motion.div>
                </div>

                {/* "OPEN" BUTTON - Centered in doorway */}
                <div className="absolute inset-0 flex flex-col items-center justify-center z-30">
                  <AnimatePresence>
                    {!isOpening && (
                      <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.9 }}
                        transition={{ delay: 0.5, duration: 0.8 }}
                        className="text-center px-4"
                      >
                        {/* Temple motif above button */}
                        <div className="text-temple-gold/50 text-xs mb-3 tracking-widest font-sinhala">
                          ශ්‍රී සද්ධර්ම ආශිර්වාදයයි
                        </div>
                        <button
                          onClick={handleOpen}
                          disabled={isOpening}
                          className="px-8 py-4 rounded-md border border-temple-gold/60 bg-[#17110d]/90 text-temple-gold font-sinhala text-lg md:text-xl font-medium tracking-wide shadow-2xl hover:bg-[#201712] hover:text-temple-goldLight hover:border-temple-gold transition-all duration-300 transform active:scale-95 cursor-pointer max-w-sm"
                          style={{
                            boxShadow: '0 0 20px rgba(197, 160, 89, 0.15)',
                          }}
                        >
                          පිංබර ආරාධනාව විවෘත කරන්න
                        </button>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
