import type { Metadata } from 'next'
import { AdminDashboardView } from '@/components/admin/dashboard-view'
import { getAdminDashboardData } from '@/lib/admin/dashboard'
import { hasAdminPermission } from '@/lib/admin/permissions'
import { getCurrentAdminSession } from '@/lib/admin/session'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'Tableau de bord',
}

export default async function AdminDashboardPage() {
  const session = await getCurrentAdminSession()
  if (!session.authenticated || !hasAdminPermission(session.permissions, 'dashboard:view')) {
    return null
  }

  const data = await getAdminDashboardData()
  return <AdminDashboardView data={data} />
}
