'use client'

import { useRef, useEffect, ReactNode } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

interface ParallaxSectionProps {
  children: ReactNode
  speed?: number
  direction?: 'up' | 'down' | 'left' | 'right'
  className?: string
  scale?: boolean
}

export function ParallaxSection({
  children,
  speed = 0.3,
  direction = 'up',
  className = '',
  scale = false,
}: ParallaxSectionProps) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!ref.current) return
    const el = ref.current
    const distance = 100 * speed

    const toVars: gsap.TweenVars = {
      ease: 'none',
      scrollTrigger: {
        trigger: el.parentElement,
        start: 'top bottom',
        end: 'bottom top',
        scrub: true,
      },
    }

    if (direction === 'up') toVars.y = -distance
    if (direction === 'down') toVars.y = distance
    if (direction === 'left') toVars.x = -distance
    if (direction === 'right') toVars.x = distance
    if (scale) toVars.scale = 1 + speed * 0.3

    const ctx = gsap.context(() => { gsap.to(el, toVars) })
    return () => ctx.revert()
  }, [speed, direction, scale])

  return <div ref={ref} className={className}>{children}</div>
}
