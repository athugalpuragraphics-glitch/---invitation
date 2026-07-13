import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const NAV_ITEMS = [
  { id: 'hero', label: 'මුහුණත' },
  { id: 'invitation', label: 'ආරාධනාව' },
  { id: 'countdown', label: 'කාලසටහන' },
  { id: 'temple', label: 'විහාරය' },
  { id: 'gallery', label: 'සේයාරූ' },
  { id: 'map', label: 'සිතියම' },
  { id: 'contact', label: 'විමසීම්' },
]

export default function Navbar({ show }) {
  const [isOpen, setIsOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('hero')

  // Smooth scroll handler
  const handleScrollTo = (id) => {
    setIsOpen(false)
    const element = document.getElementById(id)
    if (element) {
      // Calculate offset for navbar height (64px)
      const offset = 64
      const bodyRect = document.body.getBoundingClientRect().top
      const elementRect = element.getBoundingClientRect().top
      const elementPosition = elementRect - bodyRect
      const offsetPosition = elementPosition - offset

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      })
    }
  }

  // Active section spy on scroll
  useEffect(() => {
    if (!show) return

    const handleScroll = () => {
      const scrollPosition = window.scrollY + 100 // Buffer offset

      for (const item of NAV_ITEMS) {
        const el = document.getElementById(item.id)
        if (el) {
          const top = el.offsetTop
          const height = el.offsetHeight
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(item.id)
            break
          }
        }
      }
    }

    window.addEventListener('scroll', handleScroll)
    // Run once on load to set initial state
    handleScroll()

    return () => window.removeEventListener('scroll', handleScroll)
  }, [show])

  if (!show) return null

  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="fixed top-0 inset-x-0 h-16 z-40 bg-[#0f0b08]/85 backdrop-blur-md border-b border-temple-gold/15 flex items-center justify-between px-6 md:px-12"
    >
      {/* Brand / Logo */}
      <div 
        className="font-sinhala text-temple-gold font-semibold tracking-wide text-base sm:text-lg cursor-pointer hover:text-temple-goldLight transition-colors"
        onClick={() => handleScrollTo('hero')}
      >
        වැව්ගල විහාරය
      </div>

      {/* Desktop Menu */}
      <ul className="hidden md:flex items-center gap-8">
        {NAV_ITEMS.map((item) => {
          const isActive = activeSection === item.id
          return (
            <li key={item.id}>
              <button
                onClick={() => handleScrollTo(item.id)}
                className={`font-sinhala text-sm tracking-wide cursor-pointer transition-all duration-300 relative py-1 focus:outline-none ${
                  isActive 
                    ? 'text-temple-goldLight font-medium' 
                    : 'text-temple-sand/60 hover:text-temple-gold'
                }`}
              >
                {item.label}
                {isActive && (
                  <motion.div
                    layoutId="activeIndicator"
                    className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-temple-gold"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
              </button>
            </li>
          )
        })}
      </ul>

      {/* Mobile Hamburger Toggle */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="md:hidden p-2 text-temple-gold hover:text-temple-goldLight transition-colors focus:outline-none cursor-pointer"
        aria-label="Toggle navigation menu"
      >
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          {isOpen ? (
            <path d="M18 6L6 18M6 6l12 12" />
          ) : (
            <path d="M4 6h16M4 12h16M4 18h16" />
          )}
        </svg>
      </button>

      {/* Mobile Menu Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="absolute top-16 left-0 right-0 bg-[#0f0b08]/95 backdrop-blur-lg border-b border-temple-gold/15 overflow-hidden md:hidden shadow-2xl"
          >
            <ul className="flex flex-col py-4 px-6 gap-4">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id
                return (
                  <li key={item.id} className="w-full">
                    <button
                      onClick={() => handleScrollTo(item.id)}
                      className={`w-full text-left font-sinhala py-2 text-base transition-all focus:outline-none ${
                        isActive 
                          ? 'text-temple-gold font-semibold pl-2 border-l-2 border-temple-gold' 
                          : 'text-temple-sand/70 hover:text-temple-gold pl-0'
                      }`}
                    >
                      {item.label}
                    </button>
                  </li>
                )
              })}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  )
}
