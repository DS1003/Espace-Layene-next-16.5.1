'use client'

import { useMemo, useState } from 'react'
import Link from 'next/link'
import AlertCircle from 'reicon-react/icons/AlertCircle'
import AlertTriangle from 'reicon-react/icons/AlertTriangle'
import ArrowUpRight from 'reicon-react/icons/ArrowUpRight'
import Check from 'reicon-react/icons/Check'
import CheckCircle2 from 'reicon-react/icons/CheckCircle'
import ExternalLink from 'reicon-react/icons/SquareArrowRightUp'
import Globe from 'reicon-react/icons/Globe'
import RotateCcw from 'reicon-react/icons/RotateLeft'
import Save from 'reicon-react/icons/Save'
import Search from 'reicon-react/icons/Search'
import ShieldCheck from 'reicon-react/icons/ShieldCheck'
import { useAdminShell } from '@/components/admin/admin-shell'
import {
  AdminBadge,
  AdminCard,
  AdminKpiCard,
  AdminPageHeader,
} from '@/components/admin/ui'
import type { ArticleSummary } from '@/lib/articles-types'
import {
  buildDuplicateSets,
  evaluateSeoItemIssues,
  SEO_ROUTE_GROUP_LABELS,
  type SeoIssue,
  type SeoPageOverride,
  type SeoRouteCatalogEntry,
  type SeoRouteGroup,
  type SeoSettings,
} from '@/lib/seo/types'

type PageFormState = {
  path: string
  seoTitle: string
  seoDescription: string
  focusKeyword: string
  ogImage: string
  imageAlt: string
  canonicalUrl: string
  robotsIndex: boolean
}

function SerpPreview({
  siteUrl,
  path,
  title,
  description,
}: {
  siteUrl: string
  path: string
  title: string
  description: string
}) {
  const cleanSite = siteUrl.replace(/\/+$/, '')
  const breadcrumb = path === '/' ? cleanSite : `${cleanSite}${path}`
  return (
    <div className="adm-seo-serp" aria-label="Aperçu Google">
      <span className="adm-seo-serp-kicker">Aperçu indicatif du résultat Google</span>
      <p className="adm-seo-serp-url">{breadcrumb}</p>
      <h4 className="adm-seo-serp-title">{title || 'Titre manquant'}</h4>
      <p className="adm-seo-serp-desc">
        {description || 'Ajoutez une meta description claire et fidèle au contenu de la page.'}
      </p>
    </div>
  )
}

function IssueBadges({ issues }: { issues: SeoIssue[] }) {
  if (issues.length === 0) {
    return (
      <span className="adm-seo-ok-pill">
        <CheckCircle2 size={12} aria-hidden="true" />
        <span>Conforme</span>
      </span>
    )
  }
  return (
    <div className="adm-seo-issues">
      {issues.map((issue) => (
        <span
          key={issue.code}
          className={`adm-seo-issue is-${issue.severity}`}
          title={issue.label}
        >
          {issue.severity === 'error' ? (
            <AlertCircle size={11} aria-hidden="true" />
          ) : (
            <AlertTriangle size={11} aria-hidden="true" />
          )}
          <span>{issue.label}</span>
        </span>
      ))}
    </div>
  )
}

