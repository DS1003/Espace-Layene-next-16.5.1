'use client'

import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { useLocale } from '@/components/locale-provider'
import { siteNavigationCopy, type SiteLocale } from '@/components/site-architecture'

type FooterCopy = {
  tagline: string
  navigationTitle: string
  navigationLinks: { label: string; href: string }[]
  quickAccessTitle: string
  quickLinks: { label: string; href: string }[]
  location: string
  backToTop: string
}

const footerCopy: Record<SiteLocale, FooterCopy> = {
  FR: {
    tagline: 'Préserver la mémoire. Transmettre l’héritage. Rassembler les générations.',
    navigationTitle: 'Explorer',
    navigationLinks: [
      { label: 'À-propos', href: '/a-propos' },
      { label: 'Bibliothèque', href: '/bibliotheque' },
      { label: 'Actualité', href: '/actualite' },
      { label: 'Contact', href: '/contact' },
    ],
    quickAccessTitle: 'Accès rapides',
    quickLinks: [
      { label: 'Calcul de la Zakat', href: '/zakat' },
      { label: 'Horaires de prière', href: '/horaires-priere' },
      { label: 'Biographie du Khalif', href: '/biographie-khalif' },
    ],
    location: 'DAKAR, SÉNÉGAL',
    backToTop: 'Retour en haut',
  },
  AR: {
    tagline: 'نحفظ الذاكرة. ننقل الإرث. نجمع الأجيال.',
    navigationTitle: 'استكشف',
    navigationLinks: [
      { label: 'من نحن', href: '/a-propos' },
      { label: 'المكتبة', href: '/bibliotheque' },
      { label: 'الأخبار', href: '/actualite' },
      { label: 'اتصل بنا', href: '/contact' },
    ],
    quickAccessTitle: 'وصول سريع',
    quickLinks: [
      { label: 'حساب الزكاة', href: '/zakat' },
      { label: 'مواقيت الصلاة', href: '/horaires-priere' },
      { label: 'سيرة الخليفة', href: '/biographie-khalif' },
    ],
    location: 'داكار، السنغال',
    backToTop: 'العودة إلى الأعلى',
  },
  WO: {
    tagline: 'Aar xel mi. Jottali cosaan. Dajale ati ñépp.',
    navigationTitle: 'Seetal',
    navigationLinks: [
      { label: 'Ci sunu mbir', href: '/a-propos' },
      { label: 'Jumtukaay yi', href: '/bibliotheque' },
      { label: 'Xibaar yi', href: '/actualite' },
      { label: 'Jokkondoo', href: '/contact' },
    ],
    quickAccessTitle: 'Jot ci yomb',
    quickLinks: [
      { label: 'Sàkku Zakat', href: '/zakat' },
      { label: 'Waxtuy julli', href: '/horaires-priere' },
      { label: 'Dundu Khalif', href: '/biographie-khalif' },
    ],
    location: 'DAKAR, SENEGAL',
    backToTop: 'Dellu kaw',
  },
}

/**
 * Shared 3-column footer rendered across the homepage, structured sections, and 404 view.
 */
export function SiteFooter() {
  const { locale } = useLocale()
  const t = footerCopy[locale]
  const navCopy = siteNavigationCopy[locale]

  return (
    <footer className="site-footer" id="espace">
      <div className="footer-main">
        <div className="footer-identity">
          <Link className="brand footer-brand" href="/">
            <Image
              src="/images/logo-espace-layene-header.png"
              alt={navCopy.logoAlt}
              width={68}
              height={68}
              unoptimized
            />
            <span className="brand-wordmark">
              <strong>ESPACE</strong>
              <span>LAYÈNE</span>
            </span>
          </Link>
          <p className="footer-tagline">{t.tagline}</p>
        </div>

        <nav className="footer-column" aria-label={t.navigationTitle}>
          <h2 className="footer-column-title">{t.navigationTitle}</h2>
          {t.navigationLinks.map((item) => (
            <Link key={item.href} href={item.href}>
              {item.label}
              <ArrowUpRight size={14} aria-hidden="true" />
            </Link>
          ))}
        </nav>

        <nav className="footer-column" aria-label={t.quickAccessTitle}>
          <h2 className="footer-column-title">{t.quickAccessTitle}</h2>
          {t.quickLinks.map((item) => (
            <Link key={item.href} href={item.href}>
              {item.label}
              <ArrowUpRight size={14} aria-hidden="true" />
            </Link>
          ))}
        </nav>
      </div>

      <div className="footer-bottom">
        <span suppressHydrationWarning>© {new Date().getFullYear()} ESPACE LAYÈNE</span>
        <span>{t.location}</span>
        <a className="footer-back-to-top" href="#top">
          {t.backToTop}
          <ArrowUpRight size={14} aria-hidden="true" />
        </a>
      </div>
    </footer>
  )
}
