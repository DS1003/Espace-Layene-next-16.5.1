import type { Metadata } from 'next'
import { AdminSeoManager } from '@/components/admin/seo-manager'
import { hasAdminPermission } from '@/lib/admin/permissions'
import { getCurrentAdminSession } from '@/lib/admin/session'
import { listAdminArticles } from '@/lib/articles'
import { getPublicSeoCatalog } from '@/lib/seo/catalog'
import { getSeoSettings, listSeoPageOverrides } from '@/lib/seo/settings-db'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'SEO & Référencement',
}

export default async function AdminSeoPage() {
  const session = await getCurrentAdminSession()
  if (!session.authenticated || !hasAdminPermission(session.permissions, 'admin:settings')) {
    return null
  }

  const [settings, overridesResult, articlesResult] = await Promise.all([
    getSeoSettings(),
    Promise.allSettled([listSeoPageOverrides()]).then(([r]) => r),
    Promise.allSettled([listAdminArticles({ limit: 200 })]).then(([r]) => r),
  ])

  const dbReady = overridesResult.status === 'fulfilled'
  const overrides = overridesResult.status === 'fulfilled' ? overridesResult.value : []
  if (overridesResult.status === 'rejected') {
    console.error('[AdminSeoPage] Failed to load SEO overrides:', overridesResult.reason)
  }

  const articles = articlesResult.status === 'fulfilled' ? articlesResult.value : []
  if (articlesResult.status === 'rejected') {
    console.error('[AdminSeoPage] Failed to load articles:', articlesResult.reason)
  }

  return (
    <AdminSeoManager
      initialSettings={settings}
      initialOverrides={overrides}
      catalog={getPublicSeoCatalog()}
      articles={articles}
      dbReady={dbReady}
    />
  )
}
