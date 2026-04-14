'use client'

import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

interface ScrollProgressProps {
  color?: string
  height?: number
  position?: 'top' | 'bottom'
}

export function ScrollProgress({
  color = 'linear-gradient(to right, #8B1A1A, #C5A47E)',
  height = 2,
  position = 'top',
}: ScrollProgressProps) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!ref.current) return
    const ctx = gsap.context(() => {
      gsap.to(ref.current, {
        scaleX: 1,
        ease: 'none',
        scrollTrigger: { start: 'top top', end: 'max', scrub: 0 },
      })
    })
    return () => ctx.revert()
  }, [])

  return (
    <div
      ref={ref}
      className="fixed left-0 z-[200] origin-left"
      style={{
        [position]: 0,
        height: `${height}px`,
        width: '100%',
        background: color,
        transform: 'scaleX(0)',
        transformOrigin: 'left',
      }}
    />
  )
}
