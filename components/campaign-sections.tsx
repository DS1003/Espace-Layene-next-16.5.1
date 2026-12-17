'use client'

import { MotionStagger, MotionStaggerItem } from '@/components/motion-reveal'
import ScrollFloat from '@/components/ScrollFloat'
import ScrollReveal from '@/components/ScrollReveal'

export type Locale = 'FR' | 'AR' | 'WO'

type CampaignCopy = {
  eyebrow: string
  title: string
  intro: string
  phases: { number: string; title: string; verbs: string; detail: string }[]
  note: string
  formatsEyebrow: string
  formatsTitle: string
  formats: { number: string; title: string; detail: string; tag: string }[]
  validation: string
}

const copy: Record<Locale, CampaignCopy> = {
  FR: {
    eyebrow: 'AVANT · PENDANT · APRÈS',
    title: 'Un temps fort,\ntrois temps de transmission.',
    intro: 'La présence numérique se prépare en amont, accompagne l’Appel avec justesse, puis prolonge la mémoire de ce qui a été partagé.',
    phases: [
      { number: '01', title: 'Avant', verbs: 'Informer · Préparer · Mobiliser', detail: 'Poser des repères fiables et donner à chacun les moyens de participer.' },
      { number: '02', title: 'Pendant', verbs: 'Couvrir · Partager · Modérer', detail: 'Accompagner le rassemblement avec attention, dignité et mesure.' },
      { number: '03', title: 'Après', verbs: 'Archiver · Valoriser · Transmettre', detail: 'Organiser les contenus pour faire durer leur portée dans le temps.' },
    ],
    note: 'Cadre éditorial indicatif de la campagne. Le calendrier détaillé est publié au fil des annonces officielles.',
    formatsEyebrow: 'DES FORMATS COMPLÉMENTAIRES',
    formatsTitle: 'Chaque histoire trouve sa forme.',
    formats: [
      { number: '01', title: 'Repères & découvertes', detail: 'Des formats courts pour partager un fait ou un repère historique, avec sa source.', tag: 'LE SAVIEZ-VOUS ?' },
      { number: '02', title: 'Paroles & rencontres', detail: 'Des échanges préparés avec des personnes invitées et habilitées.', tag: 'PODCASTS' },
      { number: '03', title: 'Création des jeunes', detail: 'Un espace de participation autour d’un enseignement vérifiable.', tag: 'CHALLENGE VIDÉO' },
      { number: '04', title: 'Récit & mémoire', detail: 'Archives, témoignages et récit chronologique, sous réserve des droits et validations.', tag: 'DOCUMENTAIRE' },
    ],
    validation: 'Les formats ci-dessus présentent les axes éditoriaux dédiés à la transmission, à la mémoire et à la participation de la communauté.',
  },
  AR: {
    eyebrow: 'قبل · أثناء · بعد',
    title: 'موعدٌ مهم،\nوثلاث مراحل للنقل.',
    intro: 'يبدأ الحضور الرقمي بالتحضير، ويرافق النداء بعناية، ثم يحفظ الذاكرة ويواصل نقلها.',
    phases: [
      { number: '01', title: 'قبل', verbs: 'إعلام · تحضير · مشاركة', detail: 'تقديم معلومات موثوقة وفتح المجال للمشاركة.' },
      { number: '02', title: 'أثناء', verbs: 'تغطية · مشاركة · إشراف', detail: 'مرافقة اللقاء باحترام ووقار.' },
      { number: '03', title: 'بعد', verbs: 'حفظ · تقدير · نقل', detail: 'تنظيم المحتوى كي يستمر أثره.' },
    ],
    note: 'إطار تحريري إرشادي للحملة. يُنشر الجدول التفصيلي تبعاً للإعلانات الرسمية.',
    formatsEyebrow: 'أشكال متكاملة',
    formatsTitle: 'لكل حكاية شكلها.',
    formats: [
      { number: '01', title: 'معالم واكتشافات', detail: 'محتوى قصير مع توثيق مصدره.', tag: 'هل تعلم؟' },
      { number: '02', title: 'حوارات ولقاءات', detail: 'حوارات مُعدّة مع ضيوف مختصين.', tag: 'بودكاست' },
      { number: '03', title: 'إبداع الشباب', detail: 'مشاركة حول تعاليم موثقة المصدر.', tag: 'تحدي الفيديو' },
      { number: '04', title: 'حكاية وذاكرة', detail: 'أرشيف وشهادات وسرد تاريخي بعد التحقق من الحقوق والمصادر.', tag: 'فيلم وثائقي' },
    ],
    validation: 'تقدّم هذه الأشكال المحاور التحريرية المخصّصة لنقل الإرث وحفظ الذاكرة ومشاركة المجتمع.',
  },
  WO: {
    eyebrow: 'LAATA · CI BI · GINNAW',
    title: 'Bés bu am solo,\nñetti waxtu yu jottali.',
    intro: 'Jumtukaay yi dañuy tàmbali laata Appel bi, topp ko ci bés bi, te aar xel mi ngir ëllëg.',
    phases: [
      { number: '01', title: 'Laata', verbs: 'Xamle · Waajal · Woo', detail: 'Jox askan wi xibaar bu wóor ak yoon wu ñu man a topp.' },
      { number: '02', title: 'Ci bi', verbs: 'Topp · Séddoo · Saytu', detail: 'Topp Appel bi ak teraanga ak teey.' },
      { number: '03', title: 'Ginnaaw', verbs: 'Aar · Teddal · Jottali', detail: 'Tëral jumtukaay yi ngir seen njariñ sax.' },
    ],
    note: 'Bii ab tëralin bu ñu jagleel kampaañ bi la. Àpp bi ak xibaar yi dinañu ko yëgle ci waxtu wi.',
    formatsEyebrow: 'YENEEN FORM YU ÑU DÀNKALE',
    formatsTitle: 'Benn cosaan, yeneen anam.',
    formats: [
      { number: '01', title: 'Xam-xam', detail: 'Xibaar yu gàtt ak seeni njël.', tag: 'XAM NGA?' },
      { number: '02', title: 'Waxtaan', detail: 'Waxtaan yu ñu waajal ak gan yi.', tag: 'PODCAST' },
      { number: '03', title: 'Jëfandikoo xel', detail: 'Jokkoo ci njàngale bu am njël.', tag: 'CHALLENGE VIDEO' },
      { number: '04', title: 'Xel ak cosaan', detail: 'Archives ak seetlu ci seeni njël ak sañ-sañ yi.', tag: 'DOCUMENTAIRE' },
    ],
    validation: 'Format yii dañuy won anam yi ñu jagleel jottali cosaan, aar xel mi ak jokkoo gi ci mbooloo mi.',
  },
}

