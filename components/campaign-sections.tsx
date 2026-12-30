'use client'

import Image from 'next/image'
import Link from 'next/link'
import ArrowUpRight from 'reicon-react/icons/ArrowUpRight'
import { MotionStagger, MotionStaggerItem } from '@/components/motion-reveal'
import ScrollFloat from '@/components/ScrollFloat'
import ScrollReveal from '@/components/ScrollReveal'

export type Locale = 'FR' | 'AR' | 'WO'

function formatOrdinalText(text: string) {
  if (!text.includes('147e ')) return text
  const parts = text.split('147e ')
  return parts.map((part, idx) => (
    <span key={idx}>
      {idx > 0 ? (
        <>
          147<sup className="ord-sup">e</sup>{' '}
        </>
      ) : null}
      {part}
    </span>
  ))
}

type CampaignCopy = {
  eyebrow: string
  hashtagBadge: string
  title: string
  intro: string
  phases: { number: string; tag: string; title: string; verbs: string[]; detail: string }[]
  spotlightEyebrow: string
  spotlightTitle: string
  spotlightBody: string
  spotlightAlt: string
  ctaPoster: string
  ctaActualites: string
  formatsEyebrow: string
  formatsTitle: string
  formats: { number: string; title: string; detail: string; tag: string }[]
  validation: string
}

