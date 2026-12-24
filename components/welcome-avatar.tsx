'use client'

import Image from 'next/image'
import { usePathname } from 'next/navigation'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { useLocale } from '@/components/locale-provider'
import { LOADER_DONE_EVENT } from '@/components/site-loader'
import type { SiteLocale } from '@/components/site-architecture'

const GREETING = 'Laye Laye, Laye Makhtar !'
const AVATAR_NAME = 'Samba Laye'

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
 * Clicking the character toggles the bubble; clicking the bubble replays the greeting.
 */
export function WelcomeAvatar() {
  const { locale } = useLocale()
  const pathname = usePathname()
  const prefersReduced = useReducedMotion()
  const t = labels[locale]
  const isArabic = locale === 'AR'

  const [ready, setReady] = useState(false)
  const [isOpen, setIsOpen] = useState(false)
  const [hop, setHop] = useState(0)

  useEffect(() => {
    setReady(true)
    let opened = false
    let timer: number | undefined

    const openGreeting = (delay = 380) => {
      if (opened) return
      opened = true
      timer = window.setTimeout(() => setIsOpen(true), delay)
    }

    const onLoaderDone = () => openGreeting(360)
    window.addEventListener(LOADER_DONE_EVENT, onLoaderDone, { once: true })
    const fallback = window.setTimeout(() => openGreeting(0), 2800)

    return () => {
      window.removeEventListener(LOADER_DONE_EVENT, onLoaderDone)
      window.clearTimeout(fallback)
      if (timer) window.clearTimeout(timer)
    }
  }, [])

  if (!ready || pathname === '/jy-serai') return null

  function toggleBubble() {
    setIsOpen((open) => !open)
    setHop((h) => h + 1)
  }

  function replayGreeting() {
    setHop((h) => h + 1)
  }

  return (
    <aside
      className="welcome-avatar-dock"
      lang={locale.toLowerCase()}
      dir={isArabic ? 'rtl' : 'ltr'}
      aria-label={t.region}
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
              exit={prefersReduced ? { opacity: 0 } : { opacity: 0, scale: 0.7, y: 8 }}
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
            animate={prefersReduced ? undefined : { y: [0, -4, 0] }}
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
                className="welcome-avatar-img"
              />
            </motion.span>
          </motion.span>
          <span className="welcome-avatar-name">{AVATAR_NAME}</span>
        </button>
      </div>
    </aside>
  )
}
