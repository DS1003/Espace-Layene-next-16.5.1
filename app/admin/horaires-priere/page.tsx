import type { Metadata } from 'next'
import { AdminPrayerTimesManager } from '@/components/admin/prayer-times-manager'
import { hasAdminPermission } from '@/lib/admin/permissions'
import { getCurrentAdminSession } from '@/lib/admin/session'
import { getYoffPrayerSchedule } from '@/lib/prayer-schedule-db'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'Horaires de prière',
  description: 'Gestion en direct des horaires officiels de la Grande Mosquée Layène (Yoff).',
}

export default async function AdminPrayerTimesPage() {
  const session = await getCurrentAdminSession()
  if (!session.authenticated || !hasAdminPermission(session.permissions, 'content:manage')) {
    return null
  }

  const initialSchedule = await getYoffPrayerSchedule()
  return <AdminPrayerTimesManager initialSchedule={initialSchedule} />
}
