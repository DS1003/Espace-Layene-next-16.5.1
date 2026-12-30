'use client'

import { useEffect, useMemo, useState } from 'react'
import Link from 'next/link'
import { useSearchParams } from 'next/navigation'
import { motion, useReducedMotion } from 'framer-motion'
import AlertCircle from 'reicon-react/icons/AlertCircle'
import Archive from 'reicon-react/icons/Archive'
import ArrowUpRight from 'reicon-react/icons/ArrowUpRight'
import Check from 'reicon-react/icons/Check'
import Inbox from 'reicon-react/icons/Inbox'
import Mail from 'reicon-react/icons/Envelope'
import MessageSquare from 'reicon-react/icons/MessageSquare'
import Phone from 'reicon-react/icons/Phone'
import RefreshCw from 'reicon-react/icons/Refresh'
import Save from 'reicon-react/icons/Save'
import Search from 'reicon-react/icons/Search'
import Trash2 from 'reicon-react/icons/Trash2'
import { useAdminShell } from '@/components/admin/admin-shell'
import { ADM_EASE } from '@/components/admin/motion'
import { AdminEmptyState, AdminPageHeader } from '@/components/admin/ui'
import {
  CONTACT_STATUS_LABELS,
  CONTACT_TOPIC_LABELS,
  formatContactDateTime,
  normalizePhoneForWhatsApp,
  type ContactMessageCounts,
  type ContactMessageRecord,
  type ContactMessageStatus,
} from '@/lib/contact-types'

type StatusFilter = 'all' | ContactMessageStatus

function computeCounts(list: ContactMessageRecord[]): ContactMessageCounts {
  return {
    total: list.length,
    unread: list.filter((m) => m.status === 'unread').length,
    read: list.filter((m) => m.status === 'read').length,
    replied: list.filter((m) => m.status === 'replied').length,
    archived: list.filter((m) => m.status === 'archived').length,
  }
}

