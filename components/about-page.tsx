'use client'

import '@/app/styles/subpages.css'
import Image from 'next/image'
import Link from 'next/link'
import ArrowUpRight from 'reicon-react/icons/ArrowUpRight'
import BookOpen from 'reicon-react/icons/BookOpen'
import Calculator from 'reicon-react/icons/Calculator'
import Clock3 from 'reicon-react/icons/Clock3'
import Film from 'reicon-react/icons/Film'
import Globe from 'reicon-react/icons/Globe'
import HandHeart from 'reicon-react/icons/HandHeart'
import ImagePlus from 'reicon-react/icons/ImagePlus'
import Lightbulb from 'reicon-react/icons/Lightbulb'
import MapPoint from 'reicon-react/icons/MapPoint'
import Microphone from 'reicon-react/icons/Microphone'
import ShieldCheck from 'reicon-react/icons/ShieldCheck'
import Translate from 'reicon-react/icons/Translate'
import VideoPlay from 'reicon-react/icons/VideoPlay'
import type { IconComponent } from 'reicon-react/createIcon'
import { useLocale } from '@/components/locale-provider'
import { MotionReveal, MotionStagger, MotionStaggerItem } from '@/components/motion-reveal'
import type { SiteLocale } from '@/components/site-architecture'
import { SiteFooter } from '@/components/site-footer'
import { SiteNavigation } from '@/components/site-navigation'
import { TeamSection } from '@/components/team-section'
import type { PublicTeamData } from '@/lib/team-content'

type IconItem = {
  number: string
  title: string
  detail: string
  icon: IconComponent
}

type FormatItem = {
  tag: string
  title: string
  detail: string
  icon: IconComponent
}

type EcosystemItem = {
  title: string
  detail: string
  href: string
  icon: IconComponent
}

type AboutCopy = {
  breadcrumbHome: string
  breadcrumbCurrent: string
  eyebrow: string
  title: string
  intro: string
  badgeCaption: string
  badgeLocation: string
  badgeLangs: string
  manifestoEyebrow: string
  manifestoTitle: string
  manifestoParagraphs: string[]
  photoAlt: string
  photoCaption: string
  facts: { value: string; label: string }[]
  missionEyebrow: string
  missionTitle: string
  missionIntro: string
  missionItems: IconItem[]
  commitmentsEyebrow: string
  commitmentsTitle: string
  commitments: { number: string; title: string; detail: string }[]
  formatsEyebrow: string
  formatsTitle: string
  formatsIntro: string
  formats: FormatItem[]
  ecosystemEyebrow: string
  ecosystemTitle: string
  ecosystem: EcosystemItem[]
  ctaEyebrow: string
  ctaTitle: string
  ctaBody: string
  ctaNews: string
  ctaContact: string
}

