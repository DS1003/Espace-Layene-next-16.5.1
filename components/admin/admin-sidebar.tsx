'use client'

import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import ArrowUpRight from 'reicon-react/icons/ArrowUpRight'
import ExternalLink from 'reicon-react/icons/SquareArrowRightUp'
import LogOut from 'reicon-react/icons/Logout'
import PanelLeftClose from 'reicon-react/icons/SidebarLeft'
import PanelLeftOpen from 'reicon-react/icons/SidebarRight'
import Sparkles from 'reicon-react/icons/Sparkles'
import X from 'reicon-react/icons/X'
import { AdminNavIcon } from '@/components/admin/nav-icon'
import { ADMIN_NAV_SECTIONS } from '@/lib/admin/navigation'
import {
  hasAdminPermission,
  type AdminPermission,
  type AdminUserProfile,
} from '@/lib/admin/permissions'

export function AdminSidebar({
  user,
  permissions,
  collapsed,
  mobileOpen,
  unreadMessagesCount,
  onToggleCollapse,
  onCloseMobile,
  onLogout,
}: {
  user: AdminUserProfile
  permissions: readonly AdminPermission[]
  collapsed: boolean
  mobileOpen: boolean
  unreadMessagesCount: number
  onToggleCollapse: () => void
  onCloseMobile: () => void
  onLogout: () => void
}) {
  const pathname = usePathname() || '/admin'
  const prefersReduced = useReducedMotion()

  const isActive = (href: string) => {
    const clean = pathname.replace(/\/+$/, '') || '/admin'
    if (href === '/admin') return clean === '/admin'
    return clean === href || clean.startsWith(`${href}/`)
  }

  return (
    <>
      <AnimatePresence>
        {mobileOpen ? (
          <motion.div
            className="adm-drawer-backdrop"
            aria-hidden="true"
            onClick={onCloseMobile}
            initial={prefersReduced ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={prefersReduced ? undefined : { opacity: 0 }}
            transition={{ duration: 0.2 }}
          />
        ) : null}
      </AnimatePresence>

      <aside
        className={`adm-sidebar ${collapsed ? 'is-collapsed' : ''} ${
          mobileOpen ? 'is-mobile-open' : ''
        }`}
        aria-label="Navigation principale du back-office"
      >
        {/* Brand Header (Fundcy / Sence.Point crisp white header) */}
        <div className="adm-sidebar-head">
          <Link href="/admin" className="adm-sidebar-brand" onClick={onCloseMobile}>
            <span className="adm-sidebar-logo">
              <Image
                src="/images/logo-espace-layene-header.png"
                alt="Espace Layène"
                width={26}
                height={26}
                unoptimized
              />
            </span>
            {!collapsed ? (
              <span className="adm-sidebar-brand-text">
                <strong>Espace Layène</strong>
                <span>Administration</span>
              </span>
            ) : null}
          </Link>

          <button
            type="button"
            className="adm-sidebar-collapse-btn"
            onClick={onToggleCollapse}
            aria-label={collapsed ? 'Déplier la barre latérale' : 'Réduire la barre latérale'}
            title={collapsed ? 'Déplier la barre latérale' : 'Réduire la barre latérale'}
          >
            {collapsed ? <PanelLeftOpen size={15} /> : <PanelLeftClose size={15} />}
          </button>

          <button
            type="button"
            className="adm-sidebar-mobile-close"
            onClick={onCloseMobile}
            aria-label="Fermer le menu"
          >
            <X size={18} />
          </button>
        </div>

        {/* Navigation Sections with Sence.Point right-edge indicator + Fundcy crisp active pill */}
        <nav className="adm-sidebar-nav" aria-label="Modules administratifs">
          {ADMIN_NAV_SECTIONS.map((section) => {
            const allowedItems = section.items.filter((item) =>
              hasAdminPermission(permissions, item.requiredPermission),
            )
            if (allowedItems.length === 0) return null

            return (
              <div key={section.id} className="adm-nav-group">
                {!collapsed ? (
                  <p className="adm-nav-group-label">{section.label}</p>
                ) : (
                  <span className="adm-nav-group-divider" aria-hidden="true" />
                )}

                <ul className="adm-nav-list">
                  {allowedItems.map((item) => {
                    const active = isActive(item.href)
                    const showUnread = item.id === 'messages' && unreadMessagesCount > 0
                    return (
                      <li key={item.id} className="adm-nav-li">
                        <Link
                          href={item.href}
                          className={`adm-nav-link ${active ? 'is-active' : ''} ${
                            item.status === 'planned' ? 'is-planned' : ''
                          }`}
                          aria-current={active ? 'page' : undefined}
                          title={collapsed ? item.label : undefined}
                          onClick={onCloseMobile}
                        >
                          {active ? (
                            <motion.span
                              layoutId="adm-nav-active-pill"
                              className="adm-nav-active-bg"
                              aria-hidden="true"
                              transition={
                                prefersReduced
                                  ? { duration: 0 }
                                  : { type: 'spring', stiffness: 460, damping: 36 }
                              }
                            />
                          ) : null}

                          <AdminNavIcon name={item.icon} size={16} className="adm-nav-icon" />
                          {!collapsed ? (
                            <span className="adm-nav-label">{item.label}</span>
                          ) : null}

                          {showUnread ? (
                            <span
                              className={`adm-nav-badge ${collapsed ? 'is-dot' : ''}`}
                              aria-label={`${unreadMessagesCount} non lu(s)`}
                            >
                              {collapsed ? '' : unreadMessagesCount}
                            </span>
                          ) : null}
                        </Link>

                        {active ? (
                          <motion.span
                            layoutId="adm-nav-edge-bar"
                            className="adm-nav-edge-bar"
                            aria-hidden="true"
                            transition={
                              prefersReduced
                                ? { duration: 0 }
                                : { type: 'spring', stiffness: 460, damping: 36 }
                            }
                          />
                        ) : null}
                      </li>
                    )
                  })}
                </ul>
              </div>
            )
          })}
        </nav>

        {/* Bottom Light Fundcy-Style Site Card + Sence.Point Profile Row */}
        <div className="adm-sidebar-foot">
          {!collapsed ? (
            <div className="adm-sidebar-showcase adm-sidebar-showcase--light">
              <div className="adm-sidebar-showcase-head">
                <span>Site public</span>
                <Sparkles size={13} className="adm-showcase-spark" aria-hidden="true" />
              </div>
              <p>Une vitrine du Mahdi et du Messie (PSE)</p>
              <Link
                href="/"
                target="_blank"
                rel="noopener noreferrer"
                className="adm-showcase-cta adm-showcase-cta--navy"
              >
                <span>Ouvrir le site</span>
                <ArrowUpRight size={13} aria-hidden="true" />
              </Link>
            </div>
          ) : (
            <div className="adm-sidebar-mini-stack">
              <Link
                href="/"
                target="_blank"
                rel="noopener noreferrer"
                className="adm-sidebar-mini-site"
                title="Ouvrir le site public"
                aria-label="Ouvrir le site public"
              >
                <ExternalLink size={15} aria-hidden="true" />
              </Link>
              <button
                type="button"
                className="adm-sidebar-logout-icon"
                onClick={onLogout}
                aria-label="Déconnexion"
                title="Déconnexion"
              >
                <LogOut size={15} aria-hidden="true" />
              </button>
            </div>
          )}

          <div className="adm-sidebar-profile">
            <span className="adm-avatar" aria-hidden="true">
              {user.initials}
            </span>
            {!collapsed ? (
              <>
                <div className="adm-sidebar-profile-copy">
                  <strong>{user.displayName}</strong>
                  <span>{user.roleLabel}</span>
                </div>
                <button
                  type="button"
                  className="adm-sidebar-logout-icon"
                  onClick={onLogout}
                  aria-label="Déconnexion"
                  title="Déconnexion"
                >
                  <LogOut size={15} aria-hidden="true" />
                </button>
              </>
            ) : null}
          </div>
        </div>
      </aside>
    </>
  )
}
