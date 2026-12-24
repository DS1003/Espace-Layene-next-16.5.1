'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { LayoutGroup, MotionConfig, motion } from 'framer-motion'
import type { IconComponent } from 'reicon-react/createIcon'
import BookOpen from 'reicon-react/icons/BookOpen'
import Calculator from 'reicon-react/icons/Calculator'
import Clock3 from 'reicon-react/icons/Clock3'
import Home from 'reicon-react/icons/Home'
import ImagePlus from 'reicon-react/icons/ImagePlus'
import { useLocale } from '@/components/locale-provider'
import type { SiteLocale } from '@/components/site-architecture'

type TabItem = {
  href: string
  match: 'exact' | 'prefix'
  icon: IconComponent
  labels: Record<SiteLocale, string>
}

const NAV_ARIA: Record<SiteLocale, string> = {
  FR: 'Navigation rapide mobile',
  AR: 'التنقل السريع',
  WO: 'Yoon wu gaaw ci telefon',
}

const TABS: TabItem[] = [
  {
    href: '/',
    match: 'exact',
    icon: Home,
    labels: { FR: 'Accueil', AR: 'الرئيسية', WO: 'Dalal' },
  },
  {
    href: '/horaires-priere',
    match: 'prefix',
    icon: Clock3,
    labels: { FR: 'Prières', AR: 'الصلاة', WO: 'Julli' },
  },
  {
    href: '/jy-serai',
    match: 'prefix',
    icon: ImagePlus,
    labels: { FR: 'J’y serai', AR: 'سأكون', WO: 'Maa ngi' },
  },
  {
    href: '/zakat',
    match: 'prefix',
    icon: Calculator,
    labels: { FR: 'Zakat', AR: 'الزكاة', WO: 'Asaka' },
  },
  {
    href: '/bibliotheque',
    match: 'prefix',
    icon: BookOpen,
    labels: { FR: 'Biblio', AR: 'المكتبة', WO: 'Téere' },
  },
]

const SPRING = { type: 'spring' as const, stiffness: 520, damping: 38, mass: 0.55 }

/**
 * Floating bottom app navigation bar displayed exclusively on mobile viewports.
 */
export function MobileBottomNav() {
  const { locale } = useLocale()
  const pathname = usePathname() ?? '/'

  if (pathname === '/jy-serai' || pathname.startsWith('/jy-serai/')) {
    return null
  }

  return (
    <MotionConfig reducedMotion="user">
      <nav
        className="mobile-bottom-nav"
        aria-label={NAV_ARIA[locale]}
        lang={locale.toLowerCase()}
        dir={locale === 'AR' ? 'rtl' : 'ltr'}
      >
        <LayoutGroup id="mobile-bottom-tabs">
          <div className="mobile-bottom-nav-inner">
            {TABS.map((tab) => {
              const Icon = tab.icon
              const active =
                tab.match === 'exact'
                  ? pathname === tab.href
                  : pathname === tab.href || pathname.startsWith(`${tab.href}/`)

              return (
                <Link
                  key={tab.href}
                  href={tab.href}
                  className={`mobile-bottom-tab ${active ? 'is-active' : ''}`}
                  aria-current={active ? 'page' : undefined}
                >
                  {active ? (
                    <motion.span
                      layoutId="mobile-tab-pill"
                      className="mobile-bottom-pill"
                      transition={SPRING}
                      aria-hidden="true"
                    />
                  ) : null}
                  <Icon
                    size={18}
                    strokeWidth={active ? 1.9 : 1.55}
                    className="mobile-bottom-icon"
                    aria-hidden="true"
                  />
                  <span className="mobile-bottom-label">{tab.labels[locale]}</span>
                </Link>
              )
            })}
          </div>
        </LayoutGroup>
      </nav>
    </MotionConfig>
  )
}
