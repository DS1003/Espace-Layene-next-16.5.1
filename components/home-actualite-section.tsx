'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import ArrowUpRight from 'reicon-react/icons/ArrowUpRight'
import Calendar from 'reicon-react/icons/Calendar'
import ChevronLeft from 'reicon-react/icons/ChevronLeft'
import ChevronRight from 'reicon-react/icons/ChevronRight'
import Clock from 'reicon-react/icons/Clock'
import type { SiteLocale } from '@/components/site-architecture'
import { ACTUALITE_RUBRICS } from '@/lib/actualite-rubrics'
import {
  ARTICLE_CATEGORY_LABELS,
  formatArticleDate,
  getLocalizedArticleExcerpt,
  getLocalizedArticleTitle,
  type ArticleSummary,
} from '@/lib/articles-types'

const COPY: Record<
  SiteLocale,
  {
    eyebrow: string
    title: string
    intro: string
    viewAll: string
    readArticle: string
    minRead: string
    rubricsLabel: string
    exploreRubric: string
    prevLabel: string
    nextLabel: string
    carouselLabel: string
    fallbackCover: string
  }
> = {
  FR: {
    eyebrow: 'Actualités & vie communautaire',
    title: 'À la une de la communauté.',
    intro:
      'Communiqués officiels, préparatifs de l’Appel, veillées et initiatives de la Fédération réunis avec sobriété.',
    viewAll: 'Toutes les actualités',
    readArticle: 'Lire l’article',
    minRead: 'min',
    rubricsLabel: 'Rubriques',
    exploreRubric: 'Explorer',
    prevLabel: 'Actualité précédente',
    nextLabel: 'Actualité suivante',
    carouselLabel: 'Carrousel des actualités',
    fallbackCover: '/images/bg-event-appel.jpg',
  },
  AR: {
    eyebrow: 'الأخبار والحياة المجتمعية',
    title: 'أبرز أخبار الجماعة.',
    intro:
      'البيانات الرسمية واستعدادات النداء ومجالس الذكر ومبادرات الفيدرالية في عرضٍ هادئ ومنظّم.',
    viewAll: 'جميع الأخبار',
    readArticle: 'اقرأ المقال',
    minRead: 'د',
    rubricsLabel: 'الأقسام',
    exploreRubric: 'استكشاف',
    prevLabel: 'الخبر السابق',
    nextLabel: 'الخبر التالي',
    carouselLabel: 'شريط الأخبار',
    fallbackCover: '/images/bg-event-appel.jpg',
  },
  WO: {
    eyebrow: 'Xibaar ak dundu mbooloo mi',
    title: 'Xibaar yu bees ci mbooloo mi.',
    intro:
      'Xamle yu mag yi, waajtaayu Woote bi, guddi ñaan ak liggéeyi Fédération bi ci anam bu teey te leer.',
    viewAll: 'Xibaar yépp',
    readArticle: 'Jàng xibaar bi',
    minRead: 'sim',
    rubricsLabel: 'Pàcc yi',
    exploreRubric: 'Ubbi',
    prevLabel: 'Xibaar bi jiitu',
    nextLabel: 'Xibaar bi ci topp',
    carouselLabel: 'Carrousel xibaar yi',
    fallbackCover: '/images/bg-event-appel.jpg',
  },
}

function formatOrdinals(text: string) {
  if (!text.includes('\u1D49')) return text
  const parts = text.split(/(\u1D49\u02B3|\u1D49)/g)
  return parts.map((part, i) => {
    if (part === '\u1D49\u02B3') {
      return (
        <sup key={i} className="ord-sup">
          er
        </sup>
      )
    }
    if (part === '\u1D49') {
      return (
        <sup key={i} className="ord-sup">
          e
        </sup>
      )
    }
    return part
  })
}

function CoverImage({
  src,
  alt,
  sizes,
  className,
  objectPosition,
}: {
  src: string
  alt: string
  sizes: string
  className: string
  objectPosition?: string
}) {
  const isExternal = /^https?:\/\//i.test(src)
  return (
    <Image
      src={src}
      alt={alt}
      fill
      sizes={sizes}
      unoptimized={isExternal}
      className={className}
      style={objectPosition ? { objectPosition } : undefined}
    />
  )
}

