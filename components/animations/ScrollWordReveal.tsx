'use client'

import { useRef, useEffect } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import SplitType from 'split-type'

gsap.registerPlugin(ScrollTrigger)

interface ScrollWordRevealProps {
  text: string
  className?: string
  activeColor?: string
  inactiveColor?: string
  scrub?: number
  start?: string
  end?: string
}

export function ScrollWordReveal({
  text,
  className = '',
  activeColor = '#ffffff',
  inactiveColor = 'rgba(255,255,255,0.15)',
  scrub = 2,
  start = 'top 60%',
  end = 'bottom 40%',
}: ScrollWordRevealProps) {
  const ref = useRef<HTMLParagraphElement>(null)

  useEffect(() => {
    if (!ref.current) return
    const el = ref.current
    const split = new SplitType(el, { types: ['words'] })
    const words = split.words
    if (!words?.length) return

    gsap.set(words, { color: inactiveColor })

    const ctx = gsap.context(() => {
      gsap.to(words, {
        color: activeColor,
        stagger: { each: 0.05, from: 'start' },
        ease: 'none',
        scrollTrigger: { trigger: el, start, end, scrub },
      })
    })

    return () => { ctx.revert(); split.revert() }
  }, [])

  return <p ref={ref} className={className}>{text}</p>
}
