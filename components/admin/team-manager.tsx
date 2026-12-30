'use client'

import { useMemo, useRef, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import AlertCircle from 'reicon-react/icons/AlertCircle'
import ArrowDown from 'reicon-react/icons/ArrowDown'
import ArrowLeft from 'reicon-react/icons/ArrowLeft'
import ArrowUp from 'reicon-react/icons/ArrowUp'
import ArrowUpRight from 'reicon-react/icons/ArrowUpRight'
import Camera from 'reicon-react/icons/Camera'
import Check from 'reicon-react/icons/Check'
import CloudUpload from 'reicon-react/icons/CloudUpload'
import Coins from 'reicon-react/icons/Coins'
import Crown from 'reicon-react/icons/Crown'
import Edit3 from 'reicon-react/icons/Edit'
import Eye from 'reicon-react/icons/Eye'
import EyeOff from 'reicon-react/icons/EyeOff'
import FileText from 'reicon-react/icons/FileText'
import ImageOff from 'reicon-react/icons/ImageMinus'
import ImagePlus from 'reicon-react/icons/ImagePlus'
import Languages from 'reicon-react/icons/Translate'
import Loader2 from 'reicon-react/icons/Loader'
import MessageSquare from 'reicon-react/icons/MessageSquare'
import Plus from 'reicon-react/icons/Plus'
import Save from 'reicon-react/icons/Save'
import Search from 'reicon-react/icons/Search'
import ShieldCheck from 'reicon-react/icons/ShieldCheck'
import Star from 'reicon-react/icons/Star'
import Trash2 from 'reicon-react/icons/Trash2'
import Users from 'reicon-react/icons/Users'
import Video from 'reicon-react/icons/Video'
import { useAdminShell } from '@/components/admin/admin-shell'
import { ADM_EASE } from '@/components/admin/motion'
import {
  AdminBadge,
  AdminCard,
  AdminEmptyState,
  AdminKpiCard,
  AdminPageHeader,
} from '@/components/admin/ui'
import {
  slugifyTeamName,
  TEAM_ICON_KEYS,
  TEAM_ICON_LABELS,
  TEAM_POLES,
  TEAM_TONE_LABELS,
  TEAM_TONES,
  type TeamIconKey,
  type TeamMemberRecord,
  type TeamMemberType,
  type TeamPole,
  type TeamTone,
} from '@/lib/team-content'

const MAX_PHOTO_BYTES = 5 * 1024 * 1024
const ACCEPTED_TYPES = ['image/jpeg', 'image/png', 'image/webp', 'image/avif']

const POLE_LABELS: Record<TeamPole, string> = {
  direction: 'Direction',
  media: 'Média & Visuel',
  'edition-tech': 'Tech & Édition',
}

const POLE_BADGES: Record<TeamPole, string> = {
  direction: 'Direction',
  media: 'Média',
  'edition-tech': 'Édition',
}

const ICON_COMPONENTS = {
  crown: Crown,
  message: MessageSquare,
  coins: Coins,
  camera: Camera,
  video: Video,
  document: FileText,
  translate: Languages,
  shield: ShieldCheck,
} as const

type FormState = {
  id: number | null
  slug: string
  slugTouched: boolean
  name: string
  memberType: TeamMemberType
  pole: TeamPole
  tone: TeamTone
  icon: TeamIconKey | ''
  rolesFr: string
  rolesAr: string
  rolesWo: string
  photoUrl: string
  photoPublicId: string
  hideAvatar: boolean
  featured: boolean
  sortOrder: string
  isActive: boolean
}

function emptyForm(defaultType: TeamMemberType = 'responsable', nextOrder = 100): FormState {
  const isCollab = defaultType === 'collaborateur'
  return {
    id: null,
    slug: '',
    slugTouched: false,
    name: '',
    memberType: defaultType,
    pole: 'edition-tech',
    tone: 'ocean',
    icon: isCollab ? '' : 'document',
    rolesFr: isCollab ? 'Collaborateur' : '',
    rolesAr: isCollab ? 'متعاون' : '',
    rolesWo: isCollab ? 'Jàppalekat' : '',
    photoUrl: '',
    photoPublicId: '',
    hideAvatar: false,
    featured: false,
    sortOrder: String(nextOrder),
    isActive: true,
  }
}

function fromMember(member: TeamMemberRecord): FormState {
  return {
    id: member.id,
    slug: member.slug,
    slugTouched: true,
    name: member.name,
    memberType: member.memberType,
    pole: member.pole,
    tone: member.tone,
    icon: member.icon ?? '',
    rolesFr: member.rolesFr.join('\n'),
    rolesAr: member.rolesAr.join('\n'),
    rolesWo: member.rolesWo.join('\n'),
    photoUrl: member.photoUrl ?? '',
    photoPublicId: member.photoPublicId ?? '',
    hideAvatar: member.hideAvatar,
    featured: member.featured,
    sortOrder: String(member.sortOrder),
    isActive: member.isActive,
  }
}

function parseLines(raw: string): string[] {
  return raw
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean)
    .slice(0, 4)
}

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} o`
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} Ko`
  return `${(bytes / (1024 * 1024)).toFixed(1).replace('.', ',')} Mo`
}

