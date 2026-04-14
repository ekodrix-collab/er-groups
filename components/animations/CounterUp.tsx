'use client'

import { useRef, useEffect } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

interface CounterUpProps {
  from?: number
  to: number
  duration?: number
  prefix?: string
  suffix?: string
  className?: string
  ease?: string
  decimals?: number
}

export function CounterUp({
  from = 0,
  to,
  duration = 2.5,
  prefix = '',
  suffix = '',
  className = '',
  ease = 'power2.out',
  decimals = 0,
}: CounterUpProps) {
  const ref = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    if (!ref.current) return
    const el = ref.current
    const obj = { val: from }

    el.textContent = `${prefix}${from}${suffix}`

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: el,
        start: 'top 85%',
        once: true,
        onEnter: () => {
          gsap.to(obj, {
            val: to,
            duration,
            ease,
            onUpdate: () => {
              const formatted = obj.val
                .toFixed(decimals)
                .replace(/\B(?=(\d{3})+(?!\d))/g, ',')
              el.textContent = `${prefix}${formatted}${suffix}`
            },
          })
        },
      })
    })

    return () => ctx.revert()
  }, [to])

  return <span ref={ref} className={className} />
}