export function CampaignJourney({ locale }: { locale: Locale }) {
  const t = copy[locale]
  const isArabic = locale === 'AR'

  return (
    <section className="journey section-pad" id="campagne" aria-labelledby="journey-title">
      <div className="section-kicker"><span className="kicker-icon">✳</span><span>{t.eyebrow}</span></div>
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
          <MotionStaggerItem className="journey-phase" key={phase.number}>
            <span className="journey-number">{phase.number}</span>
            <h3>{phase.title}</h3>
            <p className="journey-verbs">{phase.verbs}</p>
            <p className="journey-detail">{phase.detail}</p>
          </MotionStaggerItem>
        ))}
      </MotionStagger>
      <p className="editorial-note"><span aria-hidden="true">✳</span>{t.note}</p>
      <a className="calendar-link" href="#calendrier">{calendarCopy[locale].linkLabel}<span aria-hidden="true">↓</span></a>
    </section>
  )
}

const calendarCopy: Record<Locale, { eyebrow: string; title: string; intro: string; note: string; linkLabel: string; stages: { period: string; title: string; detail: string }[] }> = {
  FR: {
    eyebrow: 'UN CALENDRIER À AJUSTER',
    title: 'De la préparation\nà la mémoire partagée.',
    intro: 'Six repères pour organiser la campagne autour de la date officielle de l’Appel.',
    note: 'Périodes indicatives destinées à accompagner l’organisation autour de la date officielle de l’Appel.',
    linkLabel: 'Voir le calendrier indicatif',
    stages: [
      { period: 'J-90 → J-61', title: 'Cadrage', detail: 'Constituer l’équipe, définir la ligne éditoriale, inventorier les ressources et fixer les règles de participation.' },
      { period: 'J-60 → J-31', title: 'Lancement', detail: 'Présenter la campagne, publier les premiers repères et mettre en place les outils essentiels.' },
      { period: 'J-30 → J-8', title: 'Intensification', detail: 'Faire vivre les capsules, podcasts, témoignages et quiz prévus au calendrier éditorial.' },
      { period: 'J-7 → J-1', title: 'Dernière ligne droite', detail: 'Relayer le programme validé, les réponses pratiques et un kit de partage.' },
      { period: 'Jour J', title: 'Pendant l’Appel', detail: 'Couvrir avec rigueur, publier des contenus validés et modérer les échanges. Directs uniquement s’ils sont autorisés.' },
      { period: 'J+1 → J+30', title: 'Après l’Appel', detail: 'Archiver et valoriser les contenus, partager un récapitulatif et établir un bilan.' },
    ],
  },
  AR: {
    eyebrow: 'جدول قابل للتعديل',
    title: 'من التحضير\nإلى الذاكرة المشتركة.',
    intro: 'ست محطات لتنظيم الحملة انطلاقاً من الموعد الرسمي للنداء.',
    note: 'فترات إرشادية مخصّصة لتنظيم المرافقة الإعلامية حول الموعد الرسمي للنداء.',
    linkLabel: 'عرض الجدول الإرشادي',
    stages: [
      { period: 'قبل 90 إلى 61 يوماً', title: 'الإعداد', detail: 'تشكيل الفريق وتحديد الخط التحريري وحصر الموارد وقواعد المشاركة.' },
      { period: 'قبل 60 إلى 31 يوماً', title: 'الإطلاق', detail: 'تقديم الحملة ونشر المعالم الأولى وإعداد الأدوات الأساسية.' },
      { period: 'قبل 30 إلى 8 أيام', title: 'التكثيف', detail: 'نشر المقاطع والحوارات والشهادات والاختبارات المقررة.' },
      { period: 'قبل 7 أيام إلى يوم واحد', title: 'المرحلة الأخيرة', detail: 'نشر البرنامج المعتمد والإجابات العملية ومواد المشاركة.' },
      { period: 'يوم النداء', title: 'أثناء النداء', detail: 'تغطية دقيقة ونشر محتوى مُعتمد ومتابعة التفاعل. البث المباشر بإذن فقط.' },
      { period: 'بعد النداء (1 إلى 30 يوماً)', title: 'بعد النداء', detail: 'حفظ المحتوى ومشاركته وإعداد ملخص وتقييم.' },
    ],
  },
  WO: {
    eyebrow: 'APP BU ÑU WARA DËGGAL',
    title: 'Jële ci waajal\nba jottali xel mi.',
    intro: 'Juróom-benn wàll ngir tëral kampaañ bi ci waxtu bu ñu dëggal.',
    note: 'App yii dañoo jàppale tëralin wi ci waxtu wu ñu dëggal ngir Appel bi.',
    linkLabel: 'Seetal app bi',
    stages: [
      { period: 'J-90 → J-61', title: 'Waajal', detail: 'Dajale ekip bi, tëral yoon wi, seetal jumtukaay yi ak sart yu jokkoo yi.' },
      { period: 'J-60 → J-31', title: 'Tambali', detail: 'Xamle kampaañ bi, séddoo xibaar yi te waajal jumtukaay yi.' },
      { period: 'J-30 → J-8', title: 'Gën a yokk', detail: 'Séddoo vidéo, waxtaan ak seetlu yu ñu waajal.' },
      { period: 'J-7 → J-1', title: 'Bés yi jege', detail: 'Séddoo porogaraam bu ñu dëggal ak xibaar yu am solo.' },
      { period: 'Bésu Appel', title: 'Ci Appel bi', detail: 'Topp waxtu bi ak teey, séddoo xibaar bu ñu dëggal. Direct bu am ndigal rekk.' },
      { period: 'J+1 → J+30', title: 'Ginnaaw Appel bi', detail: 'Aar te séddoo jumtukaay yi, def ab natt ci liggéey bi.' },
    ],
  },
}

