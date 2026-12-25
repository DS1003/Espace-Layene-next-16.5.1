'use client'

import Image from 'next/image'
import Link from 'next/link'
import ArrowUpRight from 'reicon-react/icons/ArrowUpRight'
import { MotionReveal, MotionStagger, MotionStaggerItem } from '@/components/motion-reveal'
import ScrollFloat from '@/components/ScrollFloat'
import ScrollReveal from '@/components/ScrollReveal'
import type { SiteLocale } from '@/components/site-architecture'

type BioEntry = {
  label: string
  detail: string
}

type BioSection = {
  title: string
  entries: BioEntry[]
}

type KhalifBioCopy = {
  eyebrow: string
  name: string
  role: string
  badgeEyebrow: string
  badgeTitle: string
  imageAlt: string
  summary: string
  sections: BioSection[]
  cta: string
}

const copy: Record<SiteLocale, KhalifBioCopy> = {
  FR: {
    eyebrow: 'LA BIOGRAPHIE DU KHALIF',
    name: 'Seydina Mouhamadou Lamine Laye',
    role: 'Mamadou Lamine Thiaw Laye · Actuel Khalif du Mahdi (PSL)',
    badgeEyebrow: 'YOFF · SÉNÉGAL',
    badgeTitle: 'Actuel Khalif du Mahdi (PSL)',
    imageAlt:
      'Portrait de Seydina Mouhamadou Lamine Laye (Mamadou Lamine Thiaw Laye), actuel Khalife général des Layènes.',
    summary:
      'Seydina Mouhamadou Lamine Laye (Mamadou Lamine Thiaw Laye) est l’actuel Khalife général des Layènes au Sénégal, désigné en avril 2025 après le rappel à Dieu de Seydina Mouhamadou Makhtar Laye.',
    sections: [
      {
        title: 'Origines et famille',
        entries: [
          {
            label: 'Naissance',
            detail: 'Né à Yoff en 1958, sous le magistère de Seydina Mandione Laye.',
          },
          {
            label: 'Filiation',
            detail:
              'Selon les sources communautaires, il est présenté comme le fils de Seydina Ababacar Laye et de Sokhna Fatou Lo Diop (petit-fils de Seydina Limamou Lahi Al Mahdi et de Thierno Mbaye Sylla) ; certaines couvertures de presse le mentionnent également comme le premier fils de Mame Babacar Laye (ou évoquent sa filiation avec Seydina Issa Laye).',
          },
        ],
      },
      {
        title: 'Parcours et rôle',
        entries: [
          {
            label: 'Formation',
            detail: 'Études coraniques et françaises à Yeumbeul, puis au Maroc.',
          },
          {
            label: 'Avant le califat',
            detail: 'Porte-parole du Khalife général des Layènes (notamment depuis 2009).',
          },
          {
            label: 'Accession au califat',
            detail:
              'Désigné en avril 2025 pour succéder à Mouhamadou Makhtar Laye (inhumé à Yoff Diamalaye). Selon les sources, le décompte ordinal varie (7e Khalife général selon Le Soleil, 8e Khalife selon Dakaractu).',
          },
          {
            label: 'Style et prises de parole',
            detail:
              'Reconnu pour sa rigueur, son humilité, sa discrétion et ses qualités d’orateur, avec des messages centrés sur l’Appel, la gouvernance, la lutte contre l’enrichissement illicite ou l’émigration clandestine.',
          },
        ],
      },
    ],
    cta: 'Découvrir la biographie complète',
  },
  AR: {
    eyebrow: 'السيرة الذاتية للخليفة',
    name: 'سيدنا محمد الأمين لاي',
    role: 'مامادو الأمين تياو لاي · الخليفة العام الحالي للايين',
    badgeEyebrow: 'يوف · السنغال',
    badgeTitle: 'الخليفة العام الحالي للايين',
    imageAlt: 'صورة سيدنا محمد الأمين لاي، الخليفة العام الحالي لجماعة اللايين في السنغال.',
    summary:
      'سيدنا محمد الأمين لاي (مامادو الأمين تياو لاي) هو الخليفة العام الحالي لجماعة اللايين في السنغال، وقد عُيّن في أبريل 2025 بعد وفاة الخليفة سيدنا محمد المختار لاي.',
    sections: [
      {
        title: 'النشأة والأسرة',
        entries: [
          {
            label: 'الميلاد',
            detail: 'وُلد في يوف عام 1958، في عهد الخليفة سيدنا مانديون لاي.',
          },
          {
            label: 'النسب',
            detail:
              'وفق المصادر المجتمعية، هو نجل سيدنا أبابكر لاي وسوخنا فاتو لو ديوب (حفيد سيدنا الإمام المهدي وتيرنو مباي سيلا)، كما تذكر بعض المصادر الصحفية كونه الابن الأكبر لمام بابكر لاي أو تشير إلى صلته بسيدنا عيسى لاي.',
          },
        ],
      },
      {
        title: 'المسيرة والدور',
        entries: [
          {
            label: 'التكوين',
            detail: 'تلقى دراساته القرآنية والفرنسية في يومبول، ثم واصل دراسته في المغرب.',
          },
          {
            label: 'قبل الخلافة',
            detail: 'شغل منصب المتحدث الرسمي باسم الخليفة العام للايين (لا سيما منذ عام 2009).',
          },
          {
            label: 'تولّي الخلافة',
            detail:
              'عُيّن في أبريل 2025 خلفاً لسيدنا محمد المختار لاي (المدفون في يوف ديامالاي)، ويُعدّ سابع أو ثامن خليفة عام بحسب اختلاف التعداد في المصادر الصحفية.',
          },
          {
            label: 'النهج والخطاب',
            detail:
              'عُرف بالصرامة والتواضع والتحفظ والفصاحة، مع خطاب يركز على نداء المهدي والحكامة الرشيدة ومحاربة الإثراء غير المشروع والهجرة السرية.',
          },
        ],
      },
    ],
    cta: 'اكتشف السيرة الكاملة',
  },
  WO: {
    eyebrow: 'DUNDU KHALIF BI',
    name: 'Seydina Mouhamadou Lamine Laye',
    role: 'Mamadou Lamine Thiaw Laye · Khalife général bu Layène yi tey',
    badgeEyebrow: 'YOFF · SENEGAAL',
    badgeTitle: 'Khalife général bu Layène yi',
    imageAlt:
      'Nataalu Seydina Mouhamadou Lamine Laye (Mamadou Lamine Thiaw Laye), Khalife général bu Layène yi tey.',
    summary:
      'Seydina Mouhamadou Lamine Laye (Mamadou Lamine Thiaw Laye) moo di Khalife général bu Layène yi ci Senegaal tey, ñu tànn ko ci awril 2025 gannaaw bi Seydina Mouhamadou Makhtar Laye génnee àdduna.',
    sections: [
      {
        title: 'Cosaan ak njaboot',
        entries: [
          {
            label: 'Juddu',
            detail: 'Mu ngi juddu ci Yoff ci atum 1958, ci jamonoy Seydina Mandione Laye.',
          },
          {
            label: 'Askan',
            detail:
              'Ci xibaari mbooloo mi, doomu Seydina Ababacar Laye ak Sokhna Fatou Lo Diop la (sët ci Seydina Limamou Lahi Al Mahdi ak Thierno Mbaye Sylla) ; yenn xibaar yi dañuy wax itam ne taawu Mame Babacar Laye la walla ñu tudd bokkam ak Seydina Issa Laye.',
          },
        ],
      },
      {
        title: 'Jàng ak liggéey',
        entries: [
          {
            label: 'Njàng',
            detail: 'Njàngum Alxuraan ak faranse ci Yeumbeul, ba noppi ci Marok.',
          },
          {
            label: 'Laata khalifat bi',
            detail: 'Kàdduy Khalife général bu Layène yi (rawatina dale ci 2009).',
          },
          {
            label: 'Tànn gi ci khalifat bi',
            detail:
              'Ñu tànn ko ci awril 2025 ngir mu wuutu Mouhamadou Makhtar Laye (ñu denc ko ci Yoff Diamalaye). Lim bi dafay wuute ci yenn xibaar yi (7e ci Le Soleil, 8e ci Dakaractu).',
          },
          {
            label: 'Jikko ak waxtaan',
            detail:
              'Kenn xam na ko ci jub, toroxlu, teey ak xam wax, te ay bataaxalam dañuy jëm ci Woote bi, njub ci nguur gi, xeex alal ju jubul ak tukki ci géej gi.',
          },
        ],
      },
    ],
    cta: 'Seetal dundu bi ci lépp',
  },
}

