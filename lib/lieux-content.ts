import type { LocalizedText, SiteLocale } from '@/components/site-architecture'

export type LieuxSlug = '' | 'lieux-saints' | 'khalifs' | 'compagnons'

export type LieuCategory = 'sanctuaire' | 'histoire' | 'exil'
export type LieuFilter = 'all' | 'sanctuaire' | 'memoire'

export type LieuGalleryImage = {
  src: string
  caption: string
}

export type LieuSaintEntry = {
  id: string
  order: string
  name: string
  subtitle: string
  region: string
  era: string
  category: LieuCategory
  heroImage: string
  gallery: LieuGalleryImage[]
  highlights: string[]
  summary: string
  paragraphs: string[]
  readingMinutes: number
}

export type LieuxAudioTrack = {
  url: string
  label: string
  sublabel?: string
}

export type KhalifArtifact = {
  src: string
  title: string
  caption: string
}

export type KhalifKeyFact = {
  label: string
  value: string
}

export type KhalifEntry = {
  id: string
  order: string
  rankLabel: string
  name: string
  epithet: string
  reign: string
  birthDeath: string
  portrait: string
  isCurrent?: boolean
  summary: string
  keyFacts: KhalifKeyFact[]
  artifacts: KhalifArtifact[]
  audios: LieuxAudioTrack[]
  paragraphs: string[]
  readingMinutes: number
}

export type CompagnonEntry = {
  id: string
  order: string
  name: string
  role: string
  period: string
  origin: string
  portrait: string | null
  relatedBookHref?: string
  summary: string
  audios: LieuxAudioTrack[]
  paragraphs: string[]
  readingMinutes: number
}

export type CompagnonsDataset = {
  introParagraphs: string[]
  items: CompagnonEntry[]
}

export type LieuxSectionMeta = {
  slug: Exclude<LieuxSlug, ''>
  href: string
  heroImage: string
  countLabel: LocalizedText
  title: LocalizedText
  shortTitle: LocalizedText
  kicker: LocalizedText
  lead: LocalizedText
  summary: LocalizedText
}

