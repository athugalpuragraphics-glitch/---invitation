import React from 'react'
import { motion } from 'framer-motion'

export default function Temple() {
  const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 1.0, ease: [0.16, 1, 0.3, 1] }
    }
  }

  return (
    <section
      id="temple"
      className="relative w-full py-20 px-6 overflow-hidden flex flex-col items-center justify-center bg-gradient-to-b from-[#0d0907]/20 via-[#140f0c]/30 to-[#0d0907]/20"
    >
      {/* Background glow behind the temple section */}
      <div className="absolute top-1/3 left-1/2 transform -translate-x-1/2 -translate-y-1/2 pointer-events-none w-80 h-80 bg-temple-gold/3 rounded-full filter blur-[100px]" />

      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-100px' }}
        className="max-w-4xl mx-auto text-center z-10"
      >
        {/* Section Header */}
        <motion.p
          variants={fadeInUp}
          className="font-sinhala text-xs sm:text-sm text-temple-gold/60 uppercase tracking-widest mb-3"
        >
          ඓතිහාසික සිද්ධස්ථානය
        </motion.p>

        <motion.h2
          variants={fadeInUp}
          className="font-sinhala text-3xl sm:text-4xl md:text-5xl font-semibold text-gold-gradient tracking-wide mb-6"
        >
          වැව්ගල පුරාණ විහාරය
        </motion.h2>

        <motion.div
          variants={fadeInUp}
          className="w-32 h-[1px] bg-gradient-to-r from-transparent via-temple-gold/35 to-transparent mx-auto mb-8"
        />

        {/* Minimal elegant text describing the temple atmosphere */}
        <motion.p
          variants={fadeInUp}
          className="font-sinhala text-base sm:text-lg text-temple-sand/80 max-w-2xl mx-auto leading-relaxed mb-12"
        >
          දිගු ඉතිහාසයකට උරුමකම් කියන, ශාන්ත පූජනීය පරිසරයක පිහිටි වැව්ගල පුරාණ විහාරස්ථානය සැදැහැවතුන්ගේ සිත් සතන් පහන් කරන ධර්ම නිකේතනයකි. අභිනවයෙන් ඉදිවන සෑ රජුන්ගෙන් මෙම සිත් නිවන අඩවිය තවත් බැබළෙනු ඇත.
        </motion.p>

        {/* Traditional frame motif wrapper for the upcoming gallery */}
        <motion.div
          variants={fadeInUp}
          className="w-full flex items-center justify-center gap-2 text-temple-gold/50 mb-2"
        >
          <span className="h-[1px] w-8 bg-temple-gold/25" />
          <span className="font-sinhala text-xs tracking-wider uppercase text-temple-gold/70">විහාරස්ථ රූපාවලිය</span>
          <span className="h-[1px] w-8 bg-temple-gold/25" />
        </motion.div>
      </motion.div>
    </section>
  )
}
