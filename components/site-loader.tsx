'use client'

import Image from 'next/image'
import { motion, useReducedMotion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { useLocale } from '@/components/locale-provider'
import type { SiteLocale } from '@/components/site-architecture'

export const LOADER_DONE_EVENT = 'espace-layene-loader-done'

const MIN_VISIBLE_MS = 1550
const MAX_WAIT_MS = 2200
const EXIT_DURATION_MS = 720
const REDUCED_VISIBLE_MS = 260
const REDUCED_EXIT_MS = 260

const CURTAIN_EASE = [0.76, 0, 0.24, 1] as const
const STROKE_EASE = [0.22, 1, 0.36, 1] as const

const copy: Record<SiteLocale, { loadingLabel: string; motto: string }> = {
  FR: {
    loadingLabel: 'Chargement d’Espace Layène',
    motto: 'Une vitrine du Mahdi et du Messie (PSE)',
  },
  AR: {
    loadingLabel: 'جاري تحميل فضاء لايين',
    motto: 'نافذة على المهدي والمسيح عليهما السلام',
  },
  WO: {
    loadingLabel: 'Espace Layène ngi ubbiku',
    motto: 'Nataalu Al Mahdi ak Al Massih (PSE)',
  },
}

const RIGHT_SHIELD =
  'M 100 3 C 107 3 114 7 120 12 L 176 50 C 188 58 194 68 193 82 L 185 144 C 180 176 149 197 100 197'
const LEFT_SHIELD =
  'M 100 3 C 93 3 86 7 80 12 L 24 50 C 12 58 6 68 7 82 L 15 144 C 20 176 51 197 100 197'

/**
 * Minimalist full-screen architectural intro loader tracing the Espace Layène shield logo
 * before lifting like a curtain to reveal the page.
 */
export function SiteLoader() {
  const { locale } = useLocale()
  const prefersReduced = useReducedMotion()
  const t = copy[locale]

  const [phase, setPhase] = useState<'loading' | 'leaving' | 'done'>('loading')

  useEffect(() => {
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    let exited = false
    let unmountTimer: number | undefined
    let minTimer: number | undefined
    let maxTimer: number | undefined

    const exitDuration = prefersReduced ? REDUCED_EXIT_MS : EXIT_DURATION_MS

    const startExit = () => {
      if (exited) return
      exited = true
      document.body.style.overflow = previousOverflow
      setPhase('leaving')
      window.dispatchEvent(new Event(LOADER_DONE_EVENT))
      unmountTimer = window.setTimeout(() => setPhase('done'), exitDuration + 40)
    }

    if (prefersReduced) {
      minTimer = window.setTimeout(startExit, REDUCED_VISIBLE_MS)
    } else {
      let minElapsed = false
      let pageLoaded = document.readyState === 'complete'

      const tryExit = () => {
        if (minElapsed && pageLoaded) {
          startExit()
        }
      }

      const onLoad = () => {
        pageLoaded = true
        tryExit()
      }

      window.addEventListener('load', onLoad, { once: true })
      minTimer = window.setTimeout(() => {
        minElapsed = true
        tryExit()
      }, MIN_VISIBLE_MS)
      maxTimer = window.setTimeout(startExit, MAX_WAIT_MS)

      return () => {
        document.body.style.overflow = previousOverflow
        window.removeEventListener('load', onLoad)
        if (minTimer) window.clearTimeout(minTimer)
        if (maxTimer) window.clearTimeout(maxTimer)
        if (unmountTimer) window.clearTimeout(unmountTimer)
      }
    }

    return () => {
      document.body.style.overflow = previousOverflow
      if (minTimer) window.clearTimeout(minTimer)
      if (maxTimer) window.clearTimeout(maxTimer)
      if (unmountTimer) window.clearTimeout(unmountTimer)
    }
  }, [prefersReduced])

  if (phase === 'done') return null

  const isLeaving = phase === 'leaving'

  function handleSkip() {
    if (phase !== 'loading') return
    document.body.style.overflow = ''
    setPhase('leaving')
    window.dispatchEvent(new Event(LOADER_DONE_EVENT))
    window.setTimeout(
      () => setPhase('done'),
      (prefersReduced ? REDUCED_EXIT_MS : EXIT_DURATION_MS) + 40,
    )
  }

  return (
    <motion.div
      className="site-loader"
      role="status"
      aria-live="polite"
      aria-label={t.loadingLabel}
      dir={locale === 'AR' ? 'rtl' : 'ltr'}
      onClick={handleSkip}
      initial={false}
      animate={
        isLeaving
          ? prefersReduced
            ? { opacity: 0 }
            : { clipPath: 'inset(0% 0% 100% 0%)' }
          : prefersReduced
            ? { opacity: 1 }
            : { clipPath: 'inset(0% 0% 0% 0%)' }
      }
      transition={{
        duration: (prefersReduced ? REDUCED_EXIT_MS : EXIT_DURATION_MS) / 1000,
        ease: CURTAIN_EASE,
      }}
      style={{ pointerEvents: isLeaving ? 'none' : 'auto' }}
    >
      <div className="site-loader-glow" aria-hidden="true" />
      <div className="site-loader-ring site-loader-ring--outer" aria-hidden="true" />
      <div className="site-loader-ring site-loader-ring--inner" aria-hidden="true" />

      <motion.div
        className="site-loader-core"
        animate={isLeaving && !prefersReduced ? { y: -28, opacity: 0 } : { y: 0, opacity: 1 }}
        transition={{ duration: 0.42, ease: STROKE_EASE }}
      >
        <div className="site-loader-emblem">
          <svg
            className="site-loader-trace"
            viewBox="0 0 200 200"
            fill="none"
            aria-hidden="true"
          >
            <motion.path
              d={RIGHT_SHIELD}
              stroke="#F2D67D"
              strokeWidth="1.6"
              strokeLinecap="round"
              initial={prefersReduced ? { pathLength: 1, opacity: 0.85 } : { pathLength: 0, opacity: 0.9 }}
              animate={{ pathLength: 1, opacity: 0.95 }}
              transition={{ duration: prefersReduced ? 0 : 0.78, ease: STROKE_EASE }}
            />
            <motion.path
              d={LEFT_SHIELD}
              stroke="#F2D67D"
              strokeWidth="1.6"
              strokeLinecap="round"
              initial={prefersReduced ? { pathLength: 1, opacity: 0.85 } : { pathLength: 0, opacity: 0.9 }}
              animate={{ pathLength: 1, opacity: 0.95 }}
              transition={{ duration: prefersReduced ? 0 : 0.78, ease: STROKE_EASE }}
            />
            <motion.path
              d="M 52 138 Q 76 112 100 84 Q 124 112 148 138"
              stroke="rgba(255,255,255,0.6)"
              strokeWidth="1.3"
              strokeLinecap="round"
              initial={prefersReduced ? { pathLength: 1, opacity: 0 } : { pathLength: 0, opacity: 0 }}
              animate={prefersReduced ? { opacity: 0 } : { pathLength: 1, opacity: [0, 0.85, 0] }}
              transition={{ duration: 0.7, delay: 0.28, ease: STROKE_EASE }}
            />
            <motion.path
              d="M 65 148 Q 82 128 100 108 Q 118 128 135 148"
              stroke="rgba(255,255,255,0.45)"
              strokeWidth="1.2"
              strokeLinecap="round"
              initial={prefersReduced ? { pathLength: 1, opacity: 0 } : { pathLength: 0, opacity: 0 }}
              animate={prefersReduced ? { opacity: 0 } : { pathLength: 1, opacity: [0, 0.75, 0] }}
              transition={{ duration: 0.62, delay: 0.36, ease: STROKE_EASE }}
            />
          </svg>

          <motion.div
            className="site-loader-logo-shell"
            initial={prefersReduced ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.88 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{
              duration: prefersReduced ? 0 : 0.58,
              delay: prefersReduced ? 0 : 0.42,
              ease: STROKE_EASE,
            }}
          >
            <Image
              src="/images/logo-espace-layene-header.png"
              alt=""
              width={180}
              height={180}
              sizes="(max-width: 640px) 96px, 112px"
              loading="eager"
              className="site-loader-logo"
            />
            {!prefersReduced ? (
              <span className="site-loader-sheen-mask" aria-hidden="true">
                <motion.span
                  className="site-loader-sheen"
                  initial={{ x: '-140%' }}
                  animate={{ x: '160%' }}
                  transition={{ duration: 0.9, delay: 0.72, ease: STROKE_EASE }}
                />
              </span>
            ) : null}
          </motion.div>
        </div>

        <div className="site-loader-wordmark-mask">
          <motion.p
            className="site-loader-wordmark"
            initial={prefersReduced ? { y: 0, opacity: 1 } : { y: '110%', opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{
              duration: prefersReduced ? 0 : 0.52,
              delay: prefersReduced ? 0 : 0.56,
              ease: STROKE_EASE,
            }}
          >
            ESPACE <span>LAYÈNE</span>
          </motion.p>
        </div>

        <div className="site-loader-progress-track" aria-hidden="true">
          <motion.span
            className="site-loader-progress-fill"
            initial={prefersReduced ? { scaleX: 1 } : { scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{
              duration: prefersReduced ? 0 : 1.32,
              delay: prefersReduced ? 0 : 0.14,
              ease: [0.32, 0.72, 0.25, 1],
            }}
          />
        </div>

        <motion.p
          className="site-loader-motto"
          initial={prefersReduced ? { opacity: 0.72 } : { opacity: 0 }}
          animate={{ opacity: 0.72 }}
          transition={{ duration: prefersReduced ? 0 : 0.5, delay: prefersReduced ? 0 : 0.78 }}
        >
          {t.motto}
        </motion.p>
      </motion.div>

      <span className="site-loader-edge" aria-hidden="true" />
    </motion.div>
  )
}
