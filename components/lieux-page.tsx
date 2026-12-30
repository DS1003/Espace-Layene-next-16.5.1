'use client'

import '@/app/styles/subpages.css'
import { useEffect, useMemo, useRef, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import ArrowLeft from 'reicon-react/icons/ArrowLeft'
import ArrowRight from 'reicon-react/icons/ArrowRight'
import ArrowUpRight from 'reicon-react/icons/ArrowUpRight'
import Book from 'reicon-react/icons/Book'
import Calendar from 'reicon-react/icons/Calendar'
import Check from 'reicon-react/icons/Check'
import Clock from 'reicon-react/icons/Clock'
import Compass from 'reicon-react/icons/Compass'
import Copy from 'reicon-react/icons/Copy'
import Crown from 'reicon-react/icons/Crown'
import Headphone from 'reicon-react/icons/Headphone'
import History from 'reicon-react/icons/History'
import InfoCircle from 'reicon-react/icons/InfoCircle'
import Location from 'reicon-react/icons/Location'
import Minus from 'reicon-react/icons/Minus'
import Pause from 'reicon-react/icons/Pause'
import Play from 'reicon-react/icons/Play'
import Plus from 'reicon-react/icons/Plus'
import Search from 'reicon-react/icons/Search'
import Users from 'reicon-react/icons/Users'
import Volume from 'reicon-react/icons/Volume'
import { EditorialProse } from '@/components/editorial-text'
import { useLocale } from '@/components/locale-provider'
import { MotionReveal, MotionStagger, MotionStaggerItem } from '@/components/motion-reveal'
import { SiteFooter } from '@/components/site-footer'
import { SiteNavigation } from '@/components/site-navigation'
import {
  getLieuxSectionBySlug,
  KHALIF_PREVIEW_LIST,
  LIEUX_PREVIEW_LIST,
  LIEUX_SECTIONS,
  LIEUX_UI_COPY,
  type CompagnonsDataset,
  type KhalifEntry,
  type LieuFilter,
  type LieuSaintEntry,
  type LieuxAudioTrack,
  type LieuxSlug,
} from '@/lib/lieux-content'

function formatClock(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return '0:00'
  const total = Math.floor(seconds)
  const mins = Math.floor(total / 60)
  const secs = total % 60
  return `${mins}:${String(secs).padStart(2, '0')}`
}

function getInitials(name: string): string {
  const words = name
    .replace(/\(.*?\)/g, '')
    .split(/\s+/)
    .filter((w) => w.length > 1 && !/^(de|du|la|le|les|al|el|dit)$/i.test(w))
  if (words.length === 0) return 'EL'
  if (words.length === 1) return words[0].slice(0, 2).toUpperCase()
  return `${words[0][0]}${words[words.length - 1][0]}`.toUpperCase()
}

function LieuxAudioPlayer({
  tracks,
  labels,
}: {
  tracks: LieuxAudioTrack[]
  labels: {
    playLabel: string
    pauseLabel: string
    muteLabel: string
    unmuteLabel: string
    seekLabel: string
    audioSectionTitle: string
    audioError: string
  }
}) {
  const audioRef = useRef<HTMLAudioElement | null>(null)
  const [activeIdx, setActiveIdx] = useState(0)
  const [isPlaying, setIsPlaying] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [isMuted, setIsMuted] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const [hasError, setHasError] = useState(false)

  const track = tracks[activeIdx] ?? tracks[0]

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.muted = isMuted
    }
  }, [isMuted])

  if (!track) return null

  const switchTrack = (nextIndex: number) => {
    if (nextIndex === activeIdx) return
    if (audioRef.current) {
      audioRef.current.pause()
      audioRef.current.currentTime = 0
    }
    setActiveIdx(nextIndex)
    setIsPlaying(false)
    setIsLoading(false)
    setCurrentTime(0)
    setDuration(0)
    setHasError(false)
  }

  const handleTogglePlay = async () => {
    const el = audioRef.current
    if (!el) return
    setHasError(false)
    if (el.paused) {
      try {
        setIsLoading(true)
        await el.play()
        setIsPlaying(true)
        setIsLoading(false)
      } catch (err) {
        setIsLoading(false)
        if (err instanceof DOMException && err.name === 'AbortError') return
        setIsPlaying(false)
        setHasError(true)
      }
    } else {
      el.pause()
      setIsPlaying(false)
      setIsLoading(false)
    }
  }

  const handleSeek = (value: number) => {
    const el = audioRef.current
    if (!el) return
    el.currentTime = value
    setCurrentTime(value)
  }

  const progressPct = duration > 0 ? Math.min(100, (currentTime / duration) * 100) : 0

  return (
    <div className="poesies-audio-card" aria-label={labels.audioSectionTitle}>
      <audio
        key={track.url}
        ref={audioRef}
        src={track.url}
        preload="metadata"
        onLoadedMetadata={(e) => {
          setDuration(e.currentTarget.duration || 0)
          setHasError(false)
        }}
        onDurationChange={(e) => {
          if (Number.isFinite(e.currentTarget.duration)) {
            setDuration(e.currentTarget.duration)
          }
        }}
        onCanPlay={() => setIsLoading(false)}
        onWaiting={() => setIsLoading(true)}
        onPlaying={() => {
          setIsLoading(false)
          setIsPlaying(true)
        }}
        onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
        onEnded={() => {
          setIsPlaying(false)
          setIsLoading(false)
          setCurrentTime(0)
        }}
        onPause={() => {
          setIsPlaying(false)
          setIsLoading(false)
        }}
        onPlay={() => setIsPlaying(true)}
        onError={() => {
          setIsPlaying(false)
          setIsLoading(false)
          setHasError(true)
        }}
      />

      <div className="poesies-audio-top">
        <span className="poesies-audio-kicker">
          <Headphone size={14} aria-hidden="true" />
          <span>{labels.audioSectionTitle}</span>
        </span>
        {tracks.length > 1 ? (
          <span className="poesies-audio-count">
            {activeIdx + 1} / {tracks.length}
          </span>
        ) : null}
      </div>

      {tracks.length > 1 ? (
        <div className="lieux-audio-tracks" role="tablist" aria-label={labels.audioSectionTitle}>
          {tracks.map((item, idx) => (
            <button
              key={item.url}
              type="button"
              role="tab"
              aria-selected={idx === activeIdx}
              className={`lieux-audio-track-pill ${idx === activeIdx ? 'is-active' : ''}`}
              onClick={() => switchTrack(idx)}
            >
              <span>{item.label}</span>
            </button>
          ))}
        </div>
      ) : null}

      <div className="poesies-audio-controls">
        <button
          type="button"
          className={`poesies-audio-play ${isLoading ? 'is-loading' : ''}`}
          onClick={handleTogglePlay}
          aria-label={isPlaying ? labels.pauseLabel : labels.playLabel}
        >
          {isPlaying ? (
            <Pause size={18} weight="Filled" aria-hidden="true" />
          ) : (
            <Play size={18} weight="Filled" aria-hidden="true" />
          )}
        </button>

        <div className="poesies-audio-main">
          <div className="poesies-audio-meta">
            <div className="poesies-audio-track-text">
              <strong>{track.label}</strong>
              {track.sublabel ? <span>{track.sublabel}</span> : null}
            </div>
            <span className="poesies-audio-time">
              {formatClock(currentTime)}
              <span aria-hidden="true"> / </span>
              {formatClock(duration)}
            </span>
          </div>

          <input
            type="range"
            min={0}
            max={duration || 1}
            step={0.25}
            value={Math.min(currentTime, duration || 1)}
            disabled={duration <= 0}
            onChange={(e) => handleSeek(Number(e.target.value))}
            aria-label={labels.seekLabel}
            className="poesies-audio-range"
            style={{ '--progress-pct': `${progressPct}%` } as React.CSSProperties}
          />
        </div>

        <button
          type="button"
          className={`poesies-audio-mute ${isMuted ? 'is-muted' : ''}`}
          onClick={() => setIsMuted((prev) => !prev)}
          aria-label={isMuted ? labels.unmuteLabel : labels.muteLabel}
          aria-pressed={isMuted}
        >
          <Volume size={17} aria-hidden="true" />
        </button>
      </div>

      {hasError ? <p className="poesies-audio-error">{labels.audioError}</p> : null}
    </div>
  )
}

