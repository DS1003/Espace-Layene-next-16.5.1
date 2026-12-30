'use client'

import Image from 'next/image'
import { usePathname } from 'next/navigation'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { useCallback, useEffect, useRef, useState } from 'react'
import { useLocale } from '@/components/locale-provider'
import { LOADER_DONE_EVENT } from '@/components/site-loader'
import type { SiteLocale } from '@/components/site-architecture'

const GREETING = 'Laye Laye, Laye Makhtar !'
const AVATAR_NAME = 'Samba Laye'
const AUTO_COMPACT_DELAY_MS = 3200

const labels: Record<SiteLocale, { region: string; show: string; hide: string; replay: string; avatar: string }> = {
  FR: {
    region: 'Salutation layène de bienvenue',
    show: 'Afficher la salutation « Laye Laye, Laye Makhtar »',
    hide: 'Masquer la salutation',
    replay: 'Laye Laye, Laye Makhtar ! — cliquer pour saluer à nouveau',
    avatar: 'Samba Laye, jeune fidèle layène en tenue blanche vous accueillant',
  },
  AR: {
    region: 'تحية الترحيب اللايينية',
    show: 'إظهار التحية « Laye Laye, Laye Makhtar »',
    hide: 'إخفاء التحية',
    replay: 'Laye Laye, Laye Makhtar ! — انقر للتحية مجدداً',
    avatar: 'سامبا لاي، شاب لاييني بلباس أبيض يرحب بكم',
  },
  WO: {
    region: 'Nuyoo dalal Layène',
    show: 'Wone nuyoo « Laye Laye, Laye Makhtar »',
    hide: 'Nëbb nuyoo bi',
    replay: 'Laye Laye, Laye Makhtar ! — bësal ngir nuyu ku bees',
    avatar: 'Samba Laye, ndaw Layène ci yére yu weex di la nuyu',
  },
}

/**
 * Welcoming Layène character with a single speech bubble greeting: "Laye Laye, Laye Makhtar !".
 * Appears full-size on arrival, then smoothly compacts after ~3s to free visual space.
 * Clicking the character expands/collapses it; clicking the bubble replays the greeting.
 */
export function WelcomeAvatar() {
  const { locale } = useLocale()
  const pathname = usePathname()
  const prefersReduced = useReducedMotion()
  const t = labels[locale]
  const isArabic = locale === 'AR'

  const [ready, setReady] = useState(false)
  const [isOpen, setIsOpen] = useState(false)
  const [isCompact, setIsCompact] = useState(false)
  const [isHovered, setIsHovered] = useState(false)
  const [hop, setHop] = useState(0)
  const collapseTimerRef = useRef<number | null>(null)

  const clearCollapseTimer = useCallback(() => {
    if (collapseTimerRef.current !== null) {
      window.clearTimeout(collapseTimerRef.current)
      collapseTimerRef.current = null
    }
  }, [])

  const scheduleAutoCompact = useCallback(() => {
    clearCollapseTimer()
    collapseTimerRef.current = window.setTimeout(() => {
      setIsOpen(false)
      setIsCompact(true)
      collapseTimerRef.current = null
    }, AUTO_COMPACT_DELAY_MS)
  }, [clearCollapseTimer])

  useEffect(() => {
    const raf = window.requestAnimationFrame(() => setReady(true))
    let opened = false
    let timer: number | undefined

    const openGreeting = (delay = 380) => {
      if (opened) return
      opened = true
      timer = window.setTimeout(() => {
        setIsCompact(false)
        setIsOpen(true)
      }, delay)
    }

    const onLoaderDone = () => openGreeting(360)
    window.addEventListener(LOADER_DONE_EVENT, onLoaderDone, { once: true })
    const fallback = window.setTimeout(() => openGreeting(0), 2800)

    return () => {
      window.cancelAnimationFrame(raf)
      window.removeEventListener(LOADER_DONE_EVENT, onLoaderDone)
      window.clearTimeout(fallback)
      if (timer) window.clearTimeout(timer)
      clearCollapseTimer()
    }
  }, [clearCollapseTimer])

  // Auto-compact Samba Laye and hide bubble ~3.2s after opening, paused while hovered.
  useEffect(() => {
    if (!isOpen || isHovered) {
      clearCollapseTimer()
      return
    }
    scheduleAutoCompact()
    return clearCollapseTimer
  }, [isOpen, isHovered, hop, clearCollapseTimer, scheduleAutoCompact])

  if (!ready || pathname === '/jy-serai') return null

  function toggleBubble() {
    clearCollapseTimer()
    if (isOpen) {
      setIsOpen(false)
      setIsCompact(true)
    } else {
      setIsCompact(false)
      setIsOpen(true)
    }
    setHop((h) => h + 1)
  }

  function replayGreeting() {
    setHop((h) => h + 1)
  }

  return (
    <aside
      className={`welcome-avatar-dock ${isCompact ? 'is-compact' : ''}`}
      lang={locale.toLowerCase()}
      dir={isArabic ? 'rtl' : 'ltr'}
      aria-label={t.region}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="welcome-avatar-stage">
        <AnimatePresence>
          {isOpen ? (
            <motion.button
              key="welcome-bubble"
              type="button"
              className="welcome-bubble"
              onClick={replayGreeting}
              aria-label={t.replay}
              initial={prefersReduced ? { opacity: 0 } : { opacity: 0, scale: 0.6, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={prefersReduced ? { opacity: 0 } : { opacity: 0, scale: 0.72, y: 6 }}
              transition={{ type: 'spring', stiffness: 420, damping: 26 }}
            >
              <motion.span
                key={hop}
                className="welcome-bubble-text"
                initial={prefersReduced || hop === 0 ? false : { scale: 0.86, rotate: -2 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ type: 'spring', stiffness: 520, damping: 14 }}
              >
                {GREETING}
              </motion.span>
            </motion.button>
          ) : null}
        </AnimatePresence>

        <button
          type="button"
          className="welcome-avatar-character"
          onClick={toggleBubble}
          aria-label={isOpen ? t.hide : t.show}
          aria-expanded={isOpen}
        >
          <motion.span
            className="welcome-avatar-float"
            animate={prefersReduced ? undefined : { y: isCompact ? [0, -2.5, 0] : [0, -4, 0] }}
            transition={prefersReduced ? undefined : { duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
          >
            <motion.span
              key={hop}
              className="welcome-avatar-hop"
              initial={false}
              animate={
                prefersReduced || hop === 0
                  ? undefined
                  : { y: [0, -14, 0, -5, 0], rotate: [0, -3, 2, 0, 0] }
              }
              transition={{ duration: 0.6, ease: 'easeOut' }}
            >
              <Image
                src="/images/avatar-accueil-layene.png"
                alt={t.avatar}
                width={220}
                height={243}
                sizes="(max-width: 767px) 74px, 118px"
                className="welcome-avatar-img"
              />
            </motion.span>
          </motion.span>
          <motion.span
            className="welcome-avatar-name"
            initial={false}
            animate={
              isCompact
                ? { opacity: 0, x: '-50%', y: -2 }
                : { opacity: 1, x: '-50%', y: 0 }
            }
            transition={{ duration: prefersReduced ? 0 : 0.28, ease: [0.22, 1, 0.36, 1] }}
            aria-hidden={isCompact}
          >
            {AVATAR_NAME}
          </motion.span>
        </button>
      </div>
    </aside>
  )
}
