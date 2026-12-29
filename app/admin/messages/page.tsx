import type { Metadata } from 'next'
import { Suspense } from 'react'
import { AdminMessagesManager } from '@/components/admin/messages-manager'
import { hasAdminPermission } from '@/lib/admin/permissions'
import { getCurrentAdminSession } from '@/lib/admin/session'
import { listContactMessages } from '@/lib/contact-messages'
import type { ContactMessageRecord } from '@/lib/contact-types'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'Messages de contact',
}

export default async function AdminMessagesPage() {
  const session = await getCurrentAdminSession()
  if (!session.authenticated || !hasAdminPermission(session.permissions, 'messages:manage')) {
    return null
  }

  let messages: ContactMessageRecord[] = []
  try {
    const res = await listContactMessages({ limit: 150 })
    messages = res.messages
  } catch (err) {
    console.error('[AdminMessagesPage] Failed to load messages:', err)
  }

  return (
    <Suspense fallback={null}>
      <AdminMessagesManager initialMessages={messages} />
    </Suspense>
  )
}
