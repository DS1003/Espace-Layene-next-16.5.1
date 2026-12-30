'use client'

import { useCallback, useEffect, useId, useMemo, useRef, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import ArrowUpRight from 'reicon-react/icons/ArrowUpRight'
import ChevronLeft from 'reicon-react/icons/ChevronLeft'
import ChevronRight from 'reicon-react/icons/ChevronRight'
import Coins from 'reicon-react/icons/Coins'
import Crown from 'reicon-react/icons/Crown'
import DocumentText from 'reicon-react/icons/DocumentText'
import ImagePlus from 'reicon-react/icons/ImagePlus'
import MessageText from 'reicon-react/icons/MessageText'
import ShieldCheck from 'reicon-react/icons/ShieldCheck'
import Translate from 'reicon-react/icons/Translate'
import Users from 'reicon-react/icons/Users'
import VideoPlay from 'reicon-react/icons/VideoPlay'
import type { IconComponent } from 'reicon-react/createIcon'
import { MotionStagger, MotionStaggerItem } from '@/components/motion-reveal'
import type { SiteLocale } from '@/components/site-architecture'
import {
  TEAM_COLLABORATORS,
  TEAM_COPY,
  TEAM_MEMBERS,
  type PublicTeamData,
  type TeamIconKey,
  type TeamMember,
  type TeamPole,
} from '@/lib/team-content'

const ROLE_ICON_MAP: Record<TeamIconKey, IconComponent> = {
  crown: Crown,
  message: MessageText,
  coins: Coins,
  camera: ImagePlus,
  video: VideoPlay,
  document: DocumentText,
  translate: Translate,
  shield: ShieldCheck,
}

/**
 * Clean, gender-neutral studio silhouette rising from the card base while
 * awaiting individual portrait photography.
 */
function PortraitSilhouette() {
  const gradId = useId()
  return (
    <svg
      viewBox="0 0 240 280"
      fill="none"
      className="team-silhouette"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={gradId} x1="120" y1="30" x2="120" y2="275" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="rgba(255,255,255,0.44)" />
          <stop offset="55%" stopColor="rgba(255,255,255,0.22)" />
          <stop offset="100%" stopColor="rgba(255,255,255,0.06)" />
        </linearGradient>
      </defs>
      {/* Subtle architectural halo */}
      <circle cx="120" cy="96" r="76" stroke="rgba(255,255,255,0.12)" strokeWidth="1" />
      {/* Head */}
      <circle cx="120" cy="96" r="42" fill={`url(#${gradId})`} />
      {/* Shoulders / Bust */}
      <path
        d="M28 280C28 214 68 164 120 164C172 164 212 214 212 280H28Z"
        fill={`url(#${gradId})`}
      />
    </svg>
  )
}

function TeamMemberCard({
  member,
  locale,
  poleBadge,
  altPrefix,
}: {
  member: TeamMember
  locale: SiteLocale
  poleBadge: string
  altPrefix: string
}) {
  const roles = member.roles[locale]
  const primaryRole = roles[0]
  const extraRoles = roles.slice(1)

  // Strictly name + title only (no photo, no avatar, no corner pill or icon badge)
  if (member.hideAvatar) {
    return (
      <article className="team-card is-text-only is-tone-midnight">
        <div className="team-text-only-content">
          <h3>{member.name}</h3>
          <span className="team-text-only-rule" aria-hidden="true" />
          <p className="team-text-only-role">{primaryRole}</p>
          {extraRoles.map((role) => (
            <p key={role} className="team-text-only-role is-sub">
              {role}
            </p>
          ))}
        </div>
      </article>
    )
  }

  const Icon = member.icon ? ROLE_ICON_MAP[member.icon] : Users

  return (
    <article className={`team-card is-portrait is-tone-${member.tone}`}>
      <div className="team-portrait-stage">
        {member.photo ? (
          <Image
            src={member.photo}
            alt={`${altPrefix} ${member.name}`}
            fill
            sizes="(max-width: 639px) 48vw, (max-width: 1099px) 32vw, 24vw"
            className="team-portrait-photo"
            unoptimized={/^https?:\/\//i.test(member.photo)}
          />
        ) : (
          <PortraitSilhouette />
        )}

        <span className="team-pole-pill">{poleBadge}</span>
      </div>

      <div className="team-info-pill">
        <div className="team-info-text">
          <h3>{member.name}</h3>
          <p className="team-role-primary">{primaryRole}</p>
          {extraRoles.map((role) => (
            <p key={role} className="team-role-secondary">
              {role}
            </p>
          ))}
        </div>
        <span className="team-role-icon" aria-hidden="true">
          <Icon size={18} strokeWidth={1.75} />
        </span>
      </div>
    </article>
  )
}

export function TeamSection({
  locale,
  variant = 'full',
  team,
}: {
  locale: SiteLocale
  variant?: 'home' | 'full'
  team?: PublicTeamData
}) {
  const t = TEAM_COPY[locale]
  const isHome = variant === 'home'
  const isArabic = locale === 'AR'

  const responsables = useMemo(
    () => team?.responsables ?? TEAM_MEMBERS,
    [team?.responsables],
  )
  const collaborateurs = useMemo(
    () => team?.collaborateurs ?? TEAM_COLLABORATORS,
    [team?.collaborateurs],
  )

  const formatResponsablesCount = (n: number) => {
    if (locale === 'AR') return `${n} ${n === 1 ? 'مسؤول' : 'مسؤولين'}`
    if (locale === 'WO') return `${n} kilifa`
    return `${n} ${n > 1 ? 'responsables' : 'responsable'}`
  }

  const formatCollaborateursCount = (n: number) => {
    if (locale === 'AR') return `${n} ${n === 1 ? 'متعاون' : 'متعاونين'}`
    if (locale === 'WO') return `${n} jàppalekat`
    return `${n} ${n > 1 ? 'collaborateurs' : 'collaborateur'}`
  }

  // Home rail state
  const railRef = useRef<HTMLDivElement | null>(null)
  const [canPrev, setCanPrev] = useState(false)
  const [canNext, setCanNext] = useState(true)
  const [progress, setProgress] = useState(0)

  // Full grid filter state
  const [poleFilter, setPoleFilter] = useState<'all' | TeamPole>('all')

  const homeMembers = useMemo(() => {
    const featured = responsables.filter((m) => m.featured)
    return featured.length > 0 ? featured : responsables.slice(0, 4)
  }, [responsables])
  const totalTeamCount = responsables.length + collaborateurs.length
  const remainingCount = Math.max(0, totalTeamCount - homeMembers.length)

  const filteredMembers = useMemo(
    () =>
      responsables.filter(
        (m) => poleFilter === 'all' || m.pole === poleFilter,
      ),
    [responsables, poleFilter],
  )

  const syncRailState = useCallback(() => {
    const el = railRef.current
    if (!el) return
    const maxScroll = Math.max(0, el.scrollWidth - el.clientWidth)
    if (maxScroll <= 4) {
      setCanPrev(false)
      setCanNext(false)
      setProgress(100)
      return
    }
    const raw = Math.abs(el.scrollLeft)
    setCanPrev(raw > 6)
    setCanNext(raw < maxScroll - 6)
    setProgress(Math.min(100, Math.max(12, ((raw + el.clientWidth * 0.25) / (maxScroll + el.clientWidth * 0.25)) * 100)))
  }, [])

  useEffect(() => {
    if (!isHome) return
    const raf = window.requestAnimationFrame(syncRailState)
    const el = railRef.current
    if (!el) return () => window.cancelAnimationFrame(raf)
    const onResize = () => syncRailState()
    window.addEventListener('resize', onResize)
    el.addEventListener('scroll', syncRailState, { passive: true })
    return () => {
      window.cancelAnimationFrame(raf)
      window.removeEventListener('resize', onResize)
      el.removeEventListener('scroll', syncRailState)
    }
  }, [isHome, syncRailState])

  const scrollRail = (direction: 'prev' | 'next') => {
    const el = railRef.current
    if (!el) return
    const step = Math.max(280, Math.round(el.clientWidth * 0.72))
    const visualSign = direction === 'next' ? 1 : -1
    const rtlFactor = isArabic ? -1 : 1
    el.scrollBy({ left: step * visualSign * rtlFactor, behavior: 'smooth' })
  }

  return (
    <section
      id="equipe"
      className={
        isHome
          ? 'team-section section-pad is-home'
          : 'about-section about-team team-section is-full'
      }
      aria-labelledby={isHome ? 'home-team-title' : 'about-team-title'}
    >
      <div className={isHome ? 'team-inner' : 'about-inner'}>
        <div className="team-header-row">
          <div className="team-header-copy">
            <span className="team-eyebrow-pill">
              <Users size={13} aria-hidden="true" />
              <span>{isHome ? t.homeEyebrow : t.fullEyebrow}</span>
            </span>
            <h2 id={isHome ? 'home-team-title' : 'about-team-title'}>
              {isHome ? t.homeTitle : t.fullTitle}
            </h2>
          </div>

          <div className="team-header-aside">
            <p className="team-intro">
              {isHome ? t.homeIntro : t.fullIntro}
            </p>

            {isHome ? (
              <div className="team-header-actions">
                <Link href="/a-propos#equipe" scroll={false} className="team-cta-pill">
                  <span>
                    {t.viewAllCta} ({totalTeamCount})
                  </span>
                  <ArrowUpRight size={15} aria-hidden="true" />
                </Link>

                <div className="team-nav-arrows" role="group" aria-label={t.homeEyebrow}>
                  <button
                    type="button"
                    className="team-arrow-btn"
                    onClick={() => scrollRail('prev')}
                    disabled={!canPrev}
                    aria-label={t.prevLabel}
                  >
                    <ChevronLeft size={18} aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    className="team-arrow-btn"
                    onClick={() => scrollRail('next')}
                    disabled={!canNext}
                    aria-label={t.nextLabel}
                  >
                    <ChevronRight size={18} aria-hidden="true" />
                  </button>
                </div>
              </div>
            ) : (
              <span className="team-count-pill">
                {formatResponsablesCount(responsables.length)}
              </span>
            )}
          </div>
        </div>

        {isHome ? (
          <>
            <div className="team-rail-wrap">
              <div
                ref={railRef}
                className="team-rail"
                data-lenis-prevent
                role="region"
                tabIndex={0}
                aria-label={t.homeEyebrow}
              >
                {homeMembers.map((member) => (
                  <div key={member.id} className="team-rail-item">
                    <TeamMemberCard
                      member={member}
                      locale={locale}
                      poleBadge={t.poleBadges[member.pole]}
                      altPrefix={t.avatarAltPrefix}
                    />
                  </div>
                ))}

                <div className="team-rail-item">
                  <div className="team-card team-rail-cta-card">
                    <span className="team-rail-cta-eyebrow">{t.railCtaEyebrow}</span>
                    <span className="team-rail-cta-count">
                      {remainingCount > 0 ? `+${remainingCount}` : totalTeamCount}
                    </span>
                    <strong>{t.railCtaTitle}</strong>
                    <p>{t.railCtaSub}</p>
                    <div className="team-rail-cta-actions">
                      <Link
                        href="/a-propos#equipe"
                        scroll={false}
                        className="team-rail-cta-btn"
                      >
                        <span>
                          {t.railRespCta} ({responsables.length})
                        </span>
                        <ArrowUpRight size={14} aria-hidden="true" />
                      </Link>
                      {collaborateurs.length > 0 ? (
                        <Link
                          href="/a-propos#collaborateurs"
                          scroll={false}
                          className="team-rail-cta-btn is-secondary"
                        >
                          <span>
                            {t.railCollabCta} ({collaborateurs.length})
                          </span>
                          <ArrowUpRight size={14} aria-hidden="true" />
                        </Link>
                      ) : null}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="team-rail-progress" aria-hidden="true">
              <div
                className="team-rail-progress-fill"
                style={{ width: `${progress}%` }}
              />
            </div>
          </>
        ) : (
          <>
            <div
              className="team-filter-bar"
              role="tablist"
              aria-label={t.filtersLabel}
            >
              {(['all', 'direction', 'media', 'edition-tech'] as const).map(
                (key) => {
                  const count =
                    key === 'all'
                      ? responsables.length
                      : responsables.filter((m) => m.pole === key).length
                  const active = poleFilter === key
                  return (
                    <button
                      key={key}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      className={`team-filter-chip ${active ? 'is-active' : ''}`}
                      onClick={() => setPoleFilter(key)}
                    >
                      <span>{t.poleLabels[key]}</span>
                      <span className="team-filter-count">{count}</span>
                    </button>
                  )
                },
              )}
            </div>

            <MotionStagger
              key={poleFilter}
              className="team-grid-full"
              stagger={0.045}
            >
              {filteredMembers.map((member) => (
                <MotionStaggerItem key={member.id} className="team-card-slot">
                  <TeamMemberCard
                    member={member}
                    locale={locale}
                    poleBadge={t.poleBadges[member.pole]}
                    altPrefix={t.avatarAltPrefix}
                  />
                </MotionStaggerItem>
              ))}
            </MotionStagger>

            {collaborateurs.length > 0 ? (
              <div id="collaborateurs" className="team-collab-block">
                <div className="team-collab-head">
                  <div>
                    <p className="eyebrow team-collab-eyebrow">
                      <span />
                      {t.collabEyebrow}
                    </p>
                    <h3 className="team-collab-title">{t.collabTitle}</h3>
                  </div>
                  <span className="team-count-pill is-subtle">
                    {formatCollaborateursCount(collaborateurs.length)}
                  </span>
                </div>

                <MotionStagger className="team-grid-full" stagger={0.045}>
                  {collaborateurs.map((collab) => {
                    const collabCard: TeamMember = {
                      id: collab.id,
                      name: collab.name,
                      pole: 'edition-tech',
                      tone: collab.tone,
                      photo: collab.photo,
                      roles: {
                        FR: [t.collabRoleLabel],
                        AR: [t.collabRoleLabel],
                        WO: [t.collabRoleLabel],
                      },
                    }
                    return (
                      <MotionStaggerItem key={collab.id} className="team-card-slot">
                        <TeamMemberCard
                          member={collabCard}
                          locale={locale}
                          poleBadge={t.collabRoleLabel}
                          altPrefix={t.avatarAltPrefix}
                        />
                      </MotionStaggerItem>
                    )
                  })}
                </MotionStagger>
              </div>
            ) : null}
          </>
        )}
      </div>
    </section>
  )
}
