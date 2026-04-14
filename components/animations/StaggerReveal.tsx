'use client'

import { useRef, useEffect, ReactNode } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

interface StaggerRevealProps {
  children: ReactNode
  className?: string
  stagger?: number
  duration?: number
  delay?: number
  ease?: string
  variant?: 'fadeUp' | 'fadeLeft' | 'scaleUp' | 'blurUp'
  start?: string
  once?: boolean
}

export function StaggerReveal({
  children,
  className = '',
  stagger = 0.1,
  duration = 0.8,
  delay = 0,
  ease = 'power3.out',
  variant = 'fadeUp',
  start = 'top 80%',
  once = true,
}: StaggerRevealProps) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!ref.current) return
    const el = ref.current
    const items = Array.from(el.children)
    if (!items.length) return

    const fromVars: gsap.TweenVars =
      variant === 'fadeUp' ? { opacity: 0, y: 60 }
      : variant === 'fadeLeft' ? { opacity: 0, x: -50 }
      : variant === 'scaleUp' ? { opacity: 0, scale: 0.85, y: 30 }
      : { opacity: 0, y: 40, filter: 'blur(12px)', scale: 1.03 }

    const toVars: gsap.TweenVars =
      variant === 'fadeUp' ? { opacity: 1, y: 0 }
      : variant === 'fadeLeft' ? { opacity: 1, x: 0 }
      : variant === 'scaleUp' ? { opacity: 1, scale: 1, y: 0 }
      : { opacity: 1, y: 0, filter: 'blur(0px)', scale: 1 }

    const ctx = gsap.context(() => {
      gsap.fromTo(items, fromVars, {
        ...toVars,
        duration,
        delay,
        stagger,
        ease,
        scrollTrigger: {
          trigger: el,
          start,
          toggleActions: once ? 'play none none none' : 'play reverse play reverse',
        },
      })
    })

    return () => ctx.revert()
  }, [])

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  )
}
