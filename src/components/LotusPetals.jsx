import React, { useEffect, useRef } from 'react'

export default function LotusPetals({ active }) {
  const canvasRef = useRef(null)

  useEffect(() => {
    if (!active) return

    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    let animationFrameId
    let width = (canvas.width = window.innerWidth)
    let height = (canvas.height = window.innerHeight)

    const handleResize = () => {
      if (!canvas) return
      width = canvas.width = window.innerWidth
      height = canvas.height = window.innerHeight
    }
    window.addEventListener('resize', handleResize)

    // Petal class definition
    class Petal {
      constructor() {
        this.reset()
        // Stagger initial positions so they don't all start from the top
        this.y = Math.random() * height
      }

      reset() {
        this.x = Math.random() * width
        this.y = -20
        this.size = Math.random() * 8 + 6 // Keep them small and elegant
        this.speedY = Math.random() * 0.6 + 0.4 // Slow falling
        this.speedX = Math.random() * 0.4 - 0.2 // Gentle drift
        this.rotation = Math.random() * Math.PI * 2
        this.rotationSpeed = (Math.random() * 0.01 - 0.005) * 1.5
        this.opacity = Math.random() * 0.35 + 0.2
        this.swingWidth = Math.random() * 2 + 1
        this.swingSpeed = Math.random() * 0.02 + 0.01
        this.swingStep = Math.random() * 100
      }

      update() {
        this.y += this.speedY
        this.swingStep += this.swingSpeed
        this.x += this.speedX + Math.sin(this.swingStep) * 0.2
        this.rotation += this.rotationSpeed

        // Recycle if out of bounds
        if (this.y > height + 20 || this.x < -20 || this.x > width + 20) {
          this.reset()
        }
      }

      draw() {
        ctx.save()
        ctx.translate(this.x, this.y)
        ctx.rotate(this.rotation)
        ctx.globalAlpha = this.opacity

        // Create standard lotus petal gradient (soft pink/white with golden undertones)
        const gradient = ctx.createLinearGradient(-this.size, 0, this.size, 0)
        gradient.addColorStop(0, 'rgba(252, 235, 239, 0.95)')
        gradient.addColorStop(0.5, 'rgba(244, 185, 201, 0.9)')
        gradient.addColorStop(1, 'rgba(197, 160, 89, 0.4)') // Gold tip glow

        ctx.fillStyle = gradient
        ctx.strokeStyle = 'rgba(197, 160, 89, 0.25)' // Gold line border
        ctx.lineWidth = 0.5

        // Drawing a double Bezier curve shape representing a lotus petal
        ctx.beginPath()
        ctx.moveTo(0, -this.size * 1.5)
        // Left side curve
        ctx.quadraticCurveTo(-this.size * 0.8, -this.size * 0.3, 0, this.size * 1.2)
        // Right side curve
        ctx.quadraticCurveTo(this.size * 0.8, -this.size * 0.3, 0, -this.size * 1.5)
        ctx.closePath()
        ctx.fill()
        ctx.stroke()

        // Center line vein
        ctx.beginPath()
        ctx.moveTo(0, -this.size * 1.2)
        ctx.lineTo(0, this.size * 0.8)
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.35)'
        ctx.lineWidth = 0.3
        ctx.stroke()

        ctx.restore()
      }
    }

    // Small quantity: 15 petals is perfect for an immersive and clean look
    const petalCount = 15
    const petals = Array.from({ length: petalCount }).map(() => new Petal())

    const tick = () => {
      ctx.clearRect(0, 0, width, height)
      petals.forEach((petal) => {
        petal.update()
        petal.draw()
      })
      animationFrameId = requestAnimationFrame(tick)
    }

    tick()

    return () => {
      cancelAnimationFrame(animationFrameId)
      window.removeEventListener('resize', handleResize)
    }
  }, [active])

  if (!active) return null

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 w-full h-full pointer-events-none z-30"
      style={{ mixBlendMode: 'screen' }}
    />
  )
}