export function AdminTeamManager({
  initialMembers,
  cloudinaryConfigured,
  dbReady,
}: {
  initialMembers: TeamMemberRecord[]
  cloudinaryConfigured: boolean
  dbReady: boolean
}) {
  const prefersReduced = useReducedMotion()
  const { onSessionExpired } = useAdminShell()
  const fileInputRef = useRef<HTMLInputElement | null>(null)

  const [members, setMembers] = useState<TeamMemberRecord[]>(initialMembers)
  const [typeFilter, setTypeFilter] = useState<'all' | TeamMemberType>('all')
  const [searchQuery, setSearchQuery] = useState('')
  const [feedback, setFeedback] = useState<{ kind: 'ok' | 'err'; text: string } | null>(null)

  // Editor state
  const [mode, setMode] = useState<'list' | 'editor'>('list')
  const [roleTab, setRoleTab] = useState<'FR' | 'AR' | 'WO'>('FR')
  const [form, setForm] = useState<FormState>(() => emptyForm())
  const [saving, setSaving] = useState(false)
  const [uploading, setUploading] = useState(false)
  const [dragActive, setDragActive] = useState(false)
  const [uploadMeta, setUploadMeta] = useState<string | null>(null)
  const [unsavedPublicIds, setUnsavedPublicIds] = useState<string[]>([])
  const [confirmDeleteId, setConfirmDeleteId] = useState<number | null>(null)
  const [busyRowId, setBusyRowId] = useState<number | null>(null)

  const stats = useMemo(() => {
    const responsables = members.filter((m) => m.memberType === 'responsable').length
    const collaborateurs = members.filter((m) => m.memberType === 'collaborateur').length
    const withPhotos = members.filter((m) => Boolean(m.photoUrl)).length
    return {
      total: members.length,
      responsables,
      collaborateurs,
      withPhotos,
    }
  }, [members])

  const filteredMembers = useMemo(() => {
    const q = searchQuery.trim().toLowerCase()
    return members.filter((m) => {
      if (typeFilter !== 'all' && m.memberType !== typeFilter) return false
      if (!q) return true
      return (
        m.name.toLowerCase().includes(q) ||
        m.rolesFr.some((r) => r.toLowerCase().includes(q)) ||
        POLE_LABELS[m.pole].toLowerCase().includes(q)
      )
    })
  }, [members, typeFilter, searchQuery])

  const sortMembersList = (list: TeamMemberRecord[]) =>
    [...list].sort((a, b) => {
      const ta = a.memberType === 'responsable' ? 0 : 1
      const tb = b.memberType === 'responsable' ? 0 : 1
      if (ta !== tb) return ta - tb
      if (a.sortOrder !== b.sortOrder) return a.sortOrder - b.sortOrder
      return a.id - b.id
    })

  const cleanupUnsavedUploads = async (ids: string[]) => {
    for (const publicId of ids) {
      try {
        await fetch('/api/admin/team/upload', {
          method: 'DELETE',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ publicId }),
        })
      } catch {
        // non-blocking cleanup
      }
    }
  }

  const openCreate = (defaultType: TeamMemberType = 'responsable') => {
    const sameType = members.filter((m) => m.memberType === defaultType)
    const maxOrder = sameType.reduce((max, m) => Math.max(max, m.sortOrder), 0)
    setForm(emptyForm(defaultType, maxOrder + 10))
    setRoleTab('FR')
    setUploadMeta(null)
    setUnsavedPublicIds([])
    setFeedback(null)
    setMode('editor')
  }

  const openEdit = (member: TeamMemberRecord) => {
    setForm(fromMember(member))
    setRoleTab('FR')
    setUploadMeta(null)
    setUnsavedPublicIds([])
    setFeedback(null)
    setMode('editor')
  }

  const cancelEditor = async () => {
    if (unsavedPublicIds.length > 0) {
      await cleanupUnsavedUploads(unsavedPublicIds)
    }
    setUnsavedPublicIds([])
    setUploadMeta(null)
    setMode('list')
  }

  const handleFileUpload = async (file: File) => {
    setFeedback(null)

    if (!cloudinaryConfigured) {
      setFeedback({
        kind: 'err',
        text: 'Cloudinary n’est pas encore configuré côté serveur (.env).',
      })
      return
    }

    if (!ACCEPTED_TYPES.includes(file.type)) {
      setFeedback({
        kind: 'err',
        text: 'Format non pris en charge. Utilisez une image JPG, PNG, WebP ou AVIF.',
      })
      return
    }

    if (file.size <= 0 || file.size > MAX_PHOTO_BYTES) {
      setFeedback({
        kind: 'err',
        text: 'La photo doit faire moins de 5 Mo.',
      })
      return
    }

    setUploading(true)
    try {
      const fd = new FormData()
      fd.append('file', file)

      const res = await fetch('/api/admin/team/upload', {
        method: 'POST',
        body: fd,
      })

      if (res.status === 401) {
        onSessionExpired()
        return
      }

      const payload = (await res.json().catch(() => null)) as {
        url?: string
        publicId?: string
        width?: number
        height?: number
        format?: string
        bytes?: number
        error?: string
      } | null

      if (!res.ok || !payload?.url || !payload?.publicId) {
        setFeedback({
          kind: 'err',
          text: payload?.error || 'Échec de l’envoi vers Cloudinary.',
        })
        return
      }

      // Track unsaved uploaded asset so canceling cleans it up
      setUnsavedPublicIds((prev) => [...prev, payload.publicId!])
      setForm((prev) => ({
        ...prev,
        photoUrl: payload.url!,
        photoPublicId: payload.publicId!,
        hideAvatar: false,
      }))
      setUploadMeta(
        `${(payload.format || 'img').toUpperCase()} · ${formatBytes(payload.bytes || file.size)}${
          payload.width && payload.height ? ` · ${payload.width}×${payload.height}` : ''
        }`,
      )
      setFeedback({ kind: 'ok', text: 'Photo téléversée via Cloudinary. Pensez à enregistrer.' })
    } catch {
      setFeedback({ kind: 'err', text: 'Erreur réseau lors du téléversement.' })
    } finally {
      setUploading(false)
      if (fileInputRef.current) fileInputRef.current.value = ''
    }
  }

  const handleRemovePhoto = () => {
    setForm((prev) => ({ ...prev, photoUrl: '', photoPublicId: '' }))
    setUploadMeta(null)
  }

  const handleSave = async (event: React.FormEvent) => {
    event.preventDefault()
    setFeedback(null)

    const payload = {
      name: form.name.trim(),
      slug: form.slugTouched ? form.slug.trim() : undefined,
      memberType: form.memberType,
      pole: form.pole,
      tone: form.tone,
      icon: form.icon || null,
      rolesFr: parseLines(form.rolesFr),
      rolesAr: parseLines(form.rolesAr),
      rolesWo: parseLines(form.rolesWo),
      photoUrl: form.hideAvatar ? null : form.photoUrl.trim() || null,
      photoPublicId: form.hideAvatar || !form.photoUrl.trim() ? null : form.photoPublicId.trim() || null,
      hideAvatar: form.hideAvatar,
      featured: form.memberType === 'responsable' ? form.featured : false,
      sortOrder: Number.parseInt(form.sortOrder, 10) || 0,
      isActive: form.isActive,
    }

    if (payload.name.length < 2) {
      setFeedback({ kind: 'err', text: 'Le nom du membre est requis (2 caractères min).' })
      return
    }

    if (payload.memberType === 'responsable' && payload.rolesFr.length === 0) {
      setRoleTab('FR')
      setFeedback({
        kind: 'err',
        text: 'Renseignez au moins un rôle en français pour un responsable.',
      })
      return
    }

    setSaving(true)
    try {
      const isEdit = form.id !== null
      const endpoint = isEdit ? `/api/admin/team/${form.id}` : '/api/admin/team'
      const method = isEdit ? 'PATCH' : 'POST'

      const res = await fetch(endpoint, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })

      if (res.status === 401) {
        onSessionExpired()
        return
      }

      const data = (await res.json().catch(() => null)) as {
        member?: TeamMemberRecord
        error?: string
      } | null

      if (!res.ok || !data?.member) {
        setFeedback({ kind: 'err', text: data?.error || 'Impossible d’enregistrer ce membre.' })
        return
      }

      // Clean up any other intermediate uploads replaced before saving
      const orphaned = unsavedPublicIds.filter((pid) => pid !== data.member!.photoPublicId)
      if (orphaned.length > 0) {
        void cleanupUnsavedUploads(orphaned)
      }

      setMembers((prev) =>
        sortMembersList(
          isEdit
            ? prev.map((m) => (m.id === data.member!.id ? data.member! : m))
            : [...prev, data.member!],
        ),
      )
      setUnsavedPublicIds([])
      setUploadMeta(null)
      setMode('list')
      setFeedback({
        kind: 'ok',
        text: isEdit
          ? `« ${data.member.name} » mis à jour.`
          : `« ${data.member.name} » ajouté à l’équipe.`,
      })
    } catch {
      setFeedback({ kind: 'err', text: 'Erreur réseau lors de l’enregistrement.' })
    } finally {
      setSaving(false)
    }
  }

  const handleQuickPatch = async (
    member: TeamMemberRecord,
    overrides: Partial<{ isActive: boolean; featured: boolean; sortOrder: number }>,
  ) => {
    setBusyRowId(member.id)
    setFeedback(null)
    try {
      const res = await fetch(`/api/admin/team/${member.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: member.name,
          slug: member.slug,
          memberType: member.memberType,
          pole: member.pole,
          tone: member.tone,
          icon: member.icon,
          rolesFr: member.rolesFr,
          rolesAr: member.rolesAr,
          rolesWo: member.rolesWo,
          photoUrl: member.photoUrl,
          photoPublicId: member.photoPublicId,
          hideAvatar: member.hideAvatar,
          featured: overrides.featured ?? member.featured,
          sortOrder: overrides.sortOrder ?? member.sortOrder,
          isActive: overrides.isActive ?? member.isActive,
        }),
      })
      if (res.status === 401) {
        onSessionExpired()
        return
      }
      const data = (await res.json().catch(() => null)) as {
        member?: TeamMemberRecord
        error?: string
      } | null
      if (!res.ok || !data?.member) {
        setFeedback({ kind: 'err', text: data?.error || 'Action impossible.' })
        return
      }
      setMembers((prev) =>
        sortMembersList(prev.map((m) => (m.id === data.member!.id ? data.member! : m))),
      )
    } catch {
      setFeedback({ kind: 'err', text: 'Erreur réseau.' })
    } finally {
      setBusyRowId(null)
    }
  }

  const handleDelete = async (member: TeamMemberRecord) => {
    setBusyRowId(member.id)
    setFeedback(null)
    try {
      const res = await fetch(`/api/admin/team/${member.id}`, { method: 'DELETE' })
      if (res.status === 401) {
        onSessionExpired()
        return
      }
      const data = (await res.json().catch(() => null)) as { error?: string } | null
      if (!res.ok) {
        setFeedback({ kind: 'err', text: data?.error || 'Suppression impossible.' })
        return
      }
      setMembers((prev) => prev.filter((m) => m.id !== member.id))
      setConfirmDeleteId(null)
      setFeedback({ kind: 'ok', text: `« ${member.name} » retiré de l’équipe.` })
    } catch {
      setFeedback({ kind: 'err', text: 'Erreur réseau.' })
    } finally {
      setBusyRowId(null)
    }
  }

  const previewRoles = parseLines(form.rolesFr)
  const PreviewIcon = form.icon ? ICON_COMPONENTS[form.icon] : Users
  const previewPrimaryRole =
    previewRoles[0] || (form.memberType === 'collaborateur' ? 'Collaborateur' : 'Fonction')

  return (
    <div className="adm-page">
      <AdminPageHeader
        title="Gestion de l’équipe"
        description="Ajoutez, modifiez, ordonnez les responsables et collaborateurs et importez leurs photos via Cloudinary."
        actions={
          mode === 'list' ? (
            <>
              <Link
                href="/a-propos#equipe"
                target="_blank"
                rel="noopener noreferrer"
                className="adm-btn adm-btn--secondary"
              >
                <Eye size={15} aria-hidden="true" />
                <span>Voir sur le site</span>
                <ArrowUpRight size={14} aria-hidden="true" />
              </Link>
              <button
                type="button"
                className="adm-btn adm-btn--primary"
                onClick={() => openCreate('responsable')}
              >
                <Plus size={15} aria-hidden="true" />
                <span>Nouveau membre</span>
              </button>
            </>
          ) : (
            <button
              type="button"
              className="adm-btn adm-btn--secondary"
              onClick={() => void cancelEditor()}
            >
              <ArrowLeft size={15} aria-hidden="true" />
              <span>Retour à la liste</span>
            </button>
          )
        }
      />

      {!dbReady ? (
        <div className="adm-alert adm-alert--warning" role="alert">
          <AlertCircle size={16} aria-hidden="true" />
          <span>
            La table <code>team_members</code> n’est pas encore disponible. Lancez la migration{' '}
            <code>corepack pnpm run db:migrate</code> pour activer la gestion dynamique.
          </span>
        </div>
      ) : null}

      {!cloudinaryConfigured ? (
        <div className="adm-alert adm-alert--warning" role="status">
          <AlertCircle size={16} aria-hidden="true" />
          <span>
            Upload Cloudinary inactif : ajoutez <code>CLOUDINARY_CLOUD_NAME</code>,{' '}
            <code>CLOUDINARY_API_KEY</code> et <code>CLOUDINARY_API_SECRET</code> dans votre{' '}
            <code>.env</code> pour activer l’envoi de photos.
          </span>
        </div>
      ) : null}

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
            key="team-list"
            initial={prefersReduced ? false : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReduced ? undefined : { opacity: 0, y: -4 }}
            transition={{ duration: 0.16, ease: ADM_EASE }}
          >
            <div className="adm-kpi-grid adm-team-kpis">
              <AdminKpiCard
                label="Total membres"
                value={stats.total}
                sublabel="Actifs et masqués"
                icon={<Users size={17} />}
                tone="navy"
              />
              <AdminKpiCard
                label="Responsables"
                value={stats.responsables}
                sublabel="Équipe dirigeante & pôles"
                icon={<Crown size={17} />}
                tone="default"
              />
              <AdminKpiCard
                label="Collaborateurs"
                value={stats.collaborateurs}
                sublabel="Soutien & engagement"
                icon={<ShieldCheck size={17} />}
                tone="gold"
              />
              <AdminKpiCard
                label="Photos Cloudinary"
                value={`${stats.withPhotos} / ${stats.total}`}
                sublabel={cloudinaryConfigured ? 'Upload signé actif' : 'Config .env requise'}
                icon={<ImagePlus size={17} />}
                tone={cloudinaryConfigured ? 'success' : 'warning'}
              />
            </div>

            <AdminCard
              title="Annuaire de l’équipe"
              subtitle="Cliquez sur un membre pour modifier ses informations ou importer sa photo."
              noPadding
              action={
                <div className="adm-team-toolbar">
                  <div className="adm-segmented" role="tablist" aria-label="Filtrer par type">
                    {(
                      [
                        ['all', `Tous (${stats.total})`],
                        ['responsable', `Responsables (${stats.responsables})`],
                        ['collaborateur', `Collaborateurs (${stats.collaborateurs})`],
                      ] as const
                    ).map(([key, label]) => (
                      <button
                        key={key}
                        type="button"
                        role="tab"
                        aria-selected={typeFilter === key}
                        className={typeFilter === key ? 'is-active' : ''}
                        onClick={() => setTypeFilter(key)}
                      >
                        <span className="adm-segmented-label">{label}</span>
                      </button>
                    ))}
                  </div>

                  <div className="adm-search-input">
                    <Search size={15} aria-hidden="true" />
                    <input
                      type="search"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Rechercher un membre…"
                      aria-label="Rechercher un membre"
                    />
                  </div>
                </div>
              }
            >
              {filteredMembers.length === 0 ? (
                <div className="adm-card-body">
                  <AdminEmptyState
                    icon={<Users size={22} />}
                    title="Aucun membre trouvé"
                    description="Ajoutez un nouveau responsable ou collaborateur ou modifiez votre filtre."
                    action={
                      <button
                        type="button"
                        className="adm-btn adm-btn--primary"
                        onClick={() => openCreate('responsable')}
                      >
                        <Plus size={15} aria-hidden="true" />
                        <span>Ajouter un membre</span>
                      </button>
                    }
                  />
                </div>
              ) : (
                <div className="adm-table-wrap">
                  <table className="adm-table adm-clean-table">
                    <thead>
                      <tr>
                        <th>Membre</th>
                        <th>Type & pôle</th>
                        <th>Accueil</th>
                        <th>Ordre</th>
                        <th>Statut</th>
                        <th className="is-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredMembers.map((member) => {
                        const isBusy = busyRowId === member.id
                        return (
                          <tr key={member.id}>
                            <td>
                              <div className="adm-team-cell">
                                <span
                                  className="adm-team-thumb"
                                  style={{ background: TEAM_TONE_LABELS[member.tone].swatch }}
                                >
                                  {member.hideAvatar ? (
                                    <ImageOff size={15} aria-label="Sans photo ni avatar" />
                                  ) : member.photoUrl ? (
                                    <Image
                                      src={member.photoUrl}
                                      alt={member.name}
                                      width={80}
                                      height={80}
                                      unoptimized={member.photoUrl.startsWith('https://')}
                                      className="adm-team-thumb-img"
                                    />
                                  ) : (
                                    <Users size={15} aria-hidden="true" />
                                  )}
                                </span>
                                <div className="adm-table-primary">
                                  <span className="adm-table-title">{member.name}</span>
                                  <span className="adm-table-sub adm-truncate">
                                    {member.rolesFr.join(' · ') || '—'}
                                  </span>
                                </div>
                              </div>
                            </td>
                            <td>
                              <div className="adm-team-badges">
                                <AdminBadge
                                  tone={member.memberType === 'responsable' ? 'info' : 'gold'}
                                >
                                  {member.memberType === 'responsable'
                                    ? 'Responsable'
                                    : 'Collaborateur'}
                                </AdminBadge>
                                {member.memberType === 'responsable' ? (
                                  <span className="adm-table-muted">{POLE_LABELS[member.pole]}</span>
                                ) : null}
                              </div>
                            </td>
                            <td>
                              {member.memberType === 'responsable' ? (
                                <button
                                  type="button"
                                  className={`adm-team-star-btn ${member.featured ? 'is-on' : ''}`}
                                  disabled={isBusy}
                                  onClick={() =>
                                    void handleQuickPatch(member, { featured: !member.featured })
                                  }
                                  title={
                                    member.featured
                                      ? 'Affiché sur l’accueil (cliquer pour retirer)'
                                      : 'Ajouter au carrousel d’accueil'
                                  }
                                  aria-label={
                                    member.featured
                                      ? 'Retirer de l’accueil'
                                      : 'Afficher sur l’accueil'
                                  }
                                >
                                  <Star size={14} fill={member.featured ? 'currentColor' : 'none'} />
                                </button>
                              ) : (
                                <span className="adm-table-muted">—</span>
                              )}
                            </td>
                            <td>
                              <div className="adm-team-order">
                                <button
                                  type="button"
                                  className="adm-icon-action"
                                  disabled={isBusy}
                                  aria-label="Monter"
                                  onClick={() =>
                                    void handleQuickPatch(member, {
                                      sortOrder: Math.max(0, member.sortOrder - 10),
                                    })
                                  }
                                >
                                  <ArrowUp size={13} />
                                </button>
                                <code>{member.sortOrder}</code>
                                <button
                                  type="button"
                                  className="adm-icon-action"
                                  disabled={isBusy}
                                  aria-label="Descendre"
                                  onClick={() =>
                                    void handleQuickPatch(member, {
                                      sortOrder: Math.min(9999, member.sortOrder + 10),
                                    })
                                  }
                                >
                                  <ArrowDown size={13} />
                                </button>
                              </div>
                            </td>
                            <td>
                              <button
                                type="button"
                                className="adm-team-status-btn"
                                disabled={isBusy}
                                onClick={() =>
                                  void handleQuickPatch(member, { isActive: !member.isActive })
                                }
                              >
                                <AdminBadge tone={member.isActive ? 'success' : 'neutral'}>
                                  {member.isActive ? 'Visible' : 'Masqué'}
                                </AdminBadge>
                              </button>
                            </td>
                            <td className="is-right">
                              <div className="adm-row-actions">
                                <button
                                  type="button"
                                  className="adm-icon-action"
                                  onClick={() => openEdit(member)}
                                  title="Modifier"
                                  aria-label={`Modifier ${member.name}`}
                                >
                                  <Edit3 size={14} />
                                </button>

                                {confirmDeleteId === member.id ? (
                                  <div className="adm-team-confirm">
                                    <button
                                      type="button"
                                      className="adm-btn adm-btn--danger adm-btn--sm"
                                      disabled={isBusy}
                                      onClick={() => void handleDelete(member)}
                                    >
                                      Suppr.
                                    </button>
                                    <button
                                      type="button"
                                      className="adm-btn adm-btn--secondary adm-btn--sm"
                                      onClick={() => setConfirmDeleteId(null)}
                                    >
                                      Non
                                    </button>
                                  </div>
                                ) : (
                                  <button
                                    type="button"
                                    className="adm-icon-action is-danger"
                                    onClick={() => setConfirmDeleteId(member.id)}
                                    title="Supprimer"
                                    aria-label={`Supprimer ${member.name}`}
                                  >
                                    <Trash2 size={14} />
                                  </button>
                                )}
                              </div>
                            </td>
                          </tr>
                        )
                      })}
                    </tbody>
                  </table>
                </div>
              )}
            </AdminCard>
          </motion.div>
        ) : (
          <motion.form
            key="team-editor"
            onSubmit={handleSave}
            className="adm-team-editor"
            initial={prefersReduced ? false : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReduced ? undefined : { opacity: 0, y: -4 }}
            transition={{ duration: 0.16, ease: ADM_EASE }}
          >
            <div className="adm-team-editor-main">
              <AdminCard
                title={form.id === null ? 'Nouveau membre' : `Modifier : ${form.name || 'Membre'}`}
                subtitle="Renseignez l’identité, le type, le pôle et les fonctions multilingues."
              >
                <div className="adm-team-form-grid">
                  <div className="adm-field adm-team-span-2">
                    <label htmlFor="team-name">Nom complet *</label>
                    <input
                      id="team-name"
                      type="text"
                      required
                      maxLength={120}
                      value={form.name}
                      onChange={(e) =>
                        setForm((prev) => ({
                          ...prev,
                          name: e.target.value,
                          slug: prev.slugTouched ? prev.slug : slugifyTeamName(e.target.value),
                        }))
                      }
                      placeholder="Ex. Atoumane Laye Thiaw"
                    />
                  </div>

                  <div className="adm-field">
                    <label htmlFor="team-type">Catégorie *</label>
                    <select
                      id="team-type"
                      value={form.memberType}
                      onChange={(e) => {
                        const nextType = e.target.value as TeamMemberType
                        setForm((prev) => ({
                          ...prev,
                          memberType: nextType,
                          featured: nextType === 'responsable' ? prev.featured : false,
                          rolesFr:
                            prev.rolesFr.trim() === '' && nextType === 'collaborateur'
                              ? 'Collaborateur'
                              : prev.rolesFr,
                          rolesAr:
                            prev.rolesAr.trim() === '' && nextType === 'collaborateur'
                              ? 'متعاون'
                              : prev.rolesAr,
                          rolesWo:
                            prev.rolesWo.trim() === '' && nextType === 'collaborateur'
                              ? 'Jàppalekat'
                              : prev.rolesWo,
                        }))
                      }}
                    >
                      <option value="responsable">Responsable</option>
                      <option value="collaborateur">Collaborateur</option>
                    </select>
                  </div>

                  <div className="adm-field">
                    <label htmlFor="team-pole">Pôle</label>
                    <select
                      id="team-pole"
                      value={form.pole}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, pole: e.target.value as TeamPole }))
                      }
                    >
                      {TEAM_POLES.map((pole) => (
                        <option key={pole} value={pole}>
                          {POLE_LABELS[pole]}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="adm-field">
                    <label htmlFor="team-icon">Icône métier</label>
                    <select
                      id="team-icon"
                      value={form.icon}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, icon: e.target.value as TeamIconKey | '' }))
                      }
                    >
                      <option value="">Automatique (Groupe)</option>
                      {TEAM_ICON_KEYS.map((iconKey) => (
                        <option key={iconKey} value={iconKey}>
                          {TEAM_ICON_LABELS[iconKey]}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="adm-field">
                    <label htmlFor="team-order">Ordre d’affichage</label>
                    <input
                      id="team-order"
                      type="number"
                      min={0}
                      max={9999}
                      value={form.sortOrder}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, sortOrder: e.target.value }))
                      }
                    />
                  </div>
                </div>

                {/* Multilingual Roles */}
                <div className="adm-team-roles-box">
                  <div className="adm-team-roles-head">
                    <span>Fonctions / titres (1 par ligne, max 4)</span>
                    <div className="adm-segmented" role="tablist">
                      {(['FR', 'AR', 'WO'] as const).map((lang) => (
                        <button
                          key={lang}
                          type="button"
                          role="tab"
                          aria-selected={roleTab === lang}
                          className={roleTab === lang ? 'is-active' : ''}
                          onClick={() => setRoleTab(lang)}
                        >
                          <span className="adm-segmented-label">{lang}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="adm-field">
                    <textarea
                      rows={3}
                      dir={roleTab === 'AR' ? 'rtl' : 'ltr'}
                      value={
                        roleTab === 'FR'
                          ? form.rolesFr
                          : roleTab === 'AR'
                            ? form.rolesAr
                            : form.rolesWo
                      }
                      onChange={(e) =>
                        setForm((prev) =>
                          roleTab === 'FR'
                            ? { ...prev, rolesFr: e.target.value }
                            : roleTab === 'AR'
                              ? { ...prev, rolesAr: e.target.value }
                              : { ...prev, rolesWo: e.target.value },
                        )
                      }
                      placeholder={
                        roleTab === 'FR'
                          ? 'Ex. Coordonnateur général\nResponsable Graphisme et identité visuelle'
                          : roleTab === 'AR'
                            ? 'مثال: المنسق العام'
                            : 'Misaal: Kooñkat bu mag bi'
                      }
                    />
                  </div>
                </div>

                {/* Tone Swatches */}
                <div className="adm-team-swatches-wrap">
                  <span className="adm-team-sublabel">Teinte visuelle de la carte</span>
                  <div className="adm-team-swatches" role="radiogroup" aria-label="Teinte visuelle">
                    {TEAM_TONES.map((tone) => {
                      const active = form.tone === tone
                      return (
                        <button
                          key={tone}
                          type="button"
                          role="radio"
                          aria-checked={active}
                          className={`adm-team-swatch ${active ? 'is-active' : ''}`}
                          onClick={() => setForm((prev) => ({ ...prev, tone }))}
                          title={TEAM_TONE_LABELS[tone].label}
                        >
                          <span style={{ background: TEAM_TONE_LABELS[tone].swatch }} />
                          <small>{TEAM_TONE_LABELS[tone].label.split(' ')[0]}</small>
                        </button>
                      )
                    })}
                  </div>
                </div>

                {/* Toggles */}
                <div className="adm-team-toggles">
                  <label className="adm-team-check">
                    <input
                      type="checkbox"
                      checked={form.isActive}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, isActive: e.target.checked }))
                      }
                    />
                    <span>
                      <strong>Membre visible</strong>
                      <small>Afficher sur /a-propos et sur l’accueil</small>
                    </span>
                  </label>

                  {form.memberType === 'responsable' ? (
                    <label className="adm-team-check">
                      <input
                        type="checkbox"
                        checked={form.featured}
                        onChange={(e) =>
                          setForm((prev) => ({ ...prev, featured: e.target.checked }))
                        }
                      />
                      <span>
                        <strong>À la une (carrousel accueil)</strong>
                        <small>Inclure dans l’aperçu horizontal de la page d’accueil</small>
                      </span>
                    </label>
                  ) : null}

                  <label className="adm-team-check">
                    <input
                      type="checkbox"
                      checked={form.hideAvatar}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, hideAvatar: e.target.checked }))
                      }
                    />
                    <span>
                      <strong>Sans photo ni avatar</strong>
                      <small>Carte typographique sobre (nom + titre uniquement)</small>
                    </span>
                  </label>
                </div>

                <div className="adm-team-form-footer">
                  <button
                    type="button"
                    className="adm-btn adm-btn--secondary"
                    onClick={() => void cancelEditor()}
                  >
                    Annuler
                  </button>
                  <button
                    type="submit"
                    className="adm-btn adm-btn--primary"
                    disabled={saving || uploading}
                  >
                    {saving ? (
                      <Loader2 size={15} className="adm-spin" aria-hidden="true" />
                    ) : (
                      <Save size={15} aria-hidden="true" />
                    )}
                    <span>{saving ? 'Enregistrement…' : 'Enregistrer'}</span>
                  </button>
                </div>
              </AdminCard>
            </div>

            {/* Side Panel: Custom Cloudinary Photo Uploader + Live Card Preview */}
            <aside className="adm-team-editor-side">
              <AdminCard
                title="Photo du membre"
                subtitle="Upload sécurisé Cloudinary côté serveur (JPG, PNG, WebP, AVIF · max 5 Mo)."
              >
                <div
                  className={`adm-team-dropzone ${dragActive ? 'is-drag' : ''} ${
                    !cloudinaryConfigured || form.hideAvatar ? 'is-disabled' : ''
                  }`}
                  onDragOver={(e) => {
                    e.preventDefault()
                    if (cloudinaryConfigured && !form.hideAvatar) setDragActive(true)
                  }}
                  onDragLeave={() => setDragActive(false)}
                  onDrop={(e) => {
                    e.preventDefault()
                    setDragActive(false)
                    const file = e.dataTransfer.files?.[0]
                    if (file && !form.hideAvatar) void handleFileUpload(file)
                  }}
                >
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/jpeg,image/png,image/webp,image/avif"
                    hidden
                    disabled={!cloudinaryConfigured || uploading || form.hideAvatar}
                    onChange={(e) => {
                      const file = e.target.files?.[0]
                      if (file) void handleFileUpload(file)
                    }}
                  />

                  <span className="adm-team-drop-icon" aria-hidden="true">
                    {uploading ? (
                      <Loader2 size={22} className="adm-spin" />
                    ) : (
                      <CloudUpload size={22} />
                    )}
                  </span>
                  <strong>
                    {form.hideAvatar
                      ? 'Mode sans photo activé'
                      : uploading
                        ? 'Envoi vers Cloudinary…'
                        : 'Glissez une photo ou cliquez'}
                  </strong>
                  <small>
                    {form.hideAvatar
                      ? 'Décochez « Sans photo ni avatar » pour importer un portrait.'
                      : 'Aucun widget tiers · validation binaire serveur'}
                  </small>

                  <div className="adm-team-drop-actions">
                    <button
                      type="button"
                      className="adm-btn adm-btn--secondary adm-btn--sm"
                      disabled={!cloudinaryConfigured || uploading || form.hideAvatar}
                      onClick={() => fileInputRef.current?.click()}
                    >
                      <ImagePlus size={14} aria-hidden="true" />
                      <span>{form.photoUrl ? 'Remplacer' : 'Choisir un fichier'}</span>
                    </button>

                    {form.photoUrl ? (
                      <button
                        type="button"
                        className="adm-btn adm-btn--danger-ghost adm-btn--sm"
                        disabled={uploading}
                        onClick={handleRemovePhoto}
                      >
                        <Trash2 size={14} aria-hidden="true" />
                        <span>Retirer</span>
                      </button>
                    ) : null}
                  </div>

                  {uploadMeta ? <span className="adm-team-upload-meta">{uploadMeta}</span> : null}
                </div>
              </AdminCard>

              <AdminCard title="Aperçu de la carte">
                <div
                  className={`adm-team-preview-card ${form.hideAvatar ? 'is-text-only' : ''}`}
                  style={{ background: TEAM_TONE_LABELS[form.tone].swatch }}
                >
                  {form.hideAvatar ? (
                    <div className="adm-team-preview-textonly">
                      <strong>{form.name || 'Nom du membre'}</strong>
                      <span className="adm-team-preview-rule" aria-hidden="true" />
                      <small>{previewPrimaryRole}</small>
                    </div>
                  ) : (
                    <>
                      {form.photoUrl ? (
                        <Image
                          src={form.photoUrl}
                          alt={form.name || 'Aperçu'}
                          fill
                          sizes="280px"
                          unoptimized={form.photoUrl.startsWith('https://')}
                          className="adm-team-preview-img"
                        />
                      ) : (
                        <span className="adm-team-preview-sil" aria-hidden="true">
                          <Users size={64} strokeWidth={1.1} />
                        </span>
                      )}

                      <span className="adm-team-preview-badge">
                        {form.memberType === 'collaborateur'
                          ? 'Collaborateur'
                          : POLE_BADGES[form.pole]}
                      </span>

                      <div className="adm-team-preview-pill">
                        <div>
                          <strong>{form.name || 'Nom du membre'}</strong>
                          <span>{previewPrimaryRole}</span>
                        </div>
                        <span className="adm-team-preview-icon" aria-hidden="true">
                          <PreviewIcon size={15} />
                        </span>
                      </div>
                    </>
                  )}
                </div>
                {!form.isActive ? (
                  <p className="adm-prayer-tip adm-team-hidden-note">
                    <EyeOff size={13} aria-hidden="true" /> Ce membre est actuellement masqué du site public.
                  </p>
                ) : null}
              </AdminCard>
            </aside>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  )
}
