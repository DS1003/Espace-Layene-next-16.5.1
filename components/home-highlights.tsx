'use client'

import Link from 'next/link'
import type { IconComponent } from 'reicon-react/createIcon'
import ArrowUpRight from 'reicon-react/icons/ArrowUpRight'
import BookOpen from 'reicon-react/icons/BookOpen'
import Calculator from 'reicon-react/icons/Calculator'
import Clock3 from 'reicon-react/icons/Clock3'
import { MotionStagger, MotionStaggerItem } from '@/components/motion-reveal'
import ScrollFloat from '@/components/ScrollFloat'
import ScrollReveal from '@/components/ScrollReveal'
import type { SiteLocale } from '@/components/site-architecture'

type Highlight = {
  number: string
  tag: string
  title: string
  description: string
  action: string
  href: string
  icon: IconComponent
}

const content: Record<SiteLocale, { eyebrow: string; title: string; intro: string; items: Highlight[] }> = {
  FR: {
    eyebrow: 'À DÉCOUVRIR',
    title: 'Des repères utiles, à portée de main.',
    intro: 'Accédez rapidement aux ressources pratiques et aux contenus essentiels de la communauté.',
    items: [
      { number: '01', tag: 'Outil pratique', title: 'Calcul de la Zakat', description: 'Des repères pour mieux comprendre la Zakat et les principes de son calcul.', action: 'Consulter la rubrique', href: '/zakat', icon: Calculator },
      { number: '02', tag: 'Repère quotidien', title: 'Horaires de prière', description: 'Retrouvez les informations et ressources consacrées aux horaires de prière.', action: 'Voir les repères', href: '/horaires-priere', icon: Clock3 },
      { number: '03', tag: 'Patrimoine', title: 'Les Khalifs généraux', description: 'Retrouvez la lignée complète et les biographies des Khalifs généraux depuis 1909.', action: 'Explorer la lignée', href: '/lieux-personnages/khalifs', icon: BookOpen },
    ],
  },
  AR: {
    eyebrow: 'اكتشف',
    title: 'معلومات نافعة في متناولك.',
    intro: 'انتقل بسهولة إلى الموارد العملية والمحتويات الأساسية للجماعة.',
    items: [
      { number: '01', tag: 'أداة عملية', title: 'حساب الزكاة', description: 'معلومات تساعد على فهم الزكاة ومبادئ حسابها.', action: 'اطّلع على القسم', href: '/zakat', icon: Calculator },
      { number: '02', tag: 'مواقيت يومية', title: 'وقت الصلاة', description: 'معلومات وموارد مخصّصة لمواقيت الصلاة.', action: 'اكتشف المواقيت', href: '/horaires-priere', icon: Clock3 },
      { number: '03', tag: 'سيرة وإرث', title: 'الخلفاء العامّون', description: 'اكتشفوا سلسلة وسير الخلفاء العامين للجماعة منذ عام 1909.', action: 'تصفّح السير', href: '/lieux-personnages/khalifs', icon: BookOpen },
    ],
  },
  WO: {
    eyebrow: 'SEETAL',
    title: 'Xibaar yi am solo ci sa loxo.',
    intro: 'Jot ci yombal jumtukaay yi ak xibaar yu am solo ci mbooloo mi.',
    items: [
      { number: '01', tag: 'Jumtukaay', title: 'Sàkku Zakat', description: 'Jumtukaay yu tax nga gëna xam Zakat ak ni ñuy ko waññe.', action: 'Seetal sàrtin bi', href: '/zakat', icon: Calculator },
      { number: '02', tag: 'Waxtu bés bi', title: 'Waxtuy julli', description: 'Xibaar ak jumtukaay yu aju ci waxtuy julli.', action: 'Seetal waxtu yi', href: '/horaires-priere', icon: Clock3 },
      { number: '03', tag: 'Cosaan', title: 'Khalif général yi', description: 'Seetal njabootug ak dundu Khalif général yi dale ci 1909 ba tey.', action: 'Xam dundu Khalif yi', href: '/lieux-personnages/khalifs', icon: BookOpen },
    ],
  },
}

/**
 * Displays the homepage quick-access discovery cards aligned with the Espace Layène visual identity.
 */
export function HomeHighlights({ locale }: { locale: SiteLocale }) {
  const t = content[locale]
  const isArabic = locale === 'AR'

  return (
    <section className="home-highlights section-pad" aria-labelledby="home-highlights-title">
      <div className="highlights-heading">
        <div className="highlights-heading-main">
          <p className="eyebrow"><span />{t.eyebrow}</p>
          <ScrollFloat
            id="home-highlights-title"
            splitBy={isArabic ? 'words' : 'chars'}
            fromColor="#CEA12B"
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
        </div>
        <ScrollReveal
          as="p"
          containerClassName="highlights-intro"
          mode="scrub"
          effect="fade"
          highlightColor="#CEA12B"
          enableBlur
          blurStrength={4}
          baseOpacity={0.14}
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
      <MotionStagger className="highlights-grid" stagger={0.09}>
        {t.items.map((item) => {
          const Icon = item.icon
          return (
            <MotionStaggerItem className="highlight-card-slot" key={item.number}>
              <Link href={item.href} className="highlight-card">
                <div className="highlight-card-top">
                  <span className="highlight-kicker">
                    <Icon size={14} strokeWidth={1.75} aria-hidden="true" />
                    <span>{item.tag}</span>
                  </span>
                  <span className="highlight-number" aria-hidden="true">{item.number}</span>
                </div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                <div className="highlight-card-foot">
                  <span className="highlight-action">{item.action}</span>
                  <ArrowUpRight className="highlight-arrow" size={16} strokeWidth={1.8} aria-hidden="true" />
                </div>
              </Link>
            </MotionStaggerItem>
          )
        })}
      </MotionStagger>
    </section>
  )
}
