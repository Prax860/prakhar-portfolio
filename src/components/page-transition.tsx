"use client"

import { useEffect, useState, useRef } from "react"
import { usePathname } from "next/navigation"

export function PageTransition({
  children,
}: {
  children: React.ReactNode
}) {
  const pathname = usePathname()
  const [isTransitioning, setIsTransitioning] = useState(false)
  const isFirstMount = useRef(true)

  useEffect(() => {
    if (isFirstMount.current) {
      isFirstMount.current = false
      return
    }

    setIsTransitioning(true)
    const timeout = setTimeout(() => {
      setIsTransitioning(false)
    }, 600)

    return () => clearTimeout(timeout)
  }, [pathname])

  return (
    <>
      {children}
      <div className={`transition-overlay ${isTransitioning ? "active" : ""}`} />
    </>
  )
}
