'use client'

import Image from 'next/image'
import Link from 'next/link'
import ArrowUpRight from 'reicon-react/icons/ArrowUpRight'
import { MotionStagger, MotionStaggerItem } from '@/components/motion-reveal'
import ScrollFloat from '@/components/ScrollFloat'
import ScrollReveal from '@/components/ScrollReveal'
import type { SiteLocale } from '@/components/site-architecture'

type PillarKey = 'shahadah' | 'salah' | 'sawm' | 'zakat' | 'hajj'

type PillarItem = {
  key: PillarKey
  number: string
  title: string
  subtitle: string
  href?: string
}

type FivePillarsCopy = {
  eyebrow: string
  title: string
  intro: string
  plinthLabel: string
  items: PillarItem[]
}

const content: Record<SiteLocale, FivePillarsCopy> = {
  FR: {
    eyebrow: 'L’ESSENCE DU MUSULMAN',
    title: 'Les 5 piliers de l’islam',
    intro:
      'Les piliers de l’islam (\u200Eأركان\u00A0الإسلام\u200E, Arkan Al-islam) désignent les devoirs les plus importants dont doit s’acquitter tout musulman. Ils sont au nombre de cinq :',
    plinthLabel: 'LES CINQ PILIERS DE L’ISLAM',
    items: [
      { key: 'shahadah', number: '01', title: 'Shahadah', subtitle: 'Foi' },
      { key: 'salah', number: '02', title: 'Salah', subtitle: 'Prière', href: '/horaires-priere' },
      { key: 'zakat', number: '03', title: 'Zakat', subtitle: 'Aumône', href: '/zakat' },
      { key: 'sawm', number: '04', title: 'Sawm', subtitle: 'Jeûne' },
      { key: 'hajj', number: '05', title: 'Hajj', subtitle: 'Pèlerinage' },
    ],
  },
  AR: {
    eyebrow: 'جوهر الإسلام',
    title: 'أركان الإسلام الخمسة',
    intro:
      'أركان الإسلام هي الأسس والواجبات الخمسة التي يقوم عليها دين المسلم ويلتزم بها في حياته اليومية:',
    plinthLabel: 'أركان الإسلام الخمسة',
    items: [
      { key: 'shahadah', number: '01', title: 'الشهادة', subtitle: 'التوحيد والإيمان' },
      { key: 'salah', number: '02', title: 'الصلاة', subtitle: 'إقام الصلاة', href: '/horaires-priere' },
      { key: 'zakat', number: '03', title: 'الزكاة', subtitle: 'إيتاء الزكاة', href: '/zakat' },
      { key: 'sawm', number: '04', title: 'الصوم', subtitle: 'صوم رمضان' },
      { key: 'hajj', number: '05', title: 'الحج', subtitle: 'حج البيت' },
    ],
  },
  WO: {
    eyebrow: 'NJOORTU JULLIT BI',
    title: 'Juróomi ponki Lislaam',
    intro:
      'Ponki Lislaam yi (\u200Eأركان\u00A0الإسلام\u200E) ñoo di juróomi farata yi gën a am solo yi jullit bu nekk war a sàmm ci dundam :',
    plinthLabel: 'JURÓOMI PONKI LISLAAM',
    items: [
      { key: 'shahadah', number: '01', title: 'Sàdde', subtitle: 'Gëm Yàlla' },
      { key: 'salah', number: '02', title: 'Julli', subtitle: 'Juróomi waxtu', href: '/horaires-priere' },
      { key: 'zakat', number: '03', title: 'Asaka', subtitle: 'Zakat', href: '/zakat' },
      { key: 'sawm', number: '04', title: 'Koor', subtitle: 'Weeru Koor' },
      { key: 'hajj', number: '05', title: 'Àjj', subtitle: 'Màkka' },
    ],
  },
}

