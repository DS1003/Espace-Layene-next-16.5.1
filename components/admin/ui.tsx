import type { ReactNode } from 'react'
import Link from 'next/link'
import ArrowUpRight from 'reicon-react/icons/ArrowUpRight'
import Layers from 'reicon-react/icons/Layers'
import { AdminNavIcon } from '@/components/admin/nav-icon'
import type { AdminNavItem } from '@/lib/admin/navigation'

export type AdminBadgeTone = 'neutral' | 'success' | 'warning' | 'danger' | 'gold' | 'info'

export function AdminBadge({
  tone = 'neutral',
  children,
}: {
  tone?: AdminBadgeTone
  children: ReactNode
}) {
  return <span className={`adm-badge adm-badge--${tone}`}>{children}</span>
}

export function AdminPageHeader({
  title,
  description,
  actions,
}: {
  title: string
  description?: string
  actions?: ReactNode
}) {
  return (
    <div className="adm-page-head">
      <div className="adm-page-head-copy">
        <h1>{title}</h1>
        {description ? <p>{description}</p> : null}
      </div>
      {actions ? <div className="adm-page-head-actions">{actions}</div> : null}
    </div>
  )
}

export function AdminKpiCard({
  label,
  value,
  sublabel,
  icon,
  tone = 'default',
  href,
}: {
  label: string
  value: string | number
  sublabel?: string
  icon: ReactNode
  tone?: 'default' | 'navy' | 'gold' | 'success' | 'warning'
  href?: string
}) {
  const inner = (
    <>
      <div className="adm-kpi-top">
        <span className="adm-kpi-label">{label}</span>
        <span className={`adm-kpi-icon adm-kpi-icon--${tone}`} aria-hidden="true">
          {icon}
        </span>
      </div>
      <div className="adm-kpi-value">{value}</div>
      {sublabel ? <p className="adm-kpi-sub">{sublabel}</p> : null}
    </>
  )

  if (href) {
    return (
      <Link href={href} className={`adm-kpi-card adm-kpi-card--interactive adm-kpi-card--${tone}`}>
        {inner}
      </Link>
    )
  }

  return <div className={`adm-kpi-card adm-kpi-card--${tone}`}>{inner}</div>
}

export function AdminCard({
  title,
  subtitle,
  action,
  noPadding = false,
  children,
  className = '',
}: {
  title?: string
  subtitle?: string
  action?: ReactNode
  noPadding?: boolean
  children: ReactNode
  className?: string
}) {
  return (
    <section className={`adm-card ${className}`.trim()}>
      {title || action ? (
        <header className="adm-card-head">
          <div>
            {title ? <h2>{title}</h2> : null}
            {subtitle ? <p>{subtitle}</p> : null}
          </div>
          {action ? <div className="adm-card-action">{action}</div> : null}
        </header>
      ) : null}
      <div className={noPadding ? 'adm-card-body--flush' : 'adm-card-body'}>{children}</div>
    </section>
  )
}

export function AdminEmptyState({
  icon,
  title,
  description,
  action,
}: {
  icon: ReactNode
  title: string
  description: string
  action?: ReactNode
}) {
  return (
    <div className="adm-empty">
      <span className="adm-empty-icon" aria-hidden="true">
        {icon}
      </span>
      <h3>{title}</h3>
      <p>{description}</p>
      {action ? <div className="adm-empty-action">{action}</div> : null}
    </div>
  )
}

export function AdminModulePlaceholder({
  moduleItem,
  realSummary,
}: {
  moduleItem: AdminNavItem
  realSummary?: { label: string; value: string; actionLabel?: string; actionHref?: string } | null
}) {
  return (
    <div className="adm-stack">
      <AdminPageHeader
        title={moduleItem.label}
        description={moduleItem.shortDescription}
        actions={
          moduleItem.publicHref ? (
            <Link
              href={moduleItem.publicHref}
              target="_blank"
              rel="noopener noreferrer"
              className="adm-btn adm-btn--secondary"
            >
              <span>Voir la rubrique publique</span>
              <ArrowUpRight size={15} aria-hidden="true" />
            </Link>
          ) : null
        }
      />

      {realSummary ? (
        <div className="adm-callout-bar">
          <div className="adm-callout-copy">
            <span className="adm-callout-label">{realSummary.label}</span>
            <strong>{realSummary.value}</strong>
          </div>
          {realSummary.actionHref && realSummary.actionLabel ? (
            <Link href={realSummary.actionHref} className="adm-btn adm-btn--primary">
              <span>{realSummary.actionLabel}</span>
              <ArrowUpRight size={15} aria-hidden="true" />
            </Link>
          ) : null}
        </div>
      ) : null}

      <AdminCard>
        <div className="adm-planned-panel">
          <div className="adm-planned-icon" aria-hidden="true">
            <AdminNavIcon name={moduleItem.icon} size={22} />
          </div>
          <AdminBadge tone="gold">Structure prête · Développement ultérieur</AdminBadge>
          <h2>Module « {moduleItem.label} » en attente d’implémentation</h2>
          <p>
            Cette route est protégée par le contrôle d’accès administratif et intégrée à la
            navigation du back-office. Aucune donnée fictive n’est affichée : les écrans métier et
            connecteurs dédiés seront ajoutés lors de la prochaine phase.
          </p>
          <div className="adm-planned-meta">
            <span>
              <Layers size={14} aria-hidden="true" />
              Section : <strong>{moduleItem.sectionLabel}</strong>
            </span>
            <span>
              Route : <code>{moduleItem.href}</code>
            </span>
            <span>
              Permission : <code>{moduleItem.requiredPermission}</code>
            </span>
          </div>
        </div>
      </AdminCard>
    </div>
  )
}
