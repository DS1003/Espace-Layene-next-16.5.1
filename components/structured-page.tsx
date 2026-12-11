'use client'

import Link from 'next/link'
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
        </section>

        {route.node.children?.length ? (
          <section className="structured-sections" aria-labelledby="structured-sections-title">
            <div className="structured-section-heading">
              <p className="eyebrow">
                <span />
                {copy.overview}
              </p>
              <h2 id="structured-sections-title">{copy.sections}</h2>
            </div>
            <div className="structured-card-grid">
              {route.node.children.map((child, index) => (
                <Link
                  className="structured-card"
                  href={getPageHref([...route.path, child.slug])}
                  key={child.slug}
                >
                  <span className="structured-card-number">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <h3>{child.label[locale]}</h3>
                  <span className="structured-card-arrow" aria-hidden="true">↗</span>
                </Link>
              ))}
            </div>
          </section>
        ) : null}

        <aside className="editorial-validation" aria-label={copy.editorialTitle}>
          <span className="editorial-validation-mark" aria-hidden="true">i</span>
          <div>
            <h2>{copy.editorialTitle}</h2>
            <p>{copy.editorialNotice}</p>
          </div>
        </aside>
      </main>

      <SiteFooter />
    </div>
  )
}
