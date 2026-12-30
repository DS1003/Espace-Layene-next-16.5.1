import {
  ARTICLE_CATEGORIES,
  estimateReadingMinutes,
  isValidCoverUrl,
  slugifyArticleTitle,
  type ArticleCategory,
  type ArticleFull,
  type ArticleStatus,
  type ArticleSummary,
  type ArticleWriteInput,
} from '@/lib/articles-types'
import { getDbPool, isDatabaseConfigured } from '@/lib/db'
import { escapeLikePattern, hasControlOrNewline } from '@/lib/security'

type SummaryRow = {
  id: string | number
  slug: string
  title_fr: string
  title_ar: string | null
  title_wo: string | null
  excerpt_fr: string
  excerpt_ar: string | null
  excerpt_wo: string | null
  category: ArticleCategory
  author: string
  cover_image: string | null
  status: ArticleStatus
  featured: boolean
  reading_minutes: number
  seo_title: string | null
  seo_description: string | null
  seo_keyword: string | null
  seo_og_image: string | null
  seo_image_alt: string | null
  seo_canonical_url: string | null
  published_at: Date | string | null
  created_at: Date | string
  updated_at: Date | string
}

type FullRow = SummaryRow & {
  content_fr: string
  content_ar: string | null
  content_wo: string | null
}

// Explicit projections (avoid SELECT * for lower Neon egress)
const SUMMARY_COLUMNS = `
  id, slug,
  title_fr, title_ar, title_wo,
  excerpt_fr, excerpt_ar, excerpt_wo,
  category, author, cover_image,
  status, featured, reading_minutes,
  seo_title, seo_description, seo_keyword,
  seo_og_image, seo_image_alt, seo_canonical_url,
  published_at, created_at, updated_at
`

const FULL_COLUMNS = `
  ${SUMMARY_COLUMNS},
  content_fr, content_ar, content_wo
`

function toIso(val: Date | string | null): string | null {
  if (!val) return null
  return val instanceof Date ? val.toISOString() : new Date(val).toISOString()
}

function mapSummary(row: SummaryRow): ArticleSummary {
  return {
    id: Number(row.id),
    slug: row.slug,
    titleFr: row.title_fr,
    titleAr: row.title_ar,
    titleWo: row.title_wo,
    excerptFr: row.excerpt_fr,
    excerptAr: row.excerpt_ar,
    excerptWo: row.excerpt_wo,
    category: row.category,
    author: row.author,
    coverImage: row.cover_image,
    status: row.status,
    featured: Boolean(row.featured),
    readingMinutes: Number(row.reading_minutes) || 1,
    seoTitle: row.seo_title ?? null,
    seoDescription: row.seo_description ?? null,
    seoKeyword: row.seo_keyword ?? null,
    seoOgImage: row.seo_og_image ?? null,
    seoImageAlt: row.seo_image_alt ?? null,
    seoCanonicalUrl: row.seo_canonical_url ?? null,
    publishedAt: toIso(row.published_at),
    createdAt: toIso(row.created_at) ?? new Date().toISOString(),
    updatedAt: toIso(row.updated_at) ?? new Date().toISOString(),
  }
}

function mapFull(row: FullRow): ArticleFull {
  return {
    ...mapSummary(row),
    contentFr: row.content_fr,
    contentAr: row.content_ar,
    contentWo: row.content_wo,
  }
}

function normalizeOptional(val: string | null | undefined): string | null {
  const trimmed = (val ?? '').trim()
  return trimmed.length > 0 ? trimmed : null
}

