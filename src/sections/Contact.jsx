import React from 'react'
import { motion } from 'framer-motion'
import { FaPhoneAlt } from 'react-icons/fa'

export default function Contact() {
  const phoneNo = "+94 70 330 7307"
  const telLink = "tel:+94703307307"

  return (
    <section
      id="contact"
      className="relative w-full py-20 px-6 overflow-hidden flex flex-col items-center justify-center bg-[#0d0907]/30 border-t border-temple-gold/5"
    >
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 pointer-events-none w-80 h-80 bg-temple-gold/2 rounded-full filter blur-[100px]" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 1.0, ease: 'easeOut' }}
        className="max-w-xl w-full mx-auto text-center z-10 flex flex-col items-center"
      >
        <p className="font-sinhala text-xs sm:text-sm text-temple-gold/60 uppercase tracking-widest mb-3">
          සම්බන්ධීකරණ තොරතුරු
        </p>

        <h2 className="font-sinhala text-3xl sm:text-4xl font-semibold text-gold-gradient tracking-wide mb-6">
          විමසීම්
        </h2>

        <div className="w-20 h-[1px] bg-gradient-to-r from-transparent via-temple-gold/35 to-transparent mb-10" />

        <p className="font-sinhala text-sm sm:text-base text-temple-sand/70 leading-relaxed mb-8 max-w-sm">
          පුණ්‍ය මහෝත්සවය පිළිබඳ වැඩිදුර විස්තර ලබාගැනීම සඳහා විහාරස්ථ කාර්යාලය අමතන්න.
        </p>

        {/* Large Dial Button */}
        <motion.a
          href={telLink}
          whileHover={{ scale: 1.03, boxShadow: '0 0 25px rgba(197, 160, 89, 0.3)' }}
          whileTap={{ scale: 0.98 }}
          className="inline-flex items-center gap-3 px-8 py-4 rounded-md border border-temple-gold/60 bg-[#1c1410] text-temple-gold font-sinhala text-lg font-medium tracking-wide shadow-lg shadow-black/40 hover:text-temple-goldLight hover:border-temple-gold transition-all cursor-pointer"
        >
          <FaPhoneAlt className="text-sm animate-pulse" />
          Contact the Temple
        </motion.a>

        {/* Big visual number for desktop users */}
        <div className="mt-6 font-serif text-xl sm:text-2xl text-temple-ivory/80 font-semibold tracking-widest select-all">
          {phoneNo}
        </div>
      </motion.div>
    </section>
  )
}
