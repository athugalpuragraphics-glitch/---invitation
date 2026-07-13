import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'

// July 29, 2026, at 08:30 AM Sri Lanka Time (UTC +5:30)
const TARGET_DATE = new Date('2026-07-29T08:30:00+05:30').getTime()

export default function Countdown() {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
    isExpired: false
  })

  useEffect(() => {
    const calculateTime = () => {
      const now = new Date().getTime()
      const difference = TARGET_DATE - now

      if (difference <= 0) {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0, isExpired: true })
        return true // Finished
      }

      const days = Math.floor(difference / (1000 * 60 * 60 * 24))
      const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60))
      const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60))
      const seconds = Math.floor((difference % (1000 * 60)) / 1000)

      setTimeLeft({ days, hours, minutes, seconds, isExpired: false })
      return false
    }

    calculateTime()
    const timer = setInterval(calculateTime, 1000)

    return () => clearInterval(timer)
  }, [])

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  }

  const blockVariants = {
    hidden: { opacity: 0, scale: 0.9, y: 20 },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: { duration: 0.8, ease: 'easeOut' }
    }
  }

  const formatNumber = (num) => String(num).padStart(2, '0')

  const timeBlocks = [
    { label: 'දින', value: timeLeft.days, key: 'days' },
    { label: 'පැය', value: timeLeft.hours, key: 'hours' },
    { label: 'විනාඩි', value: timeLeft.minutes, key: 'minutes' },
    { label: 'තත්පර', value: timeLeft.seconds, key: 'seconds' }
  ]

  return (
    <section
      id="countdown"
      className="relative w-full py-16 px-6 overflow-hidden flex flex-col items-center justify-center bg-[#0d0907]/50"
    >
      <div className="absolute inset-0 pointer-events-none bg-gradient-to-b from-transparent via-[#2c1e15]/5 to-transparent" />

      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-50px' }}
        variants={containerVariants}
        className="max-w-4xl mx-auto flex flex-col items-center z-10 w-full"
      >
        <motion.p
          variants={blockVariants}
          className="font-sinhala text-sm md:text-base text-temple-gold/60 uppercase tracking-widest mb-4"
        >
          පින්බර මංගල මොහොතට තවත්
        </motion.p>

        {timeLeft.isExpired ? (
          <motion.div
            variants={blockVariants}
            className="border border-temple-gold/20 bg-[#16100d] px-10 py-6 rounded-md text-center max-w-lg shadow-[0_10px_30px_rgba(0,0,0,0.5)]"
          >
            <p className="font-sinhala text-lg sm:text-xl text-temple-goldLight font-semibold">
              මුනිගුණ මහා සෑ රජුන්ගේ මුල්ගල් තැබීමේ පුණ්‍ය මහෝත්සවය මේ වන විට ආරම්භ වී පවතී.
            </p>
          </motion.div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 w-full max-w-2xl px-2">
            {timeBlocks.map((block) => (
              <motion.div
                key={block.key}
                variants={blockVariants}
                className="flex flex-col items-center justify-center bg-gradient-to-b from-[#18120e] to-[#120c09] border border-temple-gold/15 rounded-md p-6 sm:p-8 shadow-[0_10px_25px_rgba(0,0,0,0.4)] hover:border-temple-gold/30 transition-all duration-300 group"
              >
                <div className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-gold-gradient group-hover:brightness-110 transition-all">
                  {formatNumber(block.value)}
                </div>
                <div className="font-sinhala text-xs sm:text-sm text-temple-sand/70 mt-2 font-medium tracking-wide">
                  {block.label}
                </div>
              </motion.div>
            ))}
          </div>
        )}

        {/* Small Buddhist blessing motif */}
        <motion.div
          variants={blockVariants}
          className="mt-10 text-xs text-temple-stone font-sinhala italic"
        >
          නමෝ තස්ස භගවතෝ අරහතෝ සම්මාසම්බුද්ධස්ස
        </motion.div>
      </motion.div>
    </section>
  )
}
