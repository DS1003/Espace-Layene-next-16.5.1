'use client'

import Image from 'next/image'
import Link from 'next/link'
import ArrowUp from 'reicon-react/icons/ArrowUp'
import ArrowUpRight from 'reicon-react/icons/ArrowUpRight'
import MapPoint from 'reicon-react/icons/MapPoint'
import { useLocale } from '@/components/locale-provider'
import { siteNavigationCopy, type SiteLocale } from '@/components/site-architecture'

type FooterLink = { label: string; href: string }

type FooterColumn = {
  title: string
  links: FooterLink[]
}

type FooterCopy = {
  tagline: string
  columns: FooterColumn[]
  location: string
  backToTop: string
}

const footerCopy: Record<SiteLocale, FooterCopy> = {
  FR: {
    tagline: 'Préserver la mémoire. Transmettre l’héritage. Rassembler les générations.',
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
          { label: 'Biographie du Khalif', href: '/biographie-khalif' },
          { label: 'Lieux & Personnages', href: '/lieux-personnages' },
        ],
      },
      {
        title: 'Communauté',
        links: [
          { label: 'Poésies', href: '/poesies' },
          { label: 'Contact', href: '/contact' },
        ],
      },
    ],
    location: 'Yoff · Dakar, Sénégal',
    backToTop: 'Retour en haut',
  },
  AR: {
    tagline: 'نحفظ الذاكرة. ننقل الإرث. نجمع الأجيال.',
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
          { label: 'سيرة الخليفة', href: '/biographie-khalif' },
          { label: 'الأماكن والشخصيات', href: '/lieux-personnages' },
        ],
      },
      {
        title: 'الجماعة',
        links: [
          { label: 'القصائد', href: '/poesies' },
          { label: 'اتصل بنا', href: '/contact' },
        ],
      },
    ],
    location: 'يوف · داكار، السنغال',
    backToTop: 'العودة إلى الأعلى',
  },
  WO: {
    tagline: 'Aar xel mi. Jottali cosaan. Dajale ati ñépp.',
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
          { label: 'Dundu Khalif', href: '/biographie-khalif' },
          { label: 'Béréb ak Kilifa yi', href: '/lieux-personnages' },
        ],
      },
      {
        title: 'Mbooloo mi',
        links: [
          { label: 'Xasida yi', href: '/poesies' },
          { label: 'Jokkondoo', href: '/contact' },
        ],
      },
    ],
    location: 'Yoff · Dakar, Senegaal',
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
              unoptimized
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
        <span className="footer-copyright" suppressHydrationWarning>
          © {new Date().getFullYear()} ESPACE LAYÈNE
        </span>
        <a className="footer-back-to-top" href="#top">
          <span>{t.backToTop}</span>
          <ArrowUp size={14} aria-hidden="true" />
        </a>
      </div>
    </footer>
  )
}
