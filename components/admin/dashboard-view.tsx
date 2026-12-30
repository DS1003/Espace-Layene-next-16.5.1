'use client'

import { useState } from 'react'
import Link from 'next/link'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import AlertTriangle from 'reicon-react/icons/AlertTriangle'
import ArrowRight from 'reicon-react/icons/ArrowRight'
import ArrowUpRight from 'reicon-react/icons/ArrowUpRight'
import Calendar from 'reicon-react/icons/Calendar'
import Edit3 from 'reicon-react/icons/Edit'
import Eye from 'reicon-react/icons/Eye'
import FilePlus2 from 'reicon-react/icons/FilePlus'
import FileText from 'reicon-react/icons/FileText'
import Inbox from 'reicon-react/icons/Inbox'
import Mail from 'reicon-react/icons/Envelope'
import Sparkles from 'reicon-react/icons/Sparkles'
import Star from 'reicon-react/icons/Star'
import { ADM_EASE, AdmReveal } from '@/components/admin/motion'
import { AdminBadge, AdminEmptyState } from '@/components/admin/ui'
import type { AdminDashboardData } from '@/lib/admin/dashboard'
import { ARTICLE_CATEGORY_LABELS, formatArticleDate } from '@/lib/articles-types'
import {
  CONTACT_STATUS_LABELS,
  CONTACT_TOPIC_LABELS,
  formatContactDateTime,
} from '@/lib/contact-types'

function formatTodayLabel(): string {
  try {
    const raw = new Intl.DateTimeFormat('fr-FR', {
      day: '2-digit',
      month: 'long',
      year: 'numeric',
    }).format(new Date())
    return raw.charAt(0).toUpperCase() + raw.slice(1)
  } catch {
    return 'Aujourd’hui'
  }
}

