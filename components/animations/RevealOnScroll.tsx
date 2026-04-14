'use client'

import { useRef, useEffect, ReactNode, CSSProperties } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

type RevealVariant =
  | 'fadeUp' | 'fadeDown' | 'fadeLeft' | 'fadeRight'
  | 'scaleUp' | 'clipLeft' | 'clipRight' | 'clipUp' | 'clipDown'
  | 'blurUp' | 'rotateUp'

const variants: Record<RevealVariant, { from: gsap.TweenVars; to: gsap.TweenVars }> = {
  fadeUp:    { from: { opacity: 0, y: 70 }, to: { opacity: 1, y: 0 } },
  fadeDown:  { from: { opacity: 0, y: -70 }, to: { opacity: 1, y: 0 } },
  fadeLeft:  { from: { opacity: 0, x: -80 }, to: { opacity: 1, x: 0 } },
  fadeRight: { from: { opacity: 0, x: 80 }, to: { opacity: 1, x: 0 } },
  scaleUp:   { from: { opacity: 0, scale: 0.8, y: 30 }, to: { opacity: 1, scale: 1, y: 0 } },
  clipLeft:  { from: { clipPath: 'inset(0 100% 0 0)' }, to: { clipPath: 'inset(0 0% 0 0)' } },
  clipRight: { from: { clipPath: 'inset(0 0 0 100%)' }, to: { clipPath: 'inset(0 0 0 0%)' } },
  clipUp:    { from: { clipPath: 'inset(100% 0 0 0)' }, to: { clipPath: 'inset(0% 0 0 0)' } },
  clipDown:  { from: { clipPath: 'inset(0 0 100% 0)' }, to: { clipPath: 'inset(0 0 0% 0)' } },
  blurUp:    { from: { opacity: 0, y: 40, filter: 'blur(16px)', scale: 1.04 }, to: { opacity: 1, y: 0, filter: 'blur(0px)', scale: 1 } },
  rotateUp:  { from: { opacity: 0, rotateX: 80, y: 60, transformPerspective: 1200 }, to: { opacity: 1, rotateX: 0, y: 0 } },
}

interface RevealOnScrollProps {
  children: ReactNode
  variant?: RevealVariant
  delay?: number
  duration?: number
  ease?: string
  start?: string
  className?: string
  style?: CSSProperties
  once?: boolean
}

export function RevealOnScroll({
  children,
  variant = 'fadeUp',
  delay = 0,
  duration = 0.9,
  ease = 'power3.out',
  start = 'top 82%',
  className = '',
  style,
  once = true,
}: RevealOnScrollProps) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!ref.current) return
    const el = ref.current
    const v = variants[variant]

    const ctx = gsap.context(() => {
      gsap.fromTo(el, v.from, {
        ...v.to,
        duration,
        delay,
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
    <div ref={ref} className={className} style={style}>
      {children}
    </div>
  )
}
