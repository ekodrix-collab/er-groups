'use client'

import { useRef, useEffect, ReactNode } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import SplitType from 'split-type'

gsap.registerPlugin(ScrollTrigger)

interface TextRevealProps {
  children: ReactNode
  as?: 'h1' | 'h2' | 'h3' | 'h4' | 'p' | 'div' | 'span'
  className?: string
  delay?: number
  duration?: number
  stagger?: number
  mode?: 'chars' | 'words' | 'lines'
  direction?: 'up' | 'down'
  blur?: boolean
  once?: boolean
  start?: string
}

export function TextReveal({
  children,
  as: Tag = 'div',
  className = '',
  delay = 0,
  duration = 1.1,
  stagger = 0.018,
  mode = 'chars',
  direction = 'up',
  blur = false,
  once = true,
  start = 'top 82%',
}: TextRevealProps) {
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    if (!ref.current) return

    const el = ref.current
    const split = new SplitType(el, { types: ['lines', 'words', 'chars'] })

    const targets =
      mode === 'chars' ? split.chars : mode === 'words' ? split.words : split.lines

    if (!targets?.length) return

    // Wrap lines in overflow hidden
    split.lines?.forEach((line) => {
      const wrapper = document.createElement('span')
      wrapper.style.cssText =
        'display:block; overflow:hidden; padding-bottom:0.1em; margin-bottom:-0.1em'
      line.parentNode?.insertBefore(wrapper, line)
      wrapper.appendChild(line)
    })

    const ctx = gsap.context(() => {
      gsap.from(targets, {
        y: direction === 'up' ? '105%' : '-105%',
        opacity: blur ? 0 : 1,
        filter: blur ? 'blur(12px)' : 'none',
        rotateX: blur ? 20 : 0,
        duration,
        delay,
        stagger,
        ease: 'power4.out',
        scrollTrigger: {
          trigger: el,
          start,
          toggleActions: once ? 'play none none none' : 'play reverse play reverse',
        },
      })
    })

    return () => {
      ctx.revert()
      split.revert()
    }
  }, [])

  return (
    // @ts-expect-error dynamic tag
    <Tag ref={ref} className={className}>
      {children}
    </Tag>
  )
}
