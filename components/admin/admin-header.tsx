'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import Bell from 'reicon-react/icons/Bell'
import ChevronDown from 'reicon-react/icons/ChevronDown'
import ChevronRight from 'reicon-react/icons/ChevronRight'
import ExternalLink from 'reicon-react/icons/SquareArrowRightUp'
import FilePlus2 from 'reicon-react/icons/FilePlus'
import LogOut from 'reicon-react/icons/Logout'
import Mail from 'reicon-react/icons/Envelope'
import Menu from 'reicon-react/icons/Menu'
import Search from 'reicon-react/icons/Search'
import Shield from 'reicon-react/icons/Shield'
import { AdminNavIcon } from '@/components/admin/nav-icon'
import { ALL_ADMIN_NAV_ITEMS, getAdminNavByPath } from '@/lib/admin/navigation'
import {
  hasAdminPermission,
  type AdminPermission,
  type AdminUserProfile,
} from '@/lib/admin/permissions'

export function AdminHeader({
  user,
  permissions,
  unreadMessagesCount,
  onOpenMobileMenu,
  onLogout,
}: {
  user: AdminUserProfile
  permissions: readonly AdminPermission[]
  unreadMessagesCount: number
  onOpenMobileMenu: () => void
  onLogout: () => void
}) {
  const pathname = usePathname() || '/admin'
  const router = useRouter()
  const prefersReduced = useReducedMotion()
  const activeItem = getAdminNavByPath(pathname)

  const popoverMotion = prefersReduced
    ? {}
    : {
        initial: { opacity: 0, y: -6, scale: 0.97 },
        animate: { opacity: 1, y: 0, scale: 1 },
        exit: { opacity: 0, y: -4, scale: 0.97 },
        transition: { duration: 0.16, ease: [0.22, 1, 0.36, 1] as const },
      }

  const [searchQuery, setSearchQuery] = useState('')
  const [searchFocused, setSearchFocused] = useState(false)
  const [notifOpen, setNotifOpen] = useState(false)
  const [profileOpen, setProfileOpen] = useState(false)

  const searchRef = useRef<HTMLDivElement | null>(null)
  const searchInputRef = useRef<HTMLInputElement | null>(null)
  const notifRef = useRef<HTMLDivElement | null>(null)
  const profileRef = useRef<HTMLDivElement | null>(null)

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase()
    if (!q) return []
    return ALL_ADMIN_NAV_ITEMS.filter(
      (item) =>
        hasAdminPermission(permissions, item.requiredPermission) &&
        (item.label.toLowerCase().includes(q) ||
          item.sectionLabel.toLowerCase().includes(q) ||
          item.shortDescription.toLowerCase().includes(q)),
    ).slice(0, 6)
  }, [permissions, searchQuery])

  useEffect(() => {
    const onPointerDown = (e: MouseEvent) => {
      const target = e.target as Node
      if (searchRef.current && !searchRef.current.contains(target)) setSearchFocused(false)
      if (notifRef.current && !notifRef.current.contains(target)) setNotifOpen(false)
      if (profileRef.current && !profileRef.current.contains(target)) setProfileOpen(false)
    }
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        searchInputRef.current?.focus()
        setSearchFocused(true)
      } else if (e.key === 'Escape') {
        setSearchFocused(false)
        setNotifOpen(false)
        setProfileOpen(false)
      }
    }
    document.addEventListener('mousedown', onPointerDown)
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('mousedown', onPointerDown)
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [])

  return (
    <header className="adm-header">
      <div className="adm-header-left">
        <button
          type="button"
          className="adm-menu-trigger"
          onClick={onOpenMobileMenu}
          aria-label="Ouvrir le menu d’administration"
        >
          <Menu size={20} />
        </button>

        {/* Global Search Pill (Sence.Point / Fundcy) */}
        <div className="adm-global-search" ref={searchRef}>
          <Search size={15} className="adm-global-search-icon" aria-hidden="true" />
          <input
            ref={searchInputRef}
            type="search"
            value={searchQuery}
            onFocus={() => setSearchFocused(true)}
            onChange={(e) => {
              setSearchQuery(e.target.value)
              setSearchFocused(true)
            }}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && searchResults.length > 0) {
                e.preventDefault()
                router.push(searchResults[0].href)
                setSearchQuery('')
                setSearchFocused(false)
              }
            }}
            placeholder="Rechercher un module…"
            aria-label="Recherche globale dans l’administration"
          />
          <kbd className="adm-kbd" aria-hidden="true">
            ⌘K
          </kbd>

          <AnimatePresence>
            {searchFocused && searchQuery.trim().length > 0 ? (
              <motion.div
                className="adm-popover adm-search-results"
                role="listbox"
                {...popoverMotion}
              >
                {searchResults.length === 0 ? (
                  <p className="adm-popover-empty">Aucun module trouvé pour « {searchQuery} ».</p>
                ) : (
                  searchResults.map((item) => (
                    <Link
                      key={item.id}
                      href={item.href}
                      className="adm-search-result-item"
                      onClick={() => {
                        setSearchQuery('')
                        setSearchFocused(false)
                      }}
                    >
                      <AdminNavIcon name={item.icon} size={15} />
                      <div>
                        <strong>{item.label}</strong>
                        <span>{item.sectionLabel}</span>
                      </div>
                    </Link>
                  ))
                )}
              </motion.div>
            ) : null}
          </AnimatePresence>
        </div>

        {/* Subpage Breadcrumb */}
        {activeItem.id !== 'dashboard' ? (
          <nav className="adm-breadcrumb" aria-label="Fil d’Ariane">
            <Link href="/admin">Administration</Link>
            <ChevronRight size={12} aria-hidden="true" />
            <span aria-current="page" className="is-current">
              {activeItem.label}
            </span>
          </nav>
        ) : null}

        <p className="adm-header-mobile-title">{activeItem.label}</p>
      </div>

      <div className="adm-header-right">
        <Link
          href="/admin/messages"
          className="adm-circle-btn"
          aria-label="Messages de contact"
          title="Messages de contact"
        >
          <Mail size={16} />
          {unreadMessagesCount > 0 ? (
            <span className="adm-icon-btn-dot" aria-hidden="true" />
          ) : null}
        </Link>

        {/* Notifications Popover */}
        <div className="adm-popover-anchor" ref={notifRef}>
          <button
            type="button"
            className="adm-circle-btn"
            aria-label="Notifications"
            aria-expanded={notifOpen}
            onClick={() => {
              setNotifOpen((v) => !v)
              setProfileOpen(false)
            }}
          >
            <Bell size={16} />
            {unreadMessagesCount > 0 ? (
              <span className="adm-icon-btn-dot" aria-hidden="true" />
            ) : null}
          </button>

          <AnimatePresence>
            {notifOpen ? (
              <motion.div
                className="adm-popover adm-notif-popover"
                role="region"
                aria-label="Notifications"
                {...popoverMotion}
              >
                <div className="adm-popover-head">
                  <strong>Notifications</strong>
                  <Link
                    href="/admin/notifications"
                    className="adm-popover-link"
                    onClick={() => setNotifOpen(false)}
                  >
                    Centre
                  </Link>
                </div>

                {unreadMessagesCount > 0 ? (
                  <Link
                    href="/admin/messages"
                    className="adm-notif-item"
                    onClick={() => setNotifOpen(false)}
                  >
                    <span className="adm-notif-icon">
                      <Mail size={15} aria-hidden="true" />
                    </span>
                    <div>
                      <strong>
                        {unreadMessagesCount} message{unreadMessagesCount > 1 ? 's' : ''} non lu
                        {unreadMessagesCount > 1 ? 's' : ''}
                      </strong>
                      <span>Reçu(s) depuis le formulaire de contact public</span>
                    </div>
                  </Link>
                ) : (
                  <p className="adm-popover-empty">
                    Aucune alerte en attente. Tous les messages de contact sont traités.
                  </p>
                )}
              </motion.div>
            ) : null}
          </AnimatePresence>
        </div>

        {/* Fundcy Executive Profile Pill */}
        <div className="adm-popover-anchor" ref={profileRef}>
          <button
            type="button"
            className="adm-profile-pill"
            aria-expanded={profileOpen}
            onClick={() => {
              setProfileOpen((v) => !v)
              setNotifOpen(false)
            }}
          >
            <span className="adm-avatar adm-avatar--sm" aria-hidden="true">
              {user.initials}
            </span>
            <span className="adm-profile-pill-copy">
              <strong>{user.displayName}</strong>
              <span>{user.roleLabel}</span>
            </span>
            <ChevronDown size={14} className="adm-profile-chevron" aria-hidden="true" />
          </button>

          <AnimatePresence>
            {profileOpen ? (
              <motion.div
                className="adm-popover adm-profile-popover"
                role="menu"
                {...popoverMotion}
              >
                <div className="adm-profile-popover-head">
                  <strong>{user.displayName}</strong>
                  <span>
                    <Shield size={12} aria-hidden="true" />
                    {user.roleLabel}
                  </span>
                </div>
                <div className="adm-popover-sep" />
                <Link
                  href="/admin/articles?new=1"
                  className="adm-menu-item"
                  role="menuitem"
                  onClick={() => setProfileOpen(false)}
                >
                  <FilePlus2 size={15} aria-hidden="true" />
                  <span>Nouvel article</span>
                </Link>
                <Link
                  href="/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="adm-menu-item"
                  role="menuitem"
                  onClick={() => setProfileOpen(false)}
                >
                  <ExternalLink size={15} aria-hidden="true" />
                  <span>Voir le site public</span>
                </Link>
                <div className="adm-popover-sep" />
                <button
                  type="button"
                  className="adm-menu-item is-danger"
                  role="menuitem"
                  onClick={() => {
                    setProfileOpen(false)
                    onLogout()
                  }}
                >
                  <LogOut size={15} aria-hidden="true" />
                  <span>Se déconnecter</span>
                </button>
              </motion.div>
            ) : null}
          </AnimatePresence>
        </div>
      </div>
    </header>
  )
}
