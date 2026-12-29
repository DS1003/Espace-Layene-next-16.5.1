import { listAdminArticles } from '@/lib/articles'
import type { ArticleSummary } from '@/lib/articles-types'
import { BIBLIO_BOOKS } from '@/lib/bibliotheque-content'
import {
  getEnseignements,
  getSermonsMahdi,
  getSermonsMessie,
} from '@/lib/bibliotheque-loader'
import { listContactMessages } from '@/lib/contact-messages'
import type { ContactMessageCounts, ContactMessageRecord } from '@/lib/contact-types'
import { getCompagnons, getKhalifs, getLieuxSaints } from '@/lib/lieux-loader'
import { MAHDI_PAGES } from '@/lib/mahdi-content'
import { LAYENE_POETS } from '@/lib/poesies-content'
import { getPoetPoems } from '@/lib/poesies-loader'

export type AdminActivityItem = {
  id: string
  kind: 'article_published' | 'article_draft' | 'message_received'
  title: string
  subtitle: string
  timestamp: string
  href: string
}

export type AdminCorpusBreakdown = {
  label: string
  count: number
  detail: string
  adminHref: string
  publicHref: string
}

export type AdminCorpusChartBar = {
  id: string
  shortLabel: string
  label: string
  count: number
  detail: string
  publicHref: string
}

export type AdminDashboardData = {
  articles: {
    total: number
    published: number
    drafts: number
    featured: number
    recent: ArticleSummary[]
  }
  messages: {
    counts: ContactMessageCounts
    recent: ContactMessageRecord[]
  }
  documents: {
    totalAvailable: number
    bibliothequeTotal: number
    sermonsCount: number
    enseignementsCount: number
    booksCount: number
    pdfFilesCount: number
    poemsCount: number
    poetsCount: number
    lieuxTotal: number
    mahdiChaptersCount: number
  }
  corpusBreakdown: AdminCorpusBreakdown[]
  chartSeries: AdminCorpusChartBar[]
  recentActivity: AdminActivityItem[]
  dbReachable: boolean
}

export function getRealCorpusMetrics() {
  const sermonsMahdi = getSermonsMahdi().length
  const sermonsMessie = getSermonsMessie().length
  const sermonsCount = sermonsMahdi + sermonsMessie
  const enseignementsCount = getEnseignements().length
  const booksCount = BIBLIO_BOOKS.length
  const pdfFilesCount =
    BIBLIO_BOOKS.filter((b) => Boolean(b.pdfHref)).length + 1 // +1 Arabic sermon edition PDF
  const bibliothequeTotal = sermonsCount + enseignementsCount + booksCount

  const poetsCount = LAYENE_POETS.length
  const poemsCount = LAYENE_POETS.reduce(
    (acc, poet) => acc + getPoetPoems(poet.slug).length,
    0,
  )

  const lieuxSaintsCount = getLieuxSaints().length
  const khalifsCount = getKhalifs().length
  const compagnonsCount = getCompagnons().items.length
  const lieuxTotal = lieuxSaintsCount + khalifsCount + compagnonsCount

  const mahdiChaptersCount = MAHDI_PAGES.length

  const totalAvailable = bibliothequeTotal + poemsCount + lieuxTotal + mahdiChaptersCount

  const corpusBreakdown: AdminCorpusBreakdown[] = [
    {
      label: 'Bibliothèque',
      count: bibliothequeTotal,
      detail: `${sermonsCount} sermons · ${enseignementsCount} enseignements · ${booksCount} livres (${pdfFilesCount} PDF)`,
      adminHref: '/admin/bibliotheque',
      publicHref: '/bibliotheque',
    },
    {
      label: 'Poésies & Diwanes',
      count: poemsCount,
      detail: `${poetsCount} poètes layènes`,
      adminHref: '/admin/poesies',
      publicHref: '/poesies',
    },
    {
      label: 'Lieux & Personnages',
      count: lieuxTotal,
      detail: `${lieuxSaintsCount} lieux saints · ${khalifsCount} Khalifs · ${compagnonsCount} compagnons`,
      adminHref: '/admin/lieux-personnages',
      publicHref: '/lieux-personnages',
    },
    {
      label: 'Dossier Le Mahdi (PSL)',
      count: mahdiChaptersCount,
      detail: 'Chapitres doctrinaux et repères historiques',
      adminHref: '/admin/bibliotheque',
      publicHref: '/le-mahdi',
    },
  ]

  return {
    totalAvailable,
    bibliothequeTotal,
    sermonsCount,
    enseignementsCount,
    booksCount,
    pdfFilesCount,
    poemsCount,
    poetsCount,
    lieuxTotal,
    mahdiChaptersCount,
    corpusBreakdown,
  }
}

