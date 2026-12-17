'use client'

import Link from 'next/link'
import { ArrowUpRight, BookOpenText, Calculator, Clock3, type LucideIcon } from 'lucide-react'
import { MotionStagger, MotionStaggerItem } from '@/components/motion-reveal'
import ScrollFloat from '@/components/ScrollFloat'
import ScrollReveal from '@/components/ScrollReveal'
import type { SiteLocale } from '@/components/site-architecture'

type Highlight = {
  number: string
  title: string
  description: string
  action: string
  href: string
  icon: LucideIcon
}

const content: Record<SiteLocale, { eyebrow: string; title: string; intro: string; items: Highlight[] }> = {
  FR: {
    eyebrow: 'À DÉCOUVRIR',
    title: 'Des repères utiles, à portée de main.',
    intro: 'Accédez rapidement aux ressources pratiques et aux contenus essentiels de la communauté.',
    items: [
      { number: '01', title: 'Calcul de la Zakat', description: 'Des repères pour mieux comprendre la Zakat et les principes de son calcul.', action: 'Consulter la rubrique', href: '/zakat', icon: Calculator },
      { number: '02', title: 'Horaires de prière', description: 'Retrouvez les informations et ressources consacrées aux horaires de prière.', action: 'Voir les repères', href: '/horaires-priere', icon: Clock3 },
      { number: '03', title: 'Biographie du Khalif', description: 'Un espace dédié à la biographie et à la transmission de son héritage.', action: 'Découvrir son parcours', href: '/biographie-khalif', icon: BookOpenText },
    ],
  },
  AR: {
    eyebrow: 'اكتشف',
    title: 'معلومات نافعة في متناولك.',
    intro: 'انتقل بسهولة إلى الموارد العملية والمحتويات الأساسية للجماعة.',
    items: [
      { number: '01', title: 'حساب الزكاة', description: 'معلومات تساعد على فهم الزكاة ومبادئ حسابها.', action: 'اطّلع على القسم', href: '/zakat', icon: Calculator },
      { number: '02', title: 'وقت الصلاة', description: 'معلومات وموارد مخصّصة لمواقيت الصلاة.', action: 'اكتشف المواقيت', href: '/horaires-priere', icon: Clock3 },
      { number: '03', title: 'سيرة الخليفة', description: 'فضاء مخصّص للسيرة ونقل الإرث.', action: 'اكتشف المسيرة', href: '/biographie-khalif', icon: BookOpenText },
    ],
  },
  WO: {
    eyebrow: 'SEETAL',
    title: 'Xibaar yi am solo ci sa loxo.',
    intro: 'Jot ci yombal jumtukaay yi ak xibaar yu am solo ci mbooloo mi.',
    items: [
      { number: '01', title: 'Sàkku Zakat', description: 'Jumtukaay yu tax nga gëna xam Zakat ak ni ñuy ko waññe.', action: 'Seetal sàrtin bi', href: '/zakat', icon: Calculator },
      { number: '02', title: 'Waxtuy julli', description: 'Xibaar ak jumtukaay yu aju ci waxtuy julli.', action: 'Seetal waxtu yi', href: '/horaires-priere', icon: Clock3 },
      { number: '03', title: 'Dundu Khalif', description: 'Barab bu aju ci dundu Khalif ak cosaan wi mu jottali.', action: 'Xam dundu Khalif', href: '/biographie-khalif', icon: BookOpenText },
    ],
  },
}

export function HomeHighlights({ locale }: { locale: SiteLocale }) {
  const t = content[locale]
  const isArabic = locale === 'AR'

  return (
    <section className="home-highlights section-pad" aria-labelledby="home-highlights-title">
      <div className="highlights-heading">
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
            <MotionStaggerItem className="highlight-card" key={item.number}>
              <div className="highlight-card-top">
                <span className="highlight-number">{item.number}</span>
                <span className="highlight-icon" aria-hidden="true"><Icon size={21} strokeWidth={1.7} /></span>
              </div>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
              <Link href={item.href} className="highlight-link">{item.action}<ArrowUpRight size={14} aria-hidden="true" /></Link>
            </MotionStaggerItem>
          )
        })}
      </MotionStagger>
    </section>
  )
}
