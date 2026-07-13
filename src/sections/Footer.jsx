import React from 'react'

export default function Footer() {
  return (
    <footer
      id="footer"
      className="relative w-full py-16 px-6 overflow-hidden bg-gradient-to-t from-[#090605] to-[#0d0907] border-t border-temple-gold/10"
    >
      <div className="max-w-4xl mx-auto flex flex-col items-center text-center relative z-10">
        
        {/* Dhammapada Verse Display */}
        <div className="w-full max-w-2xl bg-[#140f0c]/60 border border-temple-gold/10 p-8 sm:p-10 rounded-md mb-12 shadow-md relative">
          {/* Subtle gold line highlights top and bottom */}
          <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-24 h-[1px] bg-temple-gold/30" />
          <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-24 h-[1px] bg-temple-gold/30" />

          {/* Pali Verse */}
          <p className="font-sinhala text-base sm:text-lg md:text-xl text-temple-goldLight font-semibold leading-relaxed mb-6">
            "සූකරානි අසාධූනි - අත්තනෝ අභිතානි ච<br />
            යං වේ හිතං ච සාධුං ච - තං වේ පරමදුක්කරං."
          </p>

          {/* Sinhala Meaning */}
          <p className="font-sinhala text-sm sm:text-base text-temple-sand/80 leading-relaxed mb-4 max-w-lg mx-auto">
            "තමාට හිතකර නොවූ වැරදි දේ පහසුවෙන් කළ හැකි ය. යම් දෙයක් තමාට වැඩදායක හෝ යහපත් වේ නම් එය කිරීම ඉතා අමාරු ය"
          </p>

          {/* Source Citation */}
          <p className="font-sinhala text-xs text-temple-stone tracking-wider font-medium">
            - ධම්ම පදය -
          </p>
        </div>

        {/* Traditional ornament motif (Sacred Dharma Chakra outline detail) */}
        <div className="mb-8 opacity-25">
          <svg width="40" height="40" viewBox="0 0 100 100" className="text-temple-gold fill-current">
            <circle cx="50" cy="50" r="40" stroke="currentColor" strokeWidth="2" fill="none" />
            <circle cx="50" cy="50" r="8" fill="currentColor" />
            {[...Array(12)].map((_, i) => (
              <line
                key={i}
                x1="50"
                y1="50"
                x2={50 + 40 * Math.sin((i * 30 * Math.PI) / 180)}
                y2={50 - 40 * Math.cos((i * 30 * Math.PI) / 180)}
                stroke="currentColor"
                strokeWidth="1.5"
              />
            ))}
          </svg>
        </div>

        {/* Nova Shift Branding */}
        <div className="flex flex-col items-center gap-2">
          <p className="font-sans text-xs text-temple-stone/60 uppercase tracking-widest">
            © 2026 Nova Shift
          </p>
          <a
            href="https://novashift.lk" // Assuming corporate link
            target="_blank"
            rel="noopener noreferrer"
            className="font-sans text-xs font-semibold text-temple-gold/60 hover:text-temple-goldLight hover:underline transition-colors tracking-[0.2em] uppercase"
          >
            Made by Nova Shift
          </a>
        </div>

      </div>
    </footer>
  )
}