const EMPTY_LIEUX: LieuSaintEntry[] = []
const EMPTY_KHALIFS: KhalifEntry[] = []
const EMPTY_COMPAGNONS: CompagnonsDataset = { introParagraphs: [], items: [] }

export function LieuxPage({
  slug,
  lieuxSaints = EMPTY_LIEUX,
  khalifs = EMPTY_KHALIFS,
  compagnons = EMPTY_COMPAGNONS,
  initialItemId,
}: {
  slug: LieuxSlug
  lieuxSaints?: LieuSaintEntry[]
  khalifs?: KhalifEntry[]
  compagnons?: CompagnonsDataset
  initialItemId?: string
}) {
  const { locale } = useLocale()
  const ui = LIEUX_UI_COPY[locale]
  const isArabic = locale === 'AR'
  const notesLabel =
    locale === 'AR' ? 'الهوامش والمراجع' : locale === 'WO' ? 'Tektal yi' : 'Notes & références'

  const isOverview = slug === ''
  const isLieuxSaints = slug === 'lieux-saints'
  const isKhalifs = slug === 'khalifs'
  const isCompagnons = slug === 'compagnons'

  const section = !isOverview ? getLieuxSectionBySlug(slug) : undefined
  const sectionIdx = section ? LIEUX_SECTIONS.findIndex((s) => s.slug === section.slug) : -1
  const prevSection = sectionIdx > 0 ? LIEUX_SECTIONS[sectionIdx - 1] : null
  const nextSection =
    sectionIdx >= 0 && sectionIdx < LIEUX_SECTIONS.length - 1
      ? LIEUX_SECTIONS[sectionIdx + 1]
      : null

  // Shared reader controls
  const [fontStep, setFontStep] = useState<0 | 1 | 2>(1)
  const [fontFamily, setFontFamily] = useState<'serif' | 'sans'>('serif')
  const [copiedId, setCopiedId] = useState<string | null>(null)
  const stageRef = useRef<HTMLDivElement | null>(null)
  const fontSizeKey = fontStep === 0 ? 'sm' : fontStep === 2 ? 'lg' : 'md'

  // Lieux saints state
  const [lieuFilter, setLieuFilter] = useState<LieuFilter>('all')
  const [selectedLieuId, setSelectedLieuId] = useState<string>(() => {
    if (initialItemId && lieuxSaints.some((l) => l.id === initialItemId)) return initialItemId
    return lieuxSaints[0]?.id ?? ''
  })
  const [activePhotoIdx, setActivePhotoIdx] = useState(0)

  // Khalifs state
  const [selectedKhalifId, setSelectedKhalifId] = useState<string>(() => {
    if (initialItemId && khalifs.some((k) => k.id === initialItemId)) return initialItemId
    return khalifs[0]?.id ?? ''
  })

  // Compagnons state
  const [compagnonQuery, setCompagnonQuery] = useState('')
  const [selectedCompagnonId, setSelectedCompagnonId] = useState<string>(() => {
    if (initialItemId && compagnons.items.some((c) => c.id === initialItemId)) return initialItemId
    return compagnons.items[0]?.id ?? ''
  })

  // Sync URL hash and initialItemId only on route/initial change
  useEffect(() => {
    const raf = window.requestAnimationFrame(() => {
      const hash = typeof window !== 'undefined' ? window.location.hash.replace(/^#/, '') : ''
      const target = hash || initialItemId || ''

      if (slug === 'lieux-saints') {
        const matched = target && lieuxSaints.some((l) => l.id === target)
        setSelectedLieuId(matched ? target : (lieuxSaints[0]?.id ?? ''))
        setActivePhotoIdx(0)
        setLieuFilter('all')
      } else if (slug === 'khalifs') {
        const matched = target && khalifs.some((k) => k.id === target)
        setSelectedKhalifId(matched ? target : (khalifs[0]?.id ?? ''))
      } else if (slug === 'compagnons') {
        const matched = target && compagnons.items.some((c) => c.id === target)
        setSelectedCompagnonId(matched ? target : (compagnons.items[0]?.id ?? ''))
        setCompagnonQuery('')
      }
    })
    return () => window.cancelAnimationFrame(raf)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [slug, initialItemId])

  // Filtered Lieux saints
  const filteredLieux = useMemo(() => {
    if (lieuFilter === 'all') return lieuxSaints
    if (lieuFilter === 'sanctuaire') return lieuxSaints.filter((l) => l.category === 'sanctuaire')
    return lieuxSaints.filter((l) => l.category !== 'sanctuaire')
  }, [lieuxSaints, lieuFilter])

  const activeLieu = useMemo(() => {
    return (
      filteredLieux.find((l) => l.id === selectedLieuId) ??
      filteredLieux[0] ??
      lieuxSaints[0] ??
      null
    )
  }, [filteredLieux, lieuxSaints, selectedLieuId])

  const activeLieuIndex = activeLieu ? lieuxSaints.findIndex((l) => l.id === activeLieu.id) : -1
  const prevLieu = activeLieuIndex > 0 ? lieuxSaints[activeLieuIndex - 1] : null
  const nextLieu =
    activeLieuIndex >= 0 && activeLieuIndex < lieuxSaints.length - 1
      ? lieuxSaints[activeLieuIndex + 1]
      : null

  // Active Khalif
  const activeKhalif = useMemo(() => {
    return khalifs.find((k) => k.id === selectedKhalifId) ?? khalifs[0] ?? null
  }, [khalifs, selectedKhalifId])

  const activeKhalifIndex = activeKhalif
    ? khalifs.findIndex((k) => k.id === activeKhalif.id)
    : -1
  const prevKhalif = activeKhalifIndex > 0 ? khalifs[activeKhalifIndex - 1] : null
  const nextKhalif =
    activeKhalifIndex >= 0 && activeKhalifIndex < khalifs.length - 1
      ? khalifs[activeKhalifIndex + 1]
      : null

  // Filtered Compagnons
  const filteredCompagnons = useMemo(() => {
    const q = compagnonQuery.trim().toLowerCase()
    if (!q) return compagnons.items
    return compagnons.items.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.role.toLowerCase().includes(q) ||
        c.origin.toLowerCase().includes(q) ||
        c.summary.toLowerCase().includes(q),
    )
  }, [compagnons.items, compagnonQuery])

  const activeCompagnon = useMemo(() => {
    return (
      filteredCompagnons.find((c) => c.id === selectedCompagnonId) ??
      filteredCompagnons[0] ??
      compagnons.items[0] ??
      null
    )
  }, [filteredCompagnons, compagnons.items, selectedCompagnonId])

  const activeCompagnonIndex = activeCompagnon
    ? compagnons.items.findIndex((c) => c.id === activeCompagnon.id)
    : -1
  const prevCompagnon =
    activeCompagnonIndex > 0 ? compagnons.items[activeCompagnonIndex - 1] : null
  const nextCompagnon =
    activeCompagnonIndex >= 0 && activeCompagnonIndex < compagnons.items.length - 1
      ? compagnons.items[activeCompagnonIndex + 1]
      : null

  const scrollToStage = () => {
    if (typeof window === 'undefined') return
    if (window.innerWidth < 1080 && stageRef.current) {
      stageRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  const selectLieu = (id: string, scroll = false) => {
    setSelectedLieuId(id)
    setActivePhotoIdx(0)
    setCopiedId(null)
    if (typeof window !== 'undefined') {
      window.history.replaceState(null, '', `#${id}`)
    }
    if (scroll) scrollToStage()
  }

  const selectKhalif = (id: string, scroll = false) => {
    setSelectedKhalifId(id)
    setCopiedId(null)
    if (typeof window !== 'undefined') {
      window.history.replaceState(null, '', `#${id}`)
    }
    if (scroll) scrollToStage()
  }

  const selectCompagnon = (id: string, scroll = false) => {
    setSelectedCompagnonId(id)
    setCopiedId(null)
    if (typeof window !== 'undefined') {
      window.history.replaceState(null, '', `#${id}`)
    }
    if (scroll) scrollToStage()
  }

  const handleCopy = async (id: string, title: string, paragraphs: string[]) => {
    try {
      await navigator.clipboard.writeText(`${title}\n\n${paragraphs.join('\n\n')}`)
      setCopiedId(id)
      window.setTimeout(() => setCopiedId((curr) => (curr === id ? null : curr)), 2200)
    } catch {
      // Clipboard may be unavailable
    }
  }

  const heroImage = section ? section.heroImage : '/images/lieux/lieu-diamalaye-yoff.jpg'
  const heroKicker = section ? section.kicker[locale] : ui.overviewKicker
  const heroTitle = section ? section.title[locale] : ui.overviewTitle
  const heroLead = section ? section.lead[locale] : ui.overviewLead

  const readerToolbar = (id: string, title: string, paragraphs: string[]) => (
    <div className="poesies-stage-tools">
      <div className="editorial-font-toggle" role="group" aria-label="Style typographique">
        <button
          type="button"
          className={fontFamily === 'serif' ? 'is-active' : ''}
          onClick={() => setFontFamily('serif')}
          aria-pressed={fontFamily === 'serif'}
        >
          {ui.fontSerifLabel}
        </button>
        <button
          type="button"
          className={fontFamily === 'sans' ? 'is-active' : ''}
          onClick={() => setFontFamily('sans')}
          aria-pressed={fontFamily === 'sans'}
        >
          {ui.fontSansLabel}
        </button>
      </div>

      <div className="poesies-font-stepper" role="group" aria-label="Taille du texte">
        <button
          type="button"
          onClick={() => setFontStep((s) => (s > 0 ? ((s - 1) as 0 | 1 | 2) : 0))}
          disabled={fontStep === 0}
          aria-label={ui.fontSmaller}
        >
          <Minus size={13} aria-hidden="true" />
        </button>
        <span aria-hidden="true">Aa</span>
        <button
          type="button"
          onClick={() => setFontStep((s) => (s < 2 ? ((s + 1) as 0 | 1 | 2) : 2))}
          disabled={fontStep === 2}
          aria-label={ui.fontLarger}
        >
          <Plus size={13} aria-hidden="true" />
        </button>
      </div>

      <button
        type="button"
        className={`poesies-copy-btn ${copiedId === id ? 'is-copied' : ''}`}
        onClick={() => handleCopy(id, title, paragraphs)}
      >
        {copiedId === id ? (
          <Check size={14} aria-hidden="true" />
        ) : (
          <Copy size={14} aria-hidden="true" />
        )}
        <span>{copiedId === id ? ui.copiedText : ui.copyText}</span>
      </button>
    </div>
  )

  return (
    <div
      id="top"
      className="site-shell structured-page"
      lang={locale.toLowerCase()}
      dir={isArabic ? 'rtl' : 'ltr'}
    >
      <SiteNavigation />

      <main id="main-content" className="structured-main">
        {/* HERO */}
        <section className="structured-hero mahdi-hero">
          <div className="mahdi-hero-bg" aria-hidden="true">
            <Image
              src={heroImage}
              alt=""
              fill
              priority
              sizes="100vw"
              className="mahdi-hero-bg-img"
              style={{ objectPosition: 'center 32%' }}
            />
          </div>

          <div className="mahdi-hero-inner">
            <nav className="breadcrumb" aria-label="Breadcrumb">
              <span className="breadcrumb-item">
                <Link href="/">{ui.home}</Link>
                <span aria-hidden="true">/</span>
              </span>
              {isOverview ? (
                <span aria-current="page">{ui.rootLabel}</span>
              ) : (
                <>
                  <span className="breadcrumb-item">
                    <Link href="/lieux-personnages">{ui.rootLabel}</Link>
                    <span aria-hidden="true">/</span>
                  </span>
                  <span aria-current="page">{section?.shortTitle[locale]}</span>
                </>
              )}
            </nav>

            <div className="mahdi-hero-grid">
              <div>
                <p className="eyebrow">
                  <span />
                  {heroKicker}
                </p>
                <h1>{heroTitle}</h1>
                <p className="structured-intro">{heroLead}</p>
              </div>

              {isOverview ? (
                <div className="mahdi-hero-metrics" aria-label={ui.overviewKicker}>
                  <div className="mahdi-hero-metric">
                    <strong>{LIEUX_PREVIEW_LIST.length}</strong>
                    <span>{ui.statPlaces}</span>
                  </div>
                  <div className="mahdi-hero-metric">
                    <strong>{KHALIF_PREVIEW_LIST.length}</strong>
                    <span>{ui.statKhalifs}</span>
                  </div>
                  <div className="mahdi-hero-metric">
                    <strong>10</strong>
                    <span>{ui.statCompagnons}</span>
                  </div>
                </div>
              ) : isLieuxSaints ? (
                <div className="mahdi-hero-metrics">
                  <div className="mahdi-hero-metric">
                    <strong>{lieuxSaints.length}</strong>
                    <span>{ui.tocPlacesLabel}</span>
                  </div>
                  <div className="mahdi-hero-metric">
                    <strong>3</strong>
                    <span>{ui.filterSanctuaires}</span>
                  </div>
                  <div className="mahdi-hero-metric">
                    <strong>1843–1909</strong>
                    <span>{ui.filterMemoire}</span>
                  </div>
                </div>
              ) : isKhalifs ? (
                <div className="mahdi-hero-metrics">
                  <div className="mahdi-hero-metric">
                    <strong>{khalifs.length}</strong>
                    <span>{ui.tocKhalifsLabel}</span>
                  </div>
                  <div className="mahdi-hero-metric">
                    <strong>1909</strong>
                    <span>1er Khalif</span>
                  </div>
                  <div className="mahdi-hero-metric">
                    <strong>2025</strong>
                    <span>{ui.currentBadge}</span>
                  </div>
                </div>
              ) : (
                <div className="mahdi-hero-metrics">
                  <div className="mahdi-hero-metric">
                    <strong>{compagnons.items.length}</strong>
                    <span>{ui.tocCompagnonsLabel}</span>
                  </div>
                  <div className="mahdi-hero-metric">
                    <strong>1883</strong>
                    <span>L’Appel</span>
                  </div>
                  <div className="mahdi-hero-metric">
                    <strong>Audio</strong>
                    <span>Archive orale</span>
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* SUB-NAVIGATION */}
        <nav className="mahdi-subnav-wrap" aria-label={ui.rootLabel}>
          <div className="mahdi-subnav" data-lenis-prevent>
            <Link
              href="/lieux-personnages"
              className={`mahdi-subnav-pill ${isOverview ? 'is-active' : ''}`}
              aria-current={isOverview ? 'page' : undefined}
            >
              {ui.overviewTab}
            </Link>
            {LIEUX_SECTIONS.map((s) => {
              const active = slug === s.slug
              return (
                <Link
                  key={s.slug}
                  href={s.href}
                  className={`mahdi-subnav-pill ${active ? 'is-active' : ''}`}
                  aria-current={active ? 'page' : undefined}
                >
                  {s.shortTitle[locale]}
                </Link>
              )
            })}
          </div>
        </nav>

        <section className="mahdi-body">
          <div className="mahdi-inner">
            {/* NON-FRENCH SOURCE NOTICE */}
            {!isOverview && ui.sourceNotice ? (
              <aside className="mahdi-note lieux-locale-banner">
                <InfoCircle size={17} className="mahdi-note-icon" aria-hidden="true" />
                <p>{ui.sourceNotice}</p>
              </aside>
            ) : null}

            {/* ============================================================
                1. VUE D'ENSEMBLE (/lieux-personnages)
               ============================================================ */}
            {isOverview ? (
              <div className="lieux-overview">
                <section className="lieux-section-block">
                  <MotionReveal className="lieux-block-head" y={16}>
                    <h2>{ui.pillarsHeading}</h2>
                    <p>{ui.pillarsSubheading}</p>
                  </MotionReveal>

                  <MotionStagger className="lieux-pillars-grid" stagger={0.07}>
                    {LIEUX_SECTIONS.map((sec, idx) => (
                      <MotionStaggerItem key={sec.slug}>
                        <Link href={sec.href} className="lieux-pillar-card">
                          <div className="lieux-pillar-media">
                            <Image
                              src={sec.heroImage}
                              alt={sec.title[locale]}
                              fill
                              sizes="(max-width: 767px) 100vw, (max-width: 1079px) 50vw, 33vw"
                              className="lieux-pillar-img"
                            />
                            <div className="lieux-pillar-scrim" aria-hidden="true" />
                            <span className="lieux-pillar-badge">
                              {idx === 0 ? (
                                <Compass size={13} aria-hidden="true" />
                              ) : idx === 1 ? (
                                <Crown size={13} aria-hidden="true" />
                              ) : (
                                <Users size={13} aria-hidden="true" />
                              )}
                              <span>{sec.countLabel[locale]}</span>
                            </span>
                          </div>
                          <div className="lieux-pillar-body">
                            <h3>{sec.title[locale]}</h3>
                            <p>{sec.summary[locale]}</p>
                            <span className="lieux-pillar-cta">
                              <span>{ui.exploreSection}</span>
                              <ArrowUpRight size={15} aria-hidden="true" />
                            </span>
                          </div>
                        </Link>
                      </MotionStaggerItem>
                    ))}
                  </MotionStagger>
                </section>

                {/* Timeline preview of the 7 Khalifs */}
                <section className="lieux-section-block">
                  <div className="lieux-block-head lieux-block-head-row">
                    <div>
                      <h2>{ui.timelineHeading}</h2>
                      <p>{ui.timelineSubheading}</p>
                    </div>
                    <Link href="/lieux-personnages/khalifs" className="button-outline">
                      <span>{ui.timelineCta}</span>
                      <ArrowUpRight size={15} aria-hidden="true" />
                    </Link>
                  </div>

                  <div className="lieux-khalif-strip">
                    {KHALIF_PREVIEW_LIST.map((k) => (
                      <Link
                        key={k.id}
                        href={`/lieux-personnages/khalifs#${k.id}`}
                        className={`lieux-khalif-tile ${k.isCurrent ? 'is-current' : ''}`}
                      >
                        <div className="lieux-khalif-tile-photo">
                          <Image
                            src={k.portrait}
                            alt={k.name}
                            fill
                            sizes="(max-width: 639px) 46vw, (max-width: 1079px) 28vw, 180px"
                            className="lieux-portrait-img"
                          />
                          <span className="lieux-khalif-tile-order">{k.order}</span>
                          {k.isCurrent ? (
                            <span className="lieux-current-pill">{ui.currentBadge}</span>
                          ) : null}
                        </div>
                        <div className="lieux-khalif-tile-meta">
                          <strong>{k.name}</strong>
                          <span>{k.reign}</span>
                        </div>
                      </Link>
                    ))}
                  </div>
                </section>

                {/* Sacred places grid */}
                <section className="lieux-section-block">
                  <div className="lieux-block-head lieux-block-head-row">
                    <div>
                      <h2>{ui.sacredMapHeading}</h2>
                      <p>{ui.sacredMapSubheading}</p>
                    </div>
                    <Link href="/lieux-personnages/lieux-saints" className="button-outline">
                      <span>{ui.sacredMapCta}</span>
                      <ArrowUpRight size={15} aria-hidden="true" />
                    </Link>
                  </div>

                  <div className="lieux-places-preview-grid">
                    {LIEUX_PREVIEW_LIST.map((p) => (
                      <Link
                        key={p.id}
                        href={`/lieux-personnages/lieux-saints#${p.id}`}
                        className="lieux-place-mini"
                      >
                        <div className="lieux-place-mini-thumb">
                          <Image
                            src={p.image}
                            alt={p.name}
                            fill
                            sizes="(max-width: 639px) 100vw, (max-width: 1079px) 48vw, 33vw"
                            className="lieux-pillar-img"
                          />
                        </div>
                        <div className="lieux-place-mini-body">
                          <span className="lieux-mini-num">{p.order}</span>
                          <div>
                            <strong>{p.name}</strong>
                            <span>
                              <Location size={12} aria-hidden="true" />
                              {p.region}
                            </span>
                          </div>
                        </div>
                      </Link>
                    ))}
                  </div>
                </section>
              </div>
            ) : null}

            {/* ============================================================
                2. LIEUX SAINTS (/lieux-personnages/lieux-saints)
               ============================================================ */}
            {isLieuxSaints && activeLieu ? (
              <div className="lieux-reader-wrap">
                {/* Category filter bar */}
                <div className="biblio-filter-bar" role="tablist" aria-label={ui.tocPlacesLabel}>
                  {(
                    [
                      ['all', ui.filterAll, lieuxSaints.length],
                      [
                        'sanctuaire',
                        ui.filterSanctuaires,
                        lieuxSaints.filter((l) => l.category === 'sanctuaire').length,
                      ],
                      [
                        'memoire',
                        ui.filterMemoire,
                        lieuxSaints.filter((l) => l.category !== 'sanctuaire').length,
                      ],
                    ] as const
                  ).map(([key, label, count]) => (
                    <button
                      key={key}
                      type="button"
                      role="tab"
                      aria-selected={lieuFilter === key}
                      className={`biblio-filter-pill ${lieuFilter === key ? 'is-active' : ''}`}
                      onClick={() => {
                        setLieuFilter(key)
                        setActivePhotoIdx(0)
                      }}
                    >
                      <span>{label}</span>
                      <span className="biblio-filter-count">{count}</span>
                    </button>
                  ))}
                </div>

                {/* Mobile / Tablet picker */}
                <div
                  className="poesies-mobile-picker"
                  role="tablist"
                  aria-label={ui.tocPlacesLabel}
                  data-lenis-prevent
                >
                  {filteredLieux.map((lieu) => (
                    <button
                      key={lieu.id}
                      type="button"
                      role="tab"
                      aria-selected={lieu.id === activeLieu.id}
                      className={`poesies-mobile-pill ${lieu.id === activeLieu.id ? 'is-active' : ''}`}
                      onClick={() => selectLieu(lieu.id, false)}
                    >
                      <span className="poesies-mobile-pill-num">{lieu.order}</span>
                      <span className="poesies-mobile-pill-title">{lieu.name}</span>
                    </button>
                  ))}
                </div>

                <div className="poesies-reader">
                  {/* Desktop sticky TOC */}
                  <aside className="poesies-toc" aria-label={ui.tocPlacesLabel}>
                    <div className="lieux-toc-head">
                      <span>{ui.tocPlacesLabel}</span>
                      <strong>{filteredLieux.length}</strong>
                    </div>
                    <div className="poesies-toc-list" data-lenis-prevent>
                      {filteredLieux.map((lieu) => {
                        const isSelected = lieu.id === activeLieu.id
                        return (
                          <button
                            key={lieu.id}
                            type="button"
                            className={`poesies-toc-item lieux-toc-card ${isSelected ? 'is-active' : ''}`}
                            onClick={() => selectLieu(lieu.id, true)}
                            aria-current={isSelected ? 'true' : undefined}
                          >
                            <div className="lieux-toc-thumb">
                              <Image
                                src={lieu.heroImage}
                                alt=""
                                fill
                                sizes="52px"
                                className="lieux-pillar-img"
                              />
                            </div>
                            <span className="biblio-toc-stack">
                              <span className="poesies-toc-title">{lieu.name}</span>
                              <span className="biblio-toc-meta">{lieu.region}</span>
                            </span>
                          </button>
                        )
                      })}
                    </div>
                  </aside>

                  {/* Main reading stage */}
                  <article className="poesies-stage lieux-stage" ref={stageRef}>
                    {(() => {
                      const activePhoto = activeLieu.gallery[activePhotoIdx] ?? activeLieu.gallery[0]
                      return (
                        <div className="lieux-gallery-hero">
                          <div className="lieux-gallery-main">
                            <Image
                              src={activePhoto ? activePhoto.src : activeLieu.heroImage}
                              alt={activePhoto ? activePhoto.caption : activeLieu.name}
                              fill
                              sizes="(max-width: 1079px) 100vw, 820px"
                              className="lieux-gallery-main-img"
                            />
                            <span className="lieux-cat-badge">
                              {ui.categoryLabels[activeLieu.category]}
                            </span>
                          </div>

                          {activePhoto?.caption ? (
                            <p className="lieux-gallery-caption">{activePhoto.caption}</p>
                          ) : null}

                          {activeLieu.gallery.length > 1 ? (
                            <div
                              className="lieux-gallery-thumbs"
                              role="tablist"
                              aria-label={ui.galleryTitle}
                            >
                              {activeLieu.gallery.map((photo, idx) => (
                                <button
                                  key={photo.src}
                                  type="button"
                                  role="tab"
                                  aria-selected={idx === activePhotoIdx}
                                  className={`lieux-gallery-thumb ${idx === activePhotoIdx ? 'is-active' : ''}`}
                                  onClick={() => setActivePhotoIdx(idx)}
                                >
                                  <Image
                                    src={photo.src}
                                    alt={photo.caption}
                                    fill
                                    sizes="92px"
                                    className="lieux-pillar-img"
                                  />
                                </button>
                              ))}
                            </div>
                          ) : null}
                        </div>
                      )
                    })()}

                    <header className="poesies-stage-header">
                      <div className="poesies-stage-title-wrap">
                        <div className="lieux-meta-chips">
                          <span className="lieux-meta-chip">
                            <Location size={13} aria-hidden="true" />
                            <span>{activeLieu.region}</span>
                          </span>
                          <span className="lieux-meta-chip">
                            <Calendar size={13} aria-hidden="true" />
                            <span>{activeLieu.era}</span>
                          </span>
                          <span className="lieux-meta-chip">
                            <Clock size={13} aria-hidden="true" />
                            <span>
                              {activeLieu.readingMinutes} {ui.readTimeUnit}
                            </span>
                          </span>
                        </div>
                        <h3>{activeLieu.name}</h3>
                        <p className="biblio-stage-subtitle">{activeLieu.subtitle}</p>
                      </div>

                      {readerToolbar(activeLieu.id, activeLieu.name, activeLieu.paragraphs)}
                    </header>

                    {activeLieu.highlights.length > 0 ? (
                      <div className="lieux-highlights-box">
                        <p className="lieux-highlights-title">{ui.highlightsTitle}</p>
                        <ul>
                          {activeLieu.highlights.map((h) => (
                            <li key={h}>{h}</li>
                          ))}
                        </ul>
                      </div>
                    ) : null}

                    <EditorialProse
                      text={activeLieu.paragraphs.join('\n\n')}
                      fontSize={fontSizeKey}
                      fontFamily={fontFamily}
                      notesLabel={notesLabel}
                    />

                    <div className="poesies-poem-nav">
                      {prevLieu ? (
                        <button
                          type="button"
                          className="poesies-poem-nav-btn is-prev"
                          onClick={() => selectLieu(prevLieu.id, true)}
                        >
                          <span className="poesies-poem-nav-kicker">
                            <ArrowLeft size={13} aria-hidden="true" />
                            <span>{ui.prevItem}</span>
                          </span>
                          <strong>{prevLieu.name}</strong>
                        </button>
                      ) : (
                        <span />
                      )}

                      {nextLieu ? (
                        <button
                          type="button"
                          className="poesies-poem-nav-btn is-next"
                          onClick={() => selectLieu(nextLieu.id, true)}
                        >
                          <span className="poesies-poem-nav-kicker">
                            <span>{ui.nextItem}</span>
                            <ArrowRight size={13} aria-hidden="true" />
                          </span>
                          <strong>{nextLieu.name}</strong>
                        </button>
                      ) : null}
                    </div>
                  </article>
                </div>
              </div>
            ) : null}

            {/* ============================================================
                3. LES KHALIFS (/lieux-personnages/khalifs)
               ============================================================ */}
            {isKhalifs && activeKhalif ? (
              <div className="lieux-reader-wrap">
                {/* Mobile / Tablet timeline picker */}
                <div
                  className="poesies-mobile-picker"
                  role="tablist"
                  aria-label={ui.tocKhalifsLabel}
                  data-lenis-prevent
                >
                  {khalifs.map((k) => (
                    <button
                      key={k.id}
                      type="button"
                      role="tab"
                      aria-selected={k.id === activeKhalif.id}
                      className={`poesies-mobile-pill ${k.id === activeKhalif.id ? 'is-active' : ''}`}
                      onClick={() => selectKhalif(k.id, false)}
                    >
                      <span className="poesies-mobile-pill-num">{k.order}</span>
                      <span className="poesies-mobile-pill-title">
                        {k.name.replace(' (PSL)', '')}
                      </span>
                    </button>
                  ))}
                </div>

                <div className="poesies-reader">
                  {/* Desktop sticky chronological sidebar */}
                  <aside className="poesies-toc" aria-label={ui.tocKhalifsLabel}>
                    <div className="lieux-toc-head">
                      <span>{ui.tocKhalifsLabel}</span>
                      <strong>{khalifs.length}</strong>
                    </div>
                    <div className="poesies-toc-list" data-lenis-prevent>
                      {khalifs.map((k) => {
                        const isSelected = k.id === activeKhalif.id
                        return (
                          <button
                            key={k.id}
                            type="button"
                            className={`poesies-toc-item lieux-toc-card ${isSelected ? 'is-active' : ''}`}
                            onClick={() => selectKhalif(k.id, true)}
                            aria-current={isSelected ? 'true' : undefined}
                          >
                            <div className="lieux-toc-avatar">
                              <Image
                                src={k.portrait}
                                alt=""
                                fill
                                sizes="44px"
                                className="lieux-portrait-img"
                              />
                            </div>
                            <span className="biblio-toc-stack">
                              <span className="poesies-toc-title">
                                {k.order}. {k.name}
                              </span>
                              <span className="biblio-toc-meta">
                                {k.reign}
                                {k.audios.length > 0 ? ' · Audio' : ''}
                              </span>
                            </span>
                          </button>
                        )
                      })}
                    </div>
                  </aside>

                  {/* Main biography stage */}
                  <article className="poesies-stage lieux-stage" ref={stageRef}>
                    <div className="lieux-profile-banner">
                      <div className="lieux-profile-portrait">
                        <Image
                          src={activeKhalif.portrait}
                          alt={activeKhalif.name}
                          fill
                          sizes="(max-width: 639px) 160px, 200px"
                          className="lieux-portrait-img"
                        />
                        <span className="lieux-profile-order">{activeKhalif.order}</span>
                      </div>

                      <div className="lieux-profile-identity">
                        <div className="lieux-meta-chips">
                          <span className="lieux-rank-pill">
                            <Crown size={13} aria-hidden="true" />
                            <span>{activeKhalif.rankLabel}</span>
                          </span>
                          <span className="lieux-meta-chip">
                            <History size={13} aria-hidden="true" />
                            <span>{activeKhalif.reign}</span>
                          </span>
                          <span className="lieux-meta-chip">
                            <Clock size={13} aria-hidden="true" />
                            <span>
                              {activeKhalif.readingMinutes} {ui.readTimeUnit}
                            </span>
                          </span>
                        </div>

                        <h2>{activeKhalif.name}</h2>
                        <p className="lieux-profile-epithet">{activeKhalif.epithet}</p>
                        <p className="lieux-profile-summary">{activeKhalif.summary}</p>

                        <div className="lieux-keyfacts">
                          {activeKhalif.keyFacts.map((kf) => (
                            <div key={kf.label} className="lieux-keyfact">
                              <span>{kf.label}</span>
                              <strong>{kf.value}</strong>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="lieux-toolbar-bar">
                      <span className="lieux-birthdeath">{activeKhalif.birthDeath}</span>
                      {readerToolbar(activeKhalif.id, activeKhalif.name, activeKhalif.paragraphs)}
                    </div>

                    {activeKhalif.audios.length > 0 ? (
                      <LieuxAudioPlayer
                        key={activeKhalif.id}
                        tracks={activeKhalif.audios}
                        labels={ui}
                      />
                    ) : null}

                    {activeKhalif.artifacts.length > 0 ? (
                      <section className="lieux-artifacts-section" aria-label={ui.archivesTitle}>
                        <h3 className="lieux-artifacts-heading">{ui.archivesTitle}</h3>
                        <div className="lieux-artifacts-grid">
                          {activeKhalif.artifacts.map((art) => (
                            <figure key={art.src} className="lieux-artifact-card">
                              <div className="lieux-artifact-img-wrap">
                                <Image
                                  src={art.src}
                                  alt={art.title}
                                  fill
                                  sizes="(max-width: 767px) 100vw, 400px"
                                  className="lieux-artifact-img"
                                />
                              </div>
                              <figcaption>
                                <strong>{art.title}</strong>
                                <p>{art.caption}</p>
                              </figcaption>
                            </figure>
                          ))}
                        </div>
                      </section>
                    ) : null}

                    <EditorialProse
                      text={activeKhalif.paragraphs.join('\n\n')}
                      fontSize={fontSizeKey}
                      fontFamily={fontFamily}
                      notesLabel={notesLabel}
                    />

                    <div className="poesies-poem-nav">
                      {prevKhalif ? (
                        <button
                          type="button"
                          className="poesies-poem-nav-btn is-prev"
                          onClick={() => selectKhalif(prevKhalif.id, true)}
                        >
                          <span className="poesies-poem-nav-kicker">
                            <ArrowLeft size={13} aria-hidden="true" />
                            <span>{prevKhalif.rankLabel}</span>
                          </span>
                          <strong>{prevKhalif.name}</strong>
                        </button>
                      ) : (
                        <span />
                      )}

                      {nextKhalif ? (
                        <button
                          type="button"
                          className="poesies-poem-nav-btn is-next"
                          onClick={() => selectKhalif(nextKhalif.id, true)}
                        >
                          <span className="poesies-poem-nav-kicker">
                            <span>{nextKhalif.rankLabel}</span>
                            <ArrowRight size={13} aria-hidden="true" />
                          </span>
                          <strong>{nextKhalif.name}</strong>
                        </button>
                      ) : null}
                    </div>
                  </article>
                </div>
              </div>
            ) : null}

            {/* ============================================================
                4. LES COMPAGNONS (/lieux-personnages/compagnons)
               ============================================================ */}
            {isCompagnons ? (
              <div className="lieux-reader-wrap">
                {compagnons.introParagraphs.length > 0 ? (
                  <section className="lieux-intro-card" aria-label={ui.introTitle}>
                    <div className="lieux-intro-head">
                      <Users size={16} aria-hidden="true" />
                      <span>{ui.introTitle}</span>
                    </div>
                    <div className="lieux-intro-body">
                      {compagnons.introParagraphs.map((p, idx) => (
                        <p key={idx}>{p}</p>
                      ))}
                    </div>
                  </section>
                ) : null}

                <div className="poesies-mobile-search">
                  <Search size={15} aria-hidden="true" />
                  <input
                    type="search"
                    value={compagnonQuery}
                    onChange={(e) => setCompagnonQuery(e.target.value)}
                    placeholder={ui.searchPlaceholder}
                    aria-label={ui.searchPlaceholder}
                  />
                </div>

                {filteredCompagnons.length > 0 ? (
                  <div
                    className="poesies-mobile-picker"
                    role="tablist"
                    aria-label={ui.tocCompagnonsLabel}
                    data-lenis-prevent
                  >
                    {filteredCompagnons.map((c) => (
                      <button
                        key={c.id}
                        type="button"
                        role="tab"
                        aria-selected={c.id === activeCompagnon?.id}
                        className={`poesies-mobile-pill ${c.id === activeCompagnon?.id ? 'is-active' : ''}`}
                        onClick={() => selectCompagnon(c.id, false)}
                      >
                        <span className="poesies-mobile-pill-num">{c.order}</span>
                        <span className="poesies-mobile-pill-title">{c.name}</span>
                      </button>
                    ))}
                  </div>
                ) : null}

                <div className="poesies-reader">
                  <aside className="poesies-toc" aria-label={ui.tocCompagnonsLabel}>
                    <div className="poesies-toc-search">
                      <Search size={15} aria-hidden="true" />
                      <input
                        type="search"
                        value={compagnonQuery}
                        onChange={(e) => setCompagnonQuery(e.target.value)}
                        placeholder={ui.searchPlaceholder}
                        aria-label={ui.searchPlaceholder}
                      />
                    </div>

                    <div className="poesies-toc-list" data-lenis-prevent>
                      {filteredCompagnons.length === 0 ? (
                        <div className="lieux-toc-empty-box">
                          <p className="poesies-toc-empty">{ui.noSearchResults}</p>
                          <button
                            type="button"
                            className="button-outline"
                            onClick={() => setCompagnonQuery('')}
                          >
                            {ui.clearSearch}
                          </button>
                        </div>
                      ) : (
                        filteredCompagnons.map((c) => {
                          const isSelected = c.id === activeCompagnon?.id
                          return (
                            <button
                              key={c.id}
                              type="button"
                              className={`poesies-toc-item lieux-toc-card ${isSelected ? 'is-active' : ''}`}
                              onClick={() => selectCompagnon(c.id, true)}
                              aria-current={isSelected ? 'true' : undefined}
                            >
                              {c.portrait ? (
                                <div className="lieux-toc-avatar">
                                  <Image
                                    src={c.portrait}
                                    alt=""
                                    fill
                                    sizes="44px"
                                    className="lieux-portrait-img"
                                  />
                                </div>
                              ) : (
                                <span className="lieux-toc-monogram" aria-hidden="true">
                                  {getInitials(c.name)}
                                </span>
                              )}
                              <span className="biblio-toc-stack">
                                <span className="poesies-toc-title">{c.name}</span>
                                <span className="biblio-toc-meta">
                                  {c.period}
                                  {c.audios.length > 0 ? ' · Audio' : ''}
                                </span>
                              </span>
                            </button>
                          )
                        })
                      )}
                    </div>
                  </aside>

                  {activeCompagnon ? (
                    <article className="poesies-stage lieux-stage" ref={stageRef}>
                      <div className="lieux-compagnon-head">
                        {activeCompagnon.portrait ? (
                          <div className="lieux-compagnon-portrait">
                            <Image
                              src={activeCompagnon.portrait}
                              alt={activeCompagnon.name}
                              fill
                              sizes="132px"
                              className="lieux-portrait-img"
                            />
                          </div>
                        ) : (
                          <div className="lieux-compagnon-medallion" aria-hidden="true">
                            <span>{activeCompagnon.order}</span>
                            <strong>{getInitials(activeCompagnon.name)}</strong>
                          </div>
                        )}

                        <div className="lieux-compagnon-meta">
                          <div className="lieux-meta-chips">
                            <span className="lieux-meta-chip">
                              <Calendar size={13} aria-hidden="true" />
                              <span>{activeCompagnon.period}</span>
                            </span>
                            <span className="lieux-meta-chip">
                              <Location size={13} aria-hidden="true" />
                              <span>{activeCompagnon.origin}</span>
                            </span>
                            <span className="lieux-meta-chip">
                              <Clock size={13} aria-hidden="true" />
                              <span>
                                {activeCompagnon.readingMinutes} {ui.readTimeUnit}
                              </span>
                            </span>
                          </div>
                          <h2>{activeCompagnon.name}</h2>
                          <p className="lieux-profile-epithet">{activeCompagnon.role}</p>
                        </div>
                      </div>

                      <div className="lieux-toolbar-bar">
                        <span className="lieux-birthdeath">{activeCompagnon.summary}</span>
                        {readerToolbar(
                          activeCompagnon.id,
                          activeCompagnon.name,
                          activeCompagnon.paragraphs,
                        )}
                      </div>

                      {activeCompagnon.relatedBookHref ? (
                        <div className="lieux-book-callout">
                          <Book size={18} aria-hidden="true" />
                          <Link href={activeCompagnon.relatedBookHref}>
                            <span>{ui.relatedBookCta}</span>
                            <ArrowUpRight size={15} aria-hidden="true" />
                          </Link>
                        </div>
                      ) : null}

                      {activeCompagnon.audios.length > 0 ? (
                        <LieuxAudioPlayer
                          key={activeCompagnon.id}
                          tracks={activeCompagnon.audios}
                          labels={ui}
                        />
                      ) : null}

                      <EditorialProse
                        text={activeCompagnon.paragraphs.join('\n\n')}
                        fontSize={fontSizeKey}
                        fontFamily={fontFamily}
                        notesLabel={notesLabel}
                      />

                      <div className="poesies-poem-nav">
                        {prevCompagnon ? (
                          <button
                            type="button"
                            className="poesies-poem-nav-btn is-prev"
                            onClick={() => selectCompagnon(prevCompagnon.id, true)}
                          >
                            <span className="poesies-poem-nav-kicker">
                              <ArrowLeft size={13} aria-hidden="true" />
                              <span>{ui.prevItem}</span>
                            </span>
                            <strong>{prevCompagnon.name}</strong>
                          </button>
                        ) : (
                          <span />
                        )}

                        {nextCompagnon ? (
                          <button
                            type="button"
                            className="poesies-poem-nav-btn is-next"
                            onClick={() => selectCompagnon(nextCompagnon.id, true)}
                          >
                            <span className="poesies-poem-nav-kicker">
                              <span>{ui.nextItem}</span>
                              <ArrowRight size={13} aria-hidden="true" />
                            </span>
                            <strong>{nextCompagnon.name}</strong>
                          </button>
                        ) : null}
                      </div>
                    </article>
                  ) : null}
                </div>
              </div>
            ) : null}

            {/* SECTION BOTTOM PAGER */}
            {!isOverview ? (
              <nav className="mahdi-pager" aria-label={ui.rootLabel}>
                {prevSection ? (
                  <Link href={prevSection.href} className="mahdi-pager-link is-prev">
                    <span className="mahdi-pager-kicker">
                      <ArrowLeft size={14} aria-hidden="true" />
                      <span>{ui.prevSection}</span>
                    </span>
                    <strong>{prevSection.title[locale]}</strong>
                  </Link>
                ) : (
                  <Link href="/lieux-personnages" className="mahdi-pager-link is-prev">
                    <span className="mahdi-pager-kicker">
                      <ArrowLeft size={14} aria-hidden="true" />
                      <span>{ui.rootLabel}</span>
                    </span>
                    <strong>{ui.overviewTab}</strong>
                  </Link>
                )}

                {nextSection ? (
                  <Link href={nextSection.href} className="mahdi-pager-link is-next">
                    <span className="mahdi-pager-kicker">
                      <span>{ui.nextSection}</span>
                      <ArrowRight size={14} aria-hidden="true" />
                    </span>
                    <strong>{nextSection.title[locale]}</strong>
                  </Link>
                ) : (
                  <Link href="/lieux-personnages" className="mahdi-pager-link is-next">
                    <span className="mahdi-pager-kicker">
                      <span>{ui.rootLabel}</span>
                      <ArrowRight size={14} aria-hidden="true" />
                    </span>
                    <strong>{ui.overviewTab}</strong>
                  </Link>
                )}
              </nav>
            ) : null}
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  )
}
