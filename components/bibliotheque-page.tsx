'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import ArrowLeft from 'reicon-react/icons/ArrowLeft'
import ArrowRight from 'reicon-react/icons/ArrowRight'
import ArrowUpRight from 'reicon-react/icons/ArrowUpRight'
import Book from 'reicon-react/icons/Book'
import Check from 'reicon-react/icons/Check'
import Clock from 'reicon-react/icons/Clock'
import Copy from 'reicon-react/icons/Copy'
import DocumentText from 'reicon-react/icons/DocumentText'
import Download from 'reicon-react/icons/Download'
import FilePdf from 'reicon-react/icons/FilePdf'
import Headphone from 'reicon-react/icons/Headphone'
import InfoCircle from 'reicon-react/icons/InfoCircle'
import Minus from 'reicon-react/icons/Minus'
import Pause from 'reicon-react/icons/Pause'
import Play from 'reicon-react/icons/Play'
import Plus from 'reicon-react/icons/Plus'
import Search from 'reicon-react/icons/Search'
import Volume from 'reicon-react/icons/Volume'
import { EditorialProse } from '@/components/editorial-text'
import { useLocale } from '@/components/locale-provider'
import { MotionReveal, MotionStagger, MotionStaggerItem } from '@/components/motion-reveal'
import { PdfReaderModal, type PdfReaderDocument } from '@/components/pdf-reader'
import { SiteFooter } from '@/components/site-footer'
import { SiteNavigation } from '@/components/site-navigation'
import {
  BIBLIO_BOOKS,
  BIBLIO_SECTIONS,
  BIBLIO_UI_COPY,
  getBiblioSectionBySlug,
  type BiblioEnseignement,
  type BiblioSermon,
  type BiblioSlug,
  type BookFilter,
  type EnseignementCategory,
  type SermonAudioTrack,
} from '@/lib/bibliotheque-content'

function formatClock(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return '0:00'
  const total = Math.floor(seconds)
  const mins = Math.floor(total / 60)
  const secs = total % 60
  return `${mins}:${String(secs).padStart(2, '0')}`
}