export const LIEUX_SECTIONS: LieuxSectionMeta[] = [
  {
    slug: 'lieux-saints',
    href: '/lieux-personnages/lieux-saints',
    heroImage: '/images/lieux/lieu-diamalaye-yoff.jpg',
    countLabel: {
      FR: '5 hauts lieux',
      AR: '5 معالم مقدسة',
      WO: '5 barab yu sell',
    },
    title: {
      FR: 'Lieux saints',
      AR: 'الأماكن المقدسة',
      WO: 'Barab yu sell yi',
    },
    shortTitle: {
      FR: 'Lieux saints',
      AR: 'الأماكن المقدسة',
      WO: 'Barab yu sell yi',
    },
    kicker: {
      FR: 'GÉOGRAPHIE SACRÉE & MÉMOIRE',
      AR: 'الجغرافيا المقدسة والذاكرة',
      WO: 'BARAB YU SELL AK TAARIIX',
    },
    lead: {
      FR: 'De Yoff Diamalaye à Cambérène, de la Grotte de Ngor à Ndingaleu et Nguédiaga : découvrez les sanctuaires et hauts lieux historiques de l’Appel.',
      AR: 'من يوف ديامالاي إلى كامبيرين، ومن مغارة نغور إلى ندينغاليو ونغيدياغا: اكتشفوا المعالم المقدسة والتاريخية لنداء المهدي.',
      WO: 'Dale ci Yoff Diamalaye ba Cambérène, xuntu Ngor, Ndingaleu ak Nguédiaga : xamal barab yu sell ak taariixu Woote bi.',
    },
    summary: {
      FR: 'Sanctuaires du triangle sacré de l’Appel et sites historiques d’exil et de fondation, illustrés par des photographies d’archives.',
      AR: 'المعالم المقدسة لنداء المهدي ومواقع التأسيس والمنفى التاريخية موثّقة بالصور.',
      WO: 'Barabi ziyaar yi ak barabi taariix yi ci dundu Seydina Limamou Lahi (PSL).',
    },
  },
  {
    slug: 'khalifs',
    href: '/lieux-personnages/khalifs',
    heroImage: '/images/lieux/lieu-camberene.jpg',
    countLabel: {
      FR: '7 Khalifs · 1909 – Aujourd’hui',
      AR: '7 خلفاء · 1909 – اليوم',
      WO: '7 Khalif · 1909 – Tey',
    },
    title: {
      FR: 'Les Khalifs généraux',
      AR: 'الخلفاء العامّون',
      WO: 'Khalif général yi',
    },
    shortTitle: {
      FR: 'Khalifs',
      AR: 'الخلفاء',
      WO: 'Khalif yi',
    },
    kicker: {
      FR: 'LIGNÉE KHALIFALE · DE 1909 À NOS JOURS',
      AR: 'سلسلة الخلافة · من 1909 إلى اليوم',
      WO: 'NJABOOY KHALIFAT BI · 1909 BA TEY',
    },
    lead: {
      FR: 'Biographies complètes des sept Khalifs généraux qui ont guidé la communauté layène depuis 1909, de Seydina Issa Rohou Lahi (PSL) à Seydina Mouhamadou Lamine Laye.',
      AR: 'السير الكاملة للخلفاء العامين السبعة الذين قادوا جماعة اللايين منذ عام 1909، من سيدنا عيسى روح الله عليه السلام إلى سيدنا محمد الأمين لاي.',
      WO: 'Dundu 7 Khalif général yi jiite mbooloo Layène bi dale ci 1909, ci Seydina Issa Rohou Lahi (PSL) ba ci Seydina Mouhamadou Lamine Laye.',
    },
    summary: {
      FR: 'Portraits, chronologie complète, archives documentaires (cachet de La Mecque 1920) et témoignages audio.',
      AR: 'صور وأرشيفات تاريخية (ختم مكة 1920) وتسجيلات صوتية لسلسلة الخلفاء.',
      WO: 'Nataal yi, taariixu khalifat bi, jumtukaayi taariix ak kàdduy déglu.',
    },
  },
  {
    slug: 'compagnons',
    href: '/lieux-personnages/compagnons',
    heroImage: '/images/hero-unite-blanc.jpg',
    countLabel: {
      FR: '10 figures historiques',
      AR: '10 شخصيات تاريخية',
      WO: '10 nawle yu mag',
    },
    title: {
      FR: 'Les Compagnons',
      AR: 'الصحابة والأعلام',
      WO: 'Nawle yi',
    },
    shortTitle: {
      FR: 'Compagnons',
      AR: 'الصحابة',
      WO: 'Nawle yi',
    },
    kicker: {
      FR: 'PREMIERS DISCIPLES & ÉRUDITS DE L’APPEL',
      AR: 'أوائل الأصحاب والعلماء',
      WO: 'TAALIBE YU NJËKK AK XAM-XAMKAT YI',
    },
    lead: {
      FR: 'Savants, exégètes du Coran, témoins oculaires et fidèles venus de toutes les contrées du Sénégal pour répondre à l’Appel de Seydina Limamou Lahi (PSL).',
      AR: 'العلماء والمفسرون والشهود الأوائل الذين وفدوا من مختلف أنحاء السنغال استجابةً لنداء سيدنا الإمام المهدي عليه السلام.',
      WO: 'Boroom xam-xam yi, tafsirkati Alxuraan ak taalibe yu sell yi wuyu Woote bu Seydina Limamou Lahi (PSL).',
    },
    summary: {
      FR: 'Biographies des grands compagnons : Mame Mambaye Gadiaga, Tafsir Baye Mbaye Sylla, Cheikh Makhtar Lô, Baye Samba Lahi et récit audio d’archive.',
      AR: 'تراجم كبار الصحابة والأعلام مع تسجيل صوتي تاريخي محفوظ.',
      WO: 'Dundu nawle yu mag yi ak nettali audio bu taariix.',
    },
  },
]

export type KhalifPreviewCard = {
  id: string
  order: string
  name: string
  reign: string
  portrait: string
  isCurrent?: boolean
}

