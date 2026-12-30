'use client'

import { useEffect, useMemo, useState } from 'react'
import Link from 'next/link'
import { useRouter, useSearchParams } from 'next/navigation'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import AlertCircle from 'reicon-react/icons/AlertCircle'
import ArrowLeft from 'reicon-react/icons/ArrowLeft'
import ArrowUpRight from 'reicon-react/icons/ArrowUpRight'
import Calendar from 'reicon-react/icons/Calendar'
import Check from 'reicon-react/icons/Check'
import Clock from 'reicon-react/icons/Clock'
import Edit3 from 'reicon-react/icons/Edit'
import Eye from 'reicon-react/icons/Eye'
import FileText from 'reicon-react/icons/FileText'
import Hash from 'reicon-react/icons/Hashtag'
import ImageIcon from 'reicon-react/icons/Image'
import Plus from 'reicon-react/icons/Plus'
import Save from 'reicon-react/icons/Save'
import Search from 'reicon-react/icons/Search'
import Send from 'reicon-react/icons/Send'
import Star from 'reicon-react/icons/Star'
import Trash2 from 'reicon-react/icons/Trash2'
import { useAdminShell } from '@/components/admin/admin-shell'
import { ADM_EASE, AdmStagger, AdmStaggerItem } from '@/components/admin/motion'
import {
  AdminBadge,
  AdminCard,
  AdminEmptyState,
  AdminKpiCard,
  AdminPageHeader,
} from '@/components/admin/ui'
import { EditorialProse } from '@/components/editorial-text'
import {
  ARTICLE_CATEGORIES,
  ARTICLE_CATEGORY_LABELS,
  ARTICLE_COVER_PRESETS,
  estimateReadingMinutes,
  formatArticleDate,
  slugifyArticleTitle,
  type ArticleCategory,
  type ArticleFull,
  type ArticleStatus,
  type ArticleSummary,
} from '@/lib/articles-types'

type EditorFormState = {
  id: number | null
  slug: string
  slugTouched: boolean
  titleFr: string
  titleAr: string
  titleWo: string
  excerptFr: string
  excerptAr: string
  excerptWo: string
  contentFr: string
  contentAr: string
  contentWo: string
  category: ArticleCategory
  author: string
  coverImage: string
  status: ArticleStatus
  featured: boolean
  seoTitle: string
  seoDescription: string
  seoKeyword: string
  seoOgImage: string
  seoImageAlt: string
  seoCanonicalUrl: string
}

function emptyForm(): EditorFormState {
  return {
    id: null,
    slug: '',
    slugTouched: false,
    titleFr: '',
    titleAr: '',
    titleWo: '',
    excerptFr: '',
    excerptAr: '',
    excerptWo: '',
    contentFr: '',
    contentAr: '',
    contentWo: '',
    category: 'actualite',
    author: 'Rédaction Espace Layène',
    coverImage: ARTICLE_COVER_PRESETS[0].path,
    status: 'draft',
    featured: false,
    seoTitle: '',
    seoDescription: '',
    seoKeyword: '',
    seoOgImage: '',
    seoImageAlt: '',
    seoCanonicalUrl: '',
  }
}

function fromArticle(article: ArticleFull): EditorFormState {
  return {
    id: article.id,
    slug: article.slug,
    slugTouched: true,
    titleFr: article.titleFr,
    titleAr: article.titleAr ?? '',
    titleWo: article.titleWo ?? '',
    excerptFr: article.excerptFr,
    excerptAr: article.excerptAr ?? '',
    excerptWo: article.excerptWo ?? '',
    contentFr: article.contentFr,
    contentAr: article.contentAr ?? '',
    contentWo: article.contentWo ?? '',
    category: article.category,
    author: article.author,
    coverImage: article.coverImage ?? '',
    status: article.status,
    featured: article.featured,
    seoTitle: article.seoTitle ?? '',
    seoDescription: article.seoDescription ?? '',
    seoKeyword: article.seoKeyword ?? '',
    seoOgImage: article.seoOgImage ?? '',
    seoImageAlt: article.seoImageAlt ?? '',
    seoCanonicalUrl: article.seoCanonicalUrl ?? '',
  }
}

