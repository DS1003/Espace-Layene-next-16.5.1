'use client'

import Image from 'next/image'
import Link from 'next/link'
import ArrowUp from 'reicon-react/icons/ArrowUp'
import ArrowUpRight from 'reicon-react/icons/ArrowUpRight'
import MapPoint from 'reicon-react/icons/MapPoint'
import { useLocale } from '@/components/locale-provider'
import { siteNavigationCopy, type SiteLocale } from '@/components/site-architecture'
import { SocialLinksBar } from '@/components/social-links-bar'

type FooterLink = { label: string; href: string }

type FooterColumn = {
  title: string
  links: FooterLink[]
}

type FooterCopy = {
  tagline: string
  columns: FooterColumn[]
  location: string
  rightsReserved: string
  backToTop: string
}

const footerCopy: Record<SiteLocale, FooterCopy> = {
  FR: {
    tagline: 'Une vitrine du Mahdi et du Messie (PSE). Préserver la mémoire, transmettre l’héritage.',
    columns: [
      {
        title: 'Explorer',
        links: [
          { label: 'À-propos', href: '/a-propos' },
          { label: 'Le Mahdi (PSL)', href: '/le-mahdi' },
          { label: 'Bibliothèque', href: '/bibliotheque' },
          { label: 'Actualité', href: '/actualite' },
        ],
      },
      {
        title: 'Repères & Outils',
        links: [
          { label: 'Horaires de prière', href: '/horaires-priere' },
          { label: 'Calcul de la Zakat', href: '/zakat' },
          { label: 'Lieux & Personnages', href: '/lieux-personnages' },
        ],
      },
      {
        title: 'Communauté',
        links: [
          { label: 'Poésies', href: '/poesies' },
          { label: 'Affiche Appel 2027', href: '/jy-serai' },
          { label: 'Contact', href: '/contact' },
        ],
      },
    ],
    location: 'Yoff · Dakar, Sénégal',
    rightsReserved: 'Tous droits réservés.',
    backToTop: 'Retour en haut',
  },
  AR: {
    tagline: 'نافذة على المهدي والمسيح عليهما السلام. نحفظ الذاكرة وننقل الإرث.',
    columns: [
      {
        title: 'استكشف',
        links: [
          { label: 'من نحن', href: '/a-propos' },
          { label: 'المهدي عليه السلام', href: '/le-mahdi' },
          { label: 'المكتبة', href: '/bibliotheque' },
          { label: 'الأخبار', href: '/actualite' },
        ],
      },
      {
        title: 'معالم وأدوات',
        links: [
          { label: 'مواقيت الصلاة', href: '/horaires-priere' },
          { label: 'حساب الزكاة', href: '/zakat' },
          { label: 'الأماكن والشخصيات', href: '/lieux-personnages' },
        ],
      },
      {
        title: 'الجماعة',
        links: [
          { label: 'القصائد', href: '/poesies' },
          { label: 'ملصق النداء 2027', href: '/jy-serai' },
          { label: 'اتصل بنا', href: '/contact' },
        ],
      },
    ],
    location: 'يوف · داكار، السنغال',
    rightsReserved: 'جميع الحقوق محفوظة.',
    backToTop: 'العودة إلى الأعلى',
  },
  WO: {
    tagline: 'Nataalu Al Mahdi ak Al Massih (PSE). Aar xel mi, jottali cosaan.',
    columns: [
      {
        title: 'Seetal',
        links: [
          { label: 'Ci sunu mbir', href: '/a-propos' },
          { label: 'Al Mahdi (PSL)', href: '/le-mahdi' },
          { label: 'Jumtukaay yi', href: '/bibliotheque' },
          { label: 'Xibaar yi', href: '/actualite' },
        ],
      },
      {
        title: 'Waxtu ak Jumtukaay',
        links: [
          { label: 'Waxtuy julli', href: '/horaires-priere' },
          { label: 'Sàkku Zakat', href: '/zakat' },
          { label: 'Béréb ak Kilifa yi', href: '/lieux-personnages' },
        ],
      },
      {
        title: 'Mbooloo mi',
        links: [
          { label: 'Xasida yi', href: '/poesies' },
          { label: 'Affiche Appel 2027', href: '/jy-serai' },
          { label: 'Jokkondoo', href: '/contact' },
        ],
      },
    ],
    location: 'Yoff · Dakar, Senegaal',
    rightsReserved: 'Sàñ-sàñ yépp dañu leen aar.',
    backToTop: 'Dellu kaw',
  },
}

/**
 * Shared 4-column footer rendered across the homepage, structured sections, and 404 view.
 */
export function SiteFooter() {
  const { locale } = useLocale()
  const t = footerCopy[locale]
  const navCopy = siteNavigationCopy[locale]

  const currentYear = new Date().getFullYear()
  const brandName = locale === 'AR' ? 'فضاء لايين' : 'Espace Layène'

  return (
    <footer className="site-footer section-pad" id="espace">
      <div className="footer-main">
        <div className="footer-identity">
          <Link className="brand footer-brand" href="/">
            <Image
              src="/images/logo-espace-layene-header.png"
              alt={navCopy.logoAlt}
              width={64}
              height={64}
              sizes="64px"
            />
            <span className="brand-wordmark">
              <strong>ESPACE</strong>
              <span>LAYÈNE</span>
            </span>
          </Link>
          <p className="footer-tagline">{t.tagline}</p>
          <p className="footer-location">
            <MapPoint size={13} aria-hidden="true" />
            <span>{t.location}</span>
          </p>
          <SocialLinksBar locale={locale} variant="footer" />
        </div>

        {t.columns.map((col) => (
          <nav className="footer-column" key={col.title} aria-label={col.title}>
            <h2 className="footer-column-title">{col.title}</h2>
            <div className="footer-column-links">
              {col.links.map((item) => (
                <Link key={item.href} href={item.href}>
                  <span>{item.label}</span>
                  <ArrowUpRight size={13} aria-hidden="true" />
                </Link>
              ))}
            </div>
          </nav>
        ))}
      </div>

      <div className="footer-bottom">
        <div className="footer-legal">
          <small className="footer-copyright" suppressHydrationWarning>
            <span className="footer-copyright-mark">©</span>{' '}
            <time dateTime={String(currentYear)} suppressHydrationWarning>
              {currentYear}
            </time>{' '}
            <Link href="/" className="footer-copyright-brand">
              {brandName}
            </Link>
            . {t.rightsReserved}
          </small>
        </div>
        <a className="footer-back-to-top" href="#top">
          <span>{t.backToTop}</span>
          <ArrowUp size={14} aria-hidden="true" />
        </a>
      </div>
    </footer>
  )
}
