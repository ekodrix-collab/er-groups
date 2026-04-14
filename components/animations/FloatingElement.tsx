'use client'

import { useRef, useEffect, ReactNode } from 'react'
import { gsap } from 'gsap'

interface FloatingElementProps {
  children: ReactNode
  className?: string
  yRange?: number
  xRange?: number
  duration?: number
  delay?: number
  rotate?: number
}

export function FloatingElement({
  children,
  className = '',
  yRange = 12,
  xRange = 0,
  duration = 4,
  delay = 0,
  rotate = 0,
}: FloatingElementProps) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!ref.current) return
    const ctx = gsap.context(() => {
      gsap.to(ref.current, {
        y: -yRange, x: xRange, rotation: rotate,
        duration, delay, ease: 'sine.inOut', yoyo: true, repeat: -1,
      })
    })
    return () => ctx.revert()
  }, [])

  return <div ref={ref} className={className}>{children}</div>
}