export async function getAdminDashboardData(): Promise<AdminDashboardData> {
  const documents = getRealCorpusMetrics()

  let allArticles: ArticleSummary[] = []
  let messagesList: ContactMessageRecord[] = []
  let messageCounts: ContactMessageCounts = {
    total: 0,
    unread: 0,
    read: 0,
    replied: 0,
    archived: 0,
  }
  let dbReachable = true

  const [articlesRes, messagesRes] = await Promise.allSettled([
    listAdminArticles({ limit: 100 }),
    listContactMessages({ limit: 100 }),
  ])

  if (articlesRes.status === 'fulfilled') {
    allArticles = articlesRes.value
  } else {
    dbReachable = false
    console.error('[getAdminDashboardData] articles query failed:', articlesRes.reason)
  }

  if (messagesRes.status === 'fulfilled') {
    messagesList = messagesRes.value.messages
    messageCounts = messagesRes.value.counts
  } else {
    dbReachable = false
    console.error('[getAdminDashboardData] messages query failed:', messagesRes.reason)
  }

  const publishedCount = allArticles.filter((a) => a.status === 'published').length
  const draftsCount = allArticles.filter((a) => a.status === 'draft').length
  const featuredCount = allArticles.filter((a) => a.featured).length

  // Real chronological activity strictly derived from persisted database records
  const activityItems: AdminActivityItem[] = [
    ...allArticles.slice(0, 8).map((a) => ({
      id: `article-${a.id}`,
      kind: (a.status === 'published' ? 'article_published' : 'article_draft') as
        | 'article_published'
        | 'article_draft',
      title: a.titleFr,
      subtitle:
        a.status === 'published'
          ? `Article publié · #${a.id} · /actualite/${a.slug}`
          : `Brouillon enregistré · #${a.id}`,
      timestamp: a.updatedAt,
      href: `/admin/articles?edit=${a.id}`,
    })),
    ...messagesList.slice(0, 8).map((m) => ({
      id: `message-${m.id}`,
      kind: 'message_received' as const,
      title: `${m.fullName} — ${m.subject}`,
      subtitle:
        m.status === 'unread'
          ? 'Nouveau message non lu'
          : `Message de contact (${m.status === 'replied' ? 'répondu' : m.status === 'archived' ? 'archivé' : 'lu'})`,
      timestamp: m.createdAt,
      href: `/admin/messages?id=${m.id}`,
    })),
  ]
    .sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime())
    .slice(0, 8)

  const chartSeries: AdminCorpusChartBar[] = [
    {
      id: 'sermons',
      shortLabel: 'Sermons',
      label: 'Sermons du Mahdi & Messie',
      count: documents.sermonsCount,
      detail: 'Textes intégraux, audios & édition PDF arabe',
      publicHref: '/bibliotheque/sermon-du-mahdi',
    },
    {
      id: 'enseignements',
      shortLabel: 'Études',
      label: 'Enseignements',
      count: documents.enseignementsCount,
      detail: 'Dossiers doctrinaux et études thématiques',
      publicHref: '/bibliotheque/enseignements',
    },
    {
      id: 'livres',
      shortLabel: 'Livres',
      label: 'Livres & ouvrages',
      count: documents.booksCount,
      detail: `Dont ${documents.pdfFilesCount} PDF consultables en lecteur natif`,
      publicHref: '/bibliotheque/livres',
    },
    {
      id: 'poemes',
      shortLabel: 'Poèmes',
      label: 'Poésies & Diwanes',
      count: documents.poemsCount,
      detail: `${documents.poetsCount} poètes layènes · textes & audios`,
      publicHref: '/poesies',
    },
    {
      id: 'lieux',
      shortLabel: 'Lieux',
      label: 'Lieux & Personnages',
      count: documents.lieuxTotal,
      detail: '6 lieux saints · 7 Khalifs · 10 compagnons',
      publicHref: '/lieux-personnages',
    },
    {
      id: 'mahdi',
      shortLabel: 'Mahdi',
      label: 'Dossier Le Mahdi (PSL)',
      count: documents.mahdiChaptersCount,
      detail: 'Coran, Sunna, savants, signes & miracles',
      publicHref: '/le-mahdi',
    },
    {
      id: 'articles',
      shortLabel: 'Articles',
      label: 'Articles d’actualité',
      count: allArticles.length,
      detail: `${publishedCount} publié(s) · ${draftsCount} brouillon(s)`,
      publicHref: '/actualite',
    },
  ]

  return {
    articles: {
      total: allArticles.length,
      published: publishedCount,
      drafts: draftsCount,
      featured: featuredCount,
      recent: allArticles.slice(0, 6),
    },
    messages: {
      counts: messageCounts,
      recent: messagesList.slice(0, 5),
    },
    documents: {
      totalAvailable: documents.totalAvailable,
      bibliothequeTotal: documents.bibliothequeTotal,
      sermonsCount: documents.sermonsCount,
      enseignementsCount: documents.enseignementsCount,
      booksCount: documents.booksCount,
      pdfFilesCount: documents.pdfFilesCount,
      poemsCount: documents.poemsCount,
      poetsCount: documents.poetsCount,
      lieuxTotal: documents.lieuxTotal,
      mahdiChaptersCount: documents.mahdiChaptersCount,
    },
    corpusBreakdown: documents.corpusBreakdown,
    chartSeries,
    recentActivity: activityItems,
    dbReachable,
  }
}