export function CampaignTimeline({ locale }: { locale: Locale }) {
  const t = calendarCopy[locale]
  const isArabic = locale === 'AR'

  return (
    <section className="calendar section-pad" id="calendrier" aria-labelledby="calendar-title">
      <div className="calendar-heading">
        <div>
          <p className="eyebrow"><span />{t.eyebrow}</p>
          <ScrollFloat
            id="calendar-title"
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
        </div>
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
      <MotionStagger className="calendar-grid" stagger={0.06}>
        {t.stages.map((stage, index) => (
          <MotionStaggerItem className="calendar-card" key={stage.period}>
            <span className="calendar-index">0{index + 1}</span>
            <span className="calendar-period">{stage.period}</span>
            <h3>{stage.title}</h3>
            <p>{stage.detail}</p>
          </MotionStaggerItem>
        ))}
      </MotionStagger>
      <p className="calendar-note"><span aria-hidden="true">✳</span>{t.note}</p>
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
          <MotionStaggerItem className="format-card" key={format.number}>
            <span className="format-number">{format.number}</span>
            <span className="format-tag">{format.tag}</span>
            <h3>{format.title}</h3>
            <p>{format.detail}</p>
            <span className="format-rule" aria-hidden="true" />
          </MotionStaggerItem>
        ))}
      </MotionStagger>
    </section>
  )
}
