"use client"

import { useEffect, useRef } from "react"

export function BubbleCursor() {
  const cursorRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const cursor = cursorRef.current
    if (!cursor) return

    // Hide default cursor
    document.body.style.cursor = "none"

    let mouseX = window.innerWidth / 2
    let mouseY = window.innerHeight / 2

    let currentX = mouseX
    let currentY = mouseY

    const handleMove = (e: PointerEvent) => {
      mouseX = e.clientX
      mouseY = e.clientY
    }

    window.addEventListener("pointermove", handleMove)

    let frame: number

    const animate = () => {
      // smooth follow (lerp)
      currentX += (mouseX - currentX) * 0.15
      currentY += (mouseY - currentY) * 0.15

      cursor.style.transform = `translate3d(${currentX}px, ${currentY}px, 0)`

      frame = requestAnimationFrame(animate)
    }

    animate()

    return () => {
      document.body.style.cursor = "auto"
      window.removeEventListener("pointermove", handleMove)
      cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <div
      ref={cursorRef}
      className="fixed top-0 left-0 pointer-events-none"
      style={{
        width: "24px",
        height: "24px",
        borderRadius: "50%",
        background: "rgba(0,217,255,0.15)",
        border: "2px solid rgba(0,217,255,0.8)",
        transform: "translate(-50%, -50%)",
        zIndex: 9999,
        backdropFilter: "blur(4px)",
      }}
    />
  )
}