export function validateArticleInput(raw: unknown): {
  data?: ArticleWriteInput
  error?: string
} {
  if (!raw || typeof raw !== 'object') {
    return { error: 'Corps de requête invalide.' }
  }
  const obj = raw as Record<string, unknown>

  const titleFr = typeof obj.titleFr === 'string' ? obj.titleFr.trim() : ''
  const titleAr = typeof obj.titleAr === 'string' ? normalizeOptional(obj.titleAr) : null
  const titleWo = typeof obj.titleWo === 'string' ? normalizeOptional(obj.titleWo) : null
  const excerptFr = typeof obj.excerptFr === 'string' ? obj.excerptFr.trim() : ''
  const excerptAr = typeof obj.excerptAr === 'string' ? normalizeOptional(obj.excerptAr) : null
  const excerptWo = typeof obj.excerptWo === 'string' ? normalizeOptional(obj.excerptWo) : null
  const contentFr = typeof obj.contentFr === 'string' ? obj.contentFr.trim() : ''
  const contentAr = typeof obj.contentAr === 'string' ? normalizeOptional(obj.contentAr) : null
  const contentWo = typeof obj.contentWo === 'string' ? normalizeOptional(obj.contentWo) : null
  const categoryRaw = typeof obj.category === 'string' ? obj.category.trim() : 'actualite'
  const statusRaw = typeof obj.status === 'string' ? obj.status.trim() : 'draft'
  const author =
    typeof obj.author === 'string' && obj.author.trim()
      ? obj.author.trim().replace(/[\r\n\0]+/g, ' ').slice(0, 120)
      : 'Rédaction Espace Layène'
  const coverImage =
    typeof obj.coverImage === 'string' ? normalizeOptional(obj.coverImage) : null
  const slug = typeof obj.slug === 'string' ? slugifyArticleTitle(obj.slug) : undefined
  const featured = Boolean(obj.featured)

  const seoTitle = typeof obj.seoTitle === 'string' ? normalizeOptional(obj.seoTitle)?.slice(0, 180) ?? null : null
  const seoDescription =
    typeof obj.seoDescription === 'string' ? normalizeOptional(obj.seoDescription)?.slice(0, 320) ?? null : null
  const seoKeyword =
    typeof obj.seoKeyword === 'string' ? normalizeOptional(obj.seoKeyword)?.slice(0, 120) ?? null : null
  const seoOgImage =
    typeof obj.seoOgImage === 'string' ? normalizeOptional(obj.seoOgImage) : null
  const seoImageAlt =
    typeof obj.seoImageAlt === 'string' ? normalizeOptional(obj.seoImageAlt)?.slice(0, 220) ?? null : null
  const seoCanonicalUrl =
    typeof obj.seoCanonicalUrl === 'string' ? normalizeOptional(obj.seoCanonicalUrl) : null

  if (titleFr.length < 3 || titleFr.length > 180 || hasControlOrNewline(titleFr)) {
    return { error: 'Le titre français doit contenir entre 3 et 180 caractères.' }
  }
  if ((titleAr && titleAr.length > 180) || (titleWo && titleWo.length > 180)) {
    return { error: 'Les titres traduits ne peuvent pas dépasser 180 caractères.' }
  }
  if (excerptFr.length < 10 || excerptFr.length > 500) {
    return { error: 'Le chapeau (résumé) doit contenir entre 10 et 500 caractères.' }
  }
  if ((excerptAr && excerptAr.length > 500) || (excerptWo && excerptWo.length > 500)) {
    return { error: 'Les résumés traduits ne peuvent pas dépasser 500 caractères.' }
  }
  if (contentFr.length < 20 || contentFr.length > 60_000) {
    return {
      error: 'Le contenu de l’article doit contenir entre 20 et 60 000 caractères.',
    }
  }
  if ((contentAr && contentAr.length > 60_000) || (contentWo && contentWo.length > 60_000)) {
    return { error: 'Les contenus traduits ne peuvent pas dépasser 60 000 caractères.' }
  }
  if (!ARTICLE_CATEGORIES.includes(categoryRaw as ArticleCategory)) {
    return { error: 'Catégorie invalide.' }
  }
  if (statusRaw !== 'draft' && statusRaw !== 'published') {
    return { error: 'Statut invalide (draft ou published attendu).' }
  }
  if (!isValidCoverUrl(coverImage)) {
    return {
      error:
        'L’image de couverture doit être un fichier bitmap local /images/... ou une URL publique https://.',
    }
  }
  if (!isValidCoverUrl(seoOgImage)) {
    return {
      error:
        'L’image Open Graph doit être un fichier bitmap local /images/... ou une URL publique https://.',
    }
  }
  if (seoCanonicalUrl) {
    try {
      const parsed = new URL(seoCanonicalUrl)
      if (parsed.protocol !== 'https:' || parsed.username || parsed.password) {
        return { error: 'L’URL canonique doit être une URL absolue https://.' }
      }
    } catch {
      return { error: 'L’URL canonique est invalide.' }
    }
  }

  return {
    data: {
      slug: slug || undefined,
      titleFr,
      titleAr,
      titleWo,
      excerptFr,
      excerptAr,
      excerptWo,
      contentFr,
      contentAr,
      contentWo,
      category: categoryRaw as ArticleCategory,
      author,
      coverImage,
      status: statusRaw,
      featured,
      seoTitle,
      seoDescription,
      seoKeyword,
      seoOgImage,
      seoImageAlt,
      seoCanonicalUrl,
    },
  }
}

const RESERVED_ARTICLE_SLUGS = new Set(['appel', 'gamou', 'niane', 'federation'])