/**
 * Displays the biography section of the current Khalif right after the TextLoop band.
 */
export function KhalifBiography({ locale }: { locale: SiteLocale }) {
  const t = copy[locale]
  const isArabic = locale === 'AR'

  return (
    <section
      className="khalif-section section-pad"
      id="biographie-khalif"
      aria-labelledby="khalif-title"
    >
      <div className="khalif-watermark" aria-hidden="true">
        <Image
          src="/images/pattern-logo-layene.png"
          alt=""
          width={1200}
          height={1200}
          className="khalif-watermark-img"
        />
      </div>
      <div className="khalif-grid">
        <MotionReveal className="khalif-media" y={24} scale={0.97}>
          <div className="khalif-frame">
            <Image
              src="/images/khalif-seydina-mouhamadou-lamine-lahi.jpg"
              alt={t.imageAlt}
              width={900}
              height={1050}
              className="khalif-portrait"
            />
            <div className="khalif-caption">
              <span>{t.badgeEyebrow}</span>
              <strong>{t.badgeTitle}</strong>
            </div>
          </div>
        </MotionReveal>

        <div className="khalif-content">
          <p className="eyebrow">
            <span />
            {t.eyebrow}
          </p>
          <ScrollFloat
            id="khalif-title"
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
            {t.name}
          </ScrollFloat>
          <p className="khalif-role-tag">{t.role}</p>
          <ScrollReveal
            as="p"
            containerClassName="khalif-summary"
            mode="scrub"
            effect="fade"
            highlightColor="#CEA12B"
            enableBlur
            blurStrength={4}
            baseOpacity={0.14}
            baseRotation={1.2}
            baseOffset={10}
            smoothing={0.65}
            stagger={0.04}
            rotationEnd="center center+=15%"
            wordAnimationEnd="center center+=15%"
          >
            {t.summary}
          </ScrollReveal>

          <MotionStagger className="khalif-bio-sections" stagger={0.1}>
            {t.sections.map((section, sectionIndex) => (
              <MotionStaggerItem className="khalif-bio-card" key={section.title}>
                <div className="khalif-bio-card-head">
                  <span className="khalif-pillar-num">0{sectionIndex + 1}</span>
                  <h3>{section.title}</h3>
                </div>
                <ul className="khalif-bio-list">
                  {section.entries.map((entry) => (
                    <li key={entry.label}>
                      <span className="khalif-entry-label">{entry.label}</span>
                      <span className="khalif-entry-detail">{entry.detail}</span>
                    </li>
                  ))}
                </ul>
              </MotionStaggerItem>
            ))}
          </MotionStagger>

          <Link href="/biographie-khalif" className="button-outline">
            {t.cta}
            <ArrowUpRight size={15} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  )
}
