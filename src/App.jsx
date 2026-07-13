import React, { useState, useEffect, useRef } from 'react'
import Navbar from './components/Navbar'
import AudioControl from './components/AudioControl'
import LotusPetals from './components/LotusPetals'
import TempleOpening from './sections/TempleOpening'
import Hero from './sections/Hero'
import Invitation from './sections/Invitation'
import Countdown from './sections/Countdown'
import Temple from './sections/Temple'
import Gallery from './sections/Gallery'
import Map from './sections/Map'
import Contact from './sections/Contact'
import Footer from './sections/Footer'

// Import assets so Vite compiles and hashes them correctly
import ambientMusic from './assets/ambient.mp3'
import parchmentTexture from './assets/parchment.png'

function App() {
  const [hasOpened, setHasOpened] = useState(false)
  const [showNavbar, setShowNavbar] = useState(false)
  const [isMuted, setIsMuted] = useState(false)
  const audioRef = useRef(null)
  const fadeIntervalRef = useRef(null)

  // Initialize the audio instance safely
  useEffect(() => {
    const audio = new Audio(ambientMusic)
    audio.loop = true
    audioRef.current = audio

    return () => {
      if (audioRef.current) {
        audioRef.current.pause()
        audioRef.current = null
      }
      clearFadeInterval()
    }
  }, [])

  const clearFadeInterval = () => {
    if (fadeIntervalRef.current) {
      clearInterval(fadeIntervalRef.current)
      fadeIntervalRef.current = null
    }
  }

  // Handle Mute/Unmute state updates with concurrent fade safety
  useEffect(() => {
    if (!audioRef.current) return
    clearFadeInterval()

    if (isMuted) {
      // Fade out volume before muting to maintain cinematic feel
      let vol = audioRef.current.volume
      fadeIntervalRef.current = setInterval(() => {
        if (!audioRef.current) {
          clearFadeInterval()
          return
        }
        if (vol > 0.05) {
          vol -= 0.05
          audioRef.current.volume = Math.max(vol, 0)
        } else {
          audioRef.current.volume = 0
          audioRef.current.muted = true
          clearFadeInterval()
        }
      }, 50)
    } else {
      audioRef.current.muted = false
      // Fade in volume smoothly up to a comfortable level (0.5)
      let vol = audioRef.current.volume
      fadeIntervalRef.current = setInterval(() => {
        if (!audioRef.current) {
          clearFadeInterval()
          return
        }
        if (vol < 0.5) {
          vol += 0.05
          audioRef.current.volume = Math.min(vol, 0.5)
        } else {
          clearFadeInterval()
        }
      }, 50)
    }

    return () => clearFadeInterval()
  }, [isMuted])

  // Triggers audio play with volume fade in
  const handlePlayMusic = () => {
    if (!audioRef.current) return
    if (!audioRef.current.paused) return

    clearFadeInterval()
    audioRef.current.volume = 0
    audioRef.current.muted = isMuted
    
    audioRef.current.play()
      .then(() => {
        if (isMuted) {
          audioRef.current.volume = 0
          return
        }
        // Smoothly fade in to 0.5 volume over 1 second
        let vol = 0
        fadeIntervalRef.current = setInterval(() => {
          if (!audioRef.current) {
            clearFadeInterval()
            return
          }
          if (vol < 0.5) {
            vol += 0.05
            audioRef.current.volume = Math.min(vol, 0.5)
          } else {
            clearFadeInterval()
          }
        }, 100)
      })
      .catch((err) => {
        console.warn('Audio play request blocked or file not found:', err)
      })
  }

  const handleOpened = () => {
    setHasOpened(true)
    handlePlayMusic() // Start audio only after the intro animation finishes
    
    // Delay Navbar entrance slightly to allow camera movement to settle
    setTimeout(() => {
      setShowNavbar(true)
    }, 600)
  }

  const toggleMute = () => {
    setIsMuted((prev) => !prev)
  }

  return (
    <div className="min-h-screen bg-temple-dark text-temple-ivory overflow-x-hidden selection:bg-temple-gold/30 selection:text-white relative">
      {/* Subtle Parchment Texture Overlay - ONLY on background, behind text, buttons and images */}
      {hasOpened && (
        <div 
          className="fixed inset-0 pointer-events-none z-0 opacity-[0.09] bg-repeat"
          style={{ 
            backgroundImage: `url(${parchmentTexture})`,
            backgroundSize: '360px 360px', // Seamless tile size
            mixBlendMode: 'screen', // allows the golden highlights to softly glow over the dark base
            filter: 'sepia(0.65) saturate(2.2) brightness(1.35) contrast(1.15)', // warm golden tint and boosted texture definition
          }}
        />
      )}

      {/* 1. Cinematic Door Opening & Loading Screen */}
      {!hasOpened && (
        <TempleOpening onOpened={handleOpened} onPlayMusic={() => {}} />
      )}

      {/* 2. Global Navigation */}
      <Navbar show={showNavbar} />

      {/* 3. Floating Mute / Unmute Audio Controller */}
      <AudioControl isMuted={isMuted} onToggleMute={toggleMute} show={hasOpened} />

      {/* 3.5. Falling Lotus Petals Canvas Overlay */}
      <LotusPetals active={hasOpened} />

      {/* 4. Page Content (Rendered only after doors open to optimize performance) */}
      {hasOpened && (
        <div className="pt-16 relative z-10">
          <Hero />
          <Invitation />
          <Countdown />
          <Temple />
          <Gallery />
          <Map />
          <Contact />
          <Footer />
        </div>
      )}
    </div>
  )
}

export default App