const copy: Record<SiteLocale, AboutCopy> = {
  FR: {
    breadcrumbHome: 'Accueil',
    breadcrumbCurrent: 'À-propos',
    eyebrow: 'Espace Layène · Une vitrine du Mahdi et du Messie (PSE)',
    title: 'Préserver la mémoire. Transmettre l’héritage.',
    intro:
      'Pensé comme une maison numérique au service de la communauté layène, Espace Layène réunit les enseignements, la mémoire des Khalifs et les repères quotidiens du Sénégal et de la diaspora.',
    badgeCaption: 'Vitrine numérique',
    badgeLocation: 'Yoff · Dakar, Sénégal',
    badgeLangs: 'FR · AR · WO',
    manifestoEyebrow: 'Notre raison d’être',
    manifestoTitle: 'Une vitrine fidèle à l’esprit de l’Appel.',
    manifestoParagraphs: [
      'À travers Espace Layène, nous rassemblons en un même lieu les sermons de Seydina Limamou Lahi al Mahdi (PSL) et de Seydina Issa Rohou Lahi (PSL), l’histoire des lieux saints et la richesse des poésies layènes.',
      'Conçu pour durer et évoluer avec les générations, le portail associe rigueur documentaire, sobriété visuelle et outils pratiques accessibles à tout moment sur téléphone comme sur ordinateur.',
    ],
    photoAlt: 'Fidèles layènes réunis en blanc dans un moment de prière et de recueillement — Espace Layène.',
    photoCaption: 'Cambérène · Ngor · Yoff — L’unité en blanc',
    facts: [
      { value: '3 langues', label: 'Français, Arabe (RTL) & Wolof' },
      { value: '3 sites', label: 'Cambérène, Ngor & Yoff' },
      { value: 'Appel 2027', label: '147ᵉ anniversaire · 09–10 janv.' },
    ],
    missionEyebrow: 'Nos 4 objectifs',
    missionTitle: 'Une mission claire, structurée autour de quatre axes.',
    missionIntro:
      'Chaque rubrique, chaque outil et chaque format éditorial d’Espace Layène s’inscrit dans un engagement durable.',
    missionItems: [
      {
        number: '01',
        title: 'Préserver',
        detail: 'Sauvegarder la mémoire, les sermons, les diwanes et les archives de l’Appel dans un cadre pérenne.',
        icon: ShieldCheck,
      },
      {
        number: '02',
        title: 'Enseigner',
        detail: 'Rendre lisibles et sourcés les enseignements du Mahdi (PSL), du Messie (PSL) et des Khalifs.',
        icon: BookOpen,
      },
      {
        number: '03',
        title: 'Accompagner',
        detail: 'Offrir au quotidien des repères fiables : horaires de prière, calcul de la Zakat et actualités.',
        icon: Clock3,
      },
      {
        number: '04',
        title: 'Transmettre',
        detail: 'Relier les générations dans la fraternité, au Sénégal comme au sein de la diaspora.',
        icon: HandHeart,
      },
    ],
    commitmentsEyebrow: 'Notre charte éditoriale',
    commitmentsTitle: 'Des principes simples, tenus avec exigence.',
    commitments: [
      {
        number: '01',
        title: 'Fidélité & vérification',
        detail: 'Privilégier des contenus documentés, référencés et respectueux de la tradition layène avant toute publication.',
      },
      {
        number: '02',
        title: 'Sobriété & dignité',
        detail: 'Proposer une expérience claire et apaisée, au service du recueillement, de la lecture et du partage.',
      },
      {
        number: '03',
        title: 'Accessibilité trilingue',
        detail: 'Déployer progressivement l’ensemble des ressources en français, en arabe (RTL) et en wolof.',
      },
    ],
    formatsEyebrow: 'Nos formats',
    formatsTitle: 'Quatre manières de raconter et transmettre.',
    formatsIntro:
      'Des contenus complémentaires pensés pour informer les plus jeunes, documenter l’histoire et valoriser les voix autorisées.',
    formats: [
      {
        tag: 'Le saviez-vous ?',
        title: 'Repères & découvertes',
        detail: 'Formats courts pour partager un fait ou un repère historique sourcé.',
        icon: Lightbulb,
      },
      {
        tag: 'Podcasts',
        title: 'Paroles & rencontres',
        detail: 'Échanges préparés avec des intervenants invités et habilités.',
        icon: Microphone,
      },
      {
        tag: 'Challenge vidéo',
        title: 'Création des jeunes',
        detail: 'Espace de participation créative autour d’un enseignement vérifiable.',
        icon: VideoPlay,
      },
      {
        tag: 'Documentaire',
        title: 'Récit & mémoire',
        detail: 'Archives, témoignages et récits chronologiques pour traverser le temps.',
        icon: Film,
      },
    ],
    ecosystemEyebrow: 'Explorer le portail',
    ecosystemTitle: 'Tout l’écosystème Espace Layène.',
    ecosystem: [
      {
        title: 'Le Mahdi (PSL)',
        detail: 'Coran, Sunna, savants, signes, apparition et Issa (PSL).',
        href: '/le-mahdi',
        icon: Globe,
      },
      {
        title: 'Bibliothèque',
        detail: 'Sermon du Mahdi, Sermon du Messie, enseignements et livres.',
        href: '/bibliotheque',
        icon: BookOpen,
      },
      {
        title: 'Horaires de prière',
        detail: 'Grande Mosquée Layène (Yoff), Sénégal et diaspora.',
        href: '/horaires-priere',
        icon: Clock3,
      },
      {
        title: 'Calcul de la Zakat',
        detail: 'Outil pratique fondé sur la méthode adoptée.',
        href: '/zakat',
        icon: Calculator,
      },
      {
        title: 'Affiche « J’y serai ! »',
        detail: 'Générateur officiel du 147ᵉ anniversaire de l’Appel.',
        href: '/jy-serai',
        icon: ImagePlus,
      },
      {
        title: 'Lieux & Personnages',
        detail: 'Lieux saints, Khalifs et compagnons historiques.',
        href: '/lieux-personnages',
        icon: MapPoint,
      },
    ],
    ctaEyebrow: 'Rester en lien',
    ctaTitle: 'Participer à la mémoire vivante de l’Appel.',
    ctaBody:
      'Suivez la mobilisation du 147ᵉ anniversaire (#FARLOOTI CI APPEL BI) ou entrez en contact avec l’équipe éditoriale d’Espace Layène.',
    ctaNews: 'Suivre les actualités',
    ctaContact: 'Nous contacter',
  },
  AR: {
    breadcrumbHome: 'الرئيسية',
    breadcrumbCurrent: 'من نحن',
    eyebrow: 'فضاء لايين · نافذة على المهدي والمسيح عليهما السلام',
    title: 'نحفظ الذاكرة. ننقل الإرث.',
    intro:
      'صُمّم فضاء لايين ليكون بيتاً رقمياً في خدمة الجماعة اللايينية؛ يجمع التعاليم وذاكرة الخلفاء والمعالم اليومية للسنغال والمهجر.',
    badgeCaption: 'واجهة رقمية',
    badgeLocation: 'يوف · داكار، السنغال',
    badgeLangs: 'FR · AR · WO',
    manifestoEyebrow: 'رسالتنا',
    manifestoTitle: 'نافذةٌ وفيةٌ لروح النداء.',
    manifestoParagraphs: [
      'يجمع فضاء لايين في مكان واحد خطب سيدنا الإمام المهدي عليه السلام وسيدنا عيسى روح الله عليه السلام، وتاريخ الأماكن المقدسة، وروائع الشعر اللاييني.',
      'صُمّمت المنصة لتستمر وتتطور مع الأجيال، فتجمع بين دقة التوثيق وبساطة العرض وأدوات يومية نافعة على الهاتف والحاسوب.',
    ],
    photoAlt: 'مؤمنون لايينيون مجتمعون باللباس الأبيض في لحظة دعاء وخشوع — فضاء لايين.',
    photoCaption: 'كامبيرين · نغور · يوف — الوحدة في البياض',
    facts: [
      { value: '3 لغات', label: 'الفرنسية، العربية والولوفية' },
      { value: '3 مواقع', label: 'كامبيرين، نغور ويوف' },
      { value: 'النداء 2027', label: 'الذكرى 147 · 09–10 يناير' },
    ],
    missionEyebrow: 'أهدافنا الأربعة',
    missionTitle: 'رسالة واضحة تقوم على أربعة محاور.',
    missionIntro:
      'تندرج كل صفحة وكل أداة وكل قالب تحريري في فضاء لايين ضمن التزام مستدام تجاه الجماعة.',
    missionItems: [
      {
        number: '01',
        title: 'الحفظ',
        detail: 'صون ذاكرة النداء والخطب والدواوين وأرشيف الجماعة في إطار مستدام.',
        icon: ShieldCheck,
      },
      {
        number: '02',
        title: 'التعليم',
        detail: 'إتاحة تعاليم المهدي والمسيح عليهما السلام وسيرة الخلفاء بمصادر موثقة.',
        icon: BookOpen,
      },
      {
        number: '03',
        title: 'المرافقة',
        detail: 'توفير معالم يومية موثوقة: مواقيت الصلاة وحساب الزكاة والأخبار.',
        icon: Clock3,
      },
      {
        number: '04',
        title: 'النقل',
        detail: 'ربط الأجيال في الأخوّة داخل السنغال وفي صفوف المهجر.',
        icon: HandHeart,
      },
    ],
    commitmentsEyebrow: 'ميثاقنا التحريري',
    commitmentsTitle: 'مبادئ بسيطة نلتزم بها بدقة.',
    commitments: [
      {
        number: '01',
        title: 'الأمانة والتوثيق',
        detail: 'اعتماد محتوى موثق ومسنود ويحترم التقاليد اللايينية قبل النشر.',
      },
      {
        number: '02',
        title: 'الرصانة والوقار',
        detail: 'تقديم تجربة قراءة هادئة تليق بقدسية الكلمة وتجمع بين الوضوح والجمال.',
      },
      {
        number: '03',
        title: 'الإتاحة بثلاث لغات',
        detail: 'تطوير جميع الموارد تدريجياً بالفرنسية والعربية والولوفية.',
      },
    ],
    formatsEyebrow: 'قوالبنا التحريرية',
    formatsTitle: 'أربعة أشكال للسرد والنقل.',
    formatsIntro:
      'محتويات متكاملة لتقريب المعرفة إلى الشباب وتوثيق التاريخ وإبراز الأصوات المؤهلة.',
    formats: [
      {
        tag: 'هل تعلم؟',
        title: 'معالم واكتشافات',
        detail: 'مقاطع قصيرة تشارك معلومة أو معلماً تاريخياً مع مصدره.',
        icon: Lightbulb,
      },
      {
        tag: 'بودكاست',
        title: 'حوارات ولقاءات',
        detail: 'لقاءات مُعدّة مع ضيوف مختصين ومؤهلين.',
        icon: Microphone,
      },
      {
        tag: 'تحدي الفيديو',
        title: 'إبداع الشباب',
        detail: 'مساحة للمشاركة الإبداعية حول تعاليم موثقة.',
        icon: VideoPlay,
      },
      {
        tag: 'فيلم وثائقي',
        title: 'حكاية وذاكرة',
        detail: 'أرشيف وشهادات وسرد زمني لحفظ الذاكرة عبر الأجيال.',
        icon: Film,
      },
    ],
    ecosystemEyebrow: 'استكشف البوابة',
    ecosystemTitle: 'مختلف أقسام فضاء لايين.',
    ecosystem: [
      {
        title: 'المهدي عليه السلام',
        detail: 'القرآن والسنة والعلماء والعلامات والظهور وعيسى عليه السلام.',
        href: '/le-mahdi',
        icon: Globe,
      },
      {
        title: 'المكتبة',
        detail: 'خطبة المهدي وخطبة المسيح والتعاليم والكتب.',
        href: '/bibliotheque',
        icon: BookOpen,
      },
      {
        title: 'مواقيت الصلاة',
        detail: 'الجامع الكبير اللاييني (يوف) والسنغال والمهجر.',
        href: '/horaires-priere',
        icon: Clock3,
      },
      {
        title: 'حساب الزكاة',
        detail: 'أداة عملية وفق الطريقة المعتمدة.',
        href: '/zakat',
        icon: Calculator,
      },
      {
        title: 'ملصق «سأكون حاضراً!»',
        detail: 'الملصق الرسمي للذكرى 147 للنداء.',
        href: '/jy-serai',
        icon: ImagePlus,
      },
      {
        title: 'الأماكن والشخصيات',
        detail: 'الأماكن المقدسة والخلفاء والصحابة.',
        href: '/lieux-personnages',
        icon: MapPoint,
      },
    ],
    ctaEyebrow: 'ابقَ على تواصل',
    ctaTitle: 'ساهم في حفظ الذاكرة الحيّة للنداء.',
    ctaBody:
      'تابع مواكبة الذكرى 147 (#FARLOOTI CI APPEL BI) أو تواصل مع الفريق التحريري لفضاء لايين.',
    ctaNews: 'تابع الأخبار',
    ctaContact: 'اتصل بنا',
  },
  WO: {
    breadcrumbHome: 'Dalal',
    breadcrumbCurrent: 'Ci sunu mbir',
    eyebrow: 'Espace Layène · Gis-gis ci Mahdi ak Al Massih (PSL)',
    title: 'Aar xel mi. Jottali cosaan.',
    intro:
      'Espace Layène dafay nekk kër gu numérique ngir mbooloo mi : dafay dajale njàngale yi, taarixu Khalif yi ak waxtuy bés bi ci Senegaal ak bitim-réew.',
    badgeCaption: 'Vitrine numérique',
    badgeLocation: 'Yoff · Dakar, Senegaal',
    badgeLangs: 'FR · AR · WO',
    manifestoEyebrow: 'Sunu jubluwaay',
    manifestoTitle: 'Gis-gis bu dëppoo ak xelam Woote bi.',
    manifestoParagraphs: [
      'Ci Espace Layène, danuy dajale ci benn barab kàdduy Seydina Limamou Lahi al Mahdi (PSL) ak Seydina Issa Rohou Lahi (PSL), taarixu barab yu sell yi ak xasiday Layène yi.',
      'Liggéey bu ñu tëral ngir sax ci ati ñépp : am xam-xam bu wóor, rafetaay bu teey ak jumtukaay yu yomb a jëfandikoo ci telefon ak ordinatër.',
    ],
    photoAlt: 'Jullit Layène yu dajale ci weex ci waxtu ñaan — Espace Layène.',
    photoCaption: 'Cambérène · Ngor · Yoff — Bennoo ci weex',
    facts: [
      { value: '3 làkk', label: 'Faranse, Araab ak Wolof' },
      { value: '3 barab', label: 'Cambérène, Ngor ak Yoff' },
      { value: 'Appel 2027', label: '147ᵉ at · 09–10 sanwiyee' },
    ],
    missionEyebrow: 'Sunu 4 jubluwaay',
    missionTitle: 'Liggéey bu leer ci ñeenti ponk.',
    missionIntro:
      'Jumtukaay bu nekk ak pàcc bu nekk ci Espace Layène dañuy wéy ci ndimbal mbooloo mi.',
    missionItems: [
      {
        number: '01',
        title: 'Aar',
        detail: 'Sàmm taarix, kàddu, diwaan ak archives yu Woote bi ci anam bu sax.',
        icon: ShieldCheck,
      },
      {
        number: '02',
        title: 'Jàngale',
        detail: 'Wone njàngaley Mahdi (PSL), Al Massih (PSL) ak Khalif yi ak seeni njël.',
        icon: BookOpen,
      },
      {
        number: '03',
        title: 'Toppatoo',
        detail: 'Joxe waxtuy julli, sàkku Zakat ak xibaar yu wóor bés bu nekk.',
        icon: Clock3,
      },
      {
        number: '04',
        title: 'Jottali',
        detail: 'Jokkoo diggante ati yi ci mbokkoo ci Senegaal ak bitim-réew.',
        icon: HandHeart,
      },
    ],
    commitmentsEyebrow: 'Sunu sàrt',
    commitmentsTitle: 'Ponki liggéey yu leer te dëgër.',
    commitments: [
      {
        number: '01',
        title: 'Dëgg ak wóoraay',
        detail: 'Saytu xibaar ak téere yi ba wóor ne dëppoo nañu ak cosaan li laata ñu koy feeñal.',
      },
      {
        number: '02',
        title: 'Teey ak teraanga',
        detail: 'Joxe jàng bu leer te teey ngir ñaan, jàng ak séddoo ci jàmm.',
      },
      {
        number: '03',
        title: 'Ci ñetti làkk',
        detail: 'Yeesal pàcc yi yépp ndank-ndank ci faranse, araab ak wolof.',
      },
    ],
    formatsEyebrow: 'Anami liggéey yi',
    formatsTitle: 'Ñeenti anam ngir wax ak jottali.',
    formatsIntro:
      'Jumtukaay yu bokk liggéey ngir xamal ndaw ñi, bind taarix bi ak wone kàddu yu wóor.',
    formats: [
      {
        tag: 'Xam nga?',
        title: 'Xam-xam',
        detail: 'Xibaar yu gàtt ak seeni njël.',
        icon: Lightbulb,
      },
      {
        tag: 'Podcast',
        title: 'Waxtaan',
        detail: 'Waxtaan yu ñu waajal ak gan yi.',
        icon: Microphone,
      },
      {
        tag: 'Challenge vidéo',
        title: 'Jëfandikoo xel',
        detail: 'Jokkoo ndaw ñi ci njàngale bu wóor.',
        icon: VideoPlay,
      },
      {
        tag: 'Documentaire',
        title: 'Xel ak cosaan',
        detail: 'Archives ak seetlu ngir aar cosaan li.',
        icon: Film,
      },
    ],
    ecosystemEyebrow: 'Seetal pàcc yi',
    ecosystemTitle: 'Lépp lu nekk ci Espace Layène.',
    ecosystem: [
      {
        title: 'Al Mahdi (PSL)',
        detail: 'Alxuraan, Sunna, boroom xam-xam yi ak Issa (PSL).',
        href: '/le-mahdi',
        icon: Globe,
      },
      {
        title: 'Bibliothèque',
        detail: 'Kàddu Mahdi, kàddu Al Massih, njàngale ak téere yi.',
        href: '/bibliotheque',
        icon: BookOpen,
      },
      {
        title: 'Waxtuy julli',
        detail: 'Jàkka ju mag Layène (Yoff), Senegaal ak bitim-réew.',
        href: '/horaires-priere',
        icon: Clock3,
      },
      {
        title: 'Sàkku Zakat',
        detail: 'Jumtukaay ngir waññi asaka ci anam bu wóor.',
        href: '/zakat',
        icon: Calculator,
      },
      {
        title: 'Affiche « Maa ngi fa ! »',
        detail: 'Defaral sa affiche ngir 147ᵉ atum Woote bi.',
        href: '/jy-serai',
        icon: ImagePlus,
      },
      {
        title: 'Barab ak nit ñi',
        detail: 'Barab yu sell, Khalif yi ak nawle yi.',
        href: '/lieux-personnages',
        icon: MapPoint,
      },
    ],
    ctaEyebrow: 'Wéy ci jokkoo',
    ctaTitle: 'Bokk ci aar xel mu dund ci Woote bi.',
    ctaBody:
      'Toppal xibaari 147ᵉ at bi (#FARLOOTI CI APPEL BI) walla jokkoo ak waa Espace Layène.',
    ctaNews: 'Topp xibaar yi',
    ctaContact: 'Jokkondoo',
  },
}

