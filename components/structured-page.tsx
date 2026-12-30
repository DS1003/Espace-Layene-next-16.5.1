'use client'

import '@/app/styles/subpages.css'
import Link from 'next/link'
import ArrowUpRight from 'reicon-react/icons/ArrowUpRight'
import { MotionReveal, MotionStagger, MotionStaggerItem } from '@/components/motion-reveal'
import ScrollFloat from '@/components/ScrollFloat'
import { useLocale } from '@/components/locale-provider'
import { getPageHref, pageTemplateCopy, type SitePageRoute } from '@/components/site-architecture'
import { SiteFooter } from '@/components/site-footer'
import { SiteNavigation } from '@/components/site-navigation'

/**
 * Template view for static rubrique and sub-rubrique pages with breadcrumb and child cards.
 */
export function StructuredPage({ route }: { route: SitePageRoute }) {
  const { locale } = useLocale()
  const copy = pageTemplateCopy[locale]
  const isArabic = locale === 'AR'

  return (
    <div
      id="top"
      className="site-shell structured-page"
      lang={locale.toLowerCase()}
      dir={isArabic ? 'rtl' : 'ltr'}
    >
      <SiteNavigation />

      <main id="main-content" className="structured-main">
        <section className="structured-hero">
          <div className="structured-hero-inner">
            <nav className="breadcrumb" aria-label={copy.breadcrumb}>
              {route.breadcrumbs.map((node, index) => {
                const current = index === route.breadcrumbs.length - 1
                const path = route.path.slice(0, index)
                return current ? (
                  <span key={`${node.slug}-${index}`} aria-current="page">
                    {node.label[locale]}
                  </span>
                ) : (
                  <span className="breadcrumb-item" key={`${node.slug}-${index}`}>
                    <Link href={getPageHref(path)}>{node.label[locale]}</Link>
                    <span aria-hidden="true">/</span>
                  </span>
                )
              })}
            </nav>
            <p className="eyebrow">
              <span />
              ESPACE LAYÈNE
            </p>
            <h1>{route.node.label[locale]}</h1>
            <p className="structured-intro">{copy.intro}</p>
          </div>
        </section>

        {route.node.children?.length ? (
          <section className="structured-sections" aria-labelledby="structured-sections-title">
            <div className="structured-section-heading">
              <p className="eyebrow">
                <span />
                {copy.overview}
              </p>
              <ScrollFloat
                id="structured-sections-title"
                splitBy={isArabic ? 'words' : 'chars'}
                fromColor="#CEA12B"
                ease="power3.out"
                stagger={0.028}
                distance={95}
                stretch={1.6}
                smoothing={0.8}
                scrollStart="top bottom+=8%"
                scrollEnd="center center"
              >
                {copy.sections}
              </ScrollFloat>
            </div>
            <MotionStagger className="structured-card-grid" stagger={0.07}>
              {route.node.children.map((child, index) => (
                <MotionStaggerItem key={child.slug} className="structured-card-slot">
                  <Link
                    className="structured-card"
                    href={getPageHref([...route.path, child.slug])}
                  >
                    <div className="structured-card-top">
                      <span className="structured-card-number">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <ArrowUpRight className="structured-card-arrow" size={16} strokeWidth={1.8} aria-hidden="true" />
                    </div>
                    <h3>{child.label[locale]}</h3>
                  </Link>
                </MotionStaggerItem>
              ))}
            </MotionStagger>
          </section>
        ) : null}

        <MotionReveal y={18}>
          <aside className="editorial-validation" aria-label={copy.editorialTitle}>
            <span className="editorial-validation-mark" aria-hidden="true">i</span>
            <div>
              <h2>{copy.editorialTitle}</h2>
              <p>{copy.editorialNotice}</p>
            </div>
          </aside>
        </MotionReveal>
      </main>

      <SiteFooter />
    </div>
  )
}