export const KHALIF_PREVIEW_LIST: KhalifPreviewCard[] = [
  {
    id: 'seydina-issa-rohou-lahi',
    order: '01',
    name: 'Seydina Issa Rohou Lahi (PSL)',
    reign: '1909 – 1949',
    portrait: '/images/lieux/khalif-1-seydina-issa.jpg',
  },
  {
    id: 'seydina-mandione-lahi',
    order: '02',
    name: 'Seydina Mandione Lahi',
    reign: '1949 – 1971',
    portrait: '/images/lieux/khalif-2-seydina-mandione.jpg',
  },
  {
    id: 'baye-seydi-thiaw-lahi',
    order: '03',
    name: 'Baye Seydi Thiaw Lahi',
    reign: '1971 – 1987',
    portrait: '/images/lieux/khalif-3-baye-seydi-thiaw.jpg',
  },
  {
    id: 'cherif-mame-alassane-lahi',
    order: '04',
    name: 'Chérif Mame Alassane Lahi',
    reign: '1987 – 2001',
    portrait: '/images/lieux/khalif-4-mame-alassane.jpg',
  },
  {
    id: 'cherif-abdoulaye-thiaw-lahi',
    order: '05',
    name: 'Chérif Abdoulaye Thiaw Lahi',
    reign: '2001 – 2021',
    portrait: '/images/lieux/khalif-5-cherif-abdoulaye.jpg',
  },
  {
    id: 'seydina-mouhamadou-makhtar-lahi',
    order: '06',
    name: 'Seydina Mouhamadou Makhtar Lahi',
    reign: '2021 – 2025',
    portrait: '/images/lieux/khalif-6-mouhamadou-makhtar.jpg',
  },
  {
    id: 'seydina-mouhamadou-lamine-laye',
    order: '07',
    name: 'Seydina Mouhamadou Lamine Laye',
    reign: 'Depuis avril 2025',
    portrait: '/images/khalif-seydina-mouhamadou-lamine-lahi.jpg',
    isCurrent: true,
  },
]

export type LieuPreviewCard = {
  id: string
  order: string
  name: string
  region: string
  image: string
}

export const LIEUX_PREVIEW_LIST: LieuPreviewCard[] = [
  {
    id: 'diamalaye-yoff',
    order: '01',
    name: 'Diamalaye — Yoff',
    region: 'Yoff · Dakar',
    image: '/images/lieux/lieu-diamalaye-yoff.jpg',
  },
  {
    id: 'diamalaye-camberene',
    order: '02',
    name: 'Diamalaye — Cambérène',
    region: 'Cambérène · Dakar',
    image: '/images/lieux/lieu-camberene.jpg',
  },
  {
    id: 'grotte-de-ngor',
    order: '03',
    name: 'La Grotte de Ngor',
    region: 'Almadies · Ngor',
    image: '/images/hero-grotte-recueillement.jpg',
  },
  {
    id: 'ndingaleu',
    order: '04',
    name: 'Ndingaleu (Kém Médina)',
    region: 'Cap-Vert · Sénégal',
    image: '/images/lieux/lieu-ndingaleu.jpg',
  },
  {
    id: 'nguediaga',
    order: '05',
    name: 'Nguédiaga',
    region: 'Littoral nord · Malika',
    image: '/images/lieux/lieu-nguediaga.jpg',
  },
]

export function getLieuxSectionBySlug(slug: string): LieuxSectionMeta | undefined {
  return LIEUX_SECTIONS.find((s) => s.slug === slug)
}

