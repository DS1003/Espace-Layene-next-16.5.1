'use client'

import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  AnimatePresence,
  LayoutGroup,
  MotionConfig,
  motion,
  useMotionValueEvent,
  useScroll,
} from 'framer-motion'
import ArrowUpRight from 'reicon-react/icons/ArrowUpRight'
import ChevronDown from 'reicon-react/icons/ChevronDown'
import ImagePlus from 'reicon-react/icons/ImagePlus'
import X from 'reicon-react/icons/X'
import { useCallback, useEffect, useRef, useState } from 'react'
import { useLocale } from '@/components/locale-provider'
import { PrayerTopBar } from '@/components/prayer-top-bar'
import {
  getNodeHref,
  siteArchitecture,
  siteNavigationCopy,
  type SiteLocale,
  type SitePageNode,
} from '@/components/site-architecture'

const locales: SiteLocale[] = ['FR', 'AR', 'WO']
const homeNode = siteArchitecture[0]
const contactNode = siteArchitecture.find((node) => node.slug === 'contact') as SitePageNode

const PILL_SPRING = { type: 'spring' as const, stiffness: 520, damping: 38, mass: 0.5 }
const DROPDOWN_TRANSITION = { duration: 0.16, ease: [0.22, 1, 0.36, 1] as const }
const DRAWER_EASE = [0.22, 1, 0.36, 1] as const

const POSTER_CTA_LABEL: Record<SiteLocale, string> = {
  FR: 'J’y serai',
  AR: 'سأكون حاضراً',
  WO: 'Maa ngi fa',
}

const POSTER_DRAWER_SUB: Record<SiteLocale, string> = {
  FR: 'Créez votre affiche officielle Appel 2027',
  AR: 'صمّم ملصقك الرسمي للنداء 2027',
  WO: 'Defaral sa affiche officielle Appel 2027',
}

type SiteNavigationProps = {
  locale?: SiteLocale
  onLocaleChange?: (locale: SiteLocale) => void
}

/**
 * Floating sticky glassmorphic header powered by Framer Motion springs and ReactBits-style PillNav.
 */
