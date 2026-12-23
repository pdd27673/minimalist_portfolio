'use client'

import { useEffect, useRef } from 'react'

/**
 * A soft accent glow that tracks the cursor. Rendered in the root layout, outside
 * the animated page wrapper, so its fixed layer covers the whole viewport.
 * Inert on touch and reduced-motion.
 */
export function Spotlight() {
  const glowRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const glow = glowRef.current
    if (
      !glow ||
      window.matchMedia('(pointer: coarse)').matches ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return
    }

    const onMove = (e: MouseEvent) => {
      glow.style.setProperty('--x', `${e.clientX}px`)
      glow.style.setProperty('--y', `${e.clientY}px`)
      glow.style.opacity = '1'
    }
    const onLeave = () => {
      glow.style.opacity = '0'
    }

    window.addEventListener('mousemove', onMove)
    document.addEventListener('mouseleave', onLeave)
    return () => {
      window.removeEventListener('mousemove', onMove)
      document.removeEventListener('mouseleave', onLeave)
    }
  }, [])

  return <div ref={glowRef} aria-hidden className="spotlight pointer-events-none fixed inset-0 -z-10" />
}
