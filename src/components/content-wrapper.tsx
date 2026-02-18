'use client'

import { useState, useEffect } from 'react'
import { LoadingScreen } from './loading-screen'
import { UniverseBackground } from './universe-background'
import { FloatingParticles } from './floating-particles'
import { BubbleCursor } from './cosmic-cursor'
import { ScrollAnimation } from './scroll-animation'
import { Navbar } from './navbar'
import { PageTransition } from './page-transition'
import React from 'react'

interface ContentWrapperProps {
  children: React.ReactNode
}

export function ContentWrapper({ children }: ContentWrapperProps) {
  const [showLoading, setShowLoading] = useState(true)
  const [showContent, setShowContent] = useState(false)

  useEffect(() => {
    const loadingTimer = setTimeout(() => {
      setShowLoading(false)
    }, 2000)

    return () => clearTimeout(loadingTimer)
  }, [])

  useEffect(() => {
    if (!showLoading) {
      // Small delay to ensure content renders before applying opacity transition
      const contentTimer = setTimeout(() => {
        setShowContent(true)
      }, 50)
      return () => clearTimeout(contentTimer)
    }
  }, [showLoading])

  return (
    <>
      {showLoading && <LoadingScreen />}
      <div
        className="transition-opacity duration-1000"
        style={{
          opacity: showContent ? 1 : 0,
          pointerEvents: showContent ? 'auto' : 'none',
        }}
      >
        <UniverseBackground />
        <FloatingParticles />
        <BubbleCursor />
        <ScrollAnimation>
          <div className="max-w-4xl mx-auto px-4 py-8 relative z-20">
            <Navbar />
            <PageTransition>
              {showContent && children}
            </PageTransition>
          </div>
        </ScrollAnimation>
      </div>
    </>
  )
}
