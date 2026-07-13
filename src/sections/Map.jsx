import React from 'react'
import { motion } from 'framer-motion'

export default function Map() {
  const mapQuery = "වැව්ගල විහාරය Wewgala Temple"
  const embedUrl = `https://maps.google.com/maps?q=${encodeURIComponent(mapQuery)}&t=&z=15&ie=UTF8&iwloc=&output=embed`
  const externalLink = "https://maps.app.goo.gl/gz7m58GBM76SRrcj7"

  return (
    <section
      id="map"
      className="relative w-full py-20 px-6 overflow-hidden flex flex-col items-center justify-center"
    >
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 pointer-events-none w-96 h-96 bg-temple-gold/3 rounded-full filter blur-[120px]" />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 1.0, ease: 'easeOut' }}
        className="max-w-4xl w-full mx-auto text-center z-10"
      >
        <p className="font-sinhala text-xs sm:text-sm text-temple-gold/60 uppercase tracking-widest mb-3">
          පැමිණිය යුතු මාර්ගය
        </p>

        <h2 className="font-sinhala text-3xl sm:text-4xl md:text-5xl font-semibold text-gold-gradient tracking-wide mb-6">
          ස්ථාන සිතියම
        </h2>

        <div className="w-24 h-[1px] bg-gradient-to-r from-transparent via-temple-gold/35 to-transparent mx-auto mb-10" />

        {/* Map Container with premium border */}
        <div className="w-full bg-[#140f0c] border border-temple-gold/20 p-2 sm:p-3 rounded-lg shadow-2xl shadow-black/85 relative overflow-hidden">
          <div className="w-full h-80 sm:h-96 md:h-[450px] rounded-md overflow-hidden relative">
            <iframe
              title="Wewgala Purana Viharaya Location"
              src={embedUrl}
              className="w-full h-full border-0 filter invert-[90%] hue-rotate-[180deg] contrast-[85%] brightness-[95%]" // Dark-themed map aesthetics
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>

        {/* Navigation Button */}
        <div className="mt-8 flex justify-center">
          <a
            href={externalLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-md border border-temple-gold/50 bg-[#1c1410] text-temple-gold hover:text-temple-goldLight hover:border-temple-gold font-sinhala text-sm sm:text-base tracking-wide transition-all shadow-md active:scale-95 cursor-pointer"
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <polygon points="3 11 22 2 13 21 11 13 3 11" />
            </svg>
            ගූගල් සිතියම මගින් මාර්ගය සොයන්න
          </a>
        </div>
      </motion.div>
    </section>
  )
}
