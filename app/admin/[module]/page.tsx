import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { AdminModulePlaceholder } from '@/components/admin/ui'
import { getRealCorpusMetrics } from '@/lib/admin/dashboard'
import { getPlannedAdminModule } from '@/lib/admin/navigation'
import { hasAdminPermission } from '@/lib/admin/permissions'
import { getCurrentAdminSession } from '@/lib/admin/session'
import { getContactMessageCounts } from '@/lib/contact-messages'

export const dynamic = 'force-dynamic'

type ModulePageProps = {
  params: Promise<{ module: string }>
}

export async function generateMetadata({ params }: ModulePageProps): Promise<Metadata> {
  const { module } = await params
  const item = getPlannedAdminModule(module)
  if (!item) return {}
  return {
    title: item.label,
    description: item.shortDescription,
  }
}

export default async function AdminPlannedModulePage({ params }: ModulePageProps) {
  const { module } = await params
  const item = getPlannedAdminModule(module)
  if (!item) notFound()

  const session = await getCurrentAdminSession()
  if (!session.authenticated) return null
  if (!hasAdminPermission(session.permissions, item.requiredPermission)) {
    notFound()
  }

  // Strictly real summary data where available — never fabricated metrics
  let realSummary: {
    label: string
    value: string
    actionLabel?: string
    actionHref?: string
  } | null = null

  if (item.slug === 'bibliotheque') {
    const corpus = getRealCorpusMetrics()
    realSummary = {
      label: 'Corpus actuellement publié sur le site',
      value: `${corpus.bibliothequeTotal} documents (${corpus.sermonsCount} sermons · ${corpus.enseignementsCount} enseignements · ${corpus.booksCount} livres, dont ${corpus.pdfFilesCount} PDF)`,
    }
  } else if (item.slug === 'poesies') {
    const corpus = getRealCorpusMetrics()
    realSummary = {
      label: 'Corpus actuellement publié sur le site',
      value: `${corpus.poemsCount} poèmes répartis sur ${corpus.poetsCount} poètes layènes`,
    }
  } else if (item.slug === 'lieux-personnages') {
    const corpus = getRealCorpusMetrics()
    realSummary = {
      label: 'Corpus actuellement publié sur le site',
      value: `${corpus.lieuxTotal} fiches publiées (Lieux saints, Khalifs généraux et Compagnons)`,
    }
  } else if (item.slug === 'actualites') {
    realSummary = {
      label: 'Publication immédiate disponible',
      value: 'La gestion éditoriale des articles d’actualité est déjà opérationnelle dans le module Articles.',
      actionLabel: 'Ouvrir Articles',
      actionHref: '/admin/articles',
    }
  } else if (item.slug === 'notifications') {
    try {
      const counts = await getContactMessageCounts()
      realSummary = {
        label: 'Alertes actives (Messages de contact)',
        value:
          counts.unread > 0
            ? `${counts.unread} message(s) non lu(s) en attente de traitement sur ${counts.total} reçu(s)`
            : `Aucun message non lu (${counts.total} message(s) reçu(s) au total)`,
        actionLabel: 'Voir les messages',
        actionHref: '/admin/messages',
      }
    } catch {
      realSummary = null
    }
  }

  return <AdminModulePlaceholder moduleItem={item} realSummary={realSummary} />
}