/**
 * Editorial "About" page presenting Espace Layène's mission, charter, formats, and ecosystem.
 */
export function AboutPage({ team }: { team?: PublicTeamData }) {
  const { locale } = useLocale()
  const t = copy[locale]
  const isArabic = locale === 'AR'

  return (
    <div
      id="top"
      className="site-shell structured-page"
      lang={locale.toLowerCase()}
      dir={isArabic ? 'rtl' : 'ltr'}
    >
      <SiteNavigation />

      <main id="main-content" className="structured-main">
        <section className="structured-hero about-hero">
          <div className="about-hero-bg" aria-hidden="true">
            <Image
              src="/images/hero-mosquee-cotiere.png"
              alt=""
              fill
              priority
              sizes="100vw"
              className="about-hero-bg-img"
            />
          </div>
          <div className="about-hero-inner">
            <nav className="breadcrumb" aria-label="Breadcrumb">
              <span className="breadcrumb-item">
                <Link href="/">{t.breadcrumbHome}</Link>
                <span aria-hidden="true">/</span>
              </span>
              <span aria-current="page">{t.breadcrumbCurrent}</span>
            </nav>

            <div className="about-hero-grid">
              <div>
                <p className="eyebrow">
                  <span />
                  {t.eyebrow}
                </p>
                <h1>{t.title}</h1>
                <p className="structured-intro">{t.intro}</p>
              </div>

              <div className="about-hero-card">
                <span className="about-hero-logo">
                  <Image
                    src="/images/logo-espace-layene-header.png"
                    alt=""
                    width={42}
                    height={42}
                    unoptimized
                  />
                </span>
                <div className="about-hero-card-text">
                  <small>{t.badgeCaption}</small>
                  <strong>Espace Layène</strong>
                  <span className="about-hero-card-meta">
                    <MapPoint size={12} aria-hidden="true" />
                    <span>{t.badgeLocation}</span>
                  </span>
                  <span className="about-hero-card-meta">
                    <Translate size={12} aria-hidden="true" />
                    <span>{t.badgeLangs}</span>
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="about-section about-manifesto" aria-labelledby="about-manifesto-title">
          <div className="about-inner">
            <div className="about-manifesto-grid">
              <MotionReveal className="about-media" y={20} scale={0.98}>
                <div className="about-photo-frame">
                  <Image
                    src="/images/hero-unite-blanc.jpg"
                    alt={t.photoAlt}
                    width={1200}
                    height={900}
                    className="about-photo"
                  />
                  <span className="about-photo-caption">{t.photoCaption}</span>
                </div>
              </MotionReveal>

              <div className="about-manifesto-copy">
                <p className="eyebrow">
                  <span />
                  {t.manifestoEyebrow}
                </p>
                <h2 id="about-manifesto-title">{t.manifestoTitle}</h2>
                {t.manifestoParagraphs.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>
            </div>

            <div className="about-facts-strip">
              {t.facts.map((fact) => (
                <div className="about-fact" key={fact.value}>
                  <strong>{fact.value}</strong>
                  <span>{fact.label}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="about-section about-pillars" aria-labelledby="about-pillars-title">
          <div className="about-inner">
            <div className="about-heading">
              <div>
                <p className="eyebrow">
                  <span />
                  {t.missionEyebrow}
                </p>
                <h2 id="about-pillars-title">{t.missionTitle}</h2>
              </div>
              <p className="about-heading-intro">{t.missionIntro}</p>
            </div>

            <MotionStagger className="about-pillars-grid" stagger={0.07}>
              {t.missionItems.map(({ number, title, detail, icon: Icon }) => (
                <MotionStaggerItem key={number} className="about-pillar-slot">
                  <article className="about-pillar-card">
                    <div className="about-pillar-top">
                      <span className="about-pillar-icon" aria-hidden="true">
                        <Icon size={18} strokeWidth={1.7} />
                      </span>
                      <span className="about-pillar-num">{number}</span>
                    </div>
                    <h3>{title}</h3>
                    <p>{detail}</p>
                  </article>
                </MotionStaggerItem>
              ))}
            </MotionStagger>
          </div>
        </section>

        <section className="about-section about-commitments" aria-labelledby="about-commitments-title">
          <div className="about-inner">
            <p className="eyebrow">
              <span />
              {t.commitmentsEyebrow}
            </p>
            <h2 id="about-commitments-title" className="about-solo-title">
              {t.commitmentsTitle}
            </h2>

            <div className="about-commitments-grid">
              {t.commitments.map((item) => (
                <article className="about-commitment" key={item.number}>
                  <span className="about-commitment-num">{item.number}</span>
                  <h3>{item.title}</h3>
                  <p>{item.detail}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="about-section about-formats" aria-labelledby="about-formats-title">
          <div className="about-inner">
            <div className="about-heading">
              <div>
                <p className="eyebrow">
                  <span />
                  {t.formatsEyebrow}
                </p>
                <h2 id="about-formats-title">{t.formatsTitle}</h2>
              </div>
              <p className="about-heading-intro">{t.formatsIntro}</p>
            </div>

            <div className="about-formats-grid">
              {t.formats.map(({ tag, title, detail, icon: Icon }) => (
                <article className="about-format-row" key={title}>
                  <span className="about-format-icon" aria-hidden="true">
                    <Icon size={18} strokeWidth={1.7} />
                  </span>
                  <div className="about-format-body">
                    <span className="about-format-tag">{tag}</span>
                    <h3>{title}</h3>
                    <p>{detail}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="about-section about-ecosystem" aria-labelledby="about-ecosystem-title">
          <div className="about-inner">
            <p className="eyebrow">
              <span />
              {t.ecosystemEyebrow}
            </p>
            <h2 id="about-ecosystem-title" className="about-solo-title">
              {t.ecosystemTitle}
            </h2>

            <div className="about-ecosystem-grid">
              {t.ecosystem.map(({ title, detail, href, icon: Icon }) => (
                <Link key={href} href={href} className="about-eco-card">
                  <div className="about-eco-top">
                    <span className="about-eco-icon" aria-hidden="true">
                      <Icon size={17} strokeWidth={1.7} />
                    </span>
                    <ArrowUpRight className="about-eco-arrow" size={16} aria-hidden="true" />
                  </div>
                  <h3>{title}</h3>
                  <p>{detail}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <TeamSection locale={locale} variant="full" team={team} />

        <section className="about-cta-band" aria-labelledby="about-cta-title">
          <div className="about-inner about-cta-inner">
            <div>
              <p className="eyebrow about-cta-eyebrow">
                <span />
                {t.ctaEyebrow}
              </p>
              <h2 id="about-cta-title">{t.ctaTitle}</h2>
              <p className="about-cta-body">{t.ctaBody}</p>
            </div>
            <div className="about-cta-actions">
              <Link href="/actualite" className="button-primary">
                <span>{t.ctaNews}</span>
                <ArrowUpRight size={15} aria-hidden="true" />
              </Link>
              <Link href="/contact" className="button-outline-light">
                <span>{t.ctaContact}</span>
                <ArrowUpRight size={15} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  )
}
