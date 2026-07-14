import React from 'react'
import { motion } from 'framer-motion'

export default function Invitation() {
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
      id="invitation"
      className="relative w-full py-20 px-6 overflow-hidden flex flex-col items-center justify-center"
    >
      {/* Dynamic Golden Aura Background */}
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 pointer-events-none w-[500px] h-[500px] bg-temple-gold/3 rounded-full filter blur-[120px]" />

      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-100px' }}
        className="max-w-3xl w-full mx-auto relative z-10"
      >
        {/* Sacred frame / Stone-carving container */}
        <div className="border border-temple-gold/25 bg-[#140f0c]/80 p-8 sm:p-12 md:p-16 rounded-lg relative overflow-hidden shadow-[0_15px_40px_rgba(0,0,0,0.6)]">

          {/* Subtle Corner Motif Ornaments */}
          <div className="absolute top-4 left-4 w-6 h-6 border-t border-l border-temple-gold/40" />
          <div className="absolute top-4 right-4 w-6 h-6 border-t border-r border-temple-gold/40" />
          <div className="absolute bottom-4 left-4 w-6 h-6 border-b border-l border-temple-gold/40" />
          <div className="absolute bottom-4 right-4 w-6 h-6 border-b border-r border-temple-gold/40" />

          {/* Invitation Content */}
          <div className="flex flex-col items-center text-center">


            <motion.div
              variants={fadeInUp}
              className="font-sinhala text-[15px] sm:text-[16px] text-temple-ivory/85 leading-relaxed mb-6 max-w-2xl space-y-4 px-2"
            >
              <p>
                ලංකාද්වීප ධරණි තලයේ, හස්තිශෛලපුරවරයෙහි වැව්ගල පුරාණ විහාරයේ ඉදිවෙන මුනිගුණ මහා සෑයෙහි පේසාවළලු සහ ගර්භය ඉදිකිරීම සඳහා මුල්ගල් තැබීමේ පුණ්ය මහෝත්සවය 2026/07/29 වන දින එනම් ඇසළ පුර පසලොස්වක පොහෝ දින සවස 05.00 ට යෙදෙන සුභ මොහොතින් සිදුකෙරේ...
              </p>
              <p>
                මේ සඳහා ඔබ වහන්සේට, ඔබ තුමන්ට, ඔබ තුමියට මෙත් සිතින් ආරාධනා කරන්නෙමු....
              </p>
              <div className="pt-2 text-temple-gold">
                <p className="text-xs sm:text-sm tracking-wider uppercase font-medium">මේ වගට</p>
                <p className="font-semibold text-temple-goldLight mt-1 text-sm sm:text-base">වැව්ගල පුරාණ විහාරස්ථ දායක සභාව</p>
              </div>
            </motion.div>

            {/* Sacred Divider Emblem */}
            <motion.div variants={fadeInUp} className="flex items-center gap-3 w-full justify-center mb-10">
              <span className="h-[1px] w-20 bg-gradient-to-r from-transparent to-temple-gold/30" />
              <svg width="24" height="24" viewBox="0 0 24 24" className="text-temple-gold fill-current opacity-60">
                <path d="M12 2 C11.5 5, 8 7, 12 12 C16 7, 12.5 5, 12 2 Z" />
                <path d="M12 22 C11.5 19, 8 17, 12 12 C16 17, 12.5 19, 12 22 Z" />
              </svg>
              <span className="h-[1px] w-20 bg-gradient-to-l from-transparent to-temple-gold/30" />
            </motion.div>

            {/* Ceremony Details Card */}
            <motion.div
              variants={fadeInUp}
              className="w-full bg-[#1c1410]/50 border border-temple-gold/15 p-6 sm:p-8 rounded-md mb-10 shadow-inner"
            >
              <h4 className="font-sinhala text-xl sm:text-2xl text-gold-gradient font-bold mb-6">
                මුල්ගල් තැබීමේ පුණ්‍ය මහෝත්සවය
              </h4>
              <p className="font-sinhala text-sm sm:text-base text-temple-sand/90 leading-relaxed mb-4">
                වැව්ගල පුරාණ විහාරස්ථානයේ අභිනවයෙන් ඉදිකිරීමට යෝජිත
              </p>
              <h5 className="font-sinhala text-lg sm:text-xl text-temple-ivory font-bold mb-4 tracking-wide">
                මුනිගුණ මහා සෑ රජුන්ගේ
              </h5>
              <p className="font-sinhala text-base sm:text-lg text-temple-goldLight font-medium leading-relaxed">
                පේසාවළලු සහ ගර්භය ඉදිකිරීම සඳහා<br />
                මංගල ශිලා ප්‍රතිෂ්ඨාපනය
              </p>
            </motion.div>

            {/* Event Time details */}
            <motion.div variants={fadeInUp} className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full mb-10 text-left">
              <div className="border-l-2 border-temple-gold/40 pl-4 py-2">
                <div className="text-xs text-temple-stone uppercase font-sinhala tracking-wider">දිනය සහ වේලාව</div>
                <div className="font-sinhala text-base sm:text-lg text-temple-ivory font-semibold mt-1">
                  2026 ජූලි මස 29 වන බදාදා දින
                </div>
                <div className="font-sinhala text-sm text-temple-sand mt-0.5">
                  අපරභාග 05.00 ට යෙදෙන සුභ මොහොතින්
                </div>
              </div>
              <div className="border-l-2 border-temple-gold/40 pl-4 py-2">
                <div className="text-xs text-temple-stone uppercase font-sinhala tracking-wider">ස්ථානය</div>
                <div className="font-sinhala text-base sm:text-lg text-temple-ivory font-semibold mt-1">
                  වැව්ගල පුරාණ විහාරය
                </div>
                <div className="font-sinhala text-sm text-temple-sand mt-0.5">
                  විහාර සෑ මළුව පරිශ්‍රය
                </div>
              </div>
            </motion.div>

            {/* Closing Appreciative Note */}
            <motion.p
              variants={fadeInUp}
              className="font-sinhala text-sm sm:text-base text-temple-sand/75 leading-relaxed max-w-xl"
            >
              මෙම උදාර පින්කමට සහභාගී වී උභයලෝකාර්ථ සිද්ධිය පිණිස ධර්ම දානමය මහා පින්කමෙහි කොටස්කරුවන් වන ලෙස සැදැහැ සිතින් ඇරයුම් කරමු.
            </motion.p>

          </div>
        </div>
      </motion.div>
    </section>
  )
}
