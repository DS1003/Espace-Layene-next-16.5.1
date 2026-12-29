'use client'

import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'
import { usePathname, useRouter } from 'next/navigation'
import { motion, useReducedMotion } from 'framer-motion'
import { AdminHeader } from '@/components/admin/admin-header'
import { AdminSidebar } from '@/components/admin/admin-sidebar'
import type { AdminPermission, AdminUserProfile } from '@/lib/admin/permissions'

type AdminShellContextValue = {
  unreadMessagesCount: number
  setUnreadMessagesCount: (count: number) => void
  onSessionExpired: () => void
}

const AdminShellContext = createContext<AdminShellContextValue>({
  unreadMessagesCount: 0,
  setUnreadMessagesCount: () => {},
  onSessionExpired: () => {},
})

export function useAdminShell() {
  return useContext(AdminShellContext)
}

const SIDEBAR_STORAGE_KEY = 'el_admin_sidebar_collapsed'

export function AdminShell({
  user,
  permissions,
  initialUnreadMessagesCount,
  children,
}: {
  user: AdminUserProfile
  permissions: readonly AdminPermission[]
  initialUnreadMessagesCount: number
  children: ReactNode
}) {
  const router = useRouter()
  const pathname = usePathname() || '/admin'
  const prefersReduced = useReducedMotion()
  const [collapsed, setCollapsed] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [unreadMessagesCount, setUnreadMessagesCount] = useState(initialUnreadMessagesCount)
  const [syncedInitialUnread, setSyncedInitialUnread] = useState(initialUnreadMessagesCount)

  if (syncedInitialUnread !== initialUnreadMessagesCount) {
    setSyncedInitialUnread(initialUnreadMessagesCount)
    setUnreadMessagesCount(initialUnreadMessagesCount)
  }

  useEffect(() => {
    const raf = window.requestAnimationFrame(() => {
      try {
        const saved = window.localStorage.getItem(SIDEBAR_STORAGE_KEY)
        if (saved === '1') setCollapsed(true)
      } catch {
        // ignore storage errors
      }
    })
    return () => window.cancelAnimationFrame(raf)
  }, [])

  const handleToggleCollapse = () => {
    setCollapsed((prev) => {
      const next = !prev
      try {
        window.localStorage.setItem(SIDEBAR_STORAGE_KEY, next ? '1' : '0')
      } catch {
        // ignore storage errors
      }
      return next
    })
  }

  const handleLogout = async () => {
    try {
      await fetch('/api/admin/auth', { method: 'DELETE' })
    } finally {
      setMobileOpen(false)
      router.push('/admin')
      router.refresh()
    }
  }

  const handleSessionExpired = () => {
    router.refresh()
  }

  return (
    <AdminShellContext.Provider
      value={{
        unreadMessagesCount,
        setUnreadMessagesCount,
        onSessionExpired: handleSessionExpired,
      }}
    >
      <div className={`adm-shell ${collapsed ? 'is-sidebar-collapsed' : ''}`}>
        <AdminSidebar
          user={user}
          permissions={permissions}
          collapsed={collapsed}
          mobileOpen={mobileOpen}
          unreadMessagesCount={unreadMessagesCount}
          onToggleCollapse={handleToggleCollapse}
          onCloseMobile={() => setMobileOpen(false)}
          onLogout={() => void handleLogout()}
        />

        <div className="adm-frame">
          <AdminHeader
            user={user}
            permissions={permissions}
            unreadMessagesCount={unreadMessagesCount}
            onOpenMobileMenu={() => setMobileOpen(true)}
            onLogout={() => void handleLogout()}
          />

          <main id="admin-main-content" className="adm-content">
            <motion.div
              key={pathname}
              className="adm-content-inner"
              initial={prefersReduced ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            >
              {children}
            </motion.div>
          </main>
        </div>
      </div>
    </AdminShellContext.Provider>
  )
}
