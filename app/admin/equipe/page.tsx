import type { Metadata } from 'next'
import { AdminTeamManager } from '@/components/admin/team-manager'
import { hasAdminPermission } from '@/lib/admin/permissions'
import { getCurrentAdminSession } from '@/lib/admin/session'
import { isCloudinaryConfigured } from '@/lib/cloudinary'
import type { TeamMemberRecord } from '@/lib/team-content'
import { listAdminTeamMembers } from '@/lib/team-db'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'Équipe',
}

export default async function AdminTeamPage() {
  const session = await getCurrentAdminSession()
  if (!session.authenticated || !hasAdminPermission(session.permissions, 'content:manage')) {
    return null
  }

  let members: TeamMemberRecord[] = []
  let dbReady = true

  try {
    members = await listAdminTeamMembers()
  } catch (err) {
    dbReady = false
    console.error('[AdminTeamPage] Failed to load team members:', err)
  }

  return (
    <AdminTeamManager
      initialMembers={members}
      cloudinaryConfigured={isCloudinaryConfigured()}
      dbReady={dbReady}
    />
  )
}