const copy: Record<Locale, CampaignCopy> = {
  FR: {
    eyebrow: 'COMMUNICATION DE L’APPEL 2027 · ESPACE LAYÈNE',
    hashtagBadge: '#FARLOOTI CI APPEL BI',
    title: 'Une communication structurée\npour le 147e Appel.',
    intro: 'Avec Espace Layène, la mobilisation autour du 147e anniversaire de l’Appel de Seydina Limamou Lahi (PSL) — les 09 et 10 janvier 2027 à Cambérène, Ngor et Yoff — s’organise avant, pendant et après l’événement.',
    phases: [
      { number: '01', tag: 'Préparation', title: 'Avant l’Appel', verbs: ['Informer', 'Préparer', 'Mobiliser'], detail: 'Diffuser les affiches officielles #FARLOOTI CI APPEL BI, les repères pratiques et les contenus d’Espace Layène.' },
      { number: '02', tag: '09–10 Janvier 2027', title: 'Pendant l’Appel', verbs: ['Couvrir', 'Partager', 'Modérer'], detail: 'Relayer les temps forts, discours et moments de ferveur à Cambérène, Ngor et Yoff avec attention et dignité.' },
      { number: '03', tag: 'Mémoire & relais', title: 'Après l’Appel', verbs: ['Archiver', 'Valoriser', 'Transmettre'], detail: 'Structurer les archives audiovisuelles du 147e anniversaire et prolonger son rayonnement auprès de chaque génération.' },
    ],
    spotlightEyebrow: 'APPEL 2027 · 09–10 JANVIER · CAMBÉRÈNE, NGOR & YOFF',
    spotlightTitle: 'Mobiliser d’une seule voix pour le 147e Appel.',
    spotlightBody: 'Espace Layène coordonne les visuels officiels, les temps forts et les relais multilingues de l’édition 2027.',
    spotlightAlt: 'Affiche officielle du 147e anniversaire de l’Appel de Seydina Limamou Lahi (PSL), 09-10 janvier 2027 à Cambérène, Ngor et Yoff (#FARLOOTI CI APPEL BI) — Espace Layène.',
    ctaPoster: 'Créer mon affiche « J’y serai »',
    ctaActualites: 'Suivre la campagne',
    formatsEyebrow: 'DES FORMATS COMPLÉMENTAIRES',
    formatsTitle: 'Chaque histoire trouve sa forme.',
    formats: [
      { number: '01', title: 'Repères & découvertes', detail: 'Des formats courts pour partager un fait ou un repère historique, avec sa source.', tag: 'LE SAVIEZ-VOUS ?' },
      { number: '02', title: 'Paroles & rencontres', detail: 'Des échanges préparés avec des personnes invitées et habilitées.', tag: 'PODCASTS' },
      { number: '03', title: 'Création des jeunes', detail: 'Un espace de participation autour d’un enseignement vérifiable.', tag: 'CHALLENGE VIDÉO' },
      { number: '04', title: 'Récit & mémoire', detail: 'Archives, témoignages et récits chronologiques pour préserver la mémoire dans le temps.', tag: 'DOCUMENTAIRE' },
    ],
    validation: 'Quatre formats éditoriaux pensés par Espace Layène pour documenter, partager et transmettre avec fidélité.',
  },
  AR: {
    eyebrow: 'التواصل حول النداء 2027 · فضاء لايين',
    hashtagBadge: '#FARLOOTI CI APPEL BI',
    title: 'تواصلٌ منظّم\nلإحياء الذكرى 147 للنداء.',
    intro: 'مع فضاء لايين، تنتظم المواكبة الإعلامية للذكرى 147 لنداء سيدنا الإمام المهدي (عليه السلام) يومي 09 و10 يناير 2027 في كامبيرين ونغور ويوف، قبل النداء وأثناءه وبعده.',
    phases: [
      { number: '01', tag: 'التحضير', title: 'قبل النداء', verbs: ['إعلام', 'تحضير', 'مشاركة'], detail: 'نشر الملصقات الرسمية (#FARLOOTI CI APPEL BI) والمعالم العملية والمواد التعريفية لتهيئة المشاركين.' },
      { number: '02', tag: '09–10 يناير 2027', title: 'أثناء النداء', verbs: ['تغطية', 'مشاركة', 'إشراف'], detail: 'نقل المحطات البارزة والخطب وأجواء اللقاء في كامبيرين ونغور ويوف بعناية ووقار.' },
      { number: '03', tag: 'حفظ الذاكرة', title: 'بعد النداء', verbs: ['حفظ', 'تقدير', 'نقل'], detail: 'تنظيم الأرشيف السمعي البصري للذكرى 147 وتعميم الفوائد كي يستمر أثر النداء للأجيال.' },
    ],
    spotlightEyebrow: 'النداء 2027 · 09–10 يناير · كامبيرين، نغور ويوف',
    spotlightTitle: 'مواكبةٌ موحّدة للذكرى 147 للنداء.',
    spotlightBody: 'يواكب فضاء لايين الملصقات الرسمية واللقاءات والتغطية متعددة اللغات لدورة 2027.',
    spotlightAlt: 'الملصق الرسمي للذكرى 147 لنداء سيدنا الإمام المهدي عليه السلام — 09 و10 يناير 2027 في كامبيرين ونغور ويوف.',
    ctaPoster: 'صمّم ملصق «سأكون حاضراً»',
    ctaActualites: 'تابع الحملة والأخبار',
    formatsEyebrow: 'أشكال متكاملة',
    formatsTitle: 'لكل حكاية شكلها.',
    formats: [
      { number: '01', title: 'معالم واكتشافات', detail: 'محتوى قصير مع توثيق مصدره.', tag: 'هل تعلم؟' },
      { number: '02', title: 'حوارات ولقاءات', detail: 'حوارات مُعدّة مع ضيوف مختصين.', tag: 'بودكاست' },
      { number: '03', title: 'إبداع الشباب', detail: 'مشاركة حول تعاليم موثقة المصدر.', tag: 'تحدي الفيديو' },
      { number: '04', title: 'حكاية وذاكرة', detail: 'أرشيف وشهادات وسرد تاريخي لحفظ الذاكرة عبر الأجيال.', tag: 'فيلم وثائقي' },
    ],
    validation: 'أربعة قوالب تحريرية من فضاء لايين للتوثيق والمشاركة ونقل الإرث بأمانة.',
  },
  WO: {
    eyebrow: 'JOKKONDOO CI APPEL 2027 · ESPACE LAYÈNE',
    hashtagBadge: '#FARLOOTI CI APPEL BI',
    title: 'Jokkondoo gu jub\nngir 147e Appel bi.',
    intro: 'Ak Espace Layène, jokkondoo gi ci 147e atum Woote Seydina Limamou Lahi (PSL) — ci 09 ak 10 samwiyee 2027 ci Kambereen, Ngor ak Yoff — dafay jaar ci ñetti waxtu.',
    phases: [
      { number: '01', tag: 'Waajal gi', title: 'Laata Appel bi', verbs: ['Xamle', 'Waajal', 'Woo'], detail: 'Séddoo nataal yi (#FARLOOTI CI APPEL BI), xibaar yi ak jumtukaay yi Espace Layène waajal ngir ñépp jot ci.' },
      { number: '02', tag: '09–10 Samwiyee 2027', title: 'Ci biir Appel bi', verbs: ['Topp', 'Séddoo', 'Saytu'], detail: 'Wone xew-xew yi, kàddu yi ak mbég mi ci Kambereen, Ngor ak Yoff ci teey ak teraanga.' },
      { number: '03', tag: 'Aar xel mi', title: 'Ginnaaw Appel bi', verbs: ['Aar', 'Teddal', 'Jottali'], detail: 'Tëral archives yi ak nataal yu 147e at bi ngir njariñu Woote bi sax ci ati ñépp.' },
    ],
    spotlightEyebrow: 'APPEL 2027 · 09–10 SAMWIYEE · KAMBEREEN, NGOR AK YOFF',
    spotlightTitle: 'Bokk benn kàddu ci 147e Appel bi.',
    spotlightBody: 'Espace Layène dafay tëral nataal yi, waxtaan yi ak xibaar yi ngir Appel 2027.',
    spotlightAlt: 'Affiche officielle bu 147e atum Woote Seydina Limamou Lahi (PSL) — 09-10 samwiyee 2027 ci Kambereen, Ngor ak Yoff.',
    ctaPoster: 'Defar sa affiche « Maa ngi fa »',
    ctaActualites: 'Topp xibaar yi',
    formatsEyebrow: 'YENEEN FORM YU ÑU DÀNKALE',
    formatsTitle: 'Benn cosaan, yeneen anam.',
    formats: [
      { number: '01', title: 'Xam-xam', detail: 'Xibaar yu gàtt ak seeni njël.', tag: 'XAM NGA?' },
      { number: '02', title: 'Waxtaan', detail: 'Waxtaan yu ñu waajal ak gan yi.', tag: 'PODCAST' },
      { number: '03', title: 'Jëfandikoo xel', detail: 'Jokkoo ci njàngale bu am njël.', tag: 'CHALLENGE VIDEO' },
      { number: '04', title: 'Xel ak cosaan', detail: 'Archives, seetlu ak tariix ngir aar cosaan li ci jamono yi.', tag: 'DOCUMENTAIRE' },
    ],
    validation: 'Ñeenti anam yu Espace Layène teg ngir bind, jottali ak aar cosaan li ci jàmm.',
  },
}

