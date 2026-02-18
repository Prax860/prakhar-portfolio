"use client"

import { useEffect, useRef } from "react"

interface Star {
  x: number
  y: number
  radius: number
  vx: number
  vy: number
  alpha: number
  targetAlpha: number
}

export function UniverseBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    let animationFrameId: number
    const stars: Star[] = []

    const resizeCanvas = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }

    resizeCanvas()
    window.addEventListener("resize", resizeCanvas)

    // Create stars
    const createStars = () => {
      const starCount = Math.min(300, Math.floor((canvas.width * canvas.height) / 3000))
      for (let i = 0; i < starCount; i++) {
        stars.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          radius: Math.random() * 1.5 + 0.3,
          vx: (Math.random() - 0.5) * 0.15,
          vy: (Math.random() - 0.5) * 0.15,
          alpha: Math.random() * 0.8 + 0.2,
          targetAlpha: Math.random() * 0.8 + 0.2,
        })
      }
    }


    createStars()

    // Draw gradient background
    const drawBackground = () => {
      const gradient = ctx.createRadialGradient(
        canvas.width / 2,
        canvas.height / 2,
        0,
        canvas.width / 2,
        canvas.height / 2,
        canvas.width
      )
      gradient.addColorStop(0, "#0a0a1a")
      gradient.addColorStop(0.5, "#050510")
      gradient.addColorStop(1, "#000000")
      ctx.fillStyle = gradient
      ctx.fillRect(0, 0, canvas.width, canvas.height)

      // Add some nebula-like clouds
      const nebulas = [
        { x: canvas.width * 0.2, y: canvas.height * 0.3, size: 300, color: "rgba(65, 105, 225, 0.03)" },
        { x: canvas.width * 0.7, y: canvas.height * 0.6, size: 400, color: "rgba(138, 43, 226, 0.04)" },
        { x: canvas.width * 0.5, y: canvas.height * 0.5, size: 350, color: "rgba(75, 0, 130, 0.02)" },
      ]

      nebulas.forEach((nebula) => {
        const nebulaGradient = ctx.createRadialGradient(
          nebula.x,
          nebula.y,
          0,
          nebula.x,
          nebula.y,
          nebula.size
        )
        nebulaGradient.addColorStop(0, nebula.color)
        nebulaGradient.addColorStop(1, "rgba(0, 0, 0, 0)")
        ctx.fillStyle = nebulaGradient
        ctx.fillRect(0, 0, canvas.width, canvas.height)
      })
    }

    // Draw stars
    const drawStars = () => {
      stars.forEach((star) => {
        // Twinkling effect
        if (Math.random() < 0.01) {
          star.targetAlpha = Math.random() * 0.8 + 0.2
        }
        star.alpha += (star.targetAlpha - star.alpha) * 0.03

        // Move stars
        star.x += star.vx
        star.y += star.vy

        // Wrap around screen
        if (star.x < 0) star.x = canvas.width
        if (star.x > canvas.width) star.x = 0
        if (star.y < 0) star.y = canvas.height
        if (star.y > canvas.height) star.y = 0

        // Draw star with glow
        ctx.shadowBlur = star.radius * 4
        ctx.shadowColor = `rgba(200, 220, 255, ${star.alpha})`
        ctx.fillStyle = `rgba(255, 255, 255, ${star.alpha})`
        ctx.beginPath()
        ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2)
        ctx.fill()
        ctx.shadowBlur = 0
      })
    }


    // Animation loop
    const animate = () => {
      drawBackground()
      drawStars()
      animationFrameId = requestAnimationFrame(animate)
    }

    animate()

    return () => {
      window.removeEventListener("resize", resizeCanvas)
      cancelAnimationFrame(animationFrameId)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 -z-10"
      style={{ background: "#000" }}
    />
  )
}