function PillarScene({ pillar }: { pillar: PillarKey }) {
  const gradId = `pillar-glow-${pillar}`
  switch (pillar) {
    case 'shahadah':
      return (
        <svg viewBox="0 0 140 130" className="pillar-scene-svg" aria-hidden="true">
          <defs>
            <radialGradient id={gradId} cx="50%" cy="62%" r="55%">
              <stop offset="0%" stopColor="#F2D67D" stopOpacity="0.62" />
              <stop offset="55%" stopColor="#CEA12B" stopOpacity="0.24" />
              <stop offset="100%" stopColor="#072E49" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect x="8" y="8" width="124" height="122" rx="14" fill={`url(#${gradId})`} />
          <path d="M18 114 Q52 98 88 106 Q114 110 128 118 L128 130 L12 130 Z" fill="rgba(7,46,73,0.45)" />
          <circle cx="56" cy="54" r="11" fill="#062236" />
          <path d="M40 128 C38 102 41 78 56 72 C69 72 78 86 78 104 L88 94 L92 71 C93 66 99 66 99 72 L96 99 C94 108 84 116 74 120 L74 128 Z" fill="#062236" />
          <circle cx="96" cy="63" r="3" fill="#F2D67D" opacity="0.85" />
        </svg>
      )
    case 'salah':
      return (
        <svg viewBox="0 0 140 130" className="pillar-scene-svg" aria-hidden="true">
          <defs>
            <radialGradient id={gradId} cx="50%" cy="60%" r="56%">
              <stop offset="0%" stopColor="#F2D67D" stopOpacity="0.68" />
              <stop offset="58%" stopColor="#CEA12B" stopOpacity="0.26" />
              <stop offset="100%" stopColor="#072E49" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect x="8" y="8" width="124" height="122" rx="14" fill={`url(#${gradId})`} />
          <path d="M12 118 Q70 104 128 118 L128 130 L12 130 Z" fill="rgba(7,46,73,0.48)" />
          <circle cx="78" cy="62" r="10.5" fill="#062236" />
          <path d="M44 128 C44 102 54 78 72 76 C84 76 92 86 94 98 L104 90 L108 94 L94 110 C86 116 82 122 82 128 Z" fill="#062236" />
        </svg>
      )
    case 'sawm':
      return (
        <svg viewBox="0 0 140 130" className="pillar-scene-svg" aria-hidden="true">
          <defs>
            <radialGradient id={gradId} cx="68%" cy="68%" r="54%">
              <stop offset="0%" stopColor="#F2D67D" stopOpacity="0.72" />
              <stop offset="52%" stopColor="#CEA12B" stopOpacity="0.28" />
              <stop offset="100%" stopColor="#072E49" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect x="8" y="8" width="124" height="122" rx="14" fill={`url(#${gradId})`} />
          <circle cx="96" cy="84" r="18" fill="#F2D67D" opacity="0.34" />
          <circle cx="96" cy="84" r="11" fill="#F2D67D" opacity="0.65" />
          <path d="M104 28 A10 10 0 1 1 94 18 A8 8 0 1 0 104 28 Z" fill="#F2D67D" opacity="0.9" />
          <path d="M12 114 L128 114 L128 130 L12 130 Z" fill="rgba(7,46,73,0.5)" />
          <circle cx="52" cy="70" r="9.5" fill="#062236" />
          <path d="M36 124 C36 100 42 84 54 84 C64 84 68 94 70 104 L82 99 L84 105 L66 116 L66 124 Z" fill="#062236" />
          <rect x="90" y="103" width="12" height="11" rx="2" fill="#062236" />
          <rect x="106" y="108" width="14" height="6" rx="2" fill="#062236" />
        </svg>
      )
    case 'zakat':
      return (
        <svg viewBox="0 0 140 130" className="pillar-scene-svg" aria-hidden="true">
          <defs>
            <radialGradient id={gradId} cx="52%" cy="54%" r="56%">
              <stop offset="0%" stopColor="#9ED5F5" stopOpacity="0.45" />
              <stop offset="52%" stopColor="#F2D67D" stopOpacity="0.28" />
              <stop offset="100%" stopColor="#072E49" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect x="8" y="8" width="124" height="122" rx="14" fill={`url(#${gradId})`} />
          <circle cx="48" cy="38" r="10.5" fill="#062236" />
          <path d="M30 130 L32 62 C33 52 44 50 54 52 C62 54 66 64 68 74 L90 76 L92 83 L66 84 L64 130 Z" fill="#062236" />
          <circle cx="96" cy="79" r="5" fill="#F2D67D" />
          <path d="M128 86 L104 88 C99 88 96 92 99 95 L128 96 Z" fill="#062236" />
        </svg>
      )
    case 'hajj':
      return (
        <svg viewBox="0 0 140 130" className="pillar-scene-svg" aria-hidden="true">
          <defs>
            <radialGradient id={gradId} cx="46%" cy="56%" r="56%">
              <stop offset="0%" stopColor="#B8E0F7" stopOpacity="0.42" />
              <stop offset="60%" stopColor="#0E5585" stopOpacity="0.22" />
              <stop offset="100%" stopColor="#072E49" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect x="8" y="8" width="124" height="122" rx="14" fill={`url(#${gradId})`} />
          <path d="M28 112 L28 60 L32 48 L36 60 L36 112 Z" fill="rgba(255,255,255,0.22)" />
          <path d="M74 112 L74 66 L78 55 L82 66 L82 112 Z" fill="rgba(255,255,255,0.22)" />
          <rect x="92" y="76" width="32" height="36" rx="2" fill="#062236" />
          <line x1="92" y1="86" x2="124" y2="86" stroke="#F2D67D" strokeWidth="2.4" />
          <circle cx="52" cy="58" r="8.5" fill="#F4F8FB" />
          <path d="M40 128 L42 74 C42 68 58 68 62 76 L64 128 Z" fill="#F4F8FB" />
          <path d="M42 76 L61 98 L42 104 Z" fill="rgba(7,46,73,0.16)" />
        </svg>
      )
  }
}