async function ensureUniqueSlug(baseSlug: string, excludeId?: number): Promise<string> {
  const pool = getDbPool()
  const rawBase = baseSlug || `article-${Date.now()}`
  const cleanBase = RESERVED_ARTICLE_SLUGS.has(rawBase) ? `${rawBase}-article` : rawBase
  let candidate = cleanBase
  for (let suffix = 2; suffix <= 40; suffix++) {
    const res = excludeId
      ? await pool.query<{ id: string }>(
          'SELECT id FROM articles WHERE slug = $1 AND id <> $2 LIMIT 1',
          [candidate, excludeId],
        )
      : await pool.query<{ id: string }>('SELECT id FROM articles WHERE slug = $1 LIMIT 1', [
          candidate,
        ])
    if (res.rowCount === 0) return candidate
    candidate = `${cleanBase}-${suffix}`
  }
  return `${cleanBase}-${Date.now()}`
}

export async function listPublishedArticles(options?: {
  category?: ArticleCategory
  limit?: number
  offset?: number
}): Promise<ArticleSummary[]> {
  if (!isDatabaseConfigured()) return []
  const pool = getDbPool()
  const limit = Math.min(Math.max(options?.limit ?? 30, 1), 60)
  const offset = Math.max(options?.offset ?? 0, 0)

  const params: unknown[] = []
  let where = `WHERE status = 'published'`
  if (options?.category && ARTICLE_CATEGORIES.includes(options.category)) {
    params.push(options.category)
    where += ` AND category = $${params.length}`
  }
  params.push(limit, offset)

  const { rows } = await pool.query<SummaryRow>(
    `SELECT ${SUMMARY_COLUMNS}
     FROM articles
     ${where}
     ORDER BY featured DESC, published_at DESC NULLS LAST, created_at DESC
     LIMIT $${params.length - 1} OFFSET $${params.length}`,
    params,
  )
  return rows.map(mapSummary)
}

export async function getPublishedArticleBySlug(slug: string): Promise<ArticleFull | null> {
  if (!isDatabaseConfigured()) return null
  const pool = getDbPool()
  const { rows } = await pool.query<FullRow>(
    `SELECT ${FULL_COLUMNS}
     FROM articles
     WHERE slug = $1 AND status = 'published'
     LIMIT 1`,
    [slug],
  )
  return rows[0] ? mapFull(rows[0]) : null
}

export async function listSitemapArticles(): Promise<
  Array<{ slug: string; updatedAt: string; publishedAt: string | null }>
> {
  if (!isDatabaseConfigured()) return []
  try {
    const pool = getDbPool()
    const { rows } = await pool.query<{
      slug: string
      updated_at: Date | string
      published_at: Date | string | null
    }>(
      `SELECT slug, updated_at, published_at
       FROM articles
       WHERE status = 'published'
       ORDER BY published_at DESC NULLS LAST, updated_at DESC
       LIMIT 1000`,
    )
    return rows.map((r) => ({
      slug: r.slug,
      updatedAt: toIso(r.updated_at) ?? new Date().toISOString(),
      publishedAt: toIso(r.published_at),
    }))
  } catch (err) {
    console.error('[articles:listSitemapArticles]', err)
    return []
  }
}

export async function listRelatedPublishedArticles(
  excludeSlug: string,
  limit = 3,
): Promise<ArticleSummary[]> {
  if (!isDatabaseConfigured()) return []
  const pool = getDbPool()
  const { rows } = await pool.query<SummaryRow>(
    `SELECT ${SUMMARY_COLUMNS}
     FROM articles
     WHERE status = 'published' AND slug <> $1
     ORDER BY published_at DESC NULLS LAST, created_at DESC
     LIMIT $2`,
    [excludeSlug, Math.min(Math.max(limit, 1), 6)],
  )
  return rows.map(mapSummary)
}

export async function listAdminArticles(options?: {
  status?: ArticleStatus
  search?: string
  limit?: number
}): Promise<ArticleSummary[]> {
  const pool = getDbPool()
  const limit = Math.min(Math.max(options?.limit ?? 100, 1), 200)
  const clauses: string[] = []
  const params: unknown[] = []

  if (options?.status === 'draft' || options?.status === 'published') {
    params.push(options.status)
    clauses.push(`status = $${params.length}`)
  }

  if (options?.search?.trim()) {
    params.push(`%${escapeLikePattern(options.search)}%`)
    clauses.push(
      `(title_fr ILIKE $${params.length} ESCAPE '\\' OR excerpt_fr ILIKE $${params.length} ESCAPE '\\' OR author ILIKE $${params.length} ESCAPE '\\')`,
    )
  }

  params.push(limit)
  const where = clauses.length > 0 ? `WHERE ${clauses.join(' AND ')}` : ''

  const { rows } = await pool.query<SummaryRow>(
    `SELECT ${SUMMARY_COLUMNS}
     FROM articles
     ${where}
     ORDER BY updated_at DESC, created_at DESC
     LIMIT $${params.length}`,
    params,
  )
  return rows.map(mapSummary)
}

