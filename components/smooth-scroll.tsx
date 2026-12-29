'use client'

import Lenis from 'lenis'
import { motion, useReducedMotion, useScroll, useSpring } from 'framer-motion'
import { usePathname } from 'next/navigation'
import { useEffect, useRef } from 'react'

const HEADER_OFFSET = -92

function isBodyScrollLocked() {
  return (
    document.body.style.overflow === 'hidden' ||
    document.documentElement.style.overflow === 'hidden'
  )
}

/**
 * Provides velvety inertial wheel scrolling (Lenis), clean anchor offsets, route-top resets,
 * and a whisper-thin top scroll progress hairline while preserving native mobile touch scroll.
 */
export function SmoothScrollProvider() {
  const pathname = usePathname()
  const prefersReduced = useReducedMotion()
  const lenisRef = useRef<Lenis | null>(null)
  const firstPathRef = useRef(true)

  const { scrollYProgress } = useScroll()
  const smoothScaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  })

  useEffect(() => {
    if (prefersReduced) {
      lenisRef.current?.destroy()
      lenisRef.current = null
      return
    }

    const lenis = new Lenis({
      autoRaf: true,
      lerp: 0.095,
      smoothWheel: true,
      syncTouch: false,
      wheelMultiplier: 0.95,
      anchors: false,
    })

    lenisRef.current = lenis

    const syncLock = () => {
      if (isBodyScrollLocked()) {
        lenis.stop()
      } else {
        lenis.start()
      }
    }

    syncLock()

    const observer = new MutationObserver(syncLock)
    observer.observe(document.body, { attributes: true, attributeFilter: ['style'] })
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['style'] })

    const handleAnchorClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0) return
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return

      const anchor = (event.target as Element | null)?.closest('a[href^="#"]') as
        | HTMLAnchorElement
        | null
      if (!anchor) return

      const hash = anchor.getAttribute('href')
      if (!hash || hash === '#') return

      event.preventDefault()

      if (hash === '#top') {
        lenis.scrollTo(0, { duration: 1.05 })
        window.history.replaceState(null, '', `${window.location.pathname}${window.location.search}`)
        return
      }

      let target: Element | null = null
      try {
        target = document.querySelector(hash)
      } catch {
        target = null
      }

      if (!target) return

      lenis.scrollTo(target as HTMLElement, { offset: HEADER_OFFSET, duration: 1.05 })
      window.history.replaceState(null, '', hash)
    }

    document.addEventListener('click', handleAnchorClick)

    return () => {
      document.removeEventListener('click', handleAnchorClick)
      observer.disconnect()
      lenis.destroy()
      lenisRef.current = null
    }
  }, [prefersReduced])

  useEffect(() => {
    if (firstPathRef.current) {
      firstPathRef.current = false
      return
    }

    const lenis = lenisRef.current
    const hash = window.location.hash

    if (hash && hash !== '#top') {
      let target: Element | null = null
      try {
        target = document.querySelector(hash)
      } catch {
        target = null
      }
      if (target) {
        if (lenis) {
          lenis.scrollTo(target as HTMLElement, { offset: HEADER_OFFSET, immediate: true })
        } else {
          target.scrollIntoView({ behavior: 'auto' })
        }
        return
      }
    }

    if (lenis) {
      lenis.scrollTo(0, { immediate: true })
    } else {
      window.scrollTo({ top: 0, left: 0, behavior: 'auto' })
    }
  }, [pathname])

  if (prefersReduced) return null

  return (
    <motion.div
      className="scroll-progress-bar"
      aria-hidden="true"
      style={{ scaleX: smoothScaleX }}
    />
  )
}
