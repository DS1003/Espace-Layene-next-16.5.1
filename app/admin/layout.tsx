import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import { AdminLoginScreen } from '@/components/admin/admin-login-screen'
import { AdminShell } from '@/components/admin/admin-shell'
import { getCurrentAdminSession } from '@/lib/admin/session'
import { getContactMessageCounts } from '@/lib/contact-messages'
import './admin.css'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: {
    default: 'Administration — Espace Layène',
    template: '%s · Administration — Espace Layène',
  },
  description:
    'Panneau d’administration Espace Layène : tableau de bord, gestion éditoriale et messagerie.',
  robots: { index: false, follow: false },
}

export default async function AdminRootLayout({ children }: { children: ReactNode }) {
  const session = await getCurrentAdminSession()

  if (!session.authenticated || !session.user) {
    return (
      <div className="adm-root" lang="fr" dir="ltr">
        <AdminLoginScreen passwordConfigured={session.passwordConfigured} />
      </div>
    )
  }

  let unreadCount = 0
  try {
    const counts = await getContactMessageCounts()
    unreadCount = counts.unread
  } catch (err) {
    console.error('[AdminRootLayout] Failed to read message counts:', err)
  }

  return (
    <div className="adm-root" lang="fr" dir="ltr">
      <AdminShell
        user={session.user}
        permissions={session.permissions}
        initialUnreadMessagesCount={unreadCount}
      >
        {children}
      </AdminShell>
    </div>
  )
}