export async function getAdminArticleById(id: number): Promise<ArticleFull | null> {
  const pool = getDbPool()
  const { rows } = await pool.query<FullRow>(
    `SELECT ${FULL_COLUMNS} FROM articles WHERE id = $1 LIMIT 1`,
    [id],
  )
  return rows[0] ? mapFull(rows[0]) : null
}

export async function createArticle(input: ArticleWriteInput): Promise<ArticleFull> {
  const pool = getDbPool()
  const baseSlug = slugifyArticleTitle(input.slug || input.titleFr)
  const slug = await ensureUniqueSlug(baseSlug)
  const readingMinutes = estimateReadingMinutes(input.contentFr)
  const publishedAt = input.status === 'published' ? new Date().toISOString() : null

  const { rows } = await pool.query<FullRow>(
    `INSERT INTO articles (
      slug, title_fr, title_ar, title_wo,
      excerpt_fr, excerpt_ar, excerpt_wo,
      content_fr, content_ar, content_wo,
      category, author, cover_image,
      status, featured, reading_minutes,
      seo_title, seo_description, seo_keyword,
      seo_og_image, seo_image_alt, seo_canonical_url,
      published_at
    ) VALUES (
      $1, $2, $3, $4,
      $5, $6, $7,
      $8, $9, $10,
      $11, $12, $13,
      $14, $15, $16,
      $17, $18, $19,
      $20, $21, $22,
      $23
    )
    RETURNING ${FULL_COLUMNS}`,
    [
      slug,
      input.titleFr,
      input.titleAr ?? null,
      input.titleWo ?? null,
      input.excerptFr,
      input.excerptAr ?? null,
      input.excerptWo ?? null,
      input.contentFr,
      input.contentAr ?? null,
      input.contentWo ?? null,
      input.category,
      input.author ?? 'Rédaction Espace Layène',
      input.coverImage ?? null,
      input.status,
      Boolean(input.featured),
      readingMinutes,
      input.seoTitle ?? null,
      input.seoDescription ?? null,
      input.seoKeyword ?? null,
      input.seoOgImage ?? null,
      input.seoImageAlt ?? null,
      input.seoCanonicalUrl ?? null,
      publishedAt,
    ],
  )
  return mapFull(rows[0])
}

export async function updateArticle(
  id: number,
  input: ArticleWriteInput,
): Promise<ArticleFull | null> {
  const pool = getDbPool()
  const existing = await getAdminArticleById(id)
  if (!existing) return null

  const desiredSlug = slugifyArticleTitle(input.slug || input.titleFr)
  const slug =
    desiredSlug && desiredSlug !== existing.slug
      ? await ensureUniqueSlug(desiredSlug, id)
      : existing.slug
  const readingMinutes = estimateReadingMinutes(input.contentFr)
  const publishedAt =
    input.status === 'published' ? (existing.publishedAt ?? new Date().toISOString()) : null

  const { rows } = await pool.query<FullRow>(
    `UPDATE articles
     SET slug = $1,
         title_fr = $2,
         title_ar = $3,
         title_wo = $4,
         excerpt_fr = $5,
         excerpt_ar = $6,
         excerpt_wo = $7,
         content_fr = $8,
         content_ar = $9,
         content_wo = $10,
         category = $11,
         author = $12,
         cover_image = $13,
         status = $14,
         featured = $15,
         reading_minutes = $16,
         seo_title = $17,
         seo_description = $18,
         seo_keyword = $19,
         seo_og_image = $20,
         seo_image_alt = $21,
         seo_canonical_url = $22,
         published_at = $23,
         updated_at = NOW()
     WHERE id = $24
     RETURNING ${FULL_COLUMNS}`,
    [
      slug,
      input.titleFr,
      input.titleAr ?? null,
      input.titleWo ?? null,
      input.excerptFr,
      input.excerptAr ?? null,
      input.excerptWo ?? null,
      input.contentFr,
      input.contentAr ?? null,
      input.contentWo ?? null,
      input.category,
      input.author ?? 'Rédaction Espace Layène',
      input.coverImage ?? null,
      input.status,
      Boolean(input.featured),
      readingMinutes,
      input.seoTitle ?? null,
      input.seoDescription ?? null,
      input.seoKeyword ?? null,
      input.seoOgImage ?? null,
      input.seoImageAlt ?? null,
      input.seoCanonicalUrl ?? null,
      publishedAt,
      id,
    ],
  )
  return rows[0] ? mapFull(rows[0]) : null
}

export async function deleteArticle(id: number): Promise<{ slug: string } | null> {
  const pool = getDbPool()
  const { rows } = await pool.query<{ slug: string }>(
    'DELETE FROM articles WHERE id = $1 RETURNING slug',
    [id],
  )
  return rows[0] ?? null
}