export type LieuxUiCopy = {
  home: string
  rootLabel: string
  overviewTab: string
  overviewKicker: string
  overviewTitle: string
  overviewLead: string
  statPlaces: string
  statKhalifs: string
  statCompagnons: string
  pillarsHeading: string
  pillarsSubheading: string
  exploreSection: string
  timelineHeading: string
  timelineSubheading: string
  timelineCta: string
  sacredMapHeading: string
  sacredMapSubheading: string
  sacredMapCta: string
  currentBadge: string
  filterAll: string
  filterSanctuaires: string
  filterMemoire: string
  highlightsTitle: string
  galleryTitle: string
  archivesTitle: string
  audioSectionTitle: string
  playLabel: string
  pauseLabel: string
  muteLabel: string
  unmuteLabel: string
  seekLabel: string
  audioError: string
  fontSmaller: string
  fontLarger: string
  fontSerifLabel: string
  fontSansLabel: string
  copyText: string
  copiedText: string
  readTimeUnit: string
  tocPlacesLabel: string
  tocKhalifsLabel: string
  tocCompagnonsLabel: string
  searchPlaceholder: string
  noSearchResults: string
  clearSearch: string
  introTitle: string
  relatedBookCta: string
  prevItem: string
  nextItem: string
  prevSection: string
  nextSection: string
  backOverview: string
  sourceNotice: string | null
  categoryLabels: Record<LieuCategory, string>
}

