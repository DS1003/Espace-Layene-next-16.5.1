'use client'

import Link from 'next/link'
import ArrowUpRight from 'reicon-react/icons/ArrowUpRight'
import { useLocale } from '@/components/locale-provider'
import type { SiteLocale } from '@/components/site-architecture'
import { SiteFooter } from '@/components/site-footer'
import { SiteNavigation } from '@/components/site-navigation'

const notFoundCopy: Record<
  SiteLocale,
  { eyebrow: string; title: string; body: string; backHome: string; library: string }
> = {
  FR: {
    eyebrow: 'PAGE INTROUVABLE · 404',
    title: 'Cette page n’existe pas ou a été déplacée.',
    body: 'Vous pouvez revenir à l’accueil ou explorer les rubriques principales d’Espace Layène.',
    backHome: 'Retour à l’accueil',
    library: 'Explorer la bibliothèque',
  },
  AR: {
    eyebrow: 'الصفحة غير موجودة · 404',
    title: 'هذه الصفحة غير متوفرة أو تم نقلها.',
    body: 'يمكنك العودة إلى الصفحة الرئيسية أو استكشاف الأقسام الرئيسية في فضاء لايين.',
    backHome: 'العودة إلى الرئيسية',
    library: 'استكشاف المكتبة',
  },
  WO: {
    eyebrow: 'XËT BI AMUL · 404',
    title: 'Xët bii amul walla daf ñu ko tuxal.',
    body: 'Man nga dellu ci dalal bi walla nga seet yeneen sàrtin yi ci Espace Layène.',
    backHome: 'Dellu ci dalal bi',
    library: 'Seetal bibliothèque bi',
  },
}

/**
 * Localized 404 page preserving navigation, footer, and active language.
 */
export function NotFoundView() {
  const { locale } = useLocale()
  const t = notFoundCopy[locale]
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
        <section className="structured-hero not-found-hero">
          <div className="structured-hero-inner">
            <p className="eyebrow">
              <span />
              {t.eyebrow}
            </p>
            <h1>{t.title}</h1>
            <p className="structured-intro">{t.body}</p>
            <div className="not-found-actions">
              <Link className="button-primary" href="/">
                {t.backHome}
                <ArrowUpRight size={16} aria-hidden="true" />
              </Link>
              <Link className="text-link not-found-secondary" href="/bibliotheque">
                {t.library}
                <ArrowUpRight size={15} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  )
}
