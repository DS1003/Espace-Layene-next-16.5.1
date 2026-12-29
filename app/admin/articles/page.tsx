import type { Metadata } from 'next'
import { Suspense } from 'react'
import { AdminArticlesManager } from '@/components/admin/articles-manager'
import { hasAdminPermission } from '@/lib/admin/permissions'
import { getCurrentAdminSession } from '@/lib/admin/session'
import { listAdminArticles } from '@/lib/articles'
import type { ArticleSummary } from '@/lib/articles-types'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'Articles',
}

export default async function AdminArticlesPage() {
  const session = await getCurrentAdminSession()
  if (!session.authenticated || !hasAdminPermission(session.permissions, 'articles:manage')) {
    return null
  }

  let articles: ArticleSummary[] = []
  try {
    articles = await listAdminArticles({ limit: 150 })
  } catch (err) {
    console.error('[AdminArticlesPage] Failed to load articles:', err)
  }

  return (
    <Suspense fallback={null}>
      <AdminArticlesManager initialArticles={articles} />
    </Suspense>
  )
}
