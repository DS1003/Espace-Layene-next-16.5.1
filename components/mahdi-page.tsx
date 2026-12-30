'use client'

import '@/app/styles/subpages.css'
import Image from 'next/image'
import Link from 'next/link'
import ArrowLeft from 'reicon-react/icons/ArrowLeft'
import ArrowRight from 'reicon-react/icons/ArrowRight'
import ArrowUpRight from 'reicon-react/icons/ArrowUpRight'
import Bookmark from 'reicon-react/icons/Bookmark'
import BookOpen from 'reicon-react/icons/BookOpen'
import InfoCircle from 'reicon-react/icons/InfoCircle'
import { useLocale } from '@/components/locale-provider'
import { MotionReveal, MotionStagger, MotionStaggerItem } from '@/components/motion-reveal'
import { SiteFooter } from '@/components/site-footer'
import { SiteNavigation } from '@/components/site-navigation'
import {
  getMahdiPage,
  MAHDI_PAGES,
  MAHDI_UI_COPY,
  type MahdiSlug,
} from '@/lib/mahdi-content'

/**
 * Shared editorial layout powering /le-mahdi and its seven thematic sub-chapters
 * grounded in Islamic sources and foundational Layène books.
 */
export function MahdiPage({ slug }: { slug: MahdiSlug }) {
  const { locale } = useLocale()
  const ui = MAHDI_UI_COPY[locale]
  const isArabic = locale === 'AR'

  const page = getMahdiPage(slug) ?? MAHDI_PAGES[0]
  const t = page.content[locale]
  const isOverview = page.slug === ''
  const currentIndex = MAHDI_PAGES.findIndex((item) => item.slug === page.slug)
  const prevPage = currentIndex > 0 ? MAHDI_PAGES[currentIndex - 1] : null
  const nextPage = currentIndex < MAHDI_PAGES.length - 1 ? MAHDI_PAGES[currentIndex + 1] : null
  const subChapters = MAHDI_PAGES.filter((item) => item.slug !== '')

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
              src={page.heroImage}
              alt=""
              fill
              priority
              sizes="100vw"
              className="mahdi-hero-bg-img"
              style={{ objectPosition: page.heroPosition }}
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
                    <Link href="/le-mahdi">{ui.breadcrumbRoot}</Link>
                    <span aria-hidden="true">/</span>
                  </span>
                  <span aria-current="page">{t.navLabel}</span>
                </>
              )}
            </nav>

            <div className="mahdi-hero-grid">
              <div>
                <p className="eyebrow">
                  <span />
                  {t.eyebrow}
                </p>
                <h1>{t.title}</h1>
                <p className="structured-intro">{t.lead}</p>
              </div>

              <div className="mahdi-hero-metrics" aria-label={t.eyebrow}>
                {t.highlights.map((item) => (
                  <div className="mahdi-hero-metric" key={item.value}>
                    <strong>{item.value}</strong>
                    <span>{item.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <nav className="mahdi-subnav-wrap" aria-label={ui.subnavLabel}>
          <div className="mahdi-subnav" data-lenis-prevent>
            {MAHDI_PAGES.map((item) => {
              const active = item.slug === page.slug
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`mahdi-subnav-pill ${active ? 'is-active' : ''}`}
                  aria-current={active ? 'page' : undefined}
                >
                  {item.content[locale].navLabel}
                </Link>
              )
            })}
          </div>
        </nav>

        <section className="mahdi-body">
          <div className="mahdi-inner">
            <MotionReveal className="mahdi-intro-block" y={16}>
              <div className="mahdi-prose">
                {t.introParagraphs.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>

              {t.callout ? (
                <figure className="mahdi-callout">
                  {t.callout.arabic ? (
                    <p className="mahdi-callout-arabic" lang="ar" dir="rtl">
                      {t.callout.arabic}
                    </p>
                  ) : null}
                  <blockquote>{t.callout.text}</blockquote>
                  <figcaption>{t.callout.source}</figcaption>
                </figure>
              ) : null}
            </MotionReveal>

            {isOverview ? (
              <div className="mahdi-chapters-block">
                <div className="mahdi-section-head">
                  <p className="eyebrow">
                    <span />
                    {ui.chaptersEyebrow}
                  </p>
                  <h2>{ui.chaptersTitle}</h2>
                </div>

                <MotionStagger className="mahdi-chapters-grid" stagger={0.06}>
                  {subChapters.map((chapter, index) => {
                    const ct = chapter.content[locale]
                    return (
                      <MotionStaggerItem key={chapter.slug} className="mahdi-chapter-slot">
                        <Link href={chapter.href} className="mahdi-chapter-card">
                          <div className="mahdi-chapter-top">
                            <span className="mahdi-chapter-num">
                              {String(index + 1).padStart(2, '0')}
                            </span>
                            <ArrowUpRight
                              className="mahdi-chapter-arrow"
                              size={16}
                              aria-hidden="true"
                            />
                          </div>
                          <h3>{ct.title}</h3>
                          <p>{ct.shortSummary}</p>
                          <span className="mahdi-chapter-cta">{ui.readChapter}</span>
                        </Link>
                      </MotionStaggerItem>
                    )
                  })}
                </MotionStagger>
              </div>
            ) : null}

            <div className="mahdi-entries-block">
              <div className="mahdi-section-head">
                <h2>{t.sectionsTitle}</h2>
              </div>

              <MotionStagger className="mahdi-entries-grid" stagger={0.06}>
                {t.entries.map((entry, index) => (
                  <MotionStaggerItem key={`${entry.title}-${index}`} className="mahdi-entry-slot">
                    <article className="mahdi-entry-card">
                      <div className="mahdi-entry-top">
                        <span className="mahdi-entry-tag">{entry.tag}</span>
                        <span className="mahdi-entry-num">
                          {String(index + 1).padStart(2, '0')}
                        </span>
                      </div>
                      <h3>{entry.title}</h3>
                      <p>{entry.body}</p>
                      {entry.reference ? (
                        <footer className="mahdi-entry-ref">
                          <Bookmark size={13} aria-hidden="true" />
                          <span>{entry.reference}</span>
                        </footer>
                      ) : null}
                    </article>
                  </MotionStaggerItem>
                ))}
              </MotionStagger>
            </div>

            <div className="mahdi-refs-block">
              <div className="mahdi-refs-head">
                <div className="mahdi-refs-title-wrap">
                  <BookOpen size={18} aria-hidden="true" />
                  <h2>{t.referencesTitle}</h2>
                </div>
                <Link href="/bibliotheque/livres" className="mahdi-refs-link">
                  <span>{ui.libraryLink}</span>
                  <ArrowUpRight size={14} aria-hidden="true" />
                </Link>
              </div>

              <div className="mahdi-refs-grid">
                {t.references.map((ref) => (
                  <article className="mahdi-ref-card" key={ref.title}>
                    <h3>{ref.title}</h3>
                    <span className="mahdi-ref-author">{ref.author}</span>
                    <p>{ref.note}</p>
                  </article>
                ))}
              </div>
            </div>

            <aside className="mahdi-note" aria-label={ui.scholarlyNoteTitle}>
              <InfoCircle size={17} className="mahdi-note-icon" aria-hidden="true" />
              <div>
                <h2>{ui.scholarlyNoteTitle}</h2>
                <p>{ui.scholarlyNoteBody}</p>
              </div>
            </aside>

            {prevPage || nextPage ? (
              <nav className="mahdi-pager" aria-label={ui.subnavLabel}>
                {prevPage ? (
                  <Link href={prevPage.href} className="mahdi-pager-link is-prev">
                    <span className="mahdi-pager-kicker">
                      <ArrowLeft size={14} aria-hidden="true" />
                      <span>{ui.prevLabel}</span>
                    </span>
                    <strong>{prevPage.content[locale].navLabel}</strong>
                  </Link>
                ) : (
                  <span />
                )}
                {nextPage ? (
                  <Link href={nextPage.href} className="mahdi-pager-link is-next">
                    <span className="mahdi-pager-kicker">
                      <span>{ui.nextLabel}</span>
                      <ArrowRight size={14} aria-hidden="true" />
                    </span>
                    <strong>{nextPage.content[locale].navLabel}</strong>
                  </Link>
                ) : null}
              </nav>
            ) : null}
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  )
}