function SermonAudioPlayer({
  track,
  labels,
}: {
  track: SermonAudioTrack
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
  const [isPlaying, setIsPlaying] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [isMuted, setIsMuted] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const [hasError, setHasError] = useState(false)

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
      </div>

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

const EMPTY_SERMONS: BiblioSermon[] = []
const EMPTY_ENSEIGNEMENTS: BiblioEnseignement[] = []

export function BibliothequePage({
  slug,
  sermons = EMPTY_SERMONS,
  enseignements = EMPTY_ENSEIGNEMENTS,
}: {
  slug: BiblioSlug
  sermons?: BiblioSermon[]
  enseignements?: BiblioEnseignement[]
}) {
  const { locale } = useLocale()
  const ui = BIBLIO_UI_COPY[locale]
  const isArabic = locale === 'AR'

  const isOverview = slug === ''
  const isSermons = slug === 'sermon-du-mahdi' || slug === 'sermon-du-messie'
  const isEnseignements = slug === 'enseignements'
  const isLivres = slug === 'livres'

  const section = !isOverview ? getBiblioSectionBySlug(slug) : undefined
  const sectionIdx = section ? BIBLIO_SECTIONS.findIndex((s) => s.slug === section.slug) : -1
  const prevSection = sectionIdx > 0 ? BIBLIO_SECTIONS[sectionIdx - 1] : null
  const nextSection =
    sectionIdx >= 0 && sectionIdx < BIBLIO_SECTIONS.length - 1
      ? BIBLIO_SECTIONS[sectionIdx + 1]
      : null

  // Shared reader controls
  const [fontStep, setFontStep] = useState<0 | 1 | 2>(1)
  const [fontFamily, setFontFamily] = useState<'serif' | 'sans'>('serif')
  const [copiedId, setCopiedId] = useState<string | null>(null)
  const stageRef = useRef<HTMLDivElement | null>(null)

  // Sermons state
  const [activeSermonId, setActiveSermonId] = useState<string>(() => sermons[0]?.id ?? '')

  // Enseignements state
  const [categoryFilter, setCategoryFilter] = useState<EnseignementCategory>('all')
  const [searchQuery, setSearchQuery] = useState('')
  const [activeStudyId, setActiveStudyId] = useState<string>(() => enseignements[0]?.id ?? '')

  // Livres & PDF Reader state
  const [bookFilter, setBookFilter] = useState<BookFilter>('all')
  const [activePdf, setActivePdf] = useState<PdfReaderDocument | null>(null)

  useEffect(() => {
    const raf = window.requestAnimationFrame(() => {
      setCopiedId(null)
      setSearchQuery('')
      setCategoryFilter('all')
      setBookFilter('all')
      setActivePdf(null)

      const hashId =
        typeof window !== 'undefined' ? window.location.hash.replace(/^#/, '') : ''

      if (sermons.length > 0) {
        const matched = hashId ? sermons.find((s) => s.id === hashId) : undefined
        setActiveSermonId(matched ? matched.id : sermons[0].id)
      } else {
        setActiveSermonId('')
      }

      if (enseignements.length > 0) {
        const matched = hashId ? enseignements.find((e) => e.id === hashId) : undefined
        setActiveStudyId(matched ? matched.id : enseignements[0].id)
      } else {
        setActiveStudyId('')
      }
    })
    return () => window.cancelAnimationFrame(raf)
    // Reset only when switching route slug; stable default arrays prevent spurious resets.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [slug])

  const activeSermonIdx = useMemo(() => {
    const idx = sermons.findIndex((s) => s.id === activeSermonId)
    return idx >= 0 ? idx : 0
  }, [sermons, activeSermonId])
  const activeSermon = sermons[activeSermonIdx]
  const prevSermon = activeSermonIdx > 0 ? sermons[activeSermonIdx - 1] : null
  const nextSermon = activeSermonIdx < sermons.length - 1 ? sermons[activeSermonIdx + 1] : null

  const filteredStudies = useMemo(() => {
    const q = searchQuery.trim().toLowerCase()
    return enseignements.filter((item) => {
      if (categoryFilter !== 'all' && item.category !== categoryFilter) return false
      if (!q) return true
      return (
        item.title.toLowerCase().includes(q) ||
        item.author.toLowerCase().includes(q) ||
        item.excerpt.toLowerCase().includes(q)
      )
    })
  }, [enseignements, categoryFilter, searchQuery])

  const activeStudy = useMemo(() => {
    const found = filteredStudies.find((s) => s.id === activeStudyId)
    return found ?? filteredStudies[0]
  }, [filteredStudies, activeStudyId])

  const activeStudyIdx = activeStudy
    ? filteredStudies.findIndex((s) => s.id === activeStudy.id)
    : -1
  const prevStudy = activeStudyIdx > 0 ? filteredStudies[activeStudyIdx - 1] : null
  const nextStudy =
    activeStudyIdx >= 0 && activeStudyIdx < filteredStudies.length - 1
      ? filteredStudies[activeStudyIdx + 1]
      : null

  const filteredBooks = useMemo(() => {
    return BIBLIO_BOOKS.filter((book) => {
      if (bookFilter === 'all') return true
      if (bookFilter === 'downloadable') return Boolean(book.pdfHref)
      return book.category === bookFilter
    })
  }, [bookFilter])

  const downloadableBooks = useMemo(
    () => BIBLIO_BOOKS.filter((book) => Boolean(book.pdfHref)),
    [],
  )

  const fontSizeKey: 'sm' | 'md' | 'lg' = fontStep === 0 ? 'sm' : fontStep === 2 ? 'lg' : 'md'

  const handleCopyText = async (id: string, title: string, body: string) => {
    try {
      await navigator.clipboard.writeText(`${title}\n\n${body}`)
      setCopiedId(id)
      window.setTimeout(() => {
        setCopiedId((cur) => (cur === id ? null : cur))
      }, 2200)
    } catch {
      // Clipboard blocked
    }
  }

  const selectSermon = (id: string, scroll = false) => {
    setActiveSermonId(id)
    setCopiedId(null)
    if (typeof window !== 'undefined') {
      window.history.replaceState(null, '', `#${id}`)
      if (scroll && window.innerWidth < 1080 && stageRef.current) {
        stageRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' })
      }
    }
  }

  const selectStudy = (id: string, scroll = false) => {
    setActiveStudyId(id)
    setCopiedId(null)
    if (typeof window !== 'undefined') {
      window.history.replaceState(null, '', `#${id}`)
      if (scroll && window.innerWidth < 1080 && stageRef.current) {
        stageRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' })
      }
    }
  }

  const heroImage = section?.heroImage ?? '/images/bibliotheque-espace-layene.jpg'
  const heroPosition = section?.heroPosition ?? 'center 26%'
  const heroEyebrow = section ? section.eyebrow[locale] : ui.overviewEyebrow
  const heroTitle = section ? section.title[locale] : ui.overviewTitle
  const heroLead = section ? section.lead[locale] : ui.overviewLead

  const sermonAudioCount = useMemo(
    () => sermons.reduce((sum, s) => sum + s.audios.length, 0),
    [sermons],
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
                    <Link href="/bibliotheque">{ui.breadcrumbRoot}</Link>
                    <span aria-hidden="true">/</span>
                  </span>
                  <span aria-current="page">{section?.shortLabel[locale]}</span>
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

              {isOverview ? (
                <div className="mahdi-hero-metrics" aria-label={ui.overviewEyebrow}>
                  {ui.stats.map((stat) => (
                    <div className="mahdi-hero-metric" key={stat.label}>
                      <strong>{stat.value}</strong>
                      <span>{stat.label}</span>
                    </div>
                  ))}
                </div>
              ) : isSermons ? (
                <div className="mahdi-hero-metrics">
                  <div className="mahdi-hero-metric">
                    <strong>{sermons.length}</strong>
                    <span>{ui.sermonUnit}</span>
                  </div>
                  <div className="mahdi-hero-metric">
                    <strong>{sermonAudioCount}</strong>
                    <span>{ui.audioUnit}</span>
                  </div>
                  <div className="mahdi-hero-metric">
                    <strong>{slug === 'sermon-du-mahdi' ? 'PDF AR' : 'FR · WO'}</strong>
                    <span>{ui.breadcrumbRoot}</span>
                  </div>
                </div>
              ) : isEnseignements ? (
                <div className="mahdi-hero-metrics">
                  <div className="mahdi-hero-metric">
                    <strong>{enseignements.length}</strong>
                    <span>{ui.studyUnit}</span>
                  </div>
                  <div className="mahdi-hero-metric">
                    <strong>4</strong>
                    <span>{ui.sectionsEyebrow}</span>
                  </div>
                  <div className="mahdi-hero-metric">
                    <strong>FR · AR</strong>
                    <span>{ui.breadcrumbRoot}</span>
                  </div>
                </div>
              ) : (
                <div className="mahdi-hero-metrics">
                  <div className="mahdi-hero-metric">
                    <strong>{BIBLIO_BOOKS.length}</strong>
                    <span>{ui.bookUnit}</span>
                  </div>
                  <div className="mahdi-hero-metric">
                    <strong>3 PDF</strong>
                    <span>{ui.downloadPdf}</span>
                  </div>
                  <div className="mahdi-hero-metric">
                    <strong>AR · FR · WO</strong>
                    <span>{ui.breadcrumbRoot}</span>
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>

        <nav className="mahdi-subnav-wrap" aria-label={ui.sectionsHeading}>
          <div className="mahdi-subnav" data-lenis-prevent>
            <Link
              href="/bibliotheque"
              className={`mahdi-subnav-pill ${isOverview ? 'is-active' : ''}`}
              aria-current={isOverview ? 'page' : undefined}
            >
              {ui.overviewLabel}
            </Link>
            {BIBLIO_SECTIONS.map((item) => {
              const active = slug === item.slug
              return (
                <Link
                  key={item.slug}
                  href={item.href}
                  className={`mahdi-subnav-pill ${active ? 'is-active' : ''}`}
                  aria-current={active ? 'page' : undefined}
                >
                  {item.shortLabel[locale]}
                </Link>
              )
            })}
          </div>
        </nav>

        <section className="mahdi-body">
          <div className="mahdi-inner">
            {/* ==================== OVERVIEW ==================== */}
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
                    <Link href="/bibliotheque/sermon-du-mahdi" className="poesies-callout-link">
                      <span>{ui.overviewCalloutCta}</span>
                      <ArrowUpRight size={14} aria-hidden="true" />
                    </Link>
                  </aside>
                </MotionReveal>

                <div className="mahdi-chapters-block">
                  <div className="mahdi-section-head">
                    <p className="eyebrow">
                      <span />
                      {ui.sectionsEyebrow}
                    </p>
                    <h2>{ui.sectionsHeading}</h2>
                  </div>

                  <MotionStagger className="biblio-hub-grid" stagger={0.05}>
                    {BIBLIO_SECTIONS.map((item) => (
                      <MotionStaggerItem key={item.slug} className="mahdi-chapter-slot">
                        <Link href={item.href} className="mahdi-chapter-card biblio-hub-card">
                          <div className="mahdi-chapter-top">
                            <span className="mahdi-chapter-num">{item.number}</span>
                            <ArrowUpRight
                              className="mahdi-chapter-arrow"
                              size={16}
                              aria-hidden="true"
                            />
                          </div>
                          <h3>{item.title[locale]}</h3>
                          <div className="poesies-card-badges">
                            {item.badges[locale].map((badge, bIdx) => (
                              <span
                                key={badge}
                                className={`poesies-card-badge ${bIdx === 1 ? 'is-audio' : ''}`}
                              >
                                {badge}
                              </span>
                            ))}
                          </div>
                          <p>{item.cardSummary[locale]}</p>
                          <span className="mahdi-chapter-cta">{ui.openSection}</span>
                        </Link>
                      </MotionStaggerItem>
                    ))}
                  </MotionStagger>
                </div>

                <div className="biblio-pdfs-block">
                  <div className="mahdi-refs-title-wrap">
                    <FilePdf size={19} aria-hidden="true" />
                    <h2>{ui.pdfsHeading}</h2>
                  </div>
                  <p className="poesies-reader-sub">{ui.pdfsSub}</p>

                  <div className="biblio-pdfs-grid">
                    {downloadableBooks.map((book) => (
                      <article key={book.id} className="biblio-pdf-card">
                        <div className="biblio-pdf-meta">
                          <span className="biblio-pdf-badge">
                            <FilePdf size={14} aria-hidden="true" />
                            <span>
                              PDF{book.pdfPages ? ` · ${book.pdfPages} ${ui.pagesUnit}` : ''} ·{' '}
                              {book.pdfSize}
                            </span>
                          </span>
                          <h3>{book.title[locale]}</h3>
                          <p>{book.author[locale]}</p>
                        </div>
                        <div className="biblio-pdf-actions">
                          {book.pdfHref ? (
                            <button
                              type="button"
                              className="biblio-btn-primary"
                              onClick={() =>
                                setActivePdf({
                                  src: book.pdfHref!,
                                  title: book.title[locale],
                                  subtitle: book.author[locale],
                                  fileSize: book.pdfSize,
                                })
                              }
                            >
                              <FilePdf size={14} aria-hidden="true" />
                              <span>{ui.readPdf}</span>
                            </button>
                          ) : null}
                          <a href={book.pdfHref} download className="biblio-btn-secondary">
                            <Download size={14} aria-hidden="true" />
                            <span>{ui.downloadPdf}</span>
                          </a>
                        </div>
                      </article>
                    ))}
                  </div>
                </div>
              </>
            ) : null}

            {/* ==================== SERMONS (MAHDI & MESSIE) ==================== */}
            {isSermons ? (
              <>
                {slug === 'sermon-du-mahdi' ? (
                  <div className="biblio-pdf-banner">
                    <div className="biblio-pdf-banner-info">
                      <span className="biblio-pdf-banner-icon" aria-hidden="true">
                        <FilePdf size={20} />
                      </span>
                      <div>
                        <strong>{ui.arabicPdfBannerTitle}</strong>
                        <p>{ui.arabicPdfBannerSub}</p>
                      </div>
                    </div>
                    <div className="biblio-pdf-banner-actions">
                      <button
                        type="button"
                        className="biblio-btn-primary"
                        onClick={() =>
                          setActivePdf({
                            src: '/docs/sermons-seydina-limamou-ar.pdf',
                            title: ui.arabicPdfBannerTitle,
                            subtitle: ui.arabicPdfBannerSub,
                            fileSize: '1,9 Mo',
                          })
                        }
                      >
                        <FilePdf size={14} aria-hidden="true" />
                        <span>{ui.readPdf}</span>
                      </button>
                      <a
                        href="/docs/sermons-seydina-limamou-ar.pdf"
                        download
                        className="biblio-btn-secondary"
                      >
                        <Download size={14} aria-hidden="true" />
                        <span>{ui.downloadPdf}</span>
                      </a>
                    </div>
                  </div>
                ) : null}

                <div className="poesies-reader-section">
                  {sermons.length > 1 ? (
                    <div
                      className="poesies-mobile-picker"
                      role="tablist"
                      aria-label={section?.title[locale]}
                      data-lenis-prevent
                    >
                      {sermons.map((item) => {
                        const active = activeSermon?.id === item.id
                        return (
                          <button
                            key={item.id}
                            type="button"
                            role="tab"
                            aria-selected={active}
                            className={`poesies-mobile-pill ${active ? 'is-active' : ''}`}
                            onClick={() => selectSermon(item.id, false)}
                          >
                            <span className="poesies-mobile-pill-num">{item.number}</span>
                            <span className="poesies-mobile-pill-title">{item.tag}</span>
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

                  <div className="poesies-reader">
                    <aside className="poesies-toc" aria-label={section?.title[locale]}>
                      <div className="poesies-toc-list" data-lenis-prevent>
                        {sermons.map((item) => {
                          const active = activeSermon?.id === item.id
                          return (
                            <button
                              key={item.id}
                              type="button"
                              className={`poesies-toc-item ${active ? 'is-active' : ''}`}
                              aria-current={active ? 'true' : undefined}
                              onClick={() => selectSermon(item.id, true)}
                            >
                              <span className="poesies-toc-num">{item.number}</span>
                              <span className="biblio-toc-stack">
                                <span className="poesies-toc-title">{item.tag}</span>
                                <span className="biblio-toc-meta">
                                  {item.readingMinutes} min
                                </span>
                              </span>
                              {item.audios.length > 0 ? (
                                <span className="poesies-toc-audio" aria-hidden="true">
                                  <Headphone size={13} />
                                </span>
                              ) : null}
                            </button>
                          )
                        })}
                      </div>
                    </aside>

                    {activeSermon ? (
                      <article ref={stageRef} className="poesies-stage">
                        <header className="poesies-stage-header">
                          <div className="poesies-stage-title-wrap">
                            <span className="poesies-stage-counter">
                              {activeSermon.tag} · {activeSermon.readingMinutes}{' '}
                              {ui.readingTimeSuffix}
                            </span>
                            <h3>{activeSermon.title}</h3>
                            <p className="biblio-stage-subtitle">{activeSermon.subtitle}</p>
                          </div>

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
                                copiedId === activeSermon.id ? 'is-copied' : ''
                              }`}
                              onClick={() =>
                                handleCopyText(
                                  activeSermon.id,
                                  activeSermon.title,
                                  activeSermon.preamble
                                    ? `${activeSermon.preamble}\n\n${activeSermon.text}`
                                    : activeSermon.text,
                                )
                              }
                            >
                              {copiedId === activeSermon.id ? (
                                <Check size={14} aria-hidden="true" />
                              ) : (
                                <Copy size={14} aria-hidden="true" />
                              )}
                              <span>
                                {copiedId === activeSermon.id ? ui.copiedText : ui.copyText}
                              </span>
                            </button>
                          </div>
                        </header>

                        {activeSermon.audios[0] ? (
                          <SermonAudioPlayer
                            key={activeSermon.id}
                            track={activeSermon.audios[0]}
                            labels={{
                              playLabel: ui.playLabel,
                              pauseLabel: ui.pauseLabel,
                              muteLabel: ui.muteLabel,
                              unmuteLabel: ui.unmuteLabel,
                              seekLabel: ui.seekLabel,
                              audioSectionTitle: ui.audioSectionTitle,
                              audioError: ui.audioError,
                            }}
                          />
                        ) : null}

                        <EditorialProse
                          preamble={activeSermon.preamble}
                          preambleLabel={ui.preambleLabel}
                          notesLabel={ui.notesLabel}
                          text={activeSermon.text}
                          fontSize={fontSizeKey}
                          fontFamily={fontFamily}
                        />

                        {sermons.length > 1 ? (
                          <div className="poesies-poem-nav">
                            {prevSermon ? (
                              <button
                                type="button"
                                className="poesies-poem-nav-btn is-prev"
                                onClick={() => selectSermon(prevSermon.id, true)}
                              >
                                <span className="poesies-poem-nav-kicker">
                                  <ArrowLeft size={13} aria-hidden="true" />
                                  <span>{ui.prevItem}</span>
                                </span>
                                <strong>{prevSermon.title}</strong>
                              </button>
                            ) : (
                              <span />
                            )}

                            {nextSermon ? (
                              <button
                                type="button"
                                className="poesies-poem-nav-btn is-next"
                                onClick={() => selectSermon(nextSermon.id, true)}
                              >
                                <span className="poesies-poem-nav-kicker">
                                  <span>{ui.nextItem}</span>
                                  <ArrowRight size={13} aria-hidden="true" />
                                </span>
                                <strong>{nextSermon.title}</strong>
                              </button>
                            ) : null}
                          </div>
                        ) : null}
                      </article>
                    ) : null}
                  </div>
                </div>
              </>
            ) : null}

            {/* ==================== ENSEIGNEMENTS ==================== */}
            {isEnseignements ? (
              <div className="poesies-reader-section">
                <div className="biblio-filter-bar" role="tablist" aria-label={ui.sectionsEyebrow}>
                  {(
                    ['all', 'reformes', 'spiritualite', 'histoire', 'doctrine'] as EnseignementCategory[]
                  ).map((cat) => {
                    const count =
                      cat === 'all'
                        ? enseignements.length
                        : enseignements.filter((e) => e.category === cat).length
                    const active = categoryFilter === cat
                    return (
                      <button
                        key={cat}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        className={`biblio-filter-chip ${active ? 'is-active' : ''}`}
                        onClick={() => setCategoryFilter(cat)}
                      >
                        <span>{ui.categories[cat]}</span>
                        <span className="biblio-filter-count">{count}</span>
                      </button>
                    )
                  })}
                </div>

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

                {filteredStudies.length > 0 ? (
                  <div
                    className="poesies-mobile-picker"
                    role="tablist"
                    aria-label={section?.title[locale]}
                    data-lenis-prevent
                  >
                    {filteredStudies.map((item) => {
                      const active = activeStudy?.id === item.id
                      return (
                        <button
                          key={item.id}
                          type="button"
                          role="tab"
                          aria-selected={active}
                          className={`poesies-mobile-pill ${active ? 'is-active' : ''}`}
                          onClick={() => selectStudy(item.id, false)}
                        >
                          <span className="poesies-mobile-pill-num">{item.number}</span>
                          <span className="poesies-mobile-pill-title">{item.title}</span>
                        </button>
                      )
                    })}
                  </div>
                ) : null}

                <div className="poesies-reader">
                  <aside className="poesies-toc" aria-label={section?.title[locale]}>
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

                    <div className="poesies-toc-list" data-lenis-prevent>
                      {filteredStudies.length === 0 ? (
                        <p className="poesies-toc-empty">{ui.noResults}</p>
                      ) : (
                        filteredStudies.map((item) => {
                          const active = activeStudy?.id === item.id
                          return (
                            <button
                              key={item.id}
                              type="button"
                              className={`poesies-toc-item ${active ? 'is-active' : ''}`}
                              aria-current={active ? 'true' : undefined}
                              onClick={() => selectStudy(item.id, true)}
                            >
                              <span className="poesies-toc-num">{item.number}</span>
                              <span className="biblio-toc-stack">
                                <span className="poesies-toc-title">{item.title}</span>
                                <span className="biblio-toc-meta">
                                  {item.readingMinutes} min
                                </span>
                              </span>
                            </button>
                          )
                        })
                      )}
                    </div>
                  </aside>

                  {activeStudy ? (
                    <article ref={stageRef} className="poesies-stage">
                      <header className="poesies-stage-header">
                        <div className="poesies-stage-title-wrap">
                          <div className="biblio-study-kicker">
                            <span className="poesies-stage-counter">
                              {ui.categories[activeStudy.category]}
                            </span>
                            <span className="biblio-reading-pill">
                              <Clock size={12} aria-hidden="true" />
                              <span>
                                {activeStudy.readingMinutes} {ui.readingTimeSuffix}
                              </span>
                            </span>
                          </div>
                          <h3>{activeStudy.title}</h3>
                          <p className="biblio-stage-subtitle">{activeStudy.author}</p>
                        </div>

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
                              copiedId === activeStudy.id ? 'is-copied' : ''
                            }`}
                            onClick={() =>
                              handleCopyText(
                                activeStudy.id,
                                activeStudy.title,
                                activeStudy.text,
                              )
                            }
                          >
                            {copiedId === activeStudy.id ? (
                              <Check size={14} aria-hidden="true" />
                            ) : (
                              <Copy size={14} aria-hidden="true" />
                            )}
                            <span>
                              {copiedId === activeStudy.id ? ui.copiedText : ui.copyText}
                            </span>
                          </button>
                        </div>
                      </header>

                      <EditorialProse
                        notesLabel={ui.notesLabel}
                        text={activeStudy.text}
                        fontSize={fontSizeKey}
                        fontFamily={fontFamily}
                      />

                      {filteredStudies.length > 1 ? (
                        <div className="poesies-poem-nav">
                          {prevStudy ? (
                            <button
                              type="button"
                              className="poesies-poem-nav-btn is-prev"
                              onClick={() => selectStudy(prevStudy.id, true)}
                            >
                              <span className="poesies-poem-nav-kicker">
                                <ArrowLeft size={13} aria-hidden="true" />
                                <span>{ui.prevItem}</span>
                              </span>
                              <strong>{prevStudy.title}</strong>
                            </button>
                          ) : (
                            <span />
                          )}

                          {nextStudy ? (
                            <button
                              type="button"
                              className="poesies-poem-nav-btn is-next"
                              onClick={() => selectStudy(nextStudy.id, true)}
                            >
                              <span className="poesies-poem-nav-kicker">
                                <span>{ui.nextItem}</span>
                                <ArrowRight size={13} aria-hidden="true" />
                              </span>
                              <strong>{nextStudy.title}</strong>
                            </button>
                          ) : null}
                        </div>
                      ) : null}
                    </article>
                  ) : (
                    <div className="poesies-empty-card">
                      <span className="poesies-empty-icon" aria-hidden="true">
                        <DocumentText size={22} />
                      </span>
                      <p>{ui.noResults}</p>
                    </div>
                  )}
                </div>
              </div>
            ) : null}

            {/* ==================== LIVRES ==================== */}
            {isLivres ? (
              <>
                <div className="biblio-filter-bar" role="tablist" aria-label={ui.bookUnit}>
                  {(['all', 'layene', 'sources', 'downloadable'] as BookFilter[]).map((key) => {
                    const count = BIBLIO_BOOKS.filter((b) =>
                      key === 'all'
                        ? true
                        : key === 'downloadable'
                          ? Boolean(b.pdfHref)
                          : b.category === key,
                    ).length
                    const active = bookFilter === key
                    return (
                      <button
                        key={key}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        className={`biblio-filter-chip ${active ? 'is-active' : ''}`}
                        onClick={() => setBookFilter(key)}
                      >
                        <span>{ui.bookFilters[key]}</span>
                        <span className="biblio-filter-count">{count}</span>
                      </button>
                    )
                  })}
                </div>

                <div className="biblio-books-grid">
                  {filteredBooks.map((book) => (
                    <article key={book.id} className="biblio-book-card">
                      <div className="biblio-book-cover-wrap">
                        <div className="biblio-book-cover-frame">
                          <Image
                            src={book.cover}
                            alt={book.title[locale]}
                            fill
                            sizes="(max-width: 700px) 120px, 148px"
                            className={
                              book.coverFit === 'cover'
                                ? 'biblio-book-cover is-cover'
                                : 'biblio-book-cover'
                            }
                          />
                        </div>
                      </div>

                      <div className="biblio-book-body">
                        <div className="biblio-book-meta-row">
                          <span className="biblio-book-cat">
                            {book.category === 'layene'
                              ? ui.bookFilters.layene
                              : ui.bookFilters.sources}
                          </span>
                          <span className="biblio-book-langs">
                            {book.languages.join(' · ')}
                          </span>
                        </div>

                        <h3>{book.title[locale]}</h3>
                        <p className="biblio-book-author">{book.author[locale]}</p>
                        <p className="biblio-book-desc">{book.description[locale]}</p>
                        {book.highlights ? (
                          <p className="biblio-book-highlight">{book.highlights[locale]}</p>
                        ) : null}

                        <div className="biblio-book-actions">
                          {book.pdfHref ? (
                            <>
                              <button
                                type="button"
                                className="biblio-btn-primary"
                                onClick={() =>
                                  setActivePdf({
                                    src: book.pdfHref!,
                                    title: book.title[locale],
                                    subtitle: book.author[locale],
                                    fileSize: book.pdfSize,
                                  })
                                }
                              >
                                <FilePdf size={14} aria-hidden="true" />
                                <span>
                                  {ui.readPdf}
                                  {book.pdfPages ? ` (${book.pdfPages} p.)` : ''}
                                </span>
                              </button>

                              <a href={book.pdfHref} download className="biblio-btn-secondary">
                                <Download size={14} aria-hidden="true" />
                                <span>
                                  {ui.downloadPdf}
                                  {book.pdfSize ? ` · ${book.pdfSize}` : ''}
                                </span>
                              </a>
                            </>
                          ) : null}

                          {book.internalHref && book.internalCta ? (
                            <Link href={book.internalHref} className="biblio-btn-secondary">
                              <span>{book.internalCta[locale]}</span>
                              <ArrowUpRight size={13} aria-hidden="true" />
                            </Link>
                          ) : null}

                          {book.externalHref && book.externalCta ? (
                            <a
                              href={book.externalHref[locale]}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="biblio-btn-primary"
                            >
                              <Book size={14} aria-hidden="true" />
                              <span>{book.externalCta[locale]}</span>
                              <ArrowUpRight size={13} aria-hidden="true" />
                            </a>
                          ) : null}
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              </>
            ) : null}

            {/* ==================== EDITORIAL NOTE & PAGER ==================== */}
            <aside className="mahdi-note" aria-label={ui.editorialNoteTitle}>
              <InfoCircle size={17} className="mahdi-note-icon" aria-hidden="true" />
              <div>
                <h2>{ui.editorialNoteTitle}</h2>
                <p>{ui.editorialNoteBody}</p>
              </div>
            </aside>

            {!isOverview ? (
              <nav className="mahdi-pager" aria-label={ui.sectionsHeading}>
                {prevSection ? (
                  <Link href={prevSection.href} className="mahdi-pager-link is-prev">
                    <span className="mahdi-pager-kicker">
                      <ArrowLeft size={14} aria-hidden="true" />
                      <span>{ui.prevSection}</span>
                    </span>
                    <strong>{prevSection.shortLabel[locale]}</strong>
                  </Link>
                ) : (
                  <Link href="/bibliotheque" className="mahdi-pager-link is-prev">
                    <span className="mahdi-pager-kicker">
                      <ArrowLeft size={14} aria-hidden="true" />
                      <span>{ui.backToOverview}</span>
                    </span>
                    <strong>{ui.overviewLabel}</strong>
                  </Link>
                )}

                {nextSection ? (
                  <Link href={nextSection.href} className="mahdi-pager-link is-next">
                    <span className="mahdi-pager-kicker">
                      <span>{ui.nextSection}</span>
                      <ArrowRight size={14} aria-hidden="true" />
                    </span>
                    <strong>{nextSection.shortLabel[locale]}</strong>
                  </Link>
                ) : (
                  <Link href="/bibliotheque" className="mahdi-pager-link is-next">
                    <span className="mahdi-pager-kicker">
                      <span>{ui.backToOverview}</span>
                      <ArrowRight size={14} aria-hidden="true" />
                    </span>
                    <strong>{ui.overviewLabel}</strong>
                  </Link>
                )}
              </nav>
            ) : null}
          </div>
        </section>
      </main>

      <SiteFooter />

      {activePdf ? (
        <PdfReaderModal
          document={activePdf}
          locale={locale}
          onClose={() => setActivePdf(null)}
        />
      ) : null}
    </div>
  )
}
