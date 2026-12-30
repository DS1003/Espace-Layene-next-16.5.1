import { revalidatePath } from 'next/cache'
import { requireAdminApiAccess } from '@/lib/admin/api-guard'
import { listAdminArticles } from '@/lib/articles'
import { getPublicSeoCatalog } from '@/lib/seo/catalog'
import {
  getSeoSettings,
  listSeoPageOverrides,
  updateSeoSettings,
  validateSeoSettingsInput,
} from '@/lib/seo/settings-db'
import { jsonNoStore, logAdminAudit, readJsonBodyWithLimit } from '@/lib/security'

export const dynamic = 'force-dynamic'

export async function GET(request: Request) {
  const guard = await requireAdminApiAccess(request, 'admin:settings')
  if (!guard.ok) return guard.response

  try {
    const [settings, overrides, articles] = await Promise.all([
      getSeoSettings(),
      listSeoPageOverrides(),
      listAdminArticles({ limit: 200 }).catch(() => []),
    ])
    return jsonNoStore({
      settings,
      overrides,
      catalog: getPublicSeoCatalog(),
      articles,
    })
  } catch (err) {
    console.error('[GET /api/admin/seo]', err)
    return jsonNoStore({ error: 'Impossible de charger la configuration SEO.' }, { status: 500 })
  }
}

export async function PUT(request: Request) {
  const guard = await requireAdminApiAccess(request, 'admin:settings')
  if (!guard.ok) return guard.response

  const parsed = await readJsonBodyWithLimit(request, 16 * 1024)
  if (!parsed.ok) {
    return jsonNoStore({ error: parsed.error }, { status: parsed.status })
  }

  const { data, error } = validateSeoSettingsInput(parsed.data)
  if (error || !data) {
    return jsonNoStore({ error: error || 'Paramètres SEO invalides.' }, { status: 400 })
  }

  try {
    const saved = await updateSeoSettings(data)
    revalidatePath('/', 'layout')
    revalidatePath('/robots.txt')
    revalidatePath('/sitemap.xml')

    await logAdminAudit({
      action: 'seo.settings.update',
      resourceType: 'seo_settings',
      resourceId: '1',
      ipHash: guard.ipHash,
      meta: {
        siteUrl: saved.siteUrl,
        robotsIndexEnabled: saved.robotsIndexEnabled,
        hasGa4: Boolean(saved.ga4MeasurementId),
        hasGsc: Boolean(saved.googleSiteVerification),
        hasBing: Boolean(saved.bingSiteVerification),
      },
    })

    return jsonNoStore({ settings: saved })
  } catch (err) {
    console.error('[PUT /api/admin/seo]', err)
    return jsonNoStore(
      { error: 'Impossible d’enregistrer les paramètres SEO.' },
      { status: 500 },
    )
  }
}