export function AdminDashboardView({ data }: { data: AdminDashboardData }) {
  const prefersReduced = useReducedMotion()
  const { articles, messages, documents, chartSeries, dbReachable } = data

  const defaultBarId =
    chartSeries.reduce((best, item) => (item.count > best.count ? item : best), chartSeries[0])
      ?.id ?? 'poemes'
  const [activeBarId, setActiveBarId] = useState<string>(defaultBarId)
  const [feedTab, setFeedTab] = useState<'publications' | 'messages'>('publications')

  const totalPlatformItems = documents.totalAvailable + articles.total
  const publishedTotal = documents.totalAvailable + articles.published
  const publishCoveragePct = Math.round(
    (publishedTotal / Math.max(1, totalPlatformItems)) * 100,
  )

  const maxBarCount = Math.max(1, ...chartSeries.map((b) => b.count))
  const activeBarIndex = Math.max(
    0,
    chartSeries.findIndex((b) => b.id === activeBarId),
  )
  const activeBar = chartSeries[activeBarIndex] ?? chartSeries[0]
  const todayLabel = formatTodayLabel()

  // 26 crisp tick bars for the Fundcy segmented meter (strictly driven by real publishCoveragePct)
  const TICK_COUNT = 26
  const filledTicks = Math.round((publishCoveragePct / 100) * TICK_COUNT)

  // Real percentages for the 3 Fundcy stepped pillars
  const poemsPct = Math.round((documents.poemsCount / Math.max(1, documents.totalAvailable)) * 100)
  const biblioPct = Math.round(
    (documents.bibliothequeTotal / Math.max(1, documents.totalAvailable)) * 100,
  )
  const lieuxPct = Math.round((documents.lieuxTotal / Math.max(1, documents.totalAvailable)) * 100)
  const topThreeSharePct = Math.min(100, poemsPct + biblioPct + lieuxPct)

  const steppedPillars = [
    {
      id: 'poesies',
      label: 'Poésies',
      pct: poemsPct,
      countLabel: `${documents.poemsCount} poèmes`,
      subLabel: `${documents.poetsCount} poètes`,
      href: '/admin/poesies',
      tone: 'navy',
      heightPx: 146,
    },
    {
      id: 'bibliotheque',
      label: 'Bibliothèque',
      pct: biblioPct,
      countLabel: `${documents.bibliothequeTotal} docs`,
      subLabel: `${documents.pdfFilesCount} PDF`,
      href: '/admin/bibliotheque',
      tone: 'azure',
      heightPx: 112,
    },
    {
      id: 'lieux',
      label: 'Lieux & Figures',
      pct: lieuxPct,
      countLabel: `${documents.lieuxTotal} fiches`,
      subLabel: 'Lieux · Khalifs',
      href: '/admin/lieux-personnages',
      tone: 'gold',
      heightPx: 86,
    },
  ] as const

  return (
    <div className="adm-fundcy-page">
      {/* Executive Header Row (Fundcy clean title + Sence.Point date & dark Create CTA) */}
      <AdmReveal y={6}>
        <header className="adm-greeting-bar">
          <div>
            <h1>Tableau de bord</h1>
            <p>
              Suivez et pilotez le patrimoine éditorial, les publications et les échanges d’Espace
              Layène.
            </p>
          </div>

          <div className="adm-greeting-actions">
            <span className="adm-date-pill" suppressHydrationWarning>
              <Calendar size={14} aria-hidden="true" />
              <span>{todayLabel}</span>
            </span>
            <Link href="/admin/articles?new=1" className="adm-btn adm-btn--dark-pill">
              <FilePlus2 size={15} aria-hidden="true" />
              <span>Nouvel article</span>
            </Link>
          </div>
        </header>
      </AdmReveal>

      {!dbReachable ? (
        <div className="adm-alert adm-alert--warning" role="alert">
          <AlertTriangle size={16} aria-hidden="true" />
          <span>
            Certaines données de la base n’ont pas pu être chargées. Vérifiez la connexion serveur.
          </span>
        </div>
      ) : null}

      {/* ================= ROW 1: 3 EQUAL EXECUTIVE KPI CARDS (Fundcy Style) ================= */}
      <div className="adm-f-kpi-row">
        {/* KPI 1: Patrimoine global (My Balance) */}
        <AdmReveal delay={0.04}>
          <section className="adm-card adm-f-kpi">
            <div className="adm-f-kpi-head">
              <span>Patrimoine global</span>
              <span className="adm-f-chip">FR · AR · WO</span>
            </div>

            <div className="adm-f-kpi-body">
              <span className="adm-f-kpi-caption">Ressources indexées</span>
              <div className="adm-f-big-num">
                <strong>{totalPlatformItems}</strong>
                <span>éléments</span>
              </div>
            </div>

            <div className="adm-f-micro-list">
              <div className="adm-f-micro-item">
                <span>Documents disponibles</span>
                <em className="is-navy">{documents.totalAvailable}</em>
              </div>
              <div className="adm-f-micro-item">
                <span>Articles publiés</span>
                <em className="is-success">
                  {articles.published} / {articles.total}
                </em>
              </div>
            </div>
          </section>
        </AdmReveal>

        {/* KPI 2: Corpus documentaire + Pixel Matrix + 3 Vertical Accent Columns (My Income) */}
        <AdmReveal delay={0.08}>
          <section className="adm-card adm-f-kpi">
            <div className="adm-f-kpi-head">
              <span>Corpus documentaire</span>
              <span className="adm-f-chip">En ligne</span>
            </div>

            <div className="adm-f-income-mid">
              <div>
                <span className="adm-f-kpi-caption">Documents disponibles</span>
                <div className="adm-f-big-num adm-f-big-num--md">
                  <strong>{documents.totalAvailable}</strong>
                  <span>docs</span>
                </div>
              </div>

              {/* Real Proportional Mini Pixel-Matrix Equalizer */}
              <div className="adm-pixel-matrix" aria-hidden="true">
                {chartSeries.map((col, idx) => {
                  const activeBlocks =
                    col.count === 0 ? 1 : Math.max(1, Math.min(5, Math.ceil((col.count / maxBarCount) * 5)))
                  return (
                    <div key={col.id} className="adm-pixel-col">
                      {[5, 4, 3, 2, 1].map((level) => {
                        const lit = level <= activeBlocks
                        const tone =
                          idx === 3 ? 'is-navy' : idx === 4 || idx === 1 ? 'is-azure' : 'is-gold'
                        return (
                          <span
                            key={level}
                            className={`adm-pixel-dot ${lit ? `is-lit ${tone}` : ''}`}
                          />
                        )
                      })}
                    </div>
                  )
                })}
              </div>
            </div>

            <div className="adm-f-pillars-strip">
              <Link href="/admin/poesies" className="adm-f-pillar-mini is-navy">
                <span>Poésies</span>
                <strong>{documents.poemsCount}</strong>
              </Link>
              <Link href="/admin/bibliotheque" className="adm-f-pillar-mini is-azure">
                <span>Bibliothèque</span>
                <strong>{documents.bibliothequeTotal}</strong>
              </Link>
              <Link href="/admin/lieux-personnages" className="adm-f-pillar-mini is-gold">
                <span>Lieux</span>
                <strong>{documents.lieuxTotal}</strong>
              </Link>
            </div>
          </section>
        </AdmReveal>

        {/* KPI 3: Messagerie & Taux de publication + 26-Tick Segmented Bar (Total Expense) */}
        <AdmReveal delay={0.12}>
          <section className="adm-card adm-f-kpi">
            <div className="adm-f-kpi-head">
              <span>Messages & publication</span>
              <Link href="/admin/messages" className="adm-f-head-link">
                <span>Boîte</span>
                <ArrowUpRight size={13} aria-hidden="true" />
              </Link>
            </div>

            <div className="adm-f-kpi-body">
              <div className="adm-f-big-num adm-f-big-num--md">
                <strong>{messages.counts.total}</strong>
                <span>message{messages.counts.total > 1 ? 's' : ''}</span>
              </div>
              <div className="adm-f-inline-pills">
                <span className="adm-f-pill-stat">
                  Non lus
                  <em className={messages.counts.unread > 0 ? 'is-warning' : 'is-success'}>
                    {messages.counts.unread}
                  </em>
                </span>
                <span className="adm-f-pill-stat">
                  Brouillons
                  <em className="is-navy">{articles.drafts}</em>
                </span>
              </div>
            </div>

            {/* Fundcy Signature Segmented 26-Tick Progress Meter */}
            <div className="adm-tick-meter">
              <div className="adm-tick-scale" aria-hidden="true">
                <span>0</span>
                <span>50</span>
                <span>100</span>
              </div>
              <div className="adm-tick-bars" aria-hidden="true">
                {Array.from({ length: TICK_COUNT }).map((_, i) => (
                  <motion.span
                    key={i}
                    className={`adm-tick-bar ${i < filledTicks ? 'is-filled' : ''}`}
                    initial={prefersReduced ? false : { scaleY: 0.2, opacity: 0.3 }}
                    animate={{ scaleY: 1, opacity: 1 }}
                    transition={{
                      duration: 0.25,
                      delay: 0.08 + i * 0.012,
                      ease: ADM_EASE,
                    }}
                  />
                ))}
              </div>
              <div className="adm-tick-foot">
                <span>Contenus publiés</span>
                <strong>
                  {publishCoveragePct}%
                  <Sparkles size={12} aria-hidden="true" />
                </strong>
              </div>
            </div>
          </section>
        </AdmReveal>
      </div>

      {/* ================= ROW 2: 60/40 VISUAL ANALYTICS GRID (Money Flow + Remaining Monthly) ================= */}
      <div className="adm-f-mid-grid">
        {/* LEFT (60%): Hatched Ghost Pillars + Stacked Capsule Bars + Dark Floating Tooltip */}
        <AdmReveal delay={0.14}>
          <section className="adm-card adm-f-flow-card">
            <div className="adm-f-card-head">
              <h2>Répartition du corpus</h2>
              <div className="adm-f-legend">
                <span>
                  <i className="is-navy" /> Volume réel
                </span>
                <span>
                  <i className="is-gold" /> Sélection
                </span>
                <span>
                  <i className="is-hatch" /> Capacité
                </span>
              </div>
              <span className="adm-f-chip">7 rubriques</span>
            </div>

            <div className="adm-flow-stage">
              {/* Interactive Horizontal Crosshair & Dark Floating Popover (Fundcy signature) */}
              {activeBar ? (
                <div className="adm-flow-tooltip-bar">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeBar.id}
                      className="adm-flow-dark-tooltip"
                      initial={prefersReduced ? false : { opacity: 0, y: 4, scale: 0.97 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={prefersReduced ? undefined : { opacity: 0, y: -3, scale: 0.97 }}
                      transition={{ duration: 0.16, ease: ADM_EASE }}
                    >
                      <div className="adm-flow-dark-top">
                        <span className="adm-flow-dark-dot" aria-hidden="true" />
                        <span>{activeBar.label}</span>
                      </div>
                      <div className="adm-flow-dark-val">
                        <strong>{activeBar.count}</strong>
                        <span>{activeBar.detail}</span>
                      </div>
                    </motion.div>
                  </AnimatePresence>

                  <Link
                    href={activeBar.publicHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="adm-f-head-link"
                  >
                    <span>Explorer la rubrique</span>
                    <ArrowUpRight size={13} aria-hidden="true" />
                  </Link>
                </div>
              ) : null}

              {/* Hatched Ghost Pillars + Stacked Capsule Bars */}
              <div className="adm-flow-bars" role="group" aria-label="Volume réel par rubrique">
                {chartSeries.map((bar, idx) => {
                  const isSelected = bar.id === activeBar?.id
                  const totalPct =
                    bar.count === 0 ? 7 : Math.max(15, Math.round((bar.count / maxBarCount) * 86))
                  const ghostPct = Math.min(100, totalPct + 14)
                  const lowerPct = Math.max(24, Math.min(48, Math.round(totalPct * 0.44)))

                  return (
                    <button
                      key={bar.id}
                      type="button"
                      className={`adm-flow-col ${isSelected ? 'is-active' : ''}`}
                      onClick={() => setActiveBarId(bar.id)}
                      onMouseEnter={() => setActiveBarId(bar.id)}
                      aria-pressed={isSelected}
                    >
                      <div className="adm-flow-track">
                        {/* Diagonal Hatched Ghost Capacity Pillar */}
                        <span
                          className="adm-flow-ghost"
                          style={{ height: `${ghostPct}%` }}
                          aria-hidden="true"
                        />

                        {/* Real Data Stacked Capsule */}
                        <motion.div
                          className={`adm-flow-fill ${isSelected ? 'is-active' : ''}`}
                          initial={prefersReduced ? { scaleY: 1 } : { scaleY: 0 }}
                          animate={{ scaleY: 1 }}
                          transition={{
                            duration: 0.46,
                            delay: 0.08 + idx * 0.04,
                            ease: ADM_EASE,
                          }}
                          style={{ height: `${totalPct}%` }}
                        >
                          {isSelected ? (
                            <span className="adm-flow-peak-dot" aria-hidden="true" />
                          ) : null}
                          <span
                            className="adm-flow-lower-cap"
                            style={{ height: `${lowerPct}%` }}
                            aria-hidden="true"
                          />
                        </motion.div>
                      </div>

                      <span className="adm-flow-count">{bar.count}</span>
                      <span className="adm-flow-label">{bar.shortLabel}</span>
                    </button>
                  )
                })}
              </div>
            </div>
          </section>
        </AdmReveal>

        {/* RIGHT (40%): Stepped Block Cards (Fundcy "Remaining Monthly" signature) */}
        <AdmReveal delay={0.18}>
          <section className="adm-card adm-f-pillars-card">
            <div className="adm-f-card-head">
              <h2>Piliers du patrimoine</h2>
              <Link href="/admin/bibliotheque" className="adm-f-head-link">
                <span>Voir le corpus</span>
                <ArrowRight size={13} aria-hidden="true" />
              </Link>
            </div>

            <div className="adm-f-pillars-summary">
              <div className="adm-f-pct-hero">
                <strong>{topThreeSharePct}%</strong>
                <span className="adm-f-pill-stat">
                  Fonds principal{' '}
                  <em className="is-navy">
                    {documents.poemsCount + documents.bibliothequeTotal + documents.lieuxTotal} /{' '}
                    {documents.totalAvailable}
                  </em>
                </span>
              </div>
              <p className="adm-f-pillars-note">
                Les trois piliers majeurs concentrent l’essentiel du corpus vérifié d’Espace Layène.
              </p>
            </div>

            {/* 3 Stepped Block Cards with Top Mini Progress Capsules */}
            <div className="adm-stepped-grid">
              {steppedPillars.map((pillar, idx) => (
                <Link
                  key={pillar.id}
                  href={pillar.href}
                  className={`adm-stepped-col is-${pillar.tone}`}
                >
                  <div className="adm-stepped-mini-bar" aria-hidden="true">
                    <motion.span
                      initial={prefersReduced ? { scaleX: 1 } : { scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{ duration: 0.48, delay: 0.16 + idx * 0.06, ease: ADM_EASE }}
                      style={{ width: `${Math.max(25, pillar.pct)}%` }}
                    />
                  </div>
                  <div className="adm-stepped-block" style={{ minHeight: `${pillar.heightPx}px` }}>
                    <div className="adm-stepped-block-top">
                      <strong>{pillar.pct}%</strong>
                      <span>{pillar.label}</span>
                    </div>
                    <div className="adm-stepped-block-foot">
                      <span>{pillar.countLabel}</span>
                      <span>{pillar.subLabel}</span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        </AdmReveal>
      </div>

      {/* ================= ROW 3: FULL-WIDTH CRISP DATA TABLE (Transaction History style) ================= */}
      <AdmReveal delay={0.22}>
        <section className="adm-card adm-recent-card">
          <div className="adm-card-head adm-card-head--minimal">
            <span className="adm-card-title-inline">
              <span className="adm-soft-icon is-navy" aria-hidden="true">
                {feedTab === 'publications' ? <FileText size={15} /> : <Inbox size={15} />}
              </span>
              <h2>
                {feedTab === 'publications' ? 'Dernières publications' : 'Messages récents'}
              </h2>
            </span>

            <div className="adm-recent-controls">
              <div className="adm-segmented adm-segmented--motion" role="tablist">
                {(
                  [
                    { id: 'publications', label: `Articles (${articles.total})` },
                    { id: 'messages', label: `Messages (${messages.counts.total})` },
                  ] as const
                ).map((tab) => {
                  const active = feedTab === tab.id
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      className={active ? 'is-active' : ''}
                      onClick={() => setFeedTab(tab.id)}
                    >
                      {active ? (
                        <motion.span
                          layoutId="adm-feed-pill"
                          className="adm-segmented-bg"
                          aria-hidden="true"
                          transition={
                            prefersReduced
                              ? { duration: 0 }
                              : { type: 'spring', stiffness: 460, damping: 36 }
                          }
                        />
                      ) : null}
                      <span className="adm-segmented-label">{tab.label}</span>
                    </button>
                  )
                })}
              </div>

              <Link
                href={feedTab === 'publications' ? '/admin/articles' : '/admin/messages'}
                className="adm-f-head-link"
              >
                <span>Tout voir</span>
                <ArrowUpRight size={13} aria-hidden="true" />
              </Link>
            </div>
          </div>

          <AnimatePresence mode="wait">
            {feedTab === 'publications' ? (
              <motion.div
                key="publications"
                initial={prefersReduced ? false : { opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReduced ? undefined : { opacity: 0, y: -4 }}
                transition={{ duration: 0.16, ease: ADM_EASE }}
              >
                {articles.recent.length === 0 ? (
                  <div className="adm-card-body">
                    <AdminEmptyState
                      icon={<FileText size={20} />}
                      title="Aucun article enregistré"
                      description="Rédigez votre premier article pour alimenter la rubrique /actualite."
                      action={
                        <Link href="/admin/articles?new=1" className="adm-btn adm-btn--primary">
                          <FilePlus2 size={15} aria-hidden="true" />
                          <span>Nouvel article</span>
                        </Link>
                      }
                    />
                  </div>
                ) : (
                  <div className="adm-table-wrap">
                    <table className="adm-table adm-clean-table">
                      <thead>
                        <tr>
                          <th>Publication</th>
                          <th>Catégorie</th>
                          <th>Date</th>
                          <th>Code</th>
                          <th>Statut</th>
                          <th className="is-right">Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {articles.recent.map((art) => (
                          <tr key={art.id}>
                            <td>
                              <div className="adm-tx-cell">
                                <span className="adm-tx-icon is-navy" aria-hidden="true">
                                  <FileText size={14} />
                                </span>
                                <div className="adm-table-primary">
                                  <span className="adm-table-title">
                                    {art.titleFr}
                                    {art.featured ? (
                                      <Star
                                        size={12}
                                        className="adm-star-inline"
                                        aria-label="À la une"
                                      />
                                    ) : null}
                                  </span>
                                  <span className="adm-table-sub adm-truncate">
                                    /actualite/{art.slug}
                                  </span>
                                </div>
                              </div>
                            </td>
                            <td className="adm-table-muted">
                              {ARTICLE_CATEGORY_LABELS[art.category].FR}
                            </td>
                            <td className="adm-table-date">
                              {formatArticleDate(art.publishedAt ?? art.updatedAt, 'FR')}
                            </td>
                            <td>
                              <code className="adm-code-pill">#{art.id}</code>
                            </td>
                            <td>
                              <AdminBadge tone={art.status === 'published' ? 'success' : 'warning'}>
                                <span className="adm-badge-dot" aria-hidden="true" />
                                {art.status === 'published' ? 'Publié' : 'Brouillon'}
                              </AdminBadge>
                            </td>
                            <td className="is-right">
                              <div className="adm-row-actions">
                                {art.status === 'published' ? (
                                  <Link
                                    href={`/actualite/${art.slug}`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="adm-icon-action"
                                    title="Voir l’article"
                                    aria-label="Voir l’article"
                                  >
                                    <Eye size={14} />
                                  </Link>
                                ) : null}
                                <Link
                                  href={`/admin/articles?edit=${art.id}`}
                                  className="adm-icon-action"
                                  title="Modifier"
                                  aria-label="Modifier"
                                >
                                  <Edit3 size={14} />
                                </Link>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </motion.div>
            ) : (
              <motion.div
                key="messages"
                initial={prefersReduced ? false : { opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReduced ? undefined : { opacity: 0, y: -4 }}
                transition={{ duration: 0.16, ease: ADM_EASE }}
              >
                {messages.recent.length === 0 ? (
                  <div className="adm-card-body">
                    <AdminEmptyState
                      icon={<Inbox size={20} />}
                      title="Boîte de réception vide"
                      description="Les messages envoyés depuis la page /contact apparaîtront ici en temps réel."
                    />
                  </div>
                ) : (
                  <div className="adm-table-wrap">
                    <table className="adm-table adm-clean-table">
                      <thead>
                        <tr>
                          <th>Expéditeur & Sujet</th>
                          <th>Thème</th>
                          <th>Date</th>
                          <th>Statut</th>
                          <th className="is-right">Ouvrir</th>
                        </tr>
                      </thead>
                      <tbody>
                        {messages.recent.map((msg) => (
                          <tr key={msg.id}>
                            <td>
                              <div className="adm-tx-cell">
                                <span className="adm-tx-icon is-gold" aria-hidden="true">
                                  <Mail size={14} />
                                </span>
                                <div className="adm-table-primary">
                                  <span className="adm-table-title">{msg.fullName}</span>
                                  <span className="adm-table-sub adm-truncate">{msg.subject}</span>
                                </div>
                              </div>
                            </td>
                            <td>
                              <AdminBadge tone="neutral">
                                {CONTACT_TOPIC_LABELS[msg.topic].FR}
                              </AdminBadge>
                            </td>
                            <td className="adm-table-date">
                              {formatContactDateTime(msg.createdAt)}
                            </td>
                            <td>
                              <AdminBadge
                                tone={
                                  msg.status === 'unread'
                                    ? 'gold'
                                    : msg.status === 'replied'
                                      ? 'success'
                                      : 'neutral'
                                }
                              >
                                <span className="adm-badge-dot" aria-hidden="true" />
                                {CONTACT_STATUS_LABELS[msg.status]}
                              </AdminBadge>
                            </td>
                            <td className="is-right">
                              <Link
                                href={`/admin/messages?id=${msg.id}`}
                                className="adm-icon-action"
                                title="Lire le message"
                                aria-label="Lire le message"
                              >
                                <ArrowUpRight size={14} />
                              </Link>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </section>
      </AdmReveal>
    </div>
  )
}