export function HomeActualiteSection({
  locale,
  articles,
}: {
  locale: SiteLocale
  articles: ArticleSummary[]
}) {
  const t = COPY[locale]
  const isArabic = locale === 'AR'
  const hasArticles = articles.length > 0

  const railRef = useRef<HTMLDivElement | null>(null)
  const [canPrev, setCanPrev] = useState(false)
  const [canNext, setCanNext] = useState(true)
  const [progress, setProgress] = useState(20)

  const syncRailState = useCallback(() => {
    const el = railRef.current
    if (!el) return
    const maxScroll = Math.max(0, el.scrollWidth - el.clientWidth)
    if (maxScroll <= 4) {
      setCanPrev(false)
      setCanNext(false)
      setProgress(100)
      return
    }
    const raw = Math.abs(el.scrollLeft)
    setCanPrev(raw > 6)
    setCanNext(raw < maxScroll - 6)
    setProgress(
      Math.min(
        100,
        Math.max(
          14,
          ((raw + el.clientWidth * 0.28) / (maxScroll + el.clientWidth * 0.28)) * 100,
        ),
      ),
    )
  }, [])

  useEffect(() => {
    const raf = window.requestAnimationFrame(syncRailState)
    const el = railRef.current
    if (!el) return () => window.cancelAnimationFrame(raf)
    window.addEventListener('resize', syncRailState)
    el.addEventListener('scroll', syncRailState, { passive: true })
    return () => {
      window.cancelAnimationFrame(raf)
      window.removeEventListener('resize', syncRailState)
      el.removeEventListener('scroll', syncRailState)
    }
  }, [syncRailState, articles.length])

  const scrollRail = (direction: 'prev' | 'next') => {
    const el = railRef.current
    if (!el) return
    const step = Math.max(280, Math.round(el.clientWidth * 0.72))
    const visualSign = direction === 'next' ? 1 : -1
    const rtlFactor = isArabic ? -1 : 1
    el.scrollBy({ left: step * visualSign * rtlFactor, behavior: 'smooth' })
  }

  return (
    <section
      id="journal-actualite"
      className="home-actu section-pad"
      aria-labelledby="home-actu-title"
    >
      <div className="home-actu-inner">
        <div className="home-actu-head">
          <div className="home-actu-head-copy">
            <p className="eyebrow home-actu-eyebrow">
              <span />
              {t.eyebrow}
            </p>
            <h2 id="home-actu-title">{t.title}</h2>
            <p className="home-actu-intro">{t.intro}</p>
          </div>

          <div className="home-actu-controls">
            <Link href="/actualite" className="home-actu-all-link">
              <span>{t.viewAll}</span>
              <ArrowUpRight size={15} aria-hidden="true" />
            </Link>

            <div className="home-actu-arrows" role="group" aria-label={t.carouselLabel}>
              <button
                type="button"
                className="home-actu-arrow-btn"
                onClick={() => scrollRail('prev')}
                disabled={!canPrev}
                aria-label={t.prevLabel}
              >
                <ChevronLeft size={17} aria-hidden="true" />
              </button>
              <button
                type="button"
                className="home-actu-arrow-btn"
                onClick={() => scrollRail('next')}
                disabled={!canNext}
                aria-label={t.nextLabel}
              >
                <ChevronRight size={17} aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        <div className="home-actu-rail-wrap">
          <div
            ref={railRef}
            className="home-actu-rail"
            data-lenis-prevent
            role="region"
            tabIndex={0}
            aria-label={t.carouselLabel}
          >
            {hasArticles
              ? articles.map((item) => {
                  const title = getLocalizedArticleTitle(item, locale)
                  return (
                    <div key={item.id} className="home-actu-slide">
                      <Link href={`/actualite/${item.slug}`} className="home-actu-card">
                        <div className="home-actu-card-media">
                          <CoverImage
                            src={item.coverImage || t.fallbackCover}
                            alt={title}
                            sizes="(max-width: 639px) 84vw, 336px"
                            className="home-actu-img"
                          />
                        </div>

                        <div className="home-actu-card-body">
                          <div className="home-actu-meta">
                            <span className="home-actu-cat">
                              {ARTICLE_CATEGORY_LABELS[item.category][locale]}
                            </span>
                            {item.publishedAt ? (
                              <span className="home-actu-meta-item">
                                <Calendar size={12} aria-hidden="true" />
                                <span>{formatArticleDate(item.publishedAt, locale)}</span>
                              </span>
                            ) : null}
                            <span className="home-actu-meta-item">
                              <Clock size={12} aria-hidden="true" />
                              <span>
                                {item.readingMinutes} {t.minRead}
                              </span>
                            </span>
                          </div>

                          <h3>{formatOrdinals(title)}</h3>
                          <p>{formatOrdinals(getLocalizedArticleExcerpt(item, locale))}</p>

                          <span className="home-actu-read-more">
                            <span>{t.readArticle}</span>
                            <ArrowUpRight size={14} aria-hidden="true" />
                          </span>
                        </div>
                      </Link>
                    </div>
                  )
                })
              : ACTUALITE_RUBRICS.map((rubric) => (
                  <div key={rubric.slug} className="home-actu-slide">
                    <Link href={rubric.href} className="home-actu-card">
                      <div className="home-actu-card-media">
                        <CoverImage
                          src={rubric.heroImage}
                          alt={rubric.title[locale]}
                          sizes="(max-width: 639px) 84vw, 336px"
                          className="home-actu-img"
                          objectPosition={rubric.heroPosition}
                        />
                      </div>

                      <div className="home-actu-card-body">
                        <div className="home-actu-meta">
                          <span className="home-actu-cat">{rubric.label[locale]}</span>
                        </div>
                        <h3>{formatOrdinals(rubric.title[locale])}</h3>
                        <p>{formatOrdinals(rubric.lead[locale])}</p>
                        <span className="home-actu-read-more">
                          <span>{t.exploreRubric}</span>
                          <ArrowUpRight size={14} aria-hidden="true" />
                        </span>
                      </div>
                    </Link>
                  </div>
                ))}
          </div>
        </div>

        <div className="home-actu-foot">
          <div className="home-actu-progress" aria-hidden="true">
            <div
              className="home-actu-progress-fill"
              style={{ width: `${progress}%` }}
            />
          </div>

          <nav className="home-actu-rubric-pills" aria-label={t.rubricsLabel}>
            {ACTUALITE_RUBRICS.map((rubric) => (
              <Link key={rubric.slug} href={rubric.href} className="home-actu-pill">
                {rubric.label[locale]}
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </section>
  )
}