export function CampaignJourney({ locale }: { locale: Locale }) {
  const t = copy[locale]
  const isArabic = locale === 'AR'

  return (
    <section className="journey section-pad" id="campagne" aria-labelledby="journey-title">
      <div className="journey-top">
        <p className="eyebrow">
          <span />
          {t.eyebrow}
        </p>
        <span className="journey-hashtag-pill">
          <Image
            src="/images/logo-espace-layene-header.png"
            alt=""
            width={20}
            height={20}
            sizes="20px"
          />
          <span>{t.hashtagBadge}</span>
        </span>
      </div>
      <div className="journey-heading">
        <ScrollFloat
          id="journey-title"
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
          {t.title.replace(/\n/g, ' ')}
        </ScrollFloat>
        <ScrollReveal
          as="p"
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
      <MotionStagger className="journey-phases" stagger={0.09}>
        {t.phases.map((phase) => (
          <MotionStaggerItem className="journey-phase-slot" key={phase.number}>
            <article className="journey-phase">
              <div className="journey-phase-head">
                <span className="journey-diamond" aria-hidden="true" />
                <span className="journey-number">{phase.number}</span>
                <span className="journey-phase-tag">{phase.tag}</span>
              </div>
              <h3>{phase.title}</h3>
              <p className="journey-verbs-line">{phase.verbs.join(' · ')}</p>
              <p className="journey-detail">{formatOrdinalText(phase.detail)}</p>
            </article>
          </MotionStaggerItem>
        ))}
      </MotionStagger>

      <div className="journey-spotlight">
        <div className="journey-spotlight-media">
          <Image
            src="/images/affiche-appel-2027.jpg"
            alt={t.spotlightAlt}
            width={400}
            height={500}
            sizes="(max-width: 767px) 90vw, 320px"
            className="journey-spotlight-img"
          />
        </div>
        <div className="journey-spotlight-body">
          <p className="journey-spotlight-eyebrow">
            <span />
            {t.spotlightEyebrow}
          </p>
          <h3>{formatOrdinalText(t.spotlightTitle)}</h3>
          <p>{t.spotlightBody}</p>
          <div className="journey-spotlight-actions">
            <Link href="/jy-serai" className="button-primary">
              <span>{t.ctaPoster}</span>
              <ArrowUpRight size={15} aria-hidden="true" />
            </Link>
            <Link href="/actualite" className="button-outline-light">
              <span>{t.ctaActualites}</span>
              <ArrowUpRight size={15} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}

export function TransmissionFormats({ locale }: { locale: Locale }) {
  const t = copy[locale]
  const isArabic = locale === 'AR'

  return (
    <section className="formats section-pad" id="formats" aria-labelledby="formats-title">
      <div className="formats-heading">
        <div>
          <p className="eyebrow"><span />{t.formatsEyebrow}</p>
          <ScrollFloat
            id="formats-title"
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
            {t.formatsTitle}
          </ScrollFloat>
        </div>
        <ScrollReveal
          as="p"
          containerClassName="formats-validation"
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
          {t.validation}
        </ScrollReveal>
      </div>
      <MotionStagger className="formats-grid" stagger={0.07}>
        {t.formats.map((format) => (
          <MotionStaggerItem className="format-card-slot" key={format.number}>
            <article className="format-card">
              <span className="format-number" aria-hidden="true">{format.number}</span>
              <div className="format-body">
                <span className="format-tag">{format.tag}</span>
                <h3>{format.title}</h3>
                <p>{format.detail}</p>
              </div>
            </article>
          </MotionStaggerItem>
        ))}
      </MotionStagger>
    </section>
  )
}
