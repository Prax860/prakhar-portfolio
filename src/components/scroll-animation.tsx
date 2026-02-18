"use client"

import { useRef } from "react"

interface ScrollAnimationProps {
  children: React.ReactNode
}

export function ScrollAnimation({ children }: ScrollAnimationProps) {
  const contentRef = useRef<HTMLDivElement>(null)

  return (
    <div ref={contentRef} className="scroll-animation-container">
      {children}
    </div>
  )
}
