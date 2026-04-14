'use client'

import { useRef, useEffect, useState } from 'react'
import { gsap } from 'gsap'

interface ScrollVelocityTextProps {
  text: string
  className?: string
  baseSpeed?: number
  direction?: 1 | -1
}

export function ScrollVelocityText({
  text,
  className = '',
  baseSpeed = 30,
  direction = 1,
}: ScrollVelocityTextProps) {
  const trackRef = useRef<HTMLDivElement>(null)
  const xRef = useRef(0)
  const velocityRef = useRef(0)
  const lastScrollRef = useRef(0)
  const rafRef = useRef<number>(0)

  useEffect(() => {
    const track = trackRef.current
    if (!track) return

    const totalWidth = track.scrollWidth / 2

    const animate = () => {
      const scrollY = window.scrollY
      const scrollDelta = scrollY - lastScrollRef.current
      lastScrollRef.current = scrollY

      velocityRef.current += scrollDelta * 0.05
      velocityRef.current *= 0.95

      xRef.current -= (baseSpeed + Math.abs(velocityRef.current)) * 0.016 * direction

      if (Math.abs(xRef.current) >= totalWidth) xRef.current = 0

      gsap.set(track, { x: xRef.current })
      rafRef.current = requestAnimationFrame(animate)
    }

    rafRef.current = requestAnimationFrame(animate)
    return () => cancelAnimationFrame(rafRef.current)
  }, [baseSpeed, direction])

  const repeated = `${text} · ${text} · ${text} · ${text} · `

  return (
    <div className={`overflow-hidden whitespace-nowrap ${className}`}>
      <div ref={trackRef} className="inline-block will-change-transform">
        <span className="inline-block">{repeated}</span>
        <span className="inline-block">{repeated}</span>
      </div>
    </div>
  )
}
