import type { Locale } from '@/components/campaign-sections'

type StatisticsCopy = {
  label: string
  items: { title: string; detail: string }[]
}

const copy: Record<Locale, StatisticsCopy> = {
  FR: {
    label: 'Espace Layène — quatre repères',
    items: [
      { title: 'Histoire', detail: 'Découvrir un héritage vivant.' },
      { title: 'Ressources', detail: 'Explorer une mémoire à partager.' },
      { title: 'Campagne', detail: 'Préparer, accompagner, prolonger.' },
      { title: 'Transmission', detail: 'Relier les générations.' },
    ],
  },
  AR: {
    label: 'فضاء لايين — أربعة معالم',
    items: [
      { title: 'التاريخ', detail: 'اكتشاف إرث حي.' },
      { title: 'الموارد', detail: 'استكشاف ذاكرة مشتركة.' },
      { title: 'الحملة', detail: 'تحضير ومرافقة واستمرار.' },
      { title: 'النقل', detail: 'ربط الأجيال.' },
    ],
  },
  WO: {
    label: 'Espace Layène — ñeent xayma',
    items: [
      { title: 'Cosaan', detail: 'Xam cosaan wu dund.' },
      { title: 'Jumtukaay', detail: 'Seetal xel mu ñu séddoo.' },
      { title: 'Kampaañ', detail: 'Waajal, toppatoo, jottali.' },
      { title: 'Jottali', detail: 'Jokkoo diggante ati yi.' },
    ],
  },
}

export function StatisticsStrip({ locale }: { locale: Locale }) {
  const t = copy[locale]

  return (
    <section className="statistics section-pad" aria-label={t.label}>
      {t.items.map((item, index) => (
        <article className="stat-item" key={item.title}>
          <span className="stat-number" aria-hidden="true">0{index + 1}</span>
          <div>
            <h2>{item.title}</h2>
            <p>{item.detail}</p>
          </div>
        </article>
      ))}
    </section>
  )
}
