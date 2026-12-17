'use client'

import type { Locale } from '@/components/campaign-sections'
import { MotionStagger, MotionStaggerItem } from '@/components/motion-reveal'

type StatisticsCopy = {
  eyebrow: string
  label: string
  items: { title: string; detail: string }[]
}

const copy: Record<Locale, StatisticsCopy> = {
  FR: {
    eyebrow: 'Les 4 grands objectifs d’Espace Layène',
    label: 'Les 4 grands objectifs d’Espace Layène',
    items: [
      { title: 'Préserver', detail: 'Sauvegarder la mémoire et les archives de l’Appel.' },
      { title: 'Enseigner', detail: 'Diffuser l’héritage spirituel du Mahdi (PSL).' },
      { title: 'Accompagner', detail: 'Offrir des repères quotidiens et ressources utiles.' },
      { title: 'Transmettre', detail: 'Relier les générations dans la fraternité.' },
    ],
  },
  AR: {
    eyebrow: 'الأهداف الأربعة الكبرى لفضاء لايين',
    label: 'الأهداف الأربعة الكبرى لفضاء لايين',
    items: [
      { title: 'الحفظ', detail: 'صون ذاكرة النداء وأرشيف الجماعة.' },
      { title: 'التعليم', detail: 'نشر الإرث الروحي للمهدي عليه السلام.' },
      { title: 'المرافقة', detail: 'توفير معالم يومية وموارد نافعة.' },
      { title: 'النقل', detail: 'ربط الأجيال في الأخوّة والوفاء.' },
    ],
  },
  WO: {
    eyebrow: 'Ñeenti jubluwaay yu mag yi ci Espace Layène',
    label: 'Ñeenti jubluwaay yu mag yi ci Espace Layène',
    items: [
      { title: 'Aar', detail: 'Sàmm taariix ak ndono li ci Woote bi.' },
      { title: 'Jàngale', detail: 'Tasaare njàngaley Al Mahdi (PSL).' },
      { title: 'Toppatoo', detail: 'Joxe waxtuy julli ak jumtukaay yu am solo.' },
      { title: 'Jottali', detail: 'Jokkoo diggante ati yi ci mbokkoo.' },
    ],
  },
}

export function StatisticsStrip({ locale }: { locale: Locale }) {
  const t = copy[locale]

  return (
    <section className="statistics section-pad" aria-label={t.label}>
      <p className="eyebrow statistics-eyebrow">
        <span />
        {t.eyebrow}
      </p>
      <MotionStagger className="statistics-inner" stagger={0.07}>
        {t.items.map((item, index) => (
          <MotionStaggerItem className="stat-item" key={item.title}>
            <span className="stat-number" aria-hidden="true">0{index + 1}</span>
            <div>
              <h2>{item.title}</h2>
              <p>{item.detail}</p>
            </div>
          </MotionStaggerItem>
        ))}
      </MotionStagger>
    </section>
  )
}