export function AdminSeoManager({
  initialSettings,
  initialOverrides,
  catalog,
  articles,
  dbReady,
}: {
  initialSettings: SeoSettings
  initialOverrides: SeoPageOverride[]
  catalog: SeoRouteCatalogEntry[]
  articles: ArticleSummary[]
  dbReady: boolean
}) {
  const { onSessionExpired } = useAdminShell()
  const [tab, setTab] = useState<'global' | 'pages' | 'articles'>('global')
  const [settings, setSettings] = useState<SeoSettings>(initialSettings)
  const [overrides, setOverrides] = useState<SeoPageOverride[]>(initialOverrides)
  const [savingGlobal, setSavingGlobal] = useState(false)
  const [savingPage, setSavingPage] = useState(false)
  const [feedback, setFeedback] = useState<{ kind: 'ok' | 'err'; text: string } | null>(null)

  // Pages tab state
  const [groupFilter, setGroupFilter] = useState<'all' | 'issues' | SeoRouteGroup>('all')
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedPath, setSelectedPath] = useState<string | null>(null)
  const [pageForm, setPageForm] = useState<PageFormState | null>(null)

  const overrideMap = useMemo(
    () => new Map(overrides.map((o) => [o.path, o])),
    [overrides],
  )

  const evaluatedPages = useMemo(() => {
    const resolved = catalog.map((entry) => {
      const ov = overrideMap.get(entry.path)
      return {
        entry,
        override: ov ?? null,
        title: ov?.seoTitle?.trim() || entry.defaultTitle,
        description: ov?.seoDescription?.trim() || entry.defaultDescription,
        imageUrl: ov?.ogImage?.trim() || entry.defaultImage,
        imageAlt: ov?.imageAlt?.trim() || entry.defaultImageAlt,
        canonicalUrl: ov?.canonicalUrl?.trim() || null,
        robotsIndex: ov ? ov.robotsIndex : true,
      }
    })
    const { duplicateTitles, duplicateDescriptions } = buildDuplicateSets(resolved)
    return resolved.map((item) => ({
      ...item,
      issues: evaluateSeoItemIssues({
        title: item.title,
        description: item.description,
        imageUrl: item.imageUrl,
        imageAlt: item.imageAlt,
        canonicalUrl: item.canonicalUrl,
        robotsIndex: item.robotsIndex,
        duplicateTitle: duplicateTitles.has(item.title.trim().toLowerCase()),
        duplicateDescription: duplicateDescriptions.has(item.description.trim().toLowerCase()),
      }),
    }))
  }, [catalog, overrideMap])

  const evaluatedArticles = useMemo(() => {
    const resolved = articles.map((article) => ({
      article,
      title: article.seoTitle?.trim() || `${article.titleFr} — Espace Layène`,
      description: article.seoDescription?.trim() || article.excerptFr,
      imageUrl: article.seoOgImage?.trim() || article.coverImage,
      imageAlt: article.seoImageAlt?.trim() || article.titleFr,
      canonicalUrl: article.seoCanonicalUrl?.trim() || null,
    }))
    const { duplicateTitles, duplicateDescriptions } = buildDuplicateSets(resolved)
    return resolved.map((item) => ({
      ...item,
      issues: evaluateSeoItemIssues({
        title: item.title,
        description: item.description,
        imageUrl: item.imageUrl,
        imageAlt: item.imageAlt,
        canonicalUrl: item.canonicalUrl,
        robotsIndex: item.article.status === 'published',
        duplicateTitle: duplicateTitles.has(item.title.trim().toLowerCase()),
        duplicateDescription: duplicateDescriptions.has(item.description.trim().toLowerCase()),
      }),
    }))
  }, [articles])

  const stats = useMemo(() => {
    const pageIssues = evaluatedPages.filter((p) => p.issues.some((i) => i.severity !== 'info')).length
    const articleIssues = evaluatedArticles.filter(
      (a) => a.article.status === 'published' && a.issues.some((i) => i.severity !== 'info'),
    ).length
    const noindexPages = evaluatedPages.filter((p) => !p.robotsIndex).length
    return {
      totalPages: catalog.length,
      pageIssues,
      articleIssues,
      overridesCount: overrides.length,
      noindexPages,
    }
  }, [catalog.length, evaluatedArticles, evaluatedPages, overrides.length])

  const visiblePages = useMemo(() => {
    const q = searchQuery.trim().toLowerCase()
    return evaluatedPages.filter((item) => {
      if (groupFilter === 'issues' && !item.issues.some((i) => i.severity !== 'info')) return false
      if (
        groupFilter !== 'all' &&
        groupFilter !== 'issues' &&
        item.entry.group !== groupFilter
      ) {
        return false
      }
      if (!q) return true
      return (
        item.entry.path.toLowerCase().includes(q) ||
        item.entry.label.toLowerCase().includes(q) ||
        item.title.toLowerCase().includes(q)
      )
    })
  }, [evaluatedPages, groupFilter, searchQuery])

  const activeCatalogEntry = useMemo(
    () => (selectedPath ? catalog.find((c) => c.path === selectedPath) ?? null : null),
    [catalog, selectedPath],
  )

  const openPageEditor = (entry: SeoRouteCatalogEntry) => {
    const ov = overrideMap.get(entry.path)
    setSelectedPath(entry.path)
    setPageForm({
      path: entry.path,
      seoTitle: ov?.seoTitle ?? '',
      seoDescription: ov?.seoDescription ?? '',
      focusKeyword: ov?.focusKeyword ?? '',
      ogImage: ov?.ogImage ?? '',
      imageAlt: ov?.imageAlt ?? '',
      canonicalUrl: ov?.canonicalUrl ?? '',
      robotsIndex: ov ? ov.robotsIndex : true,
    })
    setFeedback(null)
  }

  const handleSaveGlobal = async (e: React.FormEvent) => {
    e.preventDefault()
    setFeedback(null)
    setSavingGlobal(true)
    try {
      const res = await fetch('/api/admin/seo', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(settings),
      })
      if (res.status === 401) {
        onSessionExpired()
        return
      }
      const json = (await res.json()) as { settings?: SeoSettings; error?: string }
      if (!res.ok || !json.settings) {
        setFeedback({ kind: 'err', text: json.error || 'Échec de l’enregistrement.' })
        return
      }
      setSettings(json.settings)
      setFeedback({
        kind: 'ok',
        text: 'Paramètres SEO globaux enregistrés et cache mis à jour.',
      })
    } catch {
      setFeedback({ kind: 'err', text: 'Erreur réseau lors de l’enregistrement.' })
    } finally {
      setSavingGlobal(false)
    }
  }

  const handleSavePage = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!pageForm) return
    setFeedback(null)
    setSavingPage(true)
    try {
      const res = await fetch('/api/admin/seo/pages', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(pageForm),
      })
      if (res.status === 401) {
        onSessionExpired()
        return
      }
      const json = (await res.json()) as { override?: SeoPageOverride; error?: string }
      if (!res.ok || !json.override) {
        setFeedback({ kind: 'err', text: json.error || 'Échec de l’enregistrement.' })
        return
      }
      setOverrides((prev) => {
        const next = prev.filter((o) => o.path !== json.override!.path)
        return [...next, json.override!].sort((a, b) => a.path.localeCompare(b.path))
      })
      setFeedback({
        kind: 'ok',
        text: `SEO de la page ${json.override.path} enregistré.`,
      })
    } catch {
      setFeedback({ kind: 'err', text: 'Erreur réseau.' })
    } finally {
      setSavingPage(false)
    }
  }

  const handleResetPage = async () => {
    if (!pageForm) return
    setFeedback(null)
    setSavingPage(true)
    try {
      const res = await fetch('/api/admin/seo/pages', {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ path: pageForm.path }),
      })
      if (res.status === 401) {
        onSessionExpired()
        return
      }
      if (!res.ok) {
        setFeedback({ kind: 'err', text: 'Impossible de réinitialiser cette page.' })
        return
      }
      setOverrides((prev) => prev.filter((o) => o.path !== pageForm.path))
      setPageForm({
        ...pageForm,
        seoTitle: '',
        seoDescription: '',
        focusKeyword: '',
        ogImage: '',
        imageAlt: '',
        canonicalUrl: '',
        robotsIndex: true,
      })
      setFeedback({ kind: 'ok', text: `Valeurs par défaut restaurées pour ${pageForm.path}.` })
    } catch {
      setFeedback({ kind: 'err', text: 'Erreur réseau.' })
    } finally {
      setSavingPage(false)
    }
  }

  const cleanSiteUrl = settings.siteUrl.replace(/\/+$/, '')

  return (
    <div className="adm-page">
      <AdminPageHeader
        title="SEO & Référencement"
        description="Paramètres globaux, métadonnées par page, diagnostics réels (sans score arbitraire) et outils de suivi Search Console / Bing / GA4."
        actions={
          <div className="adm-seo-header-links">
            <a
              href="/sitemap.xml"
              target="_blank"
              rel="noreferrer"
              className="adm-btn adm-btn--secondary"
            >
              <span>sitemap.xml</span>
              <ExternalLink size={13} aria-hidden="true" />
            </a>
            <a
              href="/robots.txt"
              target="_blank"
              rel="noreferrer"
              className="adm-btn adm-btn--secondary"
            >
              <span>robots.txt</span>
              <ExternalLink size={13} aria-hidden="true" />
            </a>
          </div>
        }
      />

      {!dbReady ? (
        <div className="adm-alert adm-alert--warning" role="alert">
          <AlertTriangle size={16} aria-hidden="true" />
          <span>
            La table SEO n’est pas encore accessible. Exécutez{' '}
            <code>corepack pnpm run db:migrate</code> pour activer la persistance.
          </span>
        </div>
      ) : null}

      {feedback ? (
        <div
          className={`adm-alert ${feedback.kind === 'ok' ? 'adm-alert--success' : 'adm-alert--danger'}`}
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

      <div className="adm-kpi-grid adm-team-kpis">
        <AdminKpiCard
          label="Pages publiques"
          value={stats.totalPages}
          sublabel={`${stats.overridesCount} surcharge(s) personnalisée(s)`}
          icon={<Globe size={17} aria-hidden="true" />}
          tone="navy"
        />
        <AdminKpiCard
          label="Alertes pages"
          value={stats.pageIssues}
          sublabel="Longueur, doublons, ALT et URLs"
          icon={<AlertTriangle size={17} aria-hidden="true" />}
          tone={stats.pageIssues > 0 ? 'gold' : 'success'}
        />
        <AdminKpiCard
          label="Alertes articles"
          value={stats.articleIssues}
          sublabel={`${articles.filter((a) => a.status === 'published').length} article(s) publié(s)`}
          icon={<Search size={17} aria-hidden="true" />}
          tone={stats.articleIssues > 0 ? 'gold' : 'success'}
        />
        <AdminKpiCard
          label="Indexation globale"
          value={settings.robotsIndexEnabled ? 'Active' : 'Bloquée'}
          sublabel={`${stats.noindexPages} page(s) en noindex`}
          icon={<ShieldCheck size={17} aria-hidden="true" />}
          tone={settings.robotsIndexEnabled ? 'success' : 'warning'}
        />
      </div>

      <div className="adm-tabs adm-seo-tabs" role="tablist" aria-label="Sections SEO">
        <button
          type="button"
          role="tab"
          aria-selected={tab === 'global'}
          className={`adm-tab ${tab === 'global' ? 'is-active' : ''}`}
          onClick={() => setTab('global')}
        >
          SEO global & outils
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={tab === 'pages'}
          className={`adm-tab ${tab === 'pages' ? 'is-active' : ''}`}
          onClick={() => setTab('pages')}
        >
          Pages éditoriales
          <span className="adm-tab-pill">{stats.totalPages}</span>
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={tab === 'articles'}
          className={`adm-tab ${tab === 'articles' ? 'is-active' : ''}`}
          onClick={() => setTab('articles')}
        >
          Articles
          <span className="adm-tab-pill">{articles.length}</span>
        </button>
      </div>

      {tab === 'global' ? (
        <form className="adm-seo-global-grid" onSubmit={handleSaveGlobal}>
          <AdminCard title="Identité & métadonnées par défaut">
            <div className="adm-form-stack">
              <div className="adm-team-form-grid">
                <div className="adm-field">
                  <label htmlFor="seo-site-name">Nom du site</label>
                  <input
                    id="seo-site-name"
                    type="text"
                    required
                    value={settings.siteName}
                    onChange={(e) => setSettings((p) => ({ ...p, siteName: e.target.value }))}
                  />
                </div>
                <div className="adm-field">
                  <label htmlFor="seo-site-url">URL principale (https://)</label>
                  <input
                    id="seo-site-url"
                    type="url"
                    required
                    value={settings.siteUrl}
                    onChange={(e) => setSettings((p) => ({ ...p, siteUrl: e.target.value }))}
                    placeholder="https://espacelayene.com"
                  />
                </div>
              </div>

              <div className="adm-field">
                <label htmlFor="seo-site-tagline">Slogan / sous-titre par défaut</label>
                <input
                  id="seo-site-tagline"
                  type="text"
                  required
                  value={settings.siteTagline}
                  onChange={(e) => setSettings((p) => ({ ...p, siteTagline: e.target.value }))}
                />
              </div>

              <div className="adm-field">
                <div className="adm-field-label-row">
                  <label htmlFor="seo-default-desc">Description générale par défaut</label>
                  <span className="adm-field-counter">
                    {settings.defaultDescription.length} / 160 rec.
                  </span>
                </div>
                <textarea
                  id="seo-default-desc"
                  rows={3}
                  required
                  value={settings.defaultDescription}
                  onChange={(e) =>
                    setSettings((p) => ({ ...p, defaultDescription: e.target.value }))
                  }
                />
              </div>

              <div className="adm-team-form-grid">
                <div className="adm-field">
                  <label htmlFor="seo-og-img">Image de partage Open Graph par défaut</label>
                  <input
                    id="seo-og-img"
                    type="text"
                    value={settings.defaultOgImage}
                    onChange={(e) =>
                      setSettings((p) => ({ ...p, defaultOgImage: e.target.value }))
                    }
                  />
                </div>
                <div className="adm-field">
                  <label htmlFor="seo-twitter">Compte X / Twitter (optionnel)</label>
                  <input
                    id="seo-twitter"
                    type="text"
                    value={settings.twitterHandle ?? ''}
                    onChange={(e) =>
                      setSettings((p) => ({ ...p, twitterHandle: e.target.value || null }))
                    }
                    placeholder="@espacelayene"
                  />
                </div>
              </div>

              <div className="adm-field">
                <label htmlFor="seo-og-alt">Texte ALT de l’image de partage</label>
                <input
                  id="seo-og-alt"
                  type="text"
                  required
                  value={settings.defaultOgImageAlt}
                  onChange={(e) =>
                    setSettings((p) => ({ ...p, defaultOgImageAlt: e.target.value }))
                  }
                />
              </div>

              <label className="adm-team-check">
                <input
                  type="checkbox"
                  checked={settings.robotsIndexEnabled}
                  onChange={(e) =>
                    setSettings((p) => ({ ...p, robotsIndexEnabled: e.target.checked }))
                  }
                />
                <span>
                  <strong>Autoriser l’indexation du site par les moteurs de recherche</strong>
                  <small>
                    Décochez uniquement en environnement de préproduction. En production, laisser
                    activé.
                  </small>
                </span>
              </label>

              <div className="adm-team-form-footer">
                <button type="submit" className="adm-btn adm-btn--primary" disabled={savingGlobal}>
                  <Save size={14} aria-hidden="true" />
                  <span>{savingGlobal ? 'Enregistrement…' : 'Enregistrer les paramètres'}</span>
                </button>
              </div>
            </div>
          </AdminCard>

          <aside className="adm-stack">
            <AdminCard title="Vérifications & Analytics (optionnel)">
              <div className="adm-form-stack">
                <div className="adm-field">
                  <label htmlFor="seo-gsc">Google Search Console (meta token)</label>
                  <input
                    id="seo-gsc"
                    type="text"
                    value={settings.googleSiteVerification ?? ''}
                    onChange={(e) =>
                      setSettings((p) => ({
                        ...p,
                        googleSiteVerification: e.target.value || null,
                      }))
                    }
                    placeholder="Laisser vide si non configuré"
                  />
                </div>
                <div className="adm-field">
                  <label htmlFor="seo-bing">Bing Webmaster Tools (msvalidate.01)</label>
                  <input
                    id="seo-bing"
                    type="text"
                    value={settings.bingSiteVerification ?? ''}
                    onChange={(e) =>
                      setSettings((p) => ({
                        ...p,
                        bingSiteVerification: e.target.value || null,
                      }))
                    }
                    placeholder="Laisser vide si non configuré"
                  />
                </div>
                <div className="adm-field">
                  <label htmlFor="seo-ga4">Google Analytics 4 (Measurement ID)</label>
                  <input
                    id="seo-ga4"
                    type="text"
                    value={settings.ga4MeasurementId ?? ''}
                    onChange={(e) =>
                      setSettings((p) => ({
                        ...p,
                        ga4MeasurementId: e.target.value || null,
                      }))
                    }
                    placeholder="G-XXXXXXXXXX"
                  />
                  <small className="adm-field-hint">
                    Nécessite d’autoriser <code>googletagmanager.com</code> dans la CSP si activé.
                  </small>
                </div>
              </div>
            </AdminCard>

            <AdminCard title="Outils externes de contrôle">
              <div className="adm-seo-tools-list">
                <a
                  href={`https://search.google.com/test/rich-results?url=${encodeURIComponent(cleanSiteUrl)}`}
                  target="_blank"
                  rel="noreferrer"
                  className="adm-seo-tool-link"
                >
                  <ShieldCheck size={15} aria-hidden="true" />
                  <span>Google Rich Results Test</span>
                  <ArrowUpRight size={14} aria-hidden="true" />
                </a>
                <a
                  href={`https://pagespeed.web.dev/analysis?url=${encodeURIComponent(cleanSiteUrl)}`}
                  target="_blank"
                  rel="noreferrer"
                  className="adm-seo-tool-link"
                >
                  <Globe size={15} aria-hidden="true" />
                  <span>PageSpeed Insights (CWV)</span>
                  <ArrowUpRight size={14} aria-hidden="true" />
                </a>
              </div>
            </AdminCard>

            <SerpPreview
              siteUrl={cleanSiteUrl}
              path="/"
              title={`${settings.siteName} — ${settings.siteTagline}`}
              description={settings.defaultDescription}
            />
          </aside>
        </form>
      ) : null}

      {tab === 'pages' ? (
        <div className="adm-seo-pages-layout">
          <AdminCard noPadding>
            <div className="adm-toolbar">
              <div className="adm-tabs">
                <button
                  type="button"
                  className={`adm-tab ${groupFilter === 'all' ? 'is-active' : ''}`}
                  onClick={() => setGroupFilter('all')}
                >
                  Toutes
                </button>
                <button
                  type="button"
                  className={`adm-tab ${groupFilter === 'issues' ? 'is-active' : ''}`}
                  onClick={() => setGroupFilter('issues')}
                >
                  Avec alertes
                  <span className="adm-tab-pill">{stats.pageIssues}</span>
                </button>
                {(Object.keys(SEO_ROUTE_GROUP_LABELS) as SeoRouteGroup[]).map((g) => (
                  <button
                    key={g}
                    type="button"
                    className={`adm-tab ${groupFilter === g ? 'is-active' : ''}`}
                    onClick={() => setGroupFilter(g)}
                  >
                    {SEO_ROUTE_GROUP_LABELS[g]}
                  </button>
                ))}
              </div>

              <div className="adm-search-input">
                <Search size={14} aria-hidden="true" />
                <input
                  type="search"
                  placeholder="Filtrer une URL ou un titre…"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
            </div>

            <div className="adm-table-wrap">
              <table className="adm-table adm-clean-table">
                <thead>
                  <tr>
                    <th>Page & URL</th>
                    <th>Titre effectif</th>
                    <th>Diagnostics réels</th>
                    <th className="is-right">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {visiblePages.map((item) => {
                    const isSelected = selectedPath === item.entry.path
                    return (
                      <tr key={item.entry.path} className={isSelected ? 'is-selected' : ''}>
                        <td>
                          <div className="adm-table-primary">
                            <span className="adm-table-title">
                              {item.entry.label}
                              {item.override ? (
                                <AdminBadge tone="gold">Personnalisé</AdminBadge>
                              ) : null}
                            </span>
                            <span className="adm-table-sub">{item.entry.path}</span>
                          </div>
                        </td>
                        <td>
                          <span className="adm-seo-cell-title">{item.title}</span>
                          <span className="adm-seo-cell-desc">{item.description}</span>
                        </td>
                        <td>
                          <IssueBadges issues={item.issues} />
                        </td>
                        <td className="is-right">
                          <button
                            type="button"
                            className="adm-btn adm-btn--secondary adm-btn--sm"
                            onClick={() => openPageEditor(item.entry)}
                          >
                            Modifier
                          </button>
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
          </AdminCard>

          {pageForm && activeCatalogEntry ? (
            <aside className="adm-seo-drawer">
              <AdminCard title={`SEO · ${activeCatalogEntry.label}`}>
                <form className="adm-form-stack" onSubmit={handleSavePage}>
                  <p className="adm-table-sub">{pageForm.path}</p>

                  <div className="adm-field">
                    <div className="adm-field-label-row">
                      <label htmlFor="seo-pg-title">SEO Title (optionnel)</label>
                      <span className="adm-field-counter">
                        {(pageForm.seoTitle || activeCatalogEntry.defaultTitle).length} / 65
                      </span>
                    </div>
                    <input
                      id="seo-pg-title"
                      type="text"
                      value={pageForm.seoTitle}
                      onChange={(e) => setPageForm((p) => (p ? { ...p, seoTitle: e.target.value } : p))}
                      placeholder={activeCatalogEntry.defaultTitle}
                    />
                  </div>

                  <div className="adm-field">
                    <div className="adm-field-label-row">
                      <label htmlFor="seo-pg-desc">Meta Description (optionnel)</label>
                      <span className="adm-field-counter">
                        {(pageForm.seoDescription || activeCatalogEntry.defaultDescription).length} / 160
                      </span>
                    </div>
                    <textarea
                      id="seo-pg-desc"
                      rows={3}
                      value={pageForm.seoDescription}
                      onChange={(e) =>
                        setPageForm((p) => (p ? { ...p, seoDescription: e.target.value } : p))
                      }
                      placeholder={activeCatalogEntry.defaultDescription}
                    />
                  </div>

                  <div className="adm-field">
                    <label htmlFor="seo-pg-kw">Mot-clé principal (éditorial)</label>
                    <input
                      id="seo-pg-kw"
                      type="text"
                      value={pageForm.focusKeyword}
                      onChange={(e) =>
                        setPageForm((p) => (p ? { ...p, focusKeyword: e.target.value } : p))
                      }
                      placeholder="Ex. communauté layène du Sénégal"
                    />
                  </div>

                  <div className="adm-field">
                    <label htmlFor="seo-pg-img">Image Open Graph</label>
                    <input
                      id="seo-pg-img"
                      type="text"
                      value={pageForm.ogImage}
                      onChange={(e) =>
                        setPageForm((p) => (p ? { ...p, ogImage: e.target.value } : p))
                      }
                      placeholder={activeCatalogEntry.defaultImage}
                    />
                  </div>

                  <div className="adm-field">
                    <label htmlFor="seo-pg-alt">Texte ALT</label>
                    <input
                      id="seo-pg-alt"
                      type="text"
                      value={pageForm.imageAlt}
                      onChange={(e) =>
                        setPageForm((p) => (p ? { ...p, imageAlt: e.target.value } : p))
                      }
                      placeholder={activeCatalogEntry.defaultImageAlt}
                    />
                  </div>

                  <div className="adm-field">
                    <label htmlFor="seo-pg-canon">URL canonique personnalisée (https://)</label>
                    <input
                      id="seo-pg-canon"
                      type="url"
                      value={pageForm.canonicalUrl}
                      onChange={(e) =>
                        setPageForm((p) => (p ? { ...p, canonicalUrl: e.target.value } : p))
                      }
                      placeholder={
                        pageForm.path === '/' ? cleanSiteUrl : `${cleanSiteUrl}${pageForm.path}`
                      }
                    />
                  </div>

                  <label className="adm-team-check">
                    <input
                      type="checkbox"
                      checked={pageForm.robotsIndex}
                      onChange={(e) =>
                        setPageForm((p) => (p ? { ...p, robotsIndex: e.target.checked } : p))
                      }
                    />
                    <span>
                      <strong>Autoriser l’indexation de cette page</strong>
                      <small>Décochez pour passer la page en noindex et l’exclure du sitemap.</small>
                    </span>
                  </label>

                  <SerpPreview
                    siteUrl={cleanSiteUrl}
                    path={pageForm.path}
                    title={pageForm.seoTitle || activeCatalogEntry.defaultTitle}
                    description={pageForm.seoDescription || activeCatalogEntry.defaultDescription}
                  />

                  <div className="adm-seo-drawer-actions">
                    <button
                      type="button"
                      className="adm-btn adm-btn--secondary"
                      disabled={savingPage}
                      onClick={() => void handleResetPage()}
                    >
                      <RotateCcw size={13} aria-hidden="true" />
                      <span>Réinitialiser</span>
                    </button>
                    <button type="submit" className="adm-btn adm-btn--primary" disabled={savingPage}>
                      <Save size={13} aria-hidden="true" />
                      <span>{savingPage ? 'Enregistrement…' : 'Enregistrer'}</span>
                    </button>
                  </div>
                </form>
              </AdminCard>
            </aside>
          ) : null}
        </div>
      ) : null}

      {tab === 'articles' ? (
        <AdminCard noPadding>
          <div className="adm-card-head">
            <div>
              <h2>Contrôle SEO des articles</h2>
              <p>
                Éditez le titre SEO, la meta description, le mot-clé principal, l’image OG, le texte
                ALT et le canonical directement dans l’éditeur d’article.
              </p>
            </div>
            <Link href="/admin/articles" className="adm-link-action">
              <span>Gérer les articles</span>
              <ArrowUpRight size={14} aria-hidden="true" />
            </Link>
          </div>
          <div className="adm-table-wrap">
            <table className="adm-table adm-clean-table">
              <thead>
                <tr>
                  <th>Article</th>
                  <th>Statut</th>
                  <th>SEO effectif</th>
                  <th>Diagnostics réels</th>
                  <th className="is-right">Éditer</th>
                </tr>
              </thead>
              <tbody>
                {evaluatedArticles.map(({ article, title, description, issues }) => (
                  <tr key={article.id}>
                    <td>
                      <div className="adm-table-primary">
                        <span className="adm-table-title">{article.titleFr}</span>
                        <span className="adm-table-sub">/actualite/{article.slug}</span>
                      </div>
                    </td>
                    <td>
                      <AdminBadge tone={article.status === 'published' ? 'success' : 'neutral'}>
                        {article.status === 'published' ? 'Publié' : 'Brouillon'}
                      </AdminBadge>
                    </td>
                    <td>
                      <span className="adm-seo-cell-title">{title}</span>
                      <span className="adm-seo-cell-desc">{description}</span>
                    </td>
                    <td>
                      <IssueBadges issues={issues} />
                    </td>
                    <td className="is-right">
                      <Link
                        href={`/admin/articles?edit=${article.id}`}
                        className="adm-btn adm-btn--secondary adm-btn--sm"
                      >
                        Éditer SEO
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </AdminCard>
      ) : null}
    </div>
  )
}
