import React from 'react'
import { motion } from 'framer-motion'
import heroImage from '../assets/hero.png'


export default function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.25,
        delayChildren: 0.3,
      },
    },
  }

  const childVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 1.2,
        ease: [0.16, 1, 0.3, 1], // Premium custom bezier easeOut
      },
    },
  }

  const pulseMotif = {
    animate: {
      opacity: [0.2, 0.5, 0.2],
      scale: [0.98, 1.02, 0.98],
      transition: {
        duration: 4,
        repeat: Infinity,
        ease: 'easeInOut',
      },
    },
  }

  return (
    <section
      id="hero"
      className="relative w-full min-h-[95vh] flex flex-col items-center justify-center text-center px-6 py-20 overflow-hidden"
    >
      {/* Cinematic Hero Background Image & Overlay */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat scale-105"
        style={{ backgroundImage: `url(${heroImage})` }}
      />
      <div className="absolute inset-0 z-0 bg-gradient-to-b from-[#0f0b08]/85 via-[#0f0b08]/70 to-[#0f0b08]" />

      {/* Subtle background glow */}
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 pointer-events-none w-96 h-96 bg-temple-gold/10 rounded-full filter blur-[100px] z-0" />


      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="max-w-4xl mx-auto flex flex-col items-center relative z-10"
      >
        {/* Sacred Small Motif Icon (Lotus design representation) */}
        <motion.div variants={childVariants} className="mb-6">
          <motion.svg
            variants={pulseMotif}
            animate="animate"
            width="50"
            height="50"
            viewBox="0 0 100 100"
            className="text-temple-gold/60 fill-current"
          >
            {/* Elegant Lotus outline representation */}
            <path d="M 50 20 C 45 35, 30 45, 50 80 C 70 45, 55 35, 50 20 Z" />
            <path d="M 50 35 C 35 45, 20 60, 50 80 C 80 60, 65 45, 50 35 Z" opacity="0.6" />
            <path d="M 50 50 C 40 60, 30 70, 50 80 C 70 70, 60 60, 50 50 Z" opacity="0.3" />
            <circle cx="50" cy="80" r="3" />
          </motion.svg>
        </motion.div>

        {/* Small Invitation Tagline */}
        <motion.p
          variants={childVariants}
          className="font-sinhala text-sm md:text-base tracking-widest text-temple-goldLight/70 uppercase mb-4"
        >
          තෙරුවන් සරණයි
        </motion.p>

        {/* Main Heading */}
        <motion.h1
          variants={childVariants}
          className="font-sinhala text-4xl sm:text-5xl md:text-6xl font-semibold text-gold-gradient leading-[1.3] md:leading-[1.25] tracking-wide max-w-3xl mb-8"
        >
          සිත් නිවන අඩවියට ඔබට කෙරෙන පිංබර ආරාධනාව
        </motion.h1>

        {/* Traditional separator line */}
        <motion.div
          variants={childVariants}
          className="w-48 h-[1px] bg-gradient-to-r from-transparent via-temple-gold/45 to-transparent mb-8"
        />

        {/* Temple Name */}
        <motion.h2
          variants={childVariants}
          className="font-sinhala text-2xl sm:text-3xl md:text-4xl text-temple-ivory/90 tracking-wider mb-3"
        >
          වැව්ගල පුරාණ විහාරය
        </motion.h2>

        {/* Ceremony Abstract */}
        <motion.p
          variants={childVariants}
          className="font-sinhala text-base sm:text-lg md:text-xl text-temple-sand/70 max-w-xl mx-auto leading-relaxed"
        >
          මුනිගුණ මහා සෑ රජුන්ගේ පේසාවළලු සහ ගර්භය ඉදිකිරීම සඳහා මුල්ගල් තැබීමේ පුණ්‍ය මහෝත්සවය
        </motion.p>

        {/* Animated Scroll Down Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.4, y: [0, 10, 0] }}
          transition={{
            opacity: { delay: 2, duration: 1 },
            y: { repeat: Infinity, duration: 2, ease: 'easeInOut' },
          }}
          className="mt-20 flex flex-col items-center gap-2 text-temple-stone cursor-pointer hover:text-temple-gold/60 transition-colors"
          onClick={() => {
            document.getElementById('invitation')?.scrollIntoView({ behavior: 'smooth' })
          }}
        >
          <span className="font-sinhala text-xs tracking-widest">පහළට ස්ක්‍රෝල් කරන්න</span>
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <polyline points="7 13 12 18 17 13" />
            <polyline points="7 6 12 11 17 6" />
          </svg>
        </motion.div>
      </motion.div>
    </section>
  )
}
