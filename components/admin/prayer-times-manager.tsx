'use client'

import { useMemo, useState } from 'react'
import Link from 'next/link'
import { motion, useReducedMotion } from 'framer-motion'
import AlertCircle from 'reicon-react/icons/AlertCircle'
import ArrowUpRight from 'reicon-react/icons/ArrowUpRight'
import Check from 'reicon-react/icons/Check'
import CloudSun from 'reicon-react/icons/CloudSun'
import Moon from 'reicon-react/icons/Moon'
import RotateCcw from 'reicon-react/icons/RotateLeft'
import Save from 'reicon-react/icons/Save'
import Sun from 'reicon-react/icons/Sun'
import Sunrise from 'reicon-react/icons/Sunrise'
import Sunset from 'reicon-react/icons/Sunset'
import { useAdminShell } from '@/components/admin/admin-shell'
import { ADM_EASE } from '@/components/admin/motion'
import { AdminPageHeader } from '@/components/admin/ui'
import { PRAYER_SCHEDULE_UPDATED_EVENT } from '@/components/prayer-schedule-provider'
import {
  clockTimeToMinutes,
  isValidClockTime,
  type YoffPrayerSchedule,
} from '@/lib/prayer-times'

type PrayerSlotKey = 'fajr' | 'dhuhr' | 'asr' | 'maghrib' | 'isha'

const PRAYER_SLOTS: {
  key: PrayerSlotKey
  title: string
  callLabel: string
  icon: typeof Sunrise
}[] = [
  { key: 'fajr', title: 'Suba', callLabel: 'Salatou', icon: Sunrise },
  { key: 'dhuhr', title: 'Tisbar', callLabel: 'Appel', icon: Sun },
  { key: 'asr', title: 'Takussan', callLabel: 'Appel', icon: CloudSun },
  { key: 'maghrib', title: 'Timis', callLabel: 'Appel', icon: Sunset },
  { key: 'isha', title: 'Guéé', callLabel: 'Appel', icon: Moon },
]

function formatUpdatedAt(raw?: string | null): string {
  if (!raw) return 'Fiche de référence initiale'
  const dt = new Date(raw)
  if (Number.isNaN(dt.getTime())) return 'Fiche de référence initiale'
  try {
    return new Intl.DateTimeFormat('fr-FR', {
      day: '2-digit',
      month: 'long',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    }).format(dt)
  } catch {
    return raw
  }
}

