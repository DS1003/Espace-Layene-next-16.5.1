'use client'

import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight, ChevronDown } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { useLocale } from '@/components/locale-provider'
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

type SiteNavigationProps = {
  locale?: SiteLocale
  onLocaleChange?: (locale: SiteLocale) => void
}

/**
 * Primary site header with skip link, multi-level navigation, and persistent locale switcher.
 */
export function SiteNavigation({ locale: propLocale, onLocaleChange }: SiteNavigationProps = {}) {
  const { locale: contextLocale, setLocale } = useLocale()
  const locale = propLocale ?? contextLocale
  const handleLocaleChange = onLocaleChange ?? setLocale

  const [menuOpen, setMenuOpen] = useState(false)
  const headerRef = useRef<HTMLElement>(null)
  const navRef = useRef<HTMLElement>(null)
  const menuToggleRef = useRef<HTMLButtonElement>(null)
  const copy = siteNavigationCopy[locale]

  function closeNavigation() {
    setMenuOpen(false)
    navRef.current?.querySelectorAll<HTMLDetailsElement>('details[open]').forEach((details) => {
      details.open = false
    })
  }

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key !== 'Escape') return
      const openSummary = navRef.current?.querySelector<HTMLElement>('details[open] > summary')
      const wasMenuOpen = menuOpen
      closeNavigation()
      if (openSummary) {
        openSummary.focus()
      } else if (wasMenuOpen) {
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
  }, [menuOpen])

  return (
    <>
      <a className="skip-link" href="#main-content">
        {copy.skipToContent}
      </a>
      <header ref={headerRef} className="site-header">
        <Link
          className="brand"
          href="/"
          aria-label={`${homeNode.label[locale]} — Espace Layène`}
          onClick={closeNavigation}
        >
          <Image
            src="/images/logo-espace-layene.png"
            alt={copy.logoAlt}
            width={44}
            height={44}
          />
          <span className="brand-wordmark">
            <strong>ESPACE</strong>
            <span>LAYÈNE</span>
          </span>
        </Link>

        <nav
          id="site-primary-navigation"
          ref={navRef}
          className={`desktop-nav ${menuOpen ? 'nav-open' : ''}`}
          aria-label={copy.label}
        >
          {siteArchitecture
            .filter((node) => node.slug !== 'contact')
            .map((node) =>
              node.slug !== '' && node.children?.length ? (
                <details className="nav-group" name="site-menu-dropdowns" key={node.slug}>
                  <summary>
                    {node.label[locale]}
                    <ChevronDown size={14} aria-hidden="true" />
                  </summary>
                  <div className="nav-submenu">
                    <Link
                      className="nav-overview"
                      href={getNodeHref(node)}
                      onClick={closeNavigation}
                    >
                      {copy.overview}
                      <ArrowUpRight size={14} aria-hidden="true" />
                    </Link>
                    {node.children.map((child) => (
                      <Link
                        key={child.slug}
                        href={getNodeHref(child, node.slug ? [node.slug] : [])}
                        onClick={closeNavigation}
                      >
                        {child.label[locale]}
                      </Link>
                    ))}
                  </div>
                </details>
              ) : (
                <Link
                  className="nav-direct-link"
                  key={node.slug || 'accueil'}
                  href={getNodeHref(node)}
                  onClick={closeNavigation}
                >
                  {node.label[locale]}
                </Link>
              ),
            )}
          <Link
            className="nav-contact-mobile"
            href={getNodeHref(contactNode)}
            onClick={closeNavigation}
          >
            {contactNode.label[locale]}
            <ArrowUpRight size={15} aria-hidden="true" />
          </Link>
        </nav>

        <div className="header-actions">
          <Link className="header-cta" href={getNodeHref(contactNode)}>
            {copy.contact}
            <ArrowUpRight size={15} aria-hidden="true" />
          </Link>
          <div className="language-switch" role="group" aria-label={copy.language}>
            {locales.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => handleLocaleChange(item)}
                aria-pressed={locale === item}
              >
                {item}
              </button>
            ))}
          </div>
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
    </>
  )
}
