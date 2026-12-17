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
import { ArrowUpRight, ChevronDown } from 'lucide-react'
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
  const menuToggleRef = useRef<HTMLButtonElement>(null)
  const copy = siteNavigationCopy[locale]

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

  function closeNavigation() {
    setMenuOpen(false)
    setOpenDropdown(null)
  }

  useEffect(() => {
    setScrolled(window.scrollY > 16)
  }, [])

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
      if (!headerRef.current?.contains(event.target as Node)) {
        closeNavigation()
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    document.addEventListener('pointerdown', handlePointerDown)
    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.removeEventListener('pointerdown', handlePointerDown)
    }
  }, [menuOpen, openDropdown])

  return (
    <MotionConfig reducedMotion="user">
      <a className="skip-link" href="#main-content">
        {copy.skipToContent}
      </a>
      <PrayerTopBar />
      <div className={`site-header-slot ${scrolled ? 'is-scrolled' : ''}`}>
        <header
          ref={headerRef}
          className={`site-header ${scrolled ? 'is-scrolled' : ''} ${menuOpen ? 'menu-is-open' : ''}`}
        >
          <a
            className="brand"
            href="/"
            aria-label={`${homeNode.label[locale]} — Espace Layène`}
            onClick={(event) => {
              closeNavigation()
              if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) {
                return
              }
              event.preventDefault()
              window.location.assign('/')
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
                unoptimized
              />
            </motion.span>
            <span className="brand-wordmark">
              <strong>ESPACE</strong>
              <span>LAYÈNE</span>
            </span>
          </a>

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
                    onMouseEnter={() => setHoveredKey(key)}
                  >
                    <button
                      type="button"
                      className="nav-group-trigger"
                      aria-expanded={isOpen}
                      aria-haspopup="true"
                      onClick={() => setOpenDropdown((prev) => (prev === key ? null : key))}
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
                      <motion.span
                        className="nav-chevron"
                        animate={{ rotate: isOpen ? 180 : 0 }}
                        transition={PILL_SPRING}
                        aria-hidden="true"
                      >
                        <ChevronDown size={14} />
                      </motion.span>
                    </button>

                    <AnimatePresence>
                      {isOpen ? (
                        <motion.div
                          className="nav-submenu"
                          initial={{ opacity: 0, y: -6 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -4 }}
                          transition={DROPDOWN_TRANSITION}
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
                    onMouseEnter={() => setHoveredKey(key)}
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

            <button
              ref={menuToggleRef}
              className="menu-toggle"
              type="button"
              onClick={() => setMenuOpen((open) => !open)}
              aria-expanded={menuOpen}
              aria-controls="site-primary-navigation"
              aria-label={menuOpen ? copy.closeMenu : copy.openMenu}
            >
              <span />
              <span />
            </button>
          </div>
        </header>
      </div>
    </MotionConfig>
  )
}