export function AdminArticlesManager({
  initialArticles,
}: {
  initialArticles: ArticleSummary[]
}) {
  const router = useRouter()
  const searchParams = useSearchParams()
  const prefersReduced = useReducedMotion()
  const { onSessionExpired } = useAdminShell()

  const [articles, setArticles] = useState<ArticleSummary[]>(initialArticles)
  const [statusFilter, setStatusFilter] = useState<'all' | ArticleStatus>('all')
  const [searchQuery, setSearchQuery] = useState('')
  const [feedback, setFeedback] = useState<{ kind: 'ok' | 'err'; text: string } | null>(null)

  // Editor state
  const [mode, setMode] = useState<'list' | 'editor'>('list')
  const [editorTab, setEditorTab] = useState<'FR' | 'AR' | 'WO'>('FR')
  const [editorPreview, setEditorPreview] = useState(false)
  const [form, setForm] = useState<EditorFormState>(() => emptyForm())
  const [saving, setSaving] = useState(false)
  const [loadingArticleId, setLoadingArticleId] = useState<number | null>(null)
  const [confirmDeleteId, setConfirmDeleteId] = useState<number | null>(null)

  const stats = useMemo(
    () => ({
      total: articles.length,
      published: articles.filter((a) => a.status === 'published').length,
      drafts: articles.filter((a) => a.status === 'draft').length,
      featured: articles.filter((a) => a.featured).length,
    }),
    [articles],
  )

  const visibleArticles = useMemo(() => {
    const q = searchQuery.trim().toLowerCase()
    return articles.filter((item) => {
      if (statusFilter !== 'all' && item.status !== statusFilter) return false
      if (!q) return true
      return (
        String(item.id).includes(q) ||
        `#${item.id}`.includes(q) ||
        item.titleFr.toLowerCase().includes(q) ||
        item.excerptFr.toLowerCase().includes(q) ||
        item.author.toLowerCase().includes(q) ||
        item.slug.toLowerCase().includes(q)
      )
    })
  }, [articles, statusFilter, searchQuery])

  const refreshArticles = async () => {
    const res = await fetch('/api/admin/articles', { cache: 'no-store' })
    if (res.status === 401) {
      onSessionExpired()
      return
    }
    const json = (await res.json()) as { articles?: ArticleSummary[] }
    if (Array.isArray(json.articles)) {
      setArticles(json.articles)
    }
  }

  const handleStartCreate = () => {
    setForm(emptyForm())
    setEditorTab('FR')
    setEditorPreview(false)
    setFeedback(null)
    setMode('editor')
  }

  const handleStartEdit = async (id: number) => {
    setFeedback(null)
    setLoadingArticleId(id)
    try {
      const res = await fetch(`/api/admin/articles/${id}`, { cache: 'no-store' })
      if (res.status === 401) {
        onSessionExpired()
        return
      }
      if (!res.ok) {
        setFeedback({ kind: 'err', text: 'Impossible de charger cet article.' })
        return
      }
      const json = (await res.json()) as { article: ArticleFull }
      setForm(fromArticle(json.article))
      setEditorTab('FR')
      setEditorPreview(false)
      setMode('editor')
    } catch {
      setFeedback({ kind: 'err', text: 'Erreur réseau lors du chargement.' })
    } finally {
      setLoadingArticleId(null)
    }
  }

  // Handle deep-link queries (?new=1 or ?edit=<id>) from Dashboard shortcuts
  const queryNew = searchParams.get('new')
  const queryEdit = searchParams.get('edit')
  useEffect(() => {
    if (queryNew !== '1' && !queryEdit) return
    const timer = window.setTimeout(() => {
      if (queryNew === '1') {
        handleStartCreate()
        router.replace('/admin/articles', { scroll: false })
        return
      }
      if (queryEdit) {
        const parsed = Number.parseInt(queryEdit, 10)
        if (Number.isSafeInteger(parsed) && parsed > 0) {
          void handleStartEdit(parsed)
          router.replace('/admin/articles', { scroll: false })
        }
      }
    }, 0)
    return () => window.clearTimeout(timer)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [queryNew, queryEdit])

  const handleSubmitArticle = async (targetStatus: ArticleStatus) => {
    setFeedback(null)
    setSaving(true)
    try {
      const payload = {
        slug: form.slug || slugifyArticleTitle(form.titleFr),
        titleFr: form.titleFr,
        titleAr: form.titleAr || null,
        titleWo: form.titleWo || null,
        excerptFr: form.excerptFr,
        excerptAr: form.excerptAr || null,
        excerptWo: form.excerptWo || null,
        contentFr: form.contentFr,
        contentAr: form.contentAr || null,
        contentWo: form.contentWo || null,
        category: form.category,
        author: form.author,
        coverImage: form.coverImage || null,
        status: targetStatus,
        featured: form.featured,
        seoTitle: form.seoTitle || null,
        seoDescription: form.seoDescription || null,
        seoKeyword: form.seoKeyword || null,
        seoOgImage: form.seoOgImage || null,
        seoImageAlt: form.seoImageAlt || null,
        seoCanonicalUrl: form.seoCanonicalUrl || null,
      }

      const url = form.id ? `/api/admin/articles/${form.id}` : '/api/admin/articles'
      const method = form.id ? 'PATCH' : 'POST'
      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })
      if (res.status === 401) {
        onSessionExpired()
        return
      }
      const json = (await res.json()) as { article?: ArticleFull; error?: string }
      if (!res.ok || !json.article) {
        setFeedback({ kind: 'err', text: json.error || 'Échec de l’enregistrement.' })
        return
      }

      setForm(fromArticle(json.article))
      await refreshArticles()
      setFeedback({
        kind: 'ok',
        text:
          targetStatus === 'published'
            ? `Article #${json.article.id} publié (/actualite/${json.article.slug}).`
            : `Brouillon #${json.article.id} enregistré dans Neon Postgres.`,
      })
    } catch {
      setFeedback({ kind: 'err', text: 'Erreur réseau lors de l’enregistrement.' })
    } finally {
      setSaving(false)
    }
  }

  const handleDelete = async (id: number) => {
    setFeedback(null)
    try {
      const res = await fetch(`/api/admin/articles/${id}`, { method: 'DELETE' })
      if (res.status === 401) {
        onSessionExpired()
        return
      }
      if (!res.ok) {
        setFeedback({ kind: 'err', text: 'Impossible de supprimer cet article.' })
        return
      }
      setConfirmDeleteId(null)
      setArticles((prev) => prev.filter((item) => item.id !== id))
      setFeedback({ kind: 'ok', text: `Article #${id} supprimé.` })
    } catch {
      setFeedback({ kind: 'err', text: 'Erreur réseau lors de la suppression.' })
    }
  }

  const activeWordCount = useMemo(() => {
    const src =
      editorTab === 'AR'
        ? form.contentAr
        : editorTab === 'WO'
          ? form.contentWo
          : form.contentFr
    return src.trim().split(/\s+/).filter(Boolean).length
  }, [editorTab, form.contentFr, form.contentAr, form.contentWo])

  return (
    <div className="adm-stack">
      <AdminPageHeader
        title={mode === 'editor' ? (form.id ? `Modifier l’article #${form.id}` : 'Nouvel article') : 'Articles'}
        description={
          mode === 'editor'
            ? 'Rédaction éditoriale multilingue (FR / AR / WO), gestion du slug et publication directe.'
            : 'Gérez les publications, identifiants (#ID), slugs URL, brouillons et articles à la une.'
        }
        actions={
          <>
            <Link
              href="/actualite"
              target="_blank"
              rel="noopener noreferrer"
              className="adm-btn adm-btn--secondary"
            >
              <span>Voir /actualite</span>
              <ArrowUpRight size={14} aria-hidden="true" />
            </Link>

            {mode === 'list' ? (
              <button type="button" className="adm-btn adm-btn--primary" onClick={handleStartCreate}>
                <Plus size={15} aria-hidden="true" />
                <span>Nouvel article</span>
              </button>
            ) : (
              <button
                type="button"
                className="adm-btn adm-btn--secondary"
                onClick={() => {
                  setMode('list')
                  setFeedback(null)
                }}
              >
                <ArrowLeft size={15} aria-hidden="true" />
                <span>Retour à la liste</span>
              </button>
            )}
          </>
        }
      />

      {feedback ? (
        <div
          className={`adm-alert ${
            feedback.kind === 'ok' ? 'adm-alert--success' : 'adm-alert--danger'
          }`}
          role="status"
        >
          {feedback.kind === 'ok' ? (
            <Check size={16} aria-hidden="true" />
          ) : (
            <AlertCircle size={16} aria-hidden="true" />
          )}
          <span>{feedback.text}</span>
        </div>
      ) : null}

      <AnimatePresence mode="wait">
        {mode === 'list' ? (
          <motion.div
            key="articles-list"
            className="adm-stack"
            initial={prefersReduced ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReduced ? undefined : { opacity: 0, y: -6 }}
            transition={{ duration: 0.22, ease: ADM_EASE }}
          >
            <AdmStagger className="adm-kpi-grid" stagger={0.045}>
              <AdmStaggerItem>
                <AdminKpiCard
                  label="Total articles"
                  value={stats.total}
                  icon={<FileText size={17} />}
                  tone="navy"
                />
              </AdmStaggerItem>
              <AdmStaggerItem>
                <AdminKpiCard
                  label="Publiés"
                  value={stats.published}
                  icon={<Check size={17} />}
                  tone="success"
                />
              </AdmStaggerItem>
              <AdmStaggerItem>
                <AdminKpiCard
                  label="Brouillons"
                  value={stats.drafts}
                  icon={<Edit3 size={17} />}
                  tone="default"
                />
              </AdmStaggerItem>
              <AdmStaggerItem>
                <AdminKpiCard
                  label="À la une"
                  value={stats.featured}
                  icon={<Star size={17} />}
                  tone="gold"
                />
              </AdmStaggerItem>
            </AdmStagger>

          <AdminCard noPadding>
            <div className="adm-toolbar">
              <div className="adm-tabs" role="tablist" aria-label="Filtrer par statut">
                {(
                  [
                    ['all', 'Tous', stats.total],
                    ['published', 'Publiés', stats.published],
                    ['draft', 'Brouillons', stats.drafts],
                  ] as const
                ).map(([key, label, count]) => (
                  <button
                    key={key}
                    type="button"
                    role="tab"
                    aria-selected={statusFilter === key}
                    className={`adm-tab ${statusFilter === key ? 'is-active' : ''}`}
                    onClick={() => setStatusFilter(key)}
                  >
                    <span>{label}</span>
                    <span className="adm-tab-pill">{count}</span>
                  </button>
                ))}
              </div>

              <div className="adm-search-input">
                <Search size={15} aria-hidden="true" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Rechercher #ID, titre, slug, auteur…"
                  aria-label="Rechercher dans les articles"
                />
              </div>
            </div>

            {visibleArticles.length === 0 ? (
              <div className="adm-card-body">
                <AdminEmptyState
                  icon={<FileText size={20} />}
                  title="Aucun article dans cette vue"
                  description="Créez votre premier article ou modifiez les critères de recherche."
                  action={
                    <button
                      type="button"
                      className="adm-btn adm-btn--primary"
                      onClick={handleStartCreate}
                    >
                      <Plus size={15} aria-hidden="true" />
                      <span>Créer un article</span>
                    </button>
                  }
                />
              </div>
            ) : (
              <div className="adm-table-wrap">
                <table className="adm-table adm-articles-table">
                  <thead>
                    <tr>
                      <th>Code / ID</th>
                      <th>Article & Slug</th>
                      <th>Catégorie</th>
                      <th>Statut</th>
                      <th>Infos</th>
                      <th className="is-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {visibleArticles.map((article) => (
                      <tr key={article.id}>
                        <td>
                          <code className="adm-code-pill">#{article.id}</code>
                        </td>
                        <td>
                          <div className="adm-article-cell">
                            <div className="adm-article-thumb">
                              {/* eslint-disable-next-line @next/next/no-img-element */}
                              <img
                                src={article.coverImage || '/images/bg-event-appel.jpg'}
                                alt=""
                              />
                            </div>
                            <div className="adm-table-primary">
                              <span className="adm-table-title">
                                {article.titleFr}
                                {article.featured ? (
                                  <Star
                                    size={12}
                                    className="adm-star-inline"
                                    aria-label="À la une"
                                  />
                                ) : null}
                              </span>
                              <span className="adm-table-sub">/actualite/{article.slug}</span>
                            </div>
                          </div>
                        </td>
                        <td>
                          <AdminBadge tone="neutral">
                            {ARTICLE_CATEGORY_LABELS[article.category].FR}
                          </AdminBadge>
                        </td>
                        <td>
                          <AdminBadge tone={article.status === 'published' ? 'success' : 'warning'}>
                            {article.status === 'published' ? 'Publié' : 'Brouillon'}
                          </AdminBadge>
                        </td>
                        <td>
                          <div className="adm-table-meta-col">
                            <span>{article.author}</span>
                            <span className="adm-table-sub">
                              <Clock size={11} aria-hidden="true" /> {article.readingMinutes} min
                              {article.publishedAt ? (
                                <>
                                  {' · '}
                                  <Calendar size={11} aria-hidden="true" />{' '}
                                  {formatArticleDate(article.publishedAt, 'FR')}
                                </>
                              ) : null}
                            </span>
                          </div>
                        </td>
                        <td className="is-right">
                          <div className="adm-row-actions">
                            {article.status === 'published' ? (
                              <Link
                                href={`/actualite/${article.slug}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="adm-icon-action"
                                title="Voir l’article publié"
                                aria-label="Voir l’article publié"
                              >
                                <Eye size={15} />
                              </Link>
                            ) : null}

                            <button
                              type="button"
                              className="adm-btn adm-btn--secondary adm-btn--sm"
                              onClick={() => void handleStartEdit(article.id)}
                              disabled={loadingArticleId === article.id}
                            >
                              <Edit3 size={13} aria-hidden="true" />
                              <span>
                                {loadingArticleId === article.id ? 'Chargement…' : 'Modifier'}
                              </span>
                            </button>

                            {confirmDeleteId === article.id ? (
                              <div className="adm-confirm-inline">
                                <button
                                  type="button"
                                  className="adm-btn adm-btn--danger adm-btn--sm"
                                  onClick={() => void handleDelete(article.id)}
                                >
                                  Confirmer
                                </button>
                                <button
                                  type="button"
                                  className="adm-btn adm-btn--secondary adm-btn--sm"
                                  onClick={() => setConfirmDeleteId(null)}
                                >
                                  Annuler
                                </button>
                              </div>
                            ) : (
                              <button
                                type="button"
                                className="adm-icon-action is-danger"
                                onClick={() => setConfirmDeleteId(article.id)}
                                title="Supprimer l’article"
                                aria-label="Supprimer l’article"
                              >
                                <Trash2 size={15} />
                              </button>
                            )}
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </AdminCard>
          </motion.div>
        ) : (
          /* ==================== MULTILINGUAL ARTICLE EDITOR ==================== */
          <motion.div
            key="articles-editor"
            className="adm-editor-grid"
            initial={prefersReduced ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReduced ? undefined : { opacity: 0, y: -6 }}
            transition={{ duration: 0.24, ease: ADM_EASE }}
          >
          <AdminCard>
            <div className="adm-editor-bar">
              <div className="adm-segmented" role="tablist" aria-label="Langue d’édition">
                {(['FR', 'AR', 'WO'] as const).map((langKey) => (
                  <button
                    key={langKey}
                    type="button"
                    role="tab"
                    aria-selected={editorTab === langKey}
                    className={editorTab === langKey ? 'is-active' : ''}
                    onClick={() => setEditorTab(langKey)}
                  >
                    {langKey === 'FR' ? 'Français *' : langKey === 'AR' ? 'العربية' : 'Wolof'}
                  </button>
                ))}
              </div>

              <div className="adm-segmented" role="tablist" aria-label="Mode d’affichage">
                <button
                  type="button"
                  className={!editorPreview ? 'is-active' : ''}
                  onClick={() => setEditorPreview(false)}
                >
                  Éditer
                </button>
                <button
                  type="button"
                  className={editorPreview ? 'is-active' : ''}
                  onClick={() => setEditorPreview(true)}
                >
                  Aperçu
                </button>
              </div>
            </div>

            {editorPreview ? (
              <div className="adm-editor-preview">
                <h2>
                  {(editorTab === 'AR'
                    ? form.titleAr
                    : editorTab === 'WO'
                      ? form.titleWo
                      : form.titleFr) || 'Titre de l’article'}
                </h2>
                <EditorialProse
                  preamble={
                    (editorTab === 'AR'
                      ? form.excerptAr
                      : editorTab === 'WO'
                        ? form.excerptWo
                        : form.excerptFr) || undefined
                  }
                  text={
                    (editorTab === 'AR'
                      ? form.contentAr
                      : editorTab === 'WO'
                        ? form.contentWo
                        : form.contentFr) || 'Commencez à rédiger votre article…'
                  }
                  fontSize="md"
                  fontFamily="serif"
                />
              </div>
            ) : (
              <div className="adm-form-stack" dir={editorTab === 'AR' ? 'rtl' : 'ltr'}>
                {editorTab === 'FR' ? (
                  <>
                    <div className="adm-field">
                      <label htmlFor="adm-title-fr">Titre de l’article (FR) *</label>
                      <input
                        id="adm-title-fr"
                        type="text"
                        value={form.titleFr}
                        onChange={(e) => {
                          const val = e.target.value
                          setForm((prev) => ({
                            ...prev,
                            titleFr: val,
                            slug: prev.slugTouched ? prev.slug : slugifyArticleTitle(val),
                          }))
                        }}
                        placeholder="Ex. : Préparatifs du 148e Appel de Seydinâ Limâmou Lâhi (PSL)"
                        required
                      />
                    </div>

                    <div className="adm-field">
                      <label htmlFor="adm-excerpt-fr">Chapeau / Résumé (FR) *</label>
                      <textarea
                        id="adm-excerpt-fr"
                        rows={3}
                        value={form.excerptFr}
                        onChange={(e) =>
                          setForm((prev) => ({ ...prev, excerptFr: e.target.value }))
                        }
                        placeholder="Résumé éditorial de 2 à 3 phrases affiché sur la liste et en tête d’article…"
                        required
                      />
                    </div>

                    <div className="adm-field">
                      <div className="adm-field-label-row">
                        <label htmlFor="adm-content-fr">Corps de l’article (FR) *</label>
                        <span className="adm-field-counter">
                          {activeWordCount} mots · ~{estimateReadingMinutes(form.contentFr)} min
                        </span>
                      </div>
                      <textarea
                        id="adm-content-fr"
                        rows={15}
                        value={form.contentFr}
                        onChange={(e) =>
                          setForm((prev) => ({ ...prev, contentFr: e.target.value }))
                        }
                        placeholder="Séparez vos paragraphes par une ligne vide. Les lignes courtes sans ponctuation finale deviennent automatiquement des intertitres."
                        required
                      />
                    </div>
                  </>
                ) : editorTab === 'AR' ? (
                  <>
                    <div className="adm-field">
                      <label htmlFor="adm-title-ar">عنوان المقال (العربية — اختياري)</label>
                      <input
                        id="adm-title-ar"
                        type="text"
                        value={form.titleAr}
                        onChange={(e) => setForm((prev) => ({ ...prev, titleAr: e.target.value }))}
                        placeholder="العنوان باللغة العربية…"
                      />
                    </div>
                    <div className="adm-field">
                      <label htmlFor="adm-excerpt-ar">ملخص المقال (اختياري)</label>
                      <textarea
                        id="adm-excerpt-ar"
                        rows={3}
                        value={form.excerptAr}
                        onChange={(e) =>
                          setForm((prev) => ({ ...prev, excerptAr: e.target.value }))
                        }
                      />
                    </div>
                    <div className="adm-field">
                      <label htmlFor="adm-content-ar">نص المقال (اختياري)</label>
                      <textarea
                        id="adm-content-ar"
                        rows={15}
                        value={form.contentAr}
                        onChange={(e) =>
                          setForm((prev) => ({ ...prev, contentAr: e.target.value }))
                        }
                      />
                    </div>
                  </>
                ) : (
                  <>
                    <div className="adm-field">
                      <label htmlFor="adm-title-wo">Turu jukki bi (Wolof — optionnel)</label>
                      <input
                        id="adm-title-wo"
                        type="text"
                        value={form.titleWo}
                        onChange={(e) => setForm((prev) => ({ ...prev, titleWo: e.target.value }))}
                        placeholder="Tur ci wolof…"
                      />
                    </div>
                    <div className="adm-field">
                      <label htmlFor="adm-excerpt-wo">Tëgg bu gàtt (optionnel)</label>
                      <textarea
                        id="adm-excerpt-wo"
                        rows={3}
                        value={form.excerptWo}
                        onChange={(e) =>
                          setForm((prev) => ({ ...prev, excerptWo: e.target.value }))
                        }
                      />
                    </div>
                    <div className="adm-field">
                      <label htmlFor="adm-content-wo">Mbindu jukki bi (optionnel)</label>
                      <textarea
                        id="adm-content-wo"
                        rows={15}
                        value={form.contentWo}
                        onChange={(e) =>
                          setForm((prev) => ({ ...prev, contentWo: e.target.value }))
                        }
                      />
                    </div>
                  </>
                )}
              </div>
            )}
          </AdminCard>

          <aside className="adm-stack">
            <AdminCard title="Publication">
              <div className="adm-publish-stack">
                {form.id ? (
                  <div className="adm-id-meta-row">
                    <span>
                      <Hash size={13} aria-hidden="true" />
                      Identifiant
                    </span>
                    <code className="adm-code-pill">#{form.id}</code>
                  </div>
                ) : null}

                <button
                  type="button"
                  className="adm-btn adm-btn--primary adm-btn--full"
                  disabled={saving}
                  onClick={() => void handleSubmitArticle('published')}
                >
                  <Send size={14} aria-hidden="true" />
                  <span>{saving ? 'Enregistrement…' : 'Publier l’article'}</span>
                </button>

                <button
                  type="button"
                  className="adm-btn adm-btn--secondary adm-btn--full"
                  disabled={saving}
                  onClick={() => void handleSubmitArticle('draft')}
                >
                  <Save size={14} aria-hidden="true" />
                  <span>Enregistrer en brouillon</span>
                </button>

                <label className="adm-checkbox-row">
                  <input
                    type="checkbox"
                    checked={form.featured}
                    onChange={(e) => setForm((prev) => ({ ...prev, featured: e.target.checked }))}
                  />
                  <span>Mettre l’article « À la une »</span>
                </label>
              </div>
            </AdminCard>

            <AdminCard title="Métadonnées & Identifiant">
              <div className="adm-form-stack">
                <div className="adm-field">
                  <label htmlFor="adm-article-category">Catégorie</label>
                  <select
                    id="adm-article-category"
                    value={form.category}
                    onChange={(e) =>
                      setForm((prev) => ({
                        ...prev,
                        category: e.target.value as ArticleCategory,
                      }))
                    }
                  >
                    {ARTICLE_CATEGORIES.map((cat) => (
                      <option key={cat} value={cat}>
                        {ARTICLE_CATEGORY_LABELS[cat].FR}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="adm-field">
                  <label htmlFor="adm-article-author">Auteur / Signature</label>
                  <input
                    id="adm-article-author"
                    type="text"
                    value={form.author}
                    onChange={(e) => setForm((prev) => ({ ...prev, author: e.target.value }))}
                  />
                </div>

                <div className="adm-field">
                  <label htmlFor="adm-article-slug">Slug URL (/actualite/…)</label>
                  <input
                    id="adm-article-slug"
                    type="text"
                    value={form.slug}
                    onChange={(e) =>
                      setForm((prev) => ({
                        ...prev,
                        slug: slugifyArticleTitle(e.target.value),
                        slugTouched: true,
                      }))
                    }
                    placeholder="genere-automatiquement"
                  />
                </div>
              </div>
            </AdminCard>

            <AdminCard
              title="Image de couverture"
              action={<ImageIcon size={15} className="adm-muted-icon" aria-hidden="true" />}
            >
              <div className="adm-form-stack">
                {form.coverImage ? (
                  <div className="adm-cover-box">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={form.coverImage} alt="Aperçu de la couverture" />
                  </div>
                ) : null}

                <div className="adm-field">
                  <label htmlFor="adm-article-cover">Chemin local ou URL https://</label>
                  <input
                    id="adm-article-cover"
                    type="text"
                    value={form.coverImage}
                    onChange={(e) => setForm((prev) => ({ ...prev, coverImage: e.target.value }))}
                    placeholder="/images/bg-event-appel.jpg"
                  />
                </div>

                <div className="adm-cover-presets">
                  {ARTICLE_COVER_PRESETS.map((preset) => (
                    <button
                      key={preset.path}
                      type="button"
                      className={`adm-cover-preset ${
                        form.coverImage === preset.path ? 'is-active' : ''
                      }`}
                      onClick={() => setForm((prev) => ({ ...prev, coverImage: preset.path }))}
                      title={preset.label}
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={preset.path} alt={preset.label} />
                    </button>
                  ))}
                </div>
              </div>
            </AdminCard>

            <AdminCard title="SEO & Aperçu Google (optionnel)">
              <div className="adm-form-stack">
                <div className="adm-field">
                  <div className="adm-field-label-row">
                    <label htmlFor="adm-article-seo-title">SEO Title</label>
                    <span className="adm-field-counter">
                      {(form.seoTitle || form.titleFr).length} / 65
                    </span>
                  </div>
                  <input
                    id="adm-article-seo-title"
                    type="text"
                    value={form.seoTitle}
                    onChange={(e) => setForm((prev) => ({ ...prev, seoTitle: e.target.value }))}
                    placeholder={form.titleFr || 'Reprend le titre français par défaut'}
                  />
                </div>

                <div className="adm-field">
                  <div className="adm-field-label-row">
                    <label htmlFor="adm-article-seo-desc">Meta Description</label>
                    <span className="adm-field-counter">
                      {(form.seoDescription || form.excerptFr).length} / 160
                    </span>
                  </div>
                  <textarea
                    id="adm-article-seo-desc"
                    rows={3}
                    value={form.seoDescription}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, seoDescription: e.target.value }))
                    }
                    placeholder={form.excerptFr || 'Reprend le chapeau par défaut'}
                  />
                </div>

                <div className="adm-field">
                  <label htmlFor="adm-article-seo-kw">Mot-clé principal</label>
                  <input
                    id="adm-article-seo-kw"
                    type="text"
                    value={form.seoKeyword}
                    onChange={(e) => setForm((prev) => ({ ...prev, seoKeyword: e.target.value }))}
                    placeholder="Ex. appel layène 2027"
                  />
                </div>

                <div className="adm-field">
                  <label htmlFor="adm-article-seo-alt">Texte ALT image</label>
                  <input
                    id="adm-article-seo-alt"
                    type="text"
                    value={form.seoImageAlt}
                    onChange={(e) => setForm((prev) => ({ ...prev, seoImageAlt: e.target.value }))}
                    placeholder={form.titleFr || 'Description de l’image de couverture'}
                  />
                </div>

                <div className="adm-field">
                  <label htmlFor="adm-article-seo-og">Image Open Graph (optionnel)</label>
                  <input
                    id="adm-article-seo-og"
                    type="text"
                    value={form.seoOgImage}
                    onChange={(e) => setForm((prev) => ({ ...prev, seoOgImage: e.target.value }))}
                    placeholder={form.coverImage || '/images/bg-event-appel.jpg'}
                  />
                </div>

                <div className="adm-field">
                  <label htmlFor="adm-article-seo-canon">URL canonique (optionnel)</label>
                  <input
                    id="adm-article-seo-canon"
                    type="url"
                    value={form.seoCanonicalUrl}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, seoCanonicalUrl: e.target.value }))
                    }
                    placeholder="https://espacelayene.com/actualite/..."
                  />
                </div>

                <div className="adm-seo-serp" aria-label="Aperçu Google">
                  <span className="adm-seo-serp-kicker">Aperçu Google</span>
                  <p className="adm-seo-serp-url">
                    https://espacelayene.com/actualite/{form.slug || 'nouvel-article'}
                  </p>
                  <h4 className="adm-seo-serp-title">
                    {form.seoTitle || form.titleFr || 'Titre de l’article — Espace Layène'}
                  </h4>
                  <p className="adm-seo-serp-desc">
                    {form.seoDescription ||
                      form.excerptFr ||
                      'Le chapeau sera affiché comme extrait dans les résultats de recherche.'}
                  </p>
                </div>
              </div>
            </AdminCard>
          </aside>
        </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