/**
 * Displays the Five Pillars of Islam section styled in the Espace Layène visual identity.
 */
export function FivePillars({ locale }: { locale: SiteLocale }) {
  const t = content[locale]
  const isArabic = locale === 'AR'

  return (
    <section className="pillars-section section-pad" id="piliers" aria-labelledby="pillars-title">
      <div className="pillars-bg" aria-hidden="true">
        <Image
          src="/images/bg-piliers-mosquee.jpg"
          alt=""
          fill
          sizes="100vw"
          className="pillars-bg-img"
        />
      </div>
      <div className="pillars-heading">
        <p className="eyebrow">
          <span />
          {t.eyebrow}
        </p>
        <ScrollFloat
          id="pillars-title"
          splitBy={isArabic ? 'words' : 'chars'}
          fromColor="#F2D67D"
          ease="power3.out"
          stagger={0.028}
          distance={105}
          stretch={1.7}
          smoothing={0.8}
          scrollStart="top bottom+=8%"
          scrollEnd="center center"
        >
          {t.title}
        </ScrollFloat>
        <ScrollReveal
          as="p"
          containerClassName="pillars-intro"
          mode="scrub"
          effect="fade"
          highlightColor="#F2D67D"
          enableBlur
          blurStrength={4}
          baseOpacity={0.16}
          baseRotation={1.2}
          baseOffset={8}
          smoothing={0.65}
          stagger={0.04}
          rotationEnd="center center+=15%"
          wordAnimationEnd="center center+=15%"
        >
          {t.intro}
        </ScrollReveal>
      </div>

      <div className="pillars-stage">
        <MotionStagger className="pillars-grid" stagger={0.07}>
          {t.items.map((item, idx) => {
            const cardBody = (
              <>
                <span className="pillar-cap-glow" aria-hidden="true" />
                <div className="pillar-top">
                  <span className="pillar-number">{item.number}</span>
                  {item.href ? (
                    <ArrowUpRight className="pillar-arrow" size={16} aria-hidden="true" />
                  ) : null}
                </div>
                <div className="pillar-title-group">
                  <h3>{item.title}</h3>
                  <p>{item.subtitle}</p>
                </div>
                <div className="pillar-scene">
                  <PillarScene pillar={item.key} />
                </div>
                <span className="pillar-base" aria-hidden="true" />
              </>
            )

            return (
              <MotionStaggerItem key={item.key} className={`pillar-slot pillar-stele--${idx + 1}`}>
                {item.href ? (
                  <Link href={item.href} className="pillar-card pillar-card-link">
                    {cardBody}
                  </Link>
                ) : (
                  <article className="pillar-card">
                    {cardBody}
                  </article>
                )}
              </MotionStaggerItem>
            )
          })}
        </MotionStagger>

        <div className="pillars-plinth" aria-hidden="true">
          <span>{t.plinthLabel}</span>
        </div>
      </div>
    </section>
  )
}
