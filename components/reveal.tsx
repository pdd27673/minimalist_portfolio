'use client'

import { useEffect, useRef, type ReactNode } from 'react'
import { cn } from '@/lib/utils'

interface RevealProps {
  children: ReactNode
  className?: string
  as?: 'div' | 'section'
  id?: string
}

/**
 * Fades its children in the first time they scroll into view. The hidden
 * starting state only applies when scripting is on and motion is allowed
 * (see globals.css), so the content is never lost without JavaScript.
 */
export function Reveal({ children, className, as: Tag = 'div', id }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        el.dataset.shown = ''
        io.disconnect()
      },
      { rootMargin: '0px 0px -6% 0px' },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <Tag ref={ref} id={id} className={cn('reveal', className)}>
      {children}
    </Tag>
  )
}
