'use client'

import '@/app/styles/subpages.css'
import { useEffect, useMemo, useRef, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import ArrowLeft from 'reicon-react/icons/ArrowLeft'
import ArrowRight from 'reicon-react/icons/ArrowRight'
import ArrowUpRight from 'reicon-react/icons/ArrowUpRight'
import BookOpen from 'reicon-react/icons/BookOpen'
import Check from 'reicon-react/icons/Check'
import Copy from 'reicon-react/icons/Copy'
import Headphone from 'reicon-react/icons/Headphone'
import InfoCircle from 'reicon-react/icons/InfoCircle'
import Minus from 'reicon-react/icons/Minus'
import Music from 'reicon-react/icons/Music'
import Pause from 'reicon-react/icons/Pause'
import Play from 'reicon-react/icons/Play'
import Plus from 'reicon-react/icons/Plus'
import Search from 'reicon-react/icons/Search'
import User from 'reicon-react/icons/User'
import Volume from 'reicon-react/icons/Volume'
import { EditorialPoem } from '@/components/editorial-text'
import { useLocale } from '@/components/locale-provider'
import { MotionReveal, MotionStagger, MotionStaggerItem } from '@/components/motion-reveal'
import { SiteFooter } from '@/components/site-footer'
import { SiteNavigation } from '@/components/site-navigation'
import {
  getPoetBySlug,
  LAYENE_POETS,
  POESIES_UI_COPY,
  type PoemAudioTrack,
  type PoesieSlug,
  type PoetPoemFull,
  type PoetProfile,
} from '@/lib/poesies-content'

function PoetAvatar({
  poet,
  size = 'card',
}: {
  poet: PoetProfile
  size?: 'card' | 'bio'
}) {
  const dimension = size === 'bio' ? 96 : 64
  const iconSize = size === 'bio' ? 38 : 26

  return (
    <span
      className={`poesies-avatar poesies-avatar-${size} ${
        poet.portrait ? `is-${poet.portraitKind ?? 'photo'}` : 'is-neutral'
      }`}
      aria-hidden={!poet.portrait ? true : undefined}
    >
      {poet.portrait ? (
        <Image
          src={poet.portrait}
          alt={poet.displayName}
          width={dimension * 2}
          height={dimension * 2}
          className="poesies-avatar-img"
          style={poet.portraitPosition ? { objectPosition: poet.portraitPosition } : undefined}
        />
      ) : (
        <User size={iconSize} className="poesies-avatar-icon" aria-hidden="true" />
      )}
    </span>
  )
}

function formatClock(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return '0:00'
  const total = Math.floor(seconds)
  const mins = Math.floor(total / 60)
  const secs = total % 60
  return `${mins}:${String(secs).padStart(2, '0')}`
}

type AudioPlayerLabels = {
  playLabel: string
  pauseLabel: string
  muteLabel: string
  unmuteLabel: string
  seekLabel: string
  audioSectionTitle: string
  audioVersionsLabel: string
  audioError: string
}

function PoemAudioPlayer({
  poemId,
  tracks,
  labels,
}: {
  poemId: string
  tracks: PoemAudioTrack[]
  labels: AudioPlayerLabels
}) {
  const audioRef = useRef<HTMLAudioElement | null>(null)
  const autoPlayRef = useRef(false)
  const [trackIndex, setTrackIndex] = useState(0)
  const [isPlaying, setIsPlaying] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [isMuted, setIsMuted] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const [hasError, setHasError] = useState(false)

  const activeTrack = tracks[trackIndex] ?? tracks[0]

  // Reset player state when switching poem
  useEffect(() => {
    const el = audioRef.current
    if (el) {
      el.pause()
      el.currentTime = 0
    }
    autoPlayRef.current = false
    const raf = window.requestAnimationFrame(() => {
      setTrackIndex(0)
      setIsPlaying(false)
      setIsLoading(false)
      setCurrentTime(0)
      setDuration(0)
      setHasError(false)
    })
    return () => window.cancelAnimationFrame(raf)
  }, [poemId])

  // Sync mute attribute cleanly
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.muted = isMuted
    }
  }, [isMuted])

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

  const handleSelectTrack = (index: number) => {
    if (index === trackIndex) return
    const el = audioRef.current
    autoPlayRef.current = Boolean(el && !el.paused)
    if (el) {
      el.pause()
      el.currentTime = 0
    }
    setTrackIndex(index)
    setCurrentTime(0)
    setDuration(0)
    setHasError(false)
    setIsPlaying(false)
    setIsLoading(autoPlayRef.current)
  }

  const handleSeek = (value: number) => {
    const el = audioRef.current
    if (!el) return
    el.currentTime = value
    setCurrentTime(value)
  }

  if (!activeTrack) return null

  const progressPct = duration > 0 ? Math.min(100, (currentTime / duration) * 100) : 0

  return (
    <div className="poesies-audio-card" aria-label={labels.audioSectionTitle}>
      <audio
        ref={audioRef}
        key={activeTrack.url}
        src={activeTrack.url}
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
        onCanPlay={(e) => {
          setIsLoading(false)
          if (autoPlayRef.current) {
            autoPlayRef.current = false
            e.currentTarget
              .play()
              .then(() => setIsPlaying(true))
              .catch(() => setIsPlaying(false))
          }
        }}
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
          autoPlayRef.current = false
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
            {trackIndex + 1} / {tracks.length}
          </span>
        ) : null}
      </div>

      {tracks.length > 1 ? (
        <div
          className="poesies-audio-versions"
          role="tablist"
          aria-label={labels.audioVersionsLabel}
        >
          {tracks.map((track, index) => {
            const active = index === trackIndex
            return (
              <button
                key={track.url}
                type="button"
                role="tab"
                aria-selected={active}
                className={`poesies-version-pill ${active ? 'is-active' : ''}`}
                onClick={() => handleSelectTrack(index)}
              >
                <Music size={12} aria-hidden="true" />
                <span>{track.label}</span>
              </button>
            )
          })}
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
              <strong>{activeTrack.label}</strong>
              {activeTrack.sublabel &&
              activeTrack.sublabel.toLowerCase() !== activeTrack.label.toLowerCase() ? (
                <span>{activeTrack.sublabel}</span>
              ) : null}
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

const EMPTY_POEMS: PoetPoemFull[] = []

/**
 * Shared editorial layout powering /poesies, /poesies/diwanes-poetes, and each of the
 * eight Layène poet diwane pages with full poem texts and native audio playback.
 */
export function PoesiesPage({
  slug,
  poems = EMPTY_POEMS,
}: {
  slug: PoesieSlug
  poems?: PoetPoemFull[]
}) {
  const { locale } = useLocale()
  const ui = POESIES_UI_COPY[locale]
  const isArabic = locale === 'AR'

  const isOverview = slug === ''
  const isIndex = slug === 'diwanes-poetes'
  const poet = !isOverview && !isIndex ? getPoetBySlug(slug) : undefined

  const poetIndex = poet ? LAYENE_POETS.findIndex((item) => item.slug === poet.slug) : -1
  const prevPoet = poetIndex > 0 ? LAYENE_POETS[poetIndex - 1] : null
  const nextPoet =
    poetIndex >= 0 && poetIndex < LAYENE_POETS.length - 1 ? LAYENE_POETS[poetIndex + 1] : null

  const [activePoemId, setActivePoemId] = useState<string>(() => poems[0]?.id ?? '')
  const [searchQuery, setSearchQuery] = useState('')
  const [fontStep, setFontStep] = useState<0 | 1 | 2>(1)
  const [fontFamily, setFontFamily] = useState<'serif' | 'sans'>('serif')
  const [copiedId, setCopiedId] = useState<string | null>(null)
  const stageRef = useRef<HTMLDivElement | null>(null)

  // Reset active poem when navigating between poets (also honor #poem-id hash)
  useEffect(() => {
    const raf = window.requestAnimationFrame(() => {
      setSearchQuery('')
      setCopiedId(null)
      if (!poems.length) {
        setActivePoemId('')
        return
      }
      const hashId =
        typeof window !== 'undefined' ? window.location.hash.replace(/^#/, '') : ''
      const matched = hashId ? poems.find((p) => p.id === hashId) : undefined
      setActivePoemId(matched ? matched.id : poems[0].id)
    })
    return () => window.cancelAnimationFrame(raf)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [slug])

  const filteredPoems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase()
    if (!q) return poems
    return poems.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.audios.some((a) => a.label.toLowerCase().includes(q)),
    )
  }, [poems, searchQuery])

  const activePoemIndex = useMemo(() => {
    const idx = poems.findIndex((p) => p.id === activePoemId)
    return idx >= 0 ? idx : 0
  }, [poems, activePoemId])

  const activePoem = poems[activePoemIndex]
  const prevPoem = activePoemIndex > 0 ? poems[activePoemIndex - 1] : null
  const nextPoem = activePoemIndex < poems.length - 1 ? poems[activePoemIndex + 1] : null

  const totalAudios = useMemo(
    () => poems.reduce((acc, p) => acc + p.audios.length, 0),
    [poems],
  )

  const fontSizeKey: 'sm' | 'md' | 'lg' = fontStep === 0 ? 'sm' : fontStep === 2 ? 'lg' : 'md'

  const handleSelectPoem = (id: string, scrollOnMobile = false) => {
    setActivePoemId(id)
    setCopiedId(null)
    if (typeof window !== 'undefined') {
      window.history.replaceState(null, '', `#${id}`)
      if (scrollOnMobile && window.innerWidth < 1080 && stageRef.current) {
        stageRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' })
      }
    }
  }

  const handleCopyPoem = async () => {
    if (!activePoem?.text) return
    try {
      await navigator.clipboard.writeText(`${activePoem.title}\n\n${activePoem.text}`)
      setCopiedId(activePoem.id)
      window.setTimeout(() => {
        setCopiedId((current) => (current === activePoem.id ? null : current))
      }, 2200)
    } catch {
      // Clipboard unavailable in restricted browser context
    }
  }

  const heroImage = poet?.heroImage ?? '/images/bg-event-appel.jpg'
  const heroPosition = poet?.heroPosition ?? 'center 42%'
  const heroEyebrow = poet
    ? `${ui.breadcrumbRoot} · ${poet.number}${poet.dates ? ` · ${poet.dates}` : ''}`
    : isIndex
      ? ui.diwanesEyebrow
      : ui.overviewEyebrow
  const heroTitle = poet ? poet.displayName : isIndex ? ui.diwanesTitle : ui.overviewTitle
  const heroLead = poet ? poet.role[locale] : isIndex ? ui.diwanesLead : ui.overviewLead

  return (
    <div
      id="top"
      className="site-shell structured-page"
      lang={locale.toLowerCase()}
      dir={isArabic ? 'rtl' : 'ltr'}
    >
      <SiteNavigation />

      <main id="main-content" className="structured-main">
        <section className="structured-hero mahdi-hero">
          <div className="mahdi-hero-bg" aria-hidden="true">
            <Image
              src={heroImage}
              alt=""
              fill
              priority
              sizes="100vw"
              className="mahdi-hero-bg-img"
              style={{ objectPosition: heroPosition }}
            />
          </div>

          <div className="mahdi-hero-inner">
            <nav className="breadcrumb" aria-label="Breadcrumb">
              <span className="breadcrumb-item">
                <Link href="/">{ui.breadcrumbHome}</Link>
                <span aria-hidden="true">/</span>
              </span>
              {isOverview ? (
                <span aria-current="page">{ui.breadcrumbRoot}</span>
              ) : (
                <>
                  <span className="breadcrumb-item">
                    <Link href="/poesies">{ui.breadcrumbRoot}</Link>
                    <span aria-hidden="true">/</span>
                  </span>
                  {poet ? (
                    <>
                      <span className="breadcrumb-item">
                        <Link href="/poesies/diwanes-poetes">{ui.diwanesIndexLabel}</Link>
                        <span aria-hidden="true">/</span>
                      </span>
                      <span aria-current="page">{poet.displayName}</span>
                    </>
                  ) : (
                    <span aria-current="page">{ui.diwanesIndexLabel}</span>
                  )}
                </>
              )}
            </nav>

            <div className="mahdi-hero-grid">
              <div>
                <p className="eyebrow">
                  <span />
                  {heroEyebrow}
                </p>
                <h1>{heroTitle}</h1>
                <p className="structured-intro">{heroLead}</p>
              </div>

              {!poet ? (
                <div className="mahdi-hero-metrics" aria-label={ui.overviewEyebrow}>
                  {ui.stats.map((stat) => (
                    <div className="mahdi-hero-metric" key={stat.label}>
                      <strong>{stat.value}</strong>
                      <span>{stat.label}</span>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="mahdi-hero-metrics" aria-label={ui.diwaneHeading}>
                  <div className="mahdi-hero-metric">
                    <strong>{poet.number} / 08</strong>
                    <span>{ui.diwanesIndexLabel}</span>
                  </div>
                  <div className="mahdi-hero-metric">
                    <strong>{poems.length}</strong>
                    <span>{poems.length === 1 ? ui.poemSingular : ui.poemsUnit}</span>
                  </div>
                  <div className="mahdi-hero-metric">
                    <strong>{totalAudios > 0 ? totalAudios : (poet.dates ?? 'Ahlu Lahi')}</strong>
                    <span>
                      {totalAudios > 0
                        ? totalAudios === 1
                          ? ui.audioSingular
                          : ui.audiosUnit
                        : ui.breadcrumbRoot}
                    </span>
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>

        <nav className="mahdi-subnav-wrap" aria-label={ui.allPoetsHeading}>
          <div className="mahdi-subnav" data-lenis-prevent>
            <Link
              href="/poesies"
              className={`mahdi-subnav-pill ${isOverview ? 'is-active' : ''}`}
              aria-current={isOverview ? 'page' : undefined}
            >
              {ui.overviewLabel}
            </Link>
            <Link
              href="/poesies/diwanes-poetes"
              className={`mahdi-subnav-pill ${isIndex ? 'is-active' : ''}`}
              aria-current={isIndex ? 'page' : undefined}
            >
              {ui.diwanesIndexLabel}
            </Link>
            {LAYENE_POETS.map((item) => {
              const active = poet?.slug === item.slug
              return (
                <Link
                  key={item.slug}
                  href={item.href}
                  className={`mahdi-subnav-pill ${active ? 'is-active' : ''}`}
                  aria-current={active ? 'page' : undefined}
                >
                  {item.displayName}
                </Link>
              )
            })}
          </div>
        </nav>

        <section className="mahdi-body">
          <div className="mahdi-inner">
            {poet ? (
              <>
                <MotionReveal className="poesies-bio-card" y={14}>
                  <div className="poesies-bio-layout">
                    <PoetAvatar poet={poet} size="bio" />
                    <div className="poesies-bio-content">
                      <div className="mahdi-prose">
                        {poet.biography[locale].map((paragraph, index) => (
                          <p key={index}>{paragraph}</p>
                        ))}
                      </div>
                      <div className="poesies-themes" aria-label={ui.themesHeading}>
                        {poet.themes[locale].map((theme) => (
                          <span className="poesies-theme-chip" key={theme}>
                            {theme}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </MotionReveal>

                <div id="diwane" className="poesies-reader-section">
                  <div className="poesies-reader-head">
                    <div className="mahdi-refs-title-wrap">
                      <BookOpen size={18} aria-hidden="true" />
                      <h2>{ui.diwaneHeading}</h2>
                    </div>
                    {poems.length > 0 ? (
                      <p className="poesies-reader-sub">{ui.diwaneSubtitle}</p>
                    ) : null}
                  </div>

                  {poems.length === 0 ? (
                    <div className="poesies-empty-card">
                      <span className="poesies-empty-icon" aria-hidden="true">
                        <BookOpen size={22} />
                      </span>
                      <h3>{ui.emptyDiwaneTitle}</h3>
                      <p>{ui.emptyDiwaneBody}</p>
                    </div>
                  ) : (
                    <>
                      {poems.length > 5 ? (
                        <div className="poesies-mobile-search">
                          <Search size={15} aria-hidden="true" />
                          <input
                            type="search"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            placeholder={ui.searchPlaceholder}
                            aria-label={ui.searchPlaceholder}
                          />
                        </div>
                      ) : null}

                      {filteredPoems.length > 1 ? (
                        <div
                          className="poesies-mobile-picker"
                          role="tablist"
                          aria-label={ui.diwaneHeading}
                          data-lenis-prevent
                        >
                          {filteredPoems.map((item) => {
                            const originalIdx = poems.findIndex((p) => p.id === item.id)
                            const active = activePoem?.id === item.id
                            return (
                              <button
                                key={item.id}
                                type="button"
                                role="tab"
                                aria-selected={active}
                                className={`poesies-mobile-pill ${active ? 'is-active' : ''}`}
                                onClick={() => handleSelectPoem(item.id, false)}
                              >
                                <span className="poesies-mobile-pill-num">
                                  {String(originalIdx + 1).padStart(2, '0')}
                                </span>
                                <span className="poesies-mobile-pill-title">{item.title}</span>
                                {item.audios.length > 0 ? (
                                  <Headphone
                                    size={12}
                                    className="poesies-mobile-pill-audio"
                                    aria-hidden="true"
                                  />
                                ) : null}
                              </button>
                            )
                          })}
                        </div>
                      ) : null}

                      <div className={`poesies-reader ${poems.length === 1 ? 'is-single' : ''}`}>
                        {poems.length > 1 ? (
                          <aside className="poesies-toc" aria-label={ui.diwaneHeading}>
                            {poems.length > 5 ? (
                              <div className="poesies-toc-search">
                                <Search size={15} aria-hidden="true" />
                                <input
                                  type="search"
                                  value={searchQuery}
                                  onChange={(e) => setSearchQuery(e.target.value)}
                                  placeholder={ui.searchPlaceholder}
                                  aria-label={ui.searchPlaceholder}
                                />
                              </div>
                            ) : null}

                            <div className="poesies-toc-list" data-lenis-prevent>
                              {filteredPoems.length === 0 ? (
                                <p className="poesies-toc-empty">{ui.noSearchResults}</p>
                              ) : (
                                filteredPoems.map((item) => {
                                  const originalIdx = poems.findIndex((p) => p.id === item.id)
                                  const active = activePoem?.id === item.id
                                  return (
                                    <button
                                      key={item.id}
                                      type="button"
                                      className={`poesies-toc-item ${active ? 'is-active' : ''}`}
                                      aria-current={active ? 'true' : undefined}
                                      onClick={() => handleSelectPoem(item.id, true)}
                                    >
                                      <span className="poesies-toc-num">
                                        {String(originalIdx + 1).padStart(2, '0')}
                                      </span>
                                      <span className="poesies-toc-title">{item.title}</span>
                                      {item.audios.length > 0 ? (
                                        <span
                                          className="poesies-toc-audio"
                                          title={`${item.audios.length} ${
                                            item.audios.length === 1
                                              ? ui.audioSingular
                                              : ui.audiosUnit
                                          }`}
                                        >
                                          <Headphone size={13} aria-hidden="true" />
                                          {item.audios.length > 1 ? (
                                            <span>{item.audios.length}</span>
                                          ) : null}
                                        </span>
                                      ) : null}
                                    </button>
                                  )
                                })
                              )}
                            </div>
                          </aside>
                        ) : null}

                        {activePoem ? (
                          <article ref={stageRef} className="poesies-stage">
                            <header className="poesies-stage-header">
                              <div className="poesies-stage-title-wrap">
                                <span className="poesies-stage-counter">
                                  {String(activePoemIndex + 1).padStart(2, '0')} /{' '}
                                  {String(poems.length).padStart(2, '0')}
                                </span>
                                <h3>{activePoem.title}</h3>
                              </div>

                              {activePoem.text ? (
                                <div className="poesies-stage-tools">
                                  <div
                                    className="editorial-font-toggle"
                                    role="group"
                                    aria-label={ui.fontFamilyLabel}
                                  >
                                    <button
                                      type="button"
                                      className={fontFamily === 'serif' ? 'is-active' : ''}
                                      aria-pressed={fontFamily === 'serif'}
                                      onClick={() => setFontFamily('serif')}
                                    >
                                      {ui.fontSerif}
                                    </button>
                                    <button
                                      type="button"
                                      className={fontFamily === 'sans' ? 'is-active' : ''}
                                      aria-pressed={fontFamily === 'sans'}
                                      onClick={() => setFontFamily('sans')}
                                    >
                                      {ui.fontSans}
                                    </button>
                                  </div>

                                  <div
                                    className="poesies-font-stepper"
                                    role="group"
                                    aria-label={ui.textSizeLabel}
                                  >
                                    <button
                                      type="button"
                                      onClick={() =>
                                        setFontStep((s) => (s > 0 ? ((s - 1) as 0 | 1 | 2) : 0))
                                      }
                                      disabled={fontStep === 0}
                                      aria-label={ui.decreaseText}
                                    >
                                      <Minus size={13} aria-hidden="true" />
                                    </button>
                                    <span aria-hidden="true">Aa</span>
                                    <button
                                      type="button"
                                      onClick={() =>
                                        setFontStep((s) => (s < 2 ? ((s + 1) as 0 | 1 | 2) : 2))
                                      }
                                      disabled={fontStep === 2}
                                      aria-label={ui.increaseText}
                                    >
                                      <Plus size={13} aria-hidden="true" />
                                    </button>
                                  </div>

                                  <button
                                    type="button"
                                    className={`poesies-copy-btn ${
                                      copiedId === activePoem.id ? 'is-copied' : ''
                                    }`}
                                    onClick={handleCopyPoem}
                                  >
                                    {copiedId === activePoem.id ? (
                                      <Check size={14} aria-hidden="true" />
                                    ) : (
                                      <Copy size={14} aria-hidden="true" />
                                    )}
                                    <span>
                                      {copiedId === activePoem.id ? ui.copiedText : ui.copyText}
                                    </span>
                                  </button>
                                </div>
                              ) : null}
                            </header>

                            {activePoem.audios.length > 0 ? (
                              <PoemAudioPlayer
                                key={activePoem.id}
                                poemId={activePoem.id}
                                tracks={activePoem.audios}
                                labels={{
                                  playLabel: ui.playLabel,
                                  pauseLabel: ui.pauseLabel,
                                  muteLabel: ui.muteLabel,
                                  unmuteLabel: ui.unmuteLabel,
                                  seekLabel: ui.seekLabel,
                                  audioSectionTitle: ui.audioSectionTitle,
                                  audioVersionsLabel: ui.audioVersionsLabel,
                                  audioError: ui.audioError,
                                }}
                              />
                            ) : null}

                            {activePoem.text ? (
                              <EditorialPoem
                                text={activePoem.text}
                                fontSize={fontSizeKey}
                                fontFamily={fontFamily}
                              />
                            ) : activePoem.audios.length > 0 ? (
                              <div className="poesies-placeholder-box">
                                <Headphone size={20} aria-hidden="true" />
                                <div>
                                  <h4>{ui.audioOnlyTitle}</h4>
                                  <p>{ui.audioOnlyBody}</p>
                                </div>
                              </div>
                            ) : (
                              <div className="poesies-placeholder-box">
                                <BookOpen size={20} aria-hidden="true" />
                                <div>
                                  <h4>{ui.textPendingTitle}</h4>
                                  <p>{ui.textPendingBody}</p>
                                </div>
                              </div>
                            )}

                            {poems.length > 1 ? (
                              <div className="poesies-poem-nav">
                                {prevPoem ? (
                                  <button
                                    type="button"
                                    className="poesies-poem-nav-btn is-prev"
                                    onClick={() => handleSelectPoem(prevPoem.id, true)}
                                  >
                                    <span className="poesies-poem-nav-kicker">
                                      <ArrowLeft size={13} aria-hidden="true" />
                                      <span>{ui.prevPoemLabel}</span>
                                    </span>
                                    <strong>{prevPoem.title}</strong>
                                  </button>
                                ) : (
                                  <span />
                                )}

                                {nextPoem ? (
                                  <button
                                    type="button"
                                    className="poesies-poem-nav-btn is-next"
                                    onClick={() => handleSelectPoem(nextPoem.id, true)}
                                  >
                                    <span className="poesies-poem-nav-kicker">
                                      <span>{ui.nextPoemLabel}</span>
                                      <ArrowRight size={13} aria-hidden="true" />
                                    </span>
                                    <strong>{nextPoem.title}</strong>
                                  </button>
                                ) : null}
                              </div>
                            ) : null}
                          </article>
                        ) : null}
                      </div>
                    </>
                  )}
                </div>

                <aside className="mahdi-note" aria-label={ui.editorialNoteTitle}>
                  <InfoCircle size={17} className="mahdi-note-icon" aria-hidden="true" />
                  <div>
                    <h2>{ui.editorialNoteTitle}</h2>
                    <p>{ui.editorialNoteBody}</p>
                  </div>
                </aside>

                <nav className="mahdi-pager" aria-label={ui.allPoetsHeading}>
                  {prevPoet ? (
                    <Link href={prevPoet.href} className="mahdi-pager-link is-prev">
                      <span className="mahdi-pager-kicker">
                        <ArrowLeft size={14} aria-hidden="true" />
                        <span>{ui.prevLabel}</span>
                      </span>
                      <strong>{prevPoet.displayName}</strong>
                    </Link>
                  ) : (
                    <Link href="/poesies/diwanes-poetes" className="mahdi-pager-link is-prev">
                      <span className="mahdi-pager-kicker">
                        <ArrowLeft size={14} aria-hidden="true" />
                        <span>{ui.backToIndex}</span>
                      </span>
                      <strong>{ui.diwanesIndexLabel}</strong>
                    </Link>
                  )}
                  {nextPoet ? (
                    <Link href={nextPoet.href} className="mahdi-pager-link is-next">
                      <span className="mahdi-pager-kicker">
                        <span>{ui.nextLabel}</span>
                        <ArrowRight size={14} aria-hidden="true" />
                      </span>
                      <strong>{nextPoet.displayName}</strong>
                    </Link>
                  ) : (
                    <Link href="/poesies/diwanes-poetes" className="mahdi-pager-link is-next">
                      <span className="mahdi-pager-kicker">
                        <span>{ui.backToIndex}</span>
                        <ArrowRight size={14} aria-hidden="true" />
                      </span>
                      <strong>{ui.diwanesIndexLabel}</strong>
                    </Link>
                  )}
                </nav>
              </>
            ) : (
              <>
                {isOverview ? (
                  <>
                    <MotionReveal className="mahdi-intro-block" y={16}>
                      <div className="mahdi-prose">
                        {ui.overviewIntro.map((paragraph, index) => (
                          <p key={index}>{paragraph}</p>
                        ))}
                      </div>

                      <aside className="mahdi-callout">
                        <span className="poesies-excerpt-label">{ui.overviewCalloutTitle}</span>
                        <blockquote>{ui.overviewCalloutBody}</blockquote>
                        <Link href="/poesies/diwanes-poetes" className="poesies-callout-link">
                          <span>{ui.overviewCalloutCta}</span>
                          <ArrowUpRight size={14} aria-hidden="true" />
                        </Link>
                      </aside>
                    </MotionReveal>

                    <div className="mahdi-entries-block">
                      <div className="poesies-pillars-grid">
                        {ui.overviewPillars.map((pillar, index) => (
                          <article className="mahdi-entry-card" key={pillar.tag}>
                            <div className="mahdi-entry-top">
                              <span className="mahdi-entry-tag">{pillar.tag}</span>
                              <span className="mahdi-entry-num">0{index + 1}</span>
                            </div>
                            <h3>{pillar.title}</h3>
                            <p>{pillar.body}</p>
                          </article>
                        ))}
                      </div>
                    </div>
                  </>
                ) : null}

                <div className="mahdi-chapters-block">
                  <div className="mahdi-section-head">
                    <p className="eyebrow">
                      <span />
                      {ui.diwanesEyebrow}
                    </p>
                    <h2>{ui.allPoetsHeading}</h2>
                  </div>

                  <MotionStagger className="mahdi-chapters-grid" stagger={0.05}>
                    {LAYENE_POETS.map((item) => (
                      <MotionStaggerItem key={item.slug} className="mahdi-chapter-slot">
                        <Link href={item.href} className="mahdi-chapter-card poesies-poet-card">
                          <div className="mahdi-chapter-top poesies-poet-card-top">
                            <div className="poesies-card-identity">
                              <PoetAvatar poet={item} size="card" />
                              <span className="mahdi-chapter-num">{item.number}</span>
                            </div>
                            <ArrowUpRight
                              className="mahdi-chapter-arrow"
                              size={16}
                              aria-hidden="true"
                            />
                          </div>
                          <h3>{item.displayName}</h3>
                          {item.dates ? (
                            <span className="poesies-poet-dates">{item.dates}</span>
                          ) : null}
                          <div className="poesies-card-badges">
                            {item.counts.poems > 0 ? (
                              <span className="poesies-card-badge">
                                <BookOpen size={12} aria-hidden="true" />
                                <span>
                                  {item.counts.poems}{' '}
                                  {item.counts.poems === 1 ? ui.poemSingular : ui.poemsUnit}
                                </span>
                              </span>
                            ) : (
                              <span className="poesies-card-badge is-muted">
                                <span>{ui.emptyDiwaneTitle}</span>
                              </span>
                            )}
                            {item.counts.audios > 0 ? (
                              <span className="poesies-card-badge is-audio">
                                <Headphone size={12} aria-hidden="true" />
                                <span>
                                  {item.counts.audios}{' '}
                                  {item.counts.audios === 1 ? ui.audioSingular : ui.audiosUnit}
                                </span>
                              </span>
                            ) : null}
                          </div>
                          <p>{item.shortSummary[locale]}</p>
                          <span className="mahdi-chapter-cta">{ui.readDiwane}</span>
                        </Link>
                      </MotionStaggerItem>
                    ))}
                  </MotionStagger>
                </div>

                <aside className="mahdi-note" aria-label={ui.editorialNoteTitle}>
                  <InfoCircle size={17} className="mahdi-note-icon" aria-hidden="true" />
                  <div>
                    <h2>{ui.editorialNoteTitle}</h2>
                    <p>{ui.editorialNoteBody}</p>
                  </div>
                </aside>
              </>
            )}
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  )
}