export function SiteNavigation({ locale: propLocale, onLocaleChange }: SiteNavigationProps = {}) {
  const { locale: contextLocale, setLocale } = useLocale()
  const locale = propLocale ?? contextLocale
  const handleLocaleChange = onLocaleChange ?? setLocale

  const pathname = usePathname()
  const { scrollY } = useScroll()
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [hoveredKey, setHoveredKey] = useState<string | null>(null)
  const [openDropdown, setOpenDropdown] = useState<string | null>(null)

  const headerRef = useRef<HTMLElement>(null)
  const drawerRef = useRef<HTMLElement>(null)
  const menuToggleRef = useRef<HTMLButtonElement>(null)
  const closeTimerRef = useRef<number | null>(null)
  const copy = siteNavigationCopy[locale]
  const isArabic = locale === 'AR'

  const clearCloseTimer = useCallback(() => {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current)
      closeTimerRef.current = null
    }
  }, [])

  const scheduleCloseDropdown = useCallback(
    (key: string) => {
      clearCloseTimer()
      closeTimerRef.current = window.setTimeout(() => {
        setOpenDropdown((prev) => (prev === key ? null : prev))
        closeTimerRef.current = null
      }, 220)
    },
    [clearCloseTimer],
  )

  useEffect(() => () => clearCloseTimer(), [clearCloseTimer])

  const navNodes = siteArchitecture.filter((node) => node.slug !== 'contact')

  useMotionValueEvent(scrollY, 'change', (latest) => {
    const next = latest > 16
    setScrolled((prev) => (prev === next ? prev : next))
  })

  const isRouteActive = useCallback(
    (href: string, exact = false) => {
      if (!pathname) return false
      if (href === '/') return pathname === '/'
      return exact ? pathname === href : pathname === href || pathname.startsWith(`${href}/`)
    },
    [pathname],
  )

  const activeKey =
    navNodes.find((node) => isRouteActive(getNodeHref(node)))?.slug ??
    (pathname === '/' ? '' : null)

  const targetKey = hoveredKey ?? openDropdown ?? activeKey

  const closeNavigation = useCallback(() => {
    clearCloseTimer()
    setMenuOpen(false)
    setOpenDropdown(null)
  }, [clearCloseTimer])

  useEffect(() => {
    const raf = window.requestAnimationFrame(() => setScrolled(window.scrollY > 16))
    return () => window.cancelAnimationFrame(raf)
  }, [])

  useEffect(() => {
    if (!menuOpen) return
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onResize = () => {
      if (window.innerWidth > 1220) {
        setMenuOpen(false)
      }
    }
    window.addEventListener('resize', onResize)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('resize', onResize)
    }
  }, [menuOpen])

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key !== 'Escape') return
      const wasOpen = Boolean(openDropdown || menuOpen)
      closeNavigation()
      if (wasOpen && menuOpen) {
        menuToggleRef.current?.focus()
      }
    }

    function handlePointerDown(event: PointerEvent) {
      const target = event.target as Node
      if (!headerRef.current?.contains(target) && !drawerRef.current?.contains(target)) {
        closeNavigation()
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    document.addEventListener('pointerdown', handlePointerDown)
    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.removeEventListener('pointerdown', handlePointerDown)
    }
  }, [closeNavigation, menuOpen, openDropdown])

  return (
    <MotionConfig reducedMotion="user">
      <a className="skip-link" href="#main-content">
        {copy.skipToContent}
      </a>
      <PrayerTopBar />
      <AnimatePresence>
        {menuOpen ? (
          <>
            <motion.div
              key="mobile-menu-backdrop"
              className="mobile-menu-backdrop"
              aria-hidden="true"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.24, ease: DRAWER_EASE }}
              onClick={closeNavigation}
            />
            <motion.aside
              key="mobile-menu-drawer"
              ref={drawerRef}
              id="site-mobile-drawer"
              className="mobile-drawer"
              data-lenis-prevent
              role="dialog"
              aria-modal="true"
              aria-label={copy.label}
              lang={locale.toLowerCase()}
              dir={isArabic ? 'rtl' : 'ltr'}
              initial={{ x: isArabic ? '-100%' : '100%' }}
              animate={{ x: 0 }}
              exit={{ x: isArabic ? '-100%' : '100%' }}
              transition={{ duration: 0.36, ease: DRAWER_EASE }}
            >
              <div className="mobile-drawer-watermark" aria-hidden="true">
                <Image
                  src="/images/pattern-logo-layene.png"
                  alt=""
                  width={360}
                  height={360}
                />
              </div>

              <div className="mobile-drawer-head">
                <Link href="/" className="mobile-drawer-brand" onClick={closeNavigation}>
                  <Image
                    src="/images/logo-espace-layene-header.png"
                    alt={copy.logoAlt}
                    width={38}
                    height={38}
                    sizes="38px"
                  />
                  <span>
                    <strong>ESPACE</strong>
                    <small>LAYÈNE</small>
                  </span>
                </Link>
                <motion.button
                  type="button"
                  className="mobile-drawer-close"
                  whileTap={{ scale: 0.9 }}
                  onClick={closeNavigation}
                  aria-label={copy.closeMenu}
                >
                  <X size={18} strokeWidth={2} aria-hidden="true" />
                </motion.button>
              </div>

              <nav className="mobile-drawer-nav" aria-label={copy.label}>
                {navNodes.map((node, index) => {
                  const key = node.slug
                  const nodeHref = getNodeHref(node)
                  const groupActive = isRouteActive(nodeHref)
                  const isOpen = openDropdown === key
                  const num = String(index + 1).padStart(2, '0')
                  const hasChildren = node.slug !== '' && Boolean(node.children?.length)

                  return (
                    <motion.div
                      key={node.slug || 'accueil'}
                      className={`mobile-drawer-item ${groupActive ? 'is-active' : ''}`}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        duration: 0.28,
                        delay: 0.06 + index * 0.038,
                        ease: DRAWER_EASE,
                      }}
                    >
                      {hasChildren ? (
                        <>
                          <button
                            type="button"
                            className={`mobile-drawer-trigger ${isOpen ? 'is-open' : ''}`}
                            aria-expanded={isOpen}
                            onClick={() => setOpenDropdown((prev) => (prev === key ? null : key))}
                          >
                            <span className="mobile-drawer-link-left">
                              <span className="mobile-drawer-num">{num}</span>
                              <span className="mobile-drawer-label">{node.label[locale]}</span>
                            </span>
                            <motion.span
                              className="mobile-drawer-chevron"
                              animate={{ rotate: isOpen ? 180 : 0 }}
                              transition={PILL_SPRING}
                              aria-hidden="true"
                            >
                              <ChevronDown size={16} />
                            </motion.span>
                          </button>

                          <AnimatePresence initial={false}>
                            {isOpen ? (
                              <motion.div
                                key={`submenu-${key}`}
                                className="mobile-drawer-submenu-wrap"
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: 'auto', opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                transition={{ duration: 0.26, ease: DRAWER_EASE }}
                              >
                                <div className="mobile-drawer-submenu">
                                  <Link
                                    href={nodeHref}
                                    className={`mobile-drawer-overview ${isRouteActive(nodeHref, true) ? 'is-active' : ''}`}
                                    aria-current={isRouteActive(nodeHref, true) ? 'page' : undefined}
                                    onClick={closeNavigation}
                                  >
                                    <span>{copy.overview}</span>
                                    <ArrowUpRight size={14} aria-hidden="true" />
                                  </Link>
                                  {node.children?.map((child) => {
                                    const childHref = getNodeHref(child, node.slug ? [node.slug] : [])
                                    const childActive = isRouteActive(childHref, true)
                                    return (
                                      <Link
                                        key={child.slug}
                                        href={childHref}
                                        className={childActive ? 'is-active' : undefined}
                                        aria-current={childActive ? 'page' : undefined}
                                        onClick={closeNavigation}
                                      >
                                        {child.label[locale]}
                                      </Link>
                                    )
                                  })}
                                </div>
                              </motion.div>
                            ) : null}
                          </AnimatePresence>
                        </>
                      ) : (
                        <Link
                          href={nodeHref}
                          className={`mobile-drawer-link ${groupActive ? 'is-active' : ''}`}
                          aria-current={groupActive ? 'page' : undefined}
                          onClick={closeNavigation}
                        >
                          <span className="mobile-drawer-link-left">
                            <span className="mobile-drawer-num">{num}</span>
                            <span className="mobile-drawer-label">{node.label[locale]}</span>
                          </span>
                          {groupActive ? (
                            <span className="mobile-drawer-dot" aria-hidden="true" />
                          ) : (
                            <ArrowUpRight size={15} className="mobile-drawer-arrow" aria-hidden="true" />
                          )}
                        </Link>
                      )}
                    </motion.div>
                  )
                })}
              </nav>

              <motion.div
                className="mobile-drawer-footer"
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.32, delay: 0.28, ease: DRAWER_EASE }}
              >
                <Link
                  href="/jy-serai"
                  className="mobile-drawer-poster"
                  aria-current={isRouteActive('/jy-serai', true) ? 'page' : undefined}
                  onClick={closeNavigation}
                >
                  <span className="mobile-drawer-poster-icon" aria-hidden="true">
                    <ImagePlus size={18} strokeWidth={1.9} />
                  </span>
                  <span className="mobile-drawer-poster-text">
                    <strong>{POSTER_CTA_LABEL[locale]}</strong>
                    <small>{POSTER_DRAWER_SUB[locale]}</small>
                  </span>
                  <ArrowUpRight size={16} className="mobile-drawer-poster-arrow" aria-hidden="true" />
                </Link>

                <div className="mobile-drawer-bottom-row">
                  <Link
                    href={getNodeHref(contactNode)}
                    className="mobile-drawer-contact"
                    aria-current={isRouteActive(getNodeHref(contactNode), true) ? 'page' : undefined}
                    onClick={closeNavigation}
                  >
                    <span>{contactNode.label[locale]}</span>
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </Link>

                  <LayoutGroup id="drawer-lang-switch">
                    <div className="mobile-drawer-langs" role="group" aria-label={copy.language}>
                      {locales.map((item) => {
                        const active = locale === item
                        return (
                          <button
                            key={item}
                            type="button"
                            onClick={() => handleLocaleChange(item)}
                            aria-pressed={active}
                          >
                            {active ? (
                              <motion.span
                                layoutId="drawer-lang-pill"
                                className="mobile-drawer-lang-pill"
                                transition={PILL_SPRING}
                                aria-hidden="true"
                              />
                            ) : null}
                            <span>{item}</span>
                          </button>
                        )
                      })}
                    </div>
                  </LayoutGroup>
                </div>
              </motion.div>
            </motion.aside>
          </>
        ) : null}
      </AnimatePresence>
      <div className={`site-header-slot ${scrolled ? 'is-scrolled' : ''}`}>
        <header
          ref={headerRef}
          className={`site-header ${scrolled ? 'is-scrolled' : ''} ${menuOpen ? 'menu-is-open' : ''}`}
        >
          <Link
            className="brand"
            href="/"
            aria-label={`${homeNode.label[locale]} — Espace Layène`}
            onClick={() => {
              closeNavigation()
            }}
          >
            <motion.span
              className="brand-logo-wrap"
              whileHover={{ scale: 1.06 }}
              whileTap={{ scale: 0.96 }}
              transition={PILL_SPRING}
            >
              <Image
                src="/images/logo-espace-layene-header.png"
                alt={copy.logoAlt}
                width={50}
                height={50}
                sizes="50px"
              />
            </motion.span>
            <span className="brand-wordmark">
              <strong>ESPACE</strong>
              <span>LAYÈNE</span>
            </span>
          </Link>

          <LayoutGroup id="header-pill-nav">
            <nav
              id="site-primary-navigation"
              className={`desktop-nav ${menuOpen ? 'nav-open' : ''}`}
              aria-label={copy.label}
              onMouseLeave={() => setHoveredKey(null)}
            >
              {navNodes.map((node) => {
                const key = node.slug
                const nodeHref = getNodeHref(node)
                const groupActive = isRouteActive(nodeHref)
                const isOpen = openDropdown === key
                const isHighlighted = targetKey === key

                return node.slug !== '' && node.children?.length ? (
                  <div
                    className={`nav-group ${groupActive ? 'is-active' : ''} ${isOpen ? 'is-open' : ''} ${isHighlighted ? 'is-pill-target' : ''}`}
                    key={node.slug}
                    onMouseEnter={() => {
                      clearCloseTimer()
                      setHoveredKey(key)
                      setOpenDropdown(key)
                    }}
                    onMouseLeave={() => {
                      scheduleCloseDropdown(key)
                    }}
                  >
                    <div className="nav-group-trigger">
                      {isHighlighted ? (
                        <motion.span
                          layoutId="header-nav-pill"
                          className="nav-pill-indicator"
                          transition={PILL_SPRING}
                          aria-hidden="true"
                        />
                      ) : null}
                      <Link
                        href={nodeHref}
                        className="nav-item-label nav-group-link"
                        aria-current={isRouteActive(nodeHref, true) ? 'page' : undefined}
                        onClick={closeNavigation}
                      >
                        {node.label[locale]}
                      </Link>
                      <button
                        type="button"
                        className="nav-group-toggle"
                        aria-label={node.label[locale]}
                        aria-expanded={isOpen}
                        aria-haspopup="true"
                        onClick={() => setOpenDropdown((prev) => (prev === key ? null : key))}
                      >
                        <motion.span
                          className="nav-chevron"
                          animate={{ rotate: isOpen ? 180 : 0 }}
                          transition={PILL_SPRING}
                          aria-hidden="true"
                        >
                          <ChevronDown size={14} />
                        </motion.span>
                      </button>
                    </div>

                    <AnimatePresence>
                      {isOpen ? (
                        <motion.div
                          className="nav-submenu"
                          initial={{ opacity: 0, y: -6 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -4 }}
                          transition={DROPDOWN_TRANSITION}
                          onMouseEnter={clearCloseTimer}
                          onMouseLeave={() => scheduleCloseDropdown(key)}
                        >
                          <Link
                            className={`nav-overview ${isRouteActive(nodeHref, true) ? 'is-active' : ''}`}
                            href={nodeHref}
                            aria-current={isRouteActive(nodeHref, true) ? 'page' : undefined}
                            onClick={closeNavigation}
                          >
                            <span>{copy.overview}</span>
                            <ArrowUpRight size={14} aria-hidden="true" />
                          </Link>
                          {node.children.map((child) => {
                            const childHref = getNodeHref(child, node.slug ? [node.slug] : [])
                            const childActive = isRouteActive(childHref, true)
                            return (
                              <Link
                                key={child.slug}
                                className={childActive ? 'is-active' : undefined}
                                href={childHref}
                                aria-current={childActive ? 'page' : undefined}
                                onClick={closeNavigation}
                              >
                                {child.label[locale]}
                              </Link>
                            )
                          })}
                        </motion.div>
                      ) : null}
                    </AnimatePresence>
                  </div>
                ) : (
                  <Link
                    className={`nav-direct-link ${groupActive ? 'is-active' : ''} ${isHighlighted ? 'is-pill-target' : ''}`}
                    key={node.slug || 'accueil'}
                    href={nodeHref}
                    aria-current={groupActive ? 'page' : undefined}
                    onMouseEnter={() => {
                      clearCloseTimer()
                      setHoveredKey(key)
                      setOpenDropdown(null)
                    }}
                    onClick={closeNavigation}
                  >
                    {isHighlighted ? (
                      <motion.span
                        layoutId="header-nav-pill"
                        className="nav-pill-indicator"
                        transition={PILL_SPRING}
                        aria-hidden="true"
                      />
                    ) : null}
                    <span className="nav-item-label">{node.label[locale]}</span>
                  </Link>
                )
              })}
              <Link
                className={`nav-poster-mobile ${isRouteActive('/jy-serai', true) ? 'is-active' : ''}`}
                href="/jy-serai"
                aria-current={isRouteActive('/jy-serai', true) ? 'page' : undefined}
                onClick={closeNavigation}
              >
                <span className="nav-poster-mobile-label">
                  <ImagePlus size={16} aria-hidden="true" />
                  <span>{POSTER_CTA_LABEL[locale]} — Appel 2027</span>
                </span>
                <ArrowUpRight size={15} aria-hidden="true" />
              </Link>
              <Link
                className="nav-contact-mobile"
                href={getNodeHref(contactNode)}
                aria-current={isRouteActive(getNodeHref(contactNode), true) ? 'page' : undefined}
                onClick={closeNavigation}
              >
                {contactNode.label[locale]}
                <ArrowUpRight size={15} aria-hidden="true" />
              </Link>
            </nav>
          </LayoutGroup>

          <div className="header-actions">
            <Link
              className={`header-poster-cta ${isRouteActive('/jy-serai', true) ? 'is-active' : ''}`}
              href="/jy-serai"
              aria-current={isRouteActive('/jy-serai', true) ? 'page' : undefined}
            >
              <ImagePlus size={14} strokeWidth={2} aria-hidden="true" />
              <span>{POSTER_CTA_LABEL[locale]}</span>
            </Link>

            <Link className="header-cta" href={getNodeHref(contactNode)}>
              <span>{copy.contact}</span>
              <ArrowUpRight size={15} aria-hidden="true" />
            </Link>

            <LayoutGroup id="header-lang-switch">
              <div className="language-switch" role="group" aria-label={copy.language}>
                {locales.map((item) => {
                  const active = locale === item
                  return (
                    <button
                      key={item}
                      type="button"
                      onClick={() => handleLocaleChange(item)}
                      aria-pressed={active}
                    >
                      {active ? (
                        <motion.span
                          layoutId="header-lang-pill"
                          className="language-pill-indicator"
                          transition={PILL_SPRING}
                          aria-hidden="true"
                        />
                      ) : null}
                      <span className="language-label">{item}</span>
                    </button>
                  )
                })}
              </div>
            </LayoutGroup>

            <motion.button
              ref={menuToggleRef}
              className={`menu-toggle ${menuOpen ? 'is-open' : ''}`}
              type="button"
              whileTap={{ scale: 0.92 }}
              transition={PILL_SPRING}
              onClick={() => setMenuOpen((open) => !open)}
              aria-expanded={menuOpen}
              aria-controls="site-mobile-drawer"
              aria-label={menuOpen ? copy.closeMenu : copy.openMenu}
            >
              <motion.span
                className="menu-toggle-line menu-toggle-line--top"
                animate={menuOpen ? { y: 4, rotate: 45, width: 18 } : { y: 0, rotate: 0, width: 18 }}
                transition={PILL_SPRING}
              />
              <motion.span
                className="menu-toggle-line menu-toggle-line--bottom"
                animate={menuOpen ? { y: -4, rotate: -45, width: 18 } : { y: 0, rotate: 0, width: 12 }}
                transition={PILL_SPRING}
              />
            </motion.button>
          </div>
        </header>
      </div>
    </MotionConfig>
  )
}