export const LIEUX_UI_COPY: Record<SiteLocale, LieuxUiCopy> = {
  FR: {
    home: 'Accueil',
    rootLabel: 'Lieux & Personnages',
    overviewTab: 'Vue d’ensemble',
    overviewKicker: 'PATRIMOINE VIVANT · MÉMOIRE LAYÈNE',
    overviewTitle: 'Lieux & Personnages',
    overviewLead:
      'Explorez les sanctuaires de la presqu’île du Cap-Vert, la lignée complète des sept Khalifs généraux depuis 1909 et la mémoire des compagnons qui ont porté l’Appel.',
    statPlaces: 'Lieux saints & historiques',
    statKhalifs: 'Khalifs généraux (1909 → 2026)',
    statCompagnons: 'Compagnons & érudits',
    pillarsHeading: 'Trois portes vers l’histoire layène',
    pillarsSubheading:
      'Chaque rubrique réunit textes de référence, photographies d’archives et témoignages audio consultables directement sur place.',
    exploreSection: 'Explorer la rubrique',
    timelineHeading: 'La lignée des Khalifs généraux',
    timelineSubheading:
      'De Seydina Issa Rohou Lahi (PSL) en 1909 à Seydina Mouhamadou Lamine Laye aujourd’hui : accédez directement à chaque biographie.',
    timelineCta: 'Voir toutes les biographies',
    sacredMapHeading: 'Les hauts lieux de l’Appel',
    sacredMapSubheading:
      'Du triangle sacré Yoff Diamalaye – Cambérène – Grotte de Ngor aux terres historiques de Ndingaleu et Nguédiaga.',
    sacredMapCta: 'Explorer les lieux saints',
    currentBadge: 'Khalif actuel',
    filterAll: 'Tous les lieux',
    filterSanctuaires: 'Sanctuaires de l’Appel',
    filterMemoire: 'Fondation & Exil',
    highlightsTitle: 'Repères essentiels',
    galleryTitle: 'Vues & archives du lieu',
    archivesTitle: 'Pièces d’archives historiques',
    audioSectionTitle: 'Témoignage audio d’archive',
    playLabel: 'Lancer l’écoute',
    pauseLabel: 'Mettre en pause',
    muteLabel: 'Couper le son',
    unmuteLabel: 'Réactiver le son',
    seekLabel: 'Position de lecture',
    audioError: 'Impossible de charger cet enregistrement pour le moment. Vérifiez votre connexion.',
    fontSmaller: 'Réduire la taille du texte',
    fontLarger: 'Agrandir la taille du texte',
    fontSerifLabel: 'Livre',
    fontSansLabel: 'Moderne',
    copyText: 'Copier',
    copiedText: 'Copié',
    readTimeUnit: 'min de lecture',
    tocPlacesLabel: 'Lieux saints',
    tocKhalifsLabel: 'Succession khalifale',
    tocCompagnonsLabel: 'Compagnons',
    searchPlaceholder: 'Rechercher un compagnon, une origine…',
    noSearchResults: 'Aucun compagnon ne correspond à cette recherche.',
    clearSearch: 'Réinitialiser',
    introTitle: 'Les premiers témoins de l’Appel',
    relatedBookCta: 'Lire « Joie des amis et réveil des égarés » dans la Bibliothèque',
    prevItem: 'Précédent',
    nextItem: 'Suivant',
    prevSection: 'Rubrique précédente',
    nextSection: 'Rubrique suivante',
    backOverview: 'Retour à Lieux & Personnages',
    sourceNotice: null,
    categoryLabels: {
      sanctuaire: 'Sanctuaire de l’Appel',
      histoire: 'Cité historique',
      exil: 'Terre d’exil & mémoire',
    },
  },
  AR: {
    home: 'الرئيسية',
    rootLabel: 'الأماكن والشخصيات',
    overviewTab: 'نظرة عامة',
    overviewKicker: 'التراث الحي · ذاكرة الجماعة اللايينية',
    overviewTitle: 'الأماكن والشخصيات',
    overviewLead:
      'استكشفوا المعالم المقدسة في شبه جزيرة الرأس الأخضر، وسلسلة الخلفاء العامين السبعة منذ 1909، وسير الصحابة الأوائل الذين لبّوا النداء.',
    statPlaces: 'معالم مقدسة وتاريخية',
    statKhalifs: 'خلفاء عامّون (1909 ← اليوم)',
    statCompagnons: 'صحابة وعلماء',
    pillarsHeading: 'ثلاثة أبواب إلى التاريخ اللاييني',
    pillarsSubheading:
      'يجمع كل قسم نصوصاً مرجعية وصوراً أرشيفية وشهادات صوتية للقراءة والاستماع مباشرة.',
    exploreSection: 'تصفّح القسم',
    timelineHeading: 'سلسلة الخلفاء العامّين',
    timelineSubheading:
      'من سيدنا عيسى روح الله عليه السلام عام 1909 إلى سيدنا محمد الأمين لاي اليوم: انتقلوا مباشرة إلى كل سيرة.',
    timelineCta: 'عرض جميع السير',
    sacredMapHeading: 'المعالم الكبرى للنداء',
    sacredMapSubheading:
      'من المثلث المقدس يوف ديامالاي وكامبيرين ومغارة نغور إلى ندينغاليو ونغيدياغا.',
    sacredMapCta: 'استكشاف الأماكن المقدسة',
    currentBadge: 'الخليفة الحالي',
    filterAll: 'جميع الأماكن',
    filterSanctuaires: 'معالم النداء',
    filterMemoire: 'التأسيس والمنفى',
    highlightsTitle: 'معالم بارزة',
    galleryTitle: 'صور وأرشيف المكان',
    archivesTitle: 'وثائق تاريخية محفوظة',
    audioSectionTitle: 'شهادة صوتية تاريخية',
    playLabel: 'تشغيل الصوت',
    pauseLabel: 'إيقاف مؤقت',
    muteLabel: 'كتم الصوت',
    unmuteLabel: 'إعادة الصوت',
    seekLabel: 'موضع التشغيل',
    audioError: 'تعذّر تحميل هذا التسجيل الصوتي حالياً. يُرجى التحقق من الاتصال.',
    fontSmaller: 'تصغير حجم الخط',
    fontLarger: 'تكبير حجم الخط',
    fontSerifLabel: 'كتاب',
    fontSansLabel: 'حديث',
    copyText: 'نسخ',
    copiedText: 'تم النسخ',
    readTimeUnit: 'دقيقة قراءة',
    tocPlacesLabel: 'الأماكن المقدسة',
    tocKhalifsLabel: 'تسلسل الخلفاء',
    tocCompagnonsLabel: 'الصحابة',
    searchPlaceholder: 'ابحث عن صحابي أو منطقة…',
    noSearchResults: 'لا توجد نتائج مطابقة لهذا البحث.',
    clearSearch: 'إعادة الضبط',
    introTitle: 'أوائل الشهود على النداء',
    relatedBookCta: 'اقرأ كتاب «بشرى المحبين» في المكتبة',
    prevItem: 'السابق',
    nextItem: 'التالي',
    prevSection: 'القسم السابق',
    nextSection: 'القسم التالي',
    backOverview: 'العودة إلى الأماكن والشخصيات',
    sourceNotice:
      'الواجهة مُعرّبة بالكامل، وتُعرض السير والنصوص الأرشيفية التاريخية بلغتها الفرنسية الأصلية الموثّقة حفاظاً على أمانة المصدر.',
    categoryLabels: {
      sanctuaire: 'معلم مقدس',
      histoire: 'موقع تاريخي',
      exil: 'أرض الهجرة والمنفى',
    },
  },
  WO: {
    home: 'Dalal',
    rootLabel: 'Barab ak nit ñi',
    overviewTab: 'Xët wi',
    overviewKicker: 'TAARIIX AK BARKÉ · LAYÈNE',
    overviewTitle: 'Barab ak nit ñi',
    overviewLead:
      'Xamal barab yu sell yu Cap-Vert, njabootug 7 Khalif général yi dale ci 1909 ba tey, ak dundu nawle yu mag yi wuyu Woote bi.',
    statPlaces: 'Barab yu sell ak taariix',
    statKhalifs: 'Khalif général yi (1909 → tey)',
    statCompagnons: 'Nawle yu mag',
    pillarsHeading: 'Ñetti buntu taariixu Layène',
    pillarsSubheading:
      'Benn bu nekk dafa dajale jukki yu wóor, nataali taariix ak kàdduy déglu.',
    exploreSection: 'Ubbi sàrtin bi',
    timelineHeading: 'Njabootug Khalif général yi',
    timelineSubheading:
      'Dale ci Seydina Issa Rohou Lahi (PSL) ci 1909 ba ci Seydina Mouhamadou Lamine Laye tey : jàngal dundu ku nekk.',
    timelineCta: 'Seetal dundu yépp',
    sacredMapHeading: 'Barab yu mag yu Woote bi',
    sacredMapSubheading:
      'Yoff Diamalaye, Cambérène, Xuntu Ngor, Ndingaleu ak Nguédiaga.',
    sacredMapCta: 'Xool barab yu sell yi',
    currentBadge: 'Khalif bu tey',
    filterAll: 'Barab yépp',
    filterSanctuaires: 'Barabi ziyaar yi',
    filterMemoire: 'Taariix ak tukki',
    highlightsTitle: 'Màndarga yu am solo',
    galleryTitle: 'Nataali barab bi',
    archivesTitle: 'Jumtukaayi taariix',
    audioSectionTitle: 'Kàdduy taariix (audio)',
    playLabel: 'Tàmbali déglu',
    pauseLabel: 'Taxawal',
    muteLabel: 'Fey baat bi',
    unmuteLabel: 'Ubbi baat bi',
    seekLabel: 'Barabu déglu',
    audioError: 'Mëneesul ubbi audio bi léegi. Seetal sa connexion.',
    fontSmaller: 'Wàññi dayoo mbind mi',
    fontLarger: 'Yokk dayoo mbind mi',
    fontSerifLabel: 'Téere',
    fontSansLabel: 'Bees',
    copyText: 'Sotti',
    copiedText: 'Sottinañu',
    readTimeUnit: 'simili jàng',
    tocPlacesLabel: 'Barab yu sell',
    tocKhalifsLabel: 'Khalif yi',
    tocCompagnonsLabel: 'Nawle yi',
    searchPlaceholder: 'Seet ab nawle walla barab…',
    noSearchResults: 'Amul benn nawle bu méngoo ak sa seet.',
    clearSearch: 'Fomp seet bi',
    introTitle: 'Taalibe yu njëkk yu wuyu Woote bi',
    relatedBookCta: 'Jàng « Joie des amis » ci Jumtukaay yi',
    prevItem: 'Bi jiitu',
    nextItem: 'Bi topp',
    prevSection: 'Sàrtin bi jiitu',
    nextSection: 'Sàrtin bi topp',
    backOverview: 'Dellu ci Barab ak nit ñi',
    sourceNotice:
      'Xët wi mi ngi ci wolof, waaye jukki taariix yi dañu leen bàyyi ci faranse bi ñu leen binde ngir bañ a soppi dara.',
    categoryLabels: {
      sanctuaire: 'Barab bu sell',
      histoire: 'Barab bu taariix',
      exil: 'Barabu nattu ak taariix',
    },
  },
}
