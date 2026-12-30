'use client'

import Lenis from 'lenis'
import { motion, useReducedMotion, useScroll, useSpring } from 'framer-motion'
import { usePathname } from 'next/navigation'
import { useEffect, useRef } from 'react'
import { LOADER_DONE_EVENT } from '@/components/site-loader'

const DEFAULT_HEADER_OFFSET = -92

function getDynamicHeaderOffset(): number {
  const header = document.querySelector<HTMLElement>('.site-header-slot')
  if (!header) return DEFAULT_HEADER_OFFSET
  const rect = header.getBoundingClientRect()
  const height = Math.round(rect.height || 80)
  return -(height + 16)
}

function queryHashTarget(hash: string): HTMLElement | null {
  if (!hash || hash === '#' || hash === '#top') return null
  const id = decodeURIComponent(hash.replace(/^#/, ''))
  if (!id) return null
  return document.getElementById(id)
}

function scrollElementToOffset(target: HTMLElement, lenis: Lenis | null, immediate: boolean) {
  const offset = getDynamicHeaderOffset()
  const isTouchViewport = window.matchMedia('(max-width: 1023px)').matches
  const top = Math.max(0, Math.round(target.getBoundingClientRect().top + window.scrollY + offset))

  if (lenis && !isTouchViewport) {
    lenis.resize()
    lenis.scrollTo(top, {
      immediate,
      force: true,
      duration: immediate ? 0 : 0.9,
    })
    if (immediate && !isBodyScrollLocked()) {
      window.scrollTo({ top, left: 0, behavior: 'instant' as ScrollBehavior })
    }
  } else {
    window.scrollTo({
      top,
      left: 0,
      behavior: (immediate ? 'instant' : 'smooth') as ScrollBehavior,
    })
  }
}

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

      const target = queryHashTarget(hash)
      if (!target) return

      scrollElementToOffset(target, lenis, false)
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
    const timers: number[] = []
    let rafId = 0
    let cancelled = false

    const cancelPending = () => {
      cancelled = true
      if (rafId) window.cancelAnimationFrame(rafId)
      timers.forEach((id) => window.clearTimeout(id))
      timers.length = 0
    }

    const runHashScroll = (hash: string) => {
      const scrollNow = () => {
        if (cancelled) return
        const target = queryHashTarget(hash)
        if (!target) return
        scrollElementToOffset(target, lenisRef.current, true)
      }

      // Initial pass + settle passes after images/layout/fonts expand on mobile & desktop
      rafId = window.requestAnimationFrame(scrollNow)
      timers.push(window.setTimeout(scrollNow, 160))
      timers.push(window.setTimeout(scrollNow, 450))
      timers.push(window.setTimeout(scrollNow, 850))
    }

    const hash = window.location.hash
    const loaderStillMounted = Boolean(document.querySelector('.site-loader'))
    const isInitialMount = firstPathRef.current
    firstPathRef.current = false

    const onUserScroll = () => cancelPending()
    const onHashChange = () => {
      const nextHash = window.location.hash
      if (nextHash && nextHash !== '#top') {
        cancelled = false
        runHashScroll(nextHash)
      }
    }

    window.addEventListener('wheel', onUserScroll, { passive: true, once: true })
    window.addEventListener('touchstart', onUserScroll, { passive: true, once: true })
    window.addEventListener('hashchange', onHashChange)

    if (hash && hash !== '#top') {
      if (loaderStillMounted || isBodyScrollLocked()) {
        const onLoaderDone = () => {
          cancelled = false
          runHashScroll(window.location.hash || hash)
        }
        window.addEventListener(LOADER_DONE_EVENT, onLoaderDone, { once: true })
        // Pre-position underneath the curtain + safety fallback if loader skipped
        timers.push(window.setTimeout(() => {
          if (!isBodyScrollLocked()) runHashScroll(window.location.hash || hash)
        }, 120))
        return () => {
          cancelPending()
          window.removeEventListener(LOADER_DONE_EVENT, onLoaderDone)
          window.removeEventListener('wheel', onUserScroll)
          window.removeEventListener('touchstart', onUserScroll)
          window.removeEventListener('hashchange', onHashChange)
        }
      }
      runHashScroll(hash)
    } else if (!isInitialMount) {
      if (lenisRef.current) {
        lenisRef.current.scrollTo(0, { immediate: true, force: true })
      } else {
        window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior })
      }
    }

    return () => {
      cancelPending()
      window.removeEventListener('wheel', onUserScroll)
      window.removeEventListener('touchstart', onUserScroll)
      window.removeEventListener('hashchange', onHashChange)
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