export function AdminMessagesManager({
  initialMessages,
}: {
  initialMessages: ContactMessageRecord[]
}) {
  const searchParams = useSearchParams()
  const prefersReduced = useReducedMotion()
  const { setUnreadMessagesCount, onSessionExpired } = useAdminShell()

  const [messages, setMessages] = useState<ContactMessageRecord[]>(initialMessages)
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all')
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedId, setSelectedId] = useState<number | null>(() => {
    const qId = searchParams.get('id')
    if (qId) {
      const parsed = Number.parseInt(qId, 10)
      if (initialMessages.some((m) => m.id === parsed)) return parsed
    }
    return initialMessages[0]?.id ?? null
  })
  const [noteDraft, setNoteDraft] = useState<string>(() => {
    const target = initialMessages.find((m) => m.id === selectedId) ?? initialMessages[0]
    return target?.adminNote ?? ''
  })
  const [refreshing, setRefreshing] = useState(false)
  const [savingId, setSavingId] = useState<number | null>(null)
  const [confirmDeleteId, setConfirmDeleteId] = useState<number | null>(null)
  const [feedback, setFeedback] = useState<{ kind: 'ok' | 'err'; text: string } | null>(null)

  const counts = useMemo(() => computeCounts(messages), [messages])

  useEffect(() => {
    setUnreadMessagesCount(counts.unread)
  }, [counts.unread, setUnreadMessagesCount])

  const visibleMessages = useMemo(() => {
    const q = searchQuery.trim().toLowerCase()
    return messages.filter((m) => {
      if (statusFilter !== 'all' && m.status !== statusFilter) return false
      if (!q) return true
      return (
        m.fullName.toLowerCase().includes(q) ||
        (m.email ?? '').toLowerCase().includes(q) ||
        (m.phone ?? '').toLowerCase().includes(q) ||
        m.subject.toLowerCase().includes(q) ||
        m.message.toLowerCase().includes(q)
      )
    })
  }, [messages, statusFilter, searchQuery])

  const activeMessage = useMemo(() => {
    return visibleMessages.find((m) => m.id === selectedId) ?? visibleMessages[0] ?? null
  }, [visibleMessages, selectedId])

  const handleRefresh = async () => {
    setRefreshing(true)
    setFeedback(null)
    try {
      const res = await fetch('/api/admin/messages', { cache: 'no-store' })
      if (res.status === 401) {
        onSessionExpired()
        return
      }
      const json = (await res.json()) as { messages?: ContactMessageRecord[] }
      if (Array.isArray(json.messages)) {
        setMessages(json.messages)
      }
    } finally {
      setRefreshing(false)
    }
  }

  const patchMessage = async (
    id: number,
    patch: { status?: ContactMessageStatus; adminNote?: string | null },
    successText?: string,
  ) => {
    setSavingId(id)
    if (successText) setFeedback(null)
    try {
      const res = await fetch(`/api/admin/messages/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(patch),
      })
      if (res.status === 401) {
        onSessionExpired()
        return
      }
      const json = (await res.json()) as { message?: ContactMessageRecord; error?: string }
      if (!res.ok || !json.message) {
        setFeedback({ kind: 'err', text: json.error || 'Échec de la mise à jour.' })
        return
      }
      const updated = json.message
      setMessages((prev) => prev.map((m) => (m.id === updated.id ? updated : m)))
      if (updated.id === activeMessage?.id) {
        setNoteDraft(updated.adminNote ?? '')
      }
      if (successText) {
        setFeedback({ kind: 'ok', text: successText })
      }
    } catch {
      setFeedback({ kind: 'err', text: 'Erreur réseau lors de la mise à jour.' })
    } finally {
      setSavingId(null)
    }
  }

  const handleSelectMessage = (msg: ContactMessageRecord) => {
    setSelectedId(msg.id)
    setNoteDraft(msg.adminNote ?? '')
    setConfirmDeleteId(null)
    setFeedback(null)
    if (msg.status === 'unread') {
      void patchMessage(msg.id, { status: 'read' })
    }
  }

  const handleDelete = async (id: number) => {
    setSavingId(id)
    setFeedback(null)
    try {
      const res = await fetch(`/api/admin/messages/${id}`, { method: 'DELETE' })
      if (res.status === 401) {
        onSessionExpired()
        return
      }
      if (!res.ok) {
        setFeedback({ kind: 'err', text: 'Impossible de supprimer ce message.' })
        return
      }
      const remaining = messages.filter((m) => m.id !== id)
      setMessages(remaining)
      setConfirmDeleteId(null)
      setSelectedId(remaining[0]?.id ?? null)
      setNoteDraft(remaining[0]?.adminNote ?? '')
      setFeedback({ kind: 'ok', text: `Message #${id} supprimé.` })
    } catch {
      setFeedback({ kind: 'err', text: 'Erreur réseau lors de la suppression.' })
    } finally {
      setSavingId(null)
    }
  }

  const waDigits = activeMessage?.phone ? normalizePhoneForWhatsApp(activeMessage.phone) : null
  const safeEmail = activeMessage?.email
    ? activeMessage.email.replace(/[\r\n\0\s]+/g, '')
    : null
  const safePhone = activeMessage?.phone
    ? activeMessage.phone.replace(/[^\d+]/g, '')
    : null

  const getInitials = (name: string) =>
    name
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((part) => part[0]?.toUpperCase() ?? '')
      .join('') || 'EL'

  return (
    <div className="adm-stack">
      <AdminPageHeader
        title="Messages de contact"
        description="Boîte de réception des demandes envoyées depuis le formulaire public /contact."
        actions={
          <>
            <Link
              href="/contact"
              target="_blank"
              rel="noopener noreferrer"
              className="adm-btn adm-btn--secondary"
            >
              <span>Voir /contact</span>
              <ArrowUpRight size={14} aria-hidden="true" />
            </Link>
            <button
              type="button"
              className="adm-btn adm-btn--dark-pill"
              onClick={() => void handleRefresh()}
              disabled={refreshing}
            >
              <RefreshCw size={14} className={refreshing ? 'adm-spin' : ''} aria-hidden="true" />
              <span>{refreshing ? 'Actualisation…' : 'Actualiser'}</span>
            </button>
          </>
        }
      />

      {/* Sence.Point Luminous Editorial Summary Banner (Espace Layène Navy / Gold palette) */}
      <div className="adm-sp-banner">
        <div className="adm-sp-banner-copy">
          <div className="adm-sp-banner-title">
            <span className="adm-sp-banner-icon" aria-hidden="true">
              <Mail size={15} />
            </span>
            <strong>Suivi des échanges communautaires</strong>
          </div>
          <p>
            {counts.unread > 0
              ? `${counts.unread} message${counts.unread > 1 ? 's' : ''} en attente de lecture sur ${counts.total} reçu${counts.total > 1 ? 's' : ''}.`
              : `Tous les messages reçus (${counts.total}) sont à jour · ${counts.replied} répondu${counts.replied > 1 ? 's' : ''}.`}
          </p>
        </div>
        <div className="adm-sp-banner-metrics">
          <span>
            <strong>{counts.total}</strong> Total
          </span>
          <span>
            <strong>{counts.unread}</strong> Non lus
          </span>
          <span>
            <strong>{counts.replied}</strong> Répondus
          </span>
        </div>
      </div>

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

      {/* Sence.Point Split Workspace */}
      <div className="adm-sp-workspace">
        {/* Left Column: Floating Search + Filter Tabs + Card List */}
        <section className="adm-card adm-sp-list-col">
          <div className="adm-sp-list-tools">
            <div className="adm-search-input adm-search-input--full">
              <Search size={15} aria-hidden="true" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Rechercher nom, e-mail, sujet…"
                aria-label="Rechercher dans les messages"
              />
            </div>

            <div className="adm-tabs" role="tablist" aria-label="Filtrer par statut">
              {(
                [
                  ['all', 'Tous', counts.total],
                  ['unread', 'Non lus', counts.unread],
                  ['read', 'Lus', counts.read],
                  ['replied', 'Répondus', counts.replied],
                  ['archived', 'Archivés', counts.archived],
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
          </div>

          {visibleMessages.length === 0 ? (
            <div className="adm-card-body">
              <AdminEmptyState
                icon={<Inbox size={20} />}
                title="Aucun message dans cette vue"
                description="Les messages soumis depuis la page /contact s’afficheront ici automatiquement."
              />
            </div>
          ) : (
            <div className="adm-sp-cards">
              {visibleMessages.map((msg) => {
                const isSelected = msg.id === activeMessage?.id
                return (
                  <button
                    key={msg.id}
                    type="button"
                    className={`adm-sp-msg-card ${isSelected ? 'is-selected' : ''} ${
                      msg.status === 'unread' ? 'is-unread' : ''
                    }`}
                    onClick={() => handleSelectMessage(msg)}
                  >
                    <span className="adm-sp-avatar" aria-hidden="true">
                      {getInitials(msg.fullName)}
                    </span>
                    <div className="adm-sp-msg-main">
                      <div className="adm-sp-msg-top">
                        <strong>{msg.fullName}</strong>
                        <span className="adm-sp-topic-pill">
                          {CONTACT_TOPIC_LABELS[msg.topic].FR}
                        </span>
                      </div>
                      <p className="adm-sp-msg-subject">{msg.subject}</p>
                      <div className="adm-sp-msg-foot">
                        <span
                          className={`adm-sp-status-dot is-${msg.status}`}
                          aria-hidden="true"
                        />
                        <span>{CONTACT_STATUS_LABELS[msg.status]}</span>
                        <span>·</span>
                        <span>{formatContactDateTime(msg.createdAt)}</span>
                      </div>
                    </div>
                  </button>
                )
              })}
            </div>
          )}
        </section>

        {/* Right Column: Sence.Point Detail Workspace */}
        <section className="adm-card adm-sp-detail-col">
          {!activeMessage ? (
            <div className="adm-card-body">
              <AdminEmptyState
                icon={<Mail size={20} />}
                title="Sélectionnez un message"
                description="Choisissez un échange dans la liste pour lire son contenu, y répondre ou enregistrer une note interne."
              />
            </div>
          ) : (
            <motion.article
              key={activeMessage.id}
              className="adm-inbox-reader"
              initial={prefersReduced ? false : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2, ease: ADM_EASE }}
            >
              <header className="adm-sp-detail-head">
                <div className="adm-sp-detail-identity">
                  <span className="adm-sp-avatar adm-sp-avatar--lg" aria-hidden="true">
                    {getInitials(activeMessage.fullName)}
                  </span>
                  <div>
                    <div className="adm-sp-detail-name-row">
                      <h2>{activeMessage.fullName}</h2>
                      <code className="adm-code-pill">#{activeMessage.id}</code>
                    </div>
                    <p className="adm-sp-detail-subject">{activeMessage.subject}</p>
                  </div>
                </div>

                <div className="adm-reader-contact-actions">
                  {safeEmail ? (
                    <a
                      href={`mailto:${safeEmail}?subject=${encodeURIComponent(
                        `Re: ${activeMessage.subject.replace(/[\r\n\0]+/g, ' ')}`,
                      )}`}
                      className="adm-btn adm-btn--primary adm-btn--sm"
                    >
                      <Mail size={14} aria-hidden="true" />
                      <span>Répondre</span>
                      <ArrowUpRight size={13} aria-hidden="true" />
                    </a>
                  ) : null}

                  {safePhone && activeMessage.phone ? (
                    <a
                      href={`tel:${safePhone}`}
                      className="adm-btn adm-btn--secondary adm-btn--sm"
                    >
                      <Phone size={14} aria-hidden="true" />
                      <span dir="ltr">{activeMessage.phone}</span>
                    </a>
                  ) : null}

                  {waDigits ? (
                    <a
                      href={`https://wa.me/${waDigits}?text=${encodeURIComponent(
                        `Bonjour ${activeMessage.fullName}, suite à votre message sur Espace Layène concernant « ${activeMessage.subject} » : `,
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="adm-btn adm-btn--secondary adm-btn--sm"
                    >
                      <MessageSquare size={14} aria-hidden="true" />
                      <span>WhatsApp</span>
                      <ArrowUpRight size={13} aria-hidden="true" />
                    </a>
                  ) : null}
                </div>
              </header>

              {/* Sence.Point 3-Card Soft Mesh Context Strip */}
              <div className="adm-sp-meta-strip">
                <div className="adm-sp-meta-tile is-navy">
                  <span className="adm-sp-meta-kicker">1 · Statut</span>
                  <strong>{CONTACT_STATUS_LABELS[activeMessage.status]}</strong>
                </div>
                <div className="adm-sp-meta-tile is-gold">
                  <span className="adm-sp-meta-kicker">2 · Rubrique</span>
                  <strong>{CONTACT_TOPIC_LABELS[activeMessage.topic].FR}</strong>
                </div>
                <div className="adm-sp-meta-tile is-sky">
                  <span className="adm-sp-meta-kicker">3 · Réception ({activeMessage.locale})</span>
                  <strong>{formatContactDateTime(activeMessage.createdAt)}</strong>
                </div>
              </div>

              <div
                className="adm-reader-body"
                dir={activeMessage.locale === 'AR' ? 'rtl' : 'ltr'}
              >
                <p>{activeMessage.message}</p>
              </div>

              <div className="adm-reader-section">
                <span className="adm-section-caption">Statut de traitement</span>
                <div className="adm-status-pills">
                  {(
                    [
                      ['unread', 'Non lu'],
                      ['read', 'Lu'],
                      ['replied', 'Répondu'],
                      ['archived', 'Archivé'],
                    ] as const
                  ).map(([st, label]) => (
                    <button
                      key={st}
                      type="button"
                      disabled={savingId === activeMessage.id}
                      className={`adm-status-btn ${activeMessage.status === st ? 'is-active' : ''}`}
                      onClick={() =>
                        void patchMessage(
                          activeMessage.id,
                          { status: st },
                          `Statut mis à jour : ${label}.`,
                        )
                      }
                    >
                      {st === 'archived' ? <Archive size={13} aria-hidden="true" /> : null}
                      <span>{label}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="adm-reader-section">
                <label htmlFor="adm-msg-note" className="adm-section-caption">
                  Note interne d’équipe
                </label>
                <div className="adm-field">
                  <textarea
                    id="adm-msg-note"
                    rows={3}
                    value={noteDraft}
                    onChange={(e) => setNoteDraft(e.target.value)}
                    placeholder="Ex. : Rappelé par téléphone le…, dossier transmis…"
                  />
                </div>

                <div className="adm-reader-foot">
                  <button
                    type="button"
                    className="adm-btn adm-btn--primary adm-btn--sm"
                    disabled={savingId === activeMessage.id}
                    onClick={() =>
                      void patchMessage(
                        activeMessage.id,
                        { adminNote: noteDraft },
                        'Note interne enregistrée.',
                      )
                    }
                  >
                    <Save size={14} aria-hidden="true" />
                    <span>Enregistrer la note</span>
                  </button>

                  {confirmDeleteId === activeMessage.id ? (
                    <div className="adm-confirm-inline">
                      <button
                        type="button"
                        className="adm-btn adm-btn--danger adm-btn--sm"
                        disabled={savingId === activeMessage.id}
                        onClick={() => void handleDelete(activeMessage.id)}
                      >
                        Confirmer suppression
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
                      className="adm-btn adm-btn--danger-ghost adm-btn--sm"
                      onClick={() => setConfirmDeleteId(activeMessage.id)}
                    >
                      <Trash2 size={14} aria-hidden="true" />
                      <span>Supprimer</span>
                    </button>
                  )}
                </div>
              </div>
            </motion.article>
          )}
        </section>
      </div>
    </div>
  )
}