export function AdminPrayerTimesManager({
  initialSchedule,
}: {
  initialSchedule: YoffPrayerSchedule
}) {
  const prefersReduced = useReducedMotion()
  const { onSessionExpired } = useAdminShell()

  const [saved, setSaved] = useState<YoffPrayerSchedule>(initialSchedule)
  const [draft, setDraft] = useState<YoffPrayerSchedule>(initialSchedule)
  const [saving, setSaving] = useState(false)
  const [feedback, setFeedback] = useState<{ kind: 'ok' | 'err'; text: string } | null>(null)

  const isDirty = useMemo(() => {
    if (draft.gregorian !== saved.gregorian || draft.hijriWolof !== saved.hijriWolof) {
      return true
    }
    return PRAYER_SLOTS.some(
      ({ key }) =>
        draft[key].time !== saved[key].time || draft[key].call !== saved[key].call,
    )
  }, [draft, saved])

  const updateSlot = (key: PrayerSlotKey, field: 'time' | 'call', value: string) => {
    setFeedback(null)
    setDraft((prev) => ({
      ...prev,
      [key]: {
        ...prev[key],
        [field]: value,
      },
    }))
  }

  const handleReset = () => {
    setDraft(saved)
    setFeedback(null)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setFeedback(null)

    if (!draft.gregorian.trim() || !draft.hijriWolof.trim()) {
      setFeedback({
        kind: 'err',
        text: 'Renseignez la date grégorienne et la date lunaire / wolof sur la fiche.',
      })
      return
    }

    for (const slot of PRAYER_SLOTS) {
      const s = draft[slot.key]
      if (!isValidClockTime(s.time) || !isValidClockTime(s.call)) {
        setFeedback({
          kind: 'err',
          text: `Format invalide pour ${slot.title} (utilisez HH:MM).`,
        })
        return
      }
      if (clockTimeToMinutes(s.call) > clockTimeToMinutes(s.time)) {
        setFeedback({
          kind: 'err',
          text: `${slot.callLabel} de ${slot.title} (${s.call}) doit précéder l’heure de prière (${s.time}).`,
        })
        return
      }
    }

    for (let i = 1; i < PRAYER_SLOTS.length; i++) {
      const prev = PRAYER_SLOTS[i - 1]
      const curr = PRAYER_SLOTS[i]
      if (clockTimeToMinutes(draft[curr.key].time) <= clockTimeToMinutes(draft[prev.key].time)) {
        setFeedback({
          kind: 'err',
          text: `Ordre chronologique invalide : ${curr.title} doit être après ${prev.title}.`,
        })
        return
      }
    }

    setSaving(true)
    try {
      const res = await fetch('/api/admin/prayer-times', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          mosqueLabel: draft.mosqueLabel,
          gregorian: draft.gregorian.trim(),
          hijriWolof: draft.hijriWolof.trim(),
          fajr: draft.fajr,
          dhuhr: draft.dhuhr,
          asr: draft.asr,
          maghrib: draft.maghrib,
          isha: draft.isha,
        }),
      })

      if (res.status === 401) {
        onSessionExpired()
        return
      }

      const payload = (await res.json()) as {
        schedule?: YoffPrayerSchedule
        error?: string
      }

      if (!res.ok || !payload.schedule) {
        setFeedback({
          kind: 'err',
          text: payload.error || 'Impossible d’enregistrer les horaires.',
        })
        return
      }

      setSaved(payload.schedule)
      setDraft(payload.schedule)
      setFeedback({
        kind: 'ok',
        text: 'Horaires enregistrés et publiés sur tout le site.',
      })

      if (typeof window !== 'undefined') {
        window.dispatchEvent(
          new CustomEvent(PRAYER_SCHEDULE_UPDATED_EVENT, { detail: payload.schedule }),
        )
      }
    } catch {
      setFeedback({
        kind: 'err',
        text: 'Erreur réseau lors de la sauvegarde. Réessayez.',
      })
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="adm-page">
      <AdminPageHeader
        title="Horaires de prière"
        description="Remplissez directement la fiche de la Grande Mosquée Layène comme sur l’affiche officielle. Chaque sauvegarde met à jour tout le site."
        actions={
          <Link
            href="/horaires-priere"
            target="_blank"
            rel="noreferrer"
            className="adm-btn adm-btn-secondary"
          >
            <span>Voir sur le site</span>
            <ArrowUpRight size={15} aria-hidden="true" />
          </Link>
        }
      />

      <form onSubmit={handleSubmit} className="adm-prayer-layout">
        {/* LEFT — Interactive poster sheet matching the Grande Mosquée Layène affiche */}
        <motion.section
          className="adm-prayer-sheet"
          aria-label="Fiche officielle des heures de prières"
          initial={prefersReduced ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: ADM_EASE }}
        >
          {/* Poster header */}
          <div className="adm-sheet-header">
            <p className="adm-sheet-title">HEURES DE PRIÈRES</p>
            <p className="adm-sheet-mosque">{draft.mosqueLabel.replace(/\s*\(Yoff\)\s*$/i, '')}</p>
            <span className="adm-sheet-rule" aria-hidden="true" />
            <input
              type="text"
              className="adm-sheet-gregorian-input"
              value={draft.gregorian}
              maxLength={60}
              onChange={(e) => {
                setFeedback(null)
                setDraft((prev) => ({ ...prev, gregorian: e.target.value }))
              }}
              aria-label="Date grégorienne de l’affiche"
              placeholder="ex. Vendredi 25 décembre 2026"
              required
            />
          </div>

          {/* Table frame (2 columns like the affiche) */}
          <div className="adm-sheet-table">
            <div className="adm-sheet-colhead">
              <div className="adm-sheet-colhead-left">
                <input
                  type="text"
                  className="adm-sheet-hijri-input"
                  value={draft.hijriWolof}
                  maxLength={60}
                  onChange={(e) => {
                    setFeedback(null)
                    setDraft((prev) => ({ ...prev, hijriWolof: e.target.value }))
                  }}
                  aria-label="Date lunaire / wolof"
                  placeholder="ex. 15 Ndeyi Koor 1448"
                  required
                />
              </div>
              <div className="adm-sheet-colhead-right">
                <span>Heures de Prières</span>
              </div>
            </div>

            {PRAYER_SLOTS.map((slot, index) => {
              const Icon = slot.icon
              const entry = draft[slot.key]
              const prevSlot = index > 0 ? PRAYER_SLOTS[index - 1] : null
              const timeMins = isValidClockTime(entry.time) ? clockTimeToMinutes(entry.time) : null
              const callMins = isValidClockTime(entry.call) ? clockTimeToMinutes(entry.call) : null
              const diff = timeMins !== null && callMins !== null ? timeMins - callMins : null
              const outOfOrder =
                prevSlot !== null &&
                timeMins !== null &&
                isValidClockTime(draft[prevSlot.key].time) &&
                timeMins <= clockTimeToMinutes(draft[prevSlot.key].time)
              const isInvalid = (diff !== null && diff < 0) || outOfOrder

              return (
                <div
                  key={slot.key}
                  className={`adm-sheet-row ${isInvalid ? 'is-invalid' : ''}`}
                >
                  <div className="adm-sheet-cell-left">
                    <div className="adm-sheet-prayer-name-row">
                      <Icon size={17} className="adm-sheet-prayer-icon" aria-hidden="true" />
                      <span className="adm-sheet-prayer-name">{slot.title}</span>
                      {diff !== null && diff >= 0 ? (
                        <span className="adm-sheet-diff">−{diff} min</span>
                      ) : null}
                    </div>

                    <label className="adm-sheet-call-line">
                      <span className="adm-sheet-call-label">{slot.callLabel} :</span>
                      <input
                        type="time"
                        className="adm-sheet-call-input"
                        value={entry.call}
                        onChange={(e) => updateSlot(slot.key, 'call', e.target.value)}
                        aria-label={`${slot.callLabel} de ${slot.title}`}
                        required
                      />
                    </label>
                  </div>

                  <div className="adm-sheet-cell-right">
                    <input
                      type="time"
                      className="adm-sheet-time-input"
                      value={entry.time}
                      onChange={(e) => updateSlot(slot.key, 'time', e.target.value)}
                      aria-label={`Heure de prière ${slot.title}`}
                      required
                    />
                  </div>
                </div>
              )
            })}
          </div>
        </motion.section>

        {/* RIGHT — Sticky actions & live top-bar preview */}
        <aside className="adm-prayer-aside">
          <div className="adm-card adm-prayer-publish-card">
            <div className="adm-prayer-status-row">
              <span
                className={`adm-prayer-status-pill ${isDirty ? 'is-dirty' : 'is-synced'}`}
              >
                <span className="adm-prayer-status-dot" aria-hidden="true" />
                {isDirty ? 'Modifications non enregistrées' : 'À jour sur tout le site'}
              </span>
            </div>

            <p className="adm-prayer-updated-meta">
              Dernière mise à jour : <strong>{formatUpdatedAt(saved.updatedAt)}</strong>
            </p>

            {feedback ? (
              <div
                role="status"
                className={`adm-prayer-feedback ${
                  feedback.kind === 'ok' ? 'is-ok' : 'is-err'
                }`}
              >
                {feedback.kind === 'ok' ? (
                  <Check size={16} aria-hidden="true" />
                ) : (
                  <AlertCircle size={16} aria-hidden="true" />
                )}
                <span>{feedback.text}</span>
              </div>
            ) : null}

            <div className="adm-prayer-aside-actions">
              <button
                type="submit"
                className="adm-btn adm-btn-primary adm-btn-block"
                disabled={saving || !isDirty}
              >
                <Save size={15} aria-hidden="true" />
                <span>
                  {saving ? 'Enregistrement…' : 'Enregistrer & publier'}
                </span>
              </button>

              <button
                type="button"
                className="adm-btn adm-btn-secondary adm-btn-block"
                onClick={handleReset}
                disabled={!isDirty || saving}
              >
                <RotateCcw size={15} aria-hidden="true" />
                <span>Annuler les modifications</span>
              </button>
            </div>
          </div>

          <div className="adm-prayer-preview" aria-label="Aperçu de la barre publique">
            <div className="adm-prayer-preview-top">
              <span className="adm-prayer-preview-badge">
                <span className="adm-prayer-preview-dot" aria-hidden="true" />
                Aperçu barre du site
              </span>
            </div>

            <div className="adm-prayer-preview-meta-stack">
              <span className="adm-prayer-preview-city">{draft.mosqueLabel}</span>
              <span className="adm-prayer-preview-date">{draft.hijriWolof}</span>
            </div>

            <div className="adm-prayer-preview-list">
              {PRAYER_SLOTS.map((slot) => (
                <span key={slot.key} className="adm-prayer-preview-item">
                  <span className="adm-prayer-preview-name">{slot.title}</span>
                  <strong>{draft[slot.key].time || '--:--'}</strong>
                </span>
              ))}
            </div>
          </div>

          <p className="adm-prayer-tip">
            Cliquez directement sur une date ou une heure dans la fiche pour la modifier. La barre supérieure, l’accueil et la page Horaires sont actualisés dès la sauvegarde.
          </p>
        </aside>
      </form>
    </div>
  )
}
