import type { SiteLocale } from '@/components/site-architecture'

export type PoetSlug =
  | 'libasse-niang'
  | 'imam-sakhir-gaye'
  | 'mamadou-l-ndir'
  | 'serigne-ablaye'
  | 'cheikh-mbacke-laye'
  | 'mamadou-bara-samb-laye'
  | 'saliou-hane-laye'
  | 'assane-sylla'

export type PoesieSlug = '' | 'diwanes-poetes' | PoetSlug

export type PoemAudioTrack = {
  url: string
  label: string
  sublabel?: string
}

export type PoetPoemFull = {
  id: string
  title: string
  text: string
  audios: PoemAudioTrack[]
}

export type PoetCounts = {
  poems: number
  texts: number
  audios: number
}

export type PoetProfile = {
  slug: PoetSlug
  href: string
  number: string
  displayName: string
  dates?: string
  portrait?: string
  portraitPosition?: string
  portraitKind?: 'medallion' | 'photo'
  heroImage: string
  heroPosition: string
  counts: PoetCounts
  role: Record<SiteLocale, string>
  shortSummary: Record<SiteLocale, string>
  biography: Record<SiteLocale, string[]>
  themes: Record<SiteLocale, string[]>
}

export const POESIES_TOTALS = {
  poets: 8,
  poems: 53,
  texts: 47,
  audios: 55,
} as const

export const POESIES_UI_COPY: Record<
  SiteLocale,
  {
    breadcrumbHome: string
    breadcrumbRoot: string
    overviewLabel: string
    diwanesIndexLabel: string
    overviewEyebrow: string
    overviewTitle: string
    overviewLead: string
    overviewIntro: string[]
    overviewCalloutTitle: string
    overviewCalloutBody: string
    overviewCalloutCta: string
    overviewPillars: { tag: string; title: string; body: string }[]
    diwanesEyebrow: string
    diwanesTitle: string
    diwanesLead: string
    allPoetsHeading: string
    readDiwane: string
    diwaneHeading: string
    diwaneSubtitle: string
    themesHeading: string
    poemsUnit: string
    poemSingular: string
    audiosUnit: string
    audioSingular: string
    searchPlaceholder: string
    noSearchResults: string
    playLabel: string
    pauseLabel: string
    muteLabel: string
    unmuteLabel: string
    seekLabel: string
    audioSectionTitle: string
    audioVersionsLabel: string
    audioError: string
    textSizeLabel: string
    decreaseText: string
    increaseText: string
    fontFamilyLabel: string
    fontSerif: string
    fontSans: string
    copyText: string
    copiedText: string
    prevPoemLabel: string
    nextPoemLabel: string
    audioOnlyTitle: string
    audioOnlyBody: string
    textPendingTitle: string
    textPendingBody: string
    emptyDiwaneTitle: string
    emptyDiwaneBody: string
    editorialNoteTitle: string
    editorialNoteBody: string
    prevLabel: string
    nextLabel: string
    backToIndex: string
    stats: { value: string; label: string }[]
  }
> = {
  FR: {
    breadcrumbHome: 'Accueil',
    breadcrumbRoot: 'Poésies',
    overviewLabel: 'Vue d’ensemble',
    diwanesIndexLabel: 'Diwanes des poètes layènes',
    overviewEyebrow: 'Patrimoine poétique · Ahlu Lahi',
    overviewTitle: 'Poésies & diwanes layènes',
    overviewLead:
      'Lisez les textes intégraux et écoutez les chants des grands poètes de la communauté layène — louanges à Allah, au Prophète (PSL), à Seydina Limamou Lahi al Mahdi (PSL) et à Seydina Issa Rohou Lahi (PSL).',
    overviewIntro: [
      'Dans la spiritualité layène, la poésie religieuse (diwane, taalif et zikroulahi) occupe une place centrale : elle porte la mémoire de l’Appel, nourrit la ferveur des veillées et rend accessibles les enseignements du Coran et de la Sunna en langue wolof et en arabe.',
      'Cette médiathèque poétique réunit sur Espace Layène les huit grands diwanes et figures poétiques avec leurs textes complets et leurs interprétations audio directement écoutables sur chaque page.',
    ],
    overviewCalloutTitle: 'Lire & écouter sur place',
    overviewCalloutBody:
      'Chaque diwane réunit les poèmes complets en lecture confortable et les enregistrements audio associés (plusieurs voix d’interprètes lorsque disponibles) pour accompagner la méditation et le Zikroulahi.',
    overviewCalloutCta: 'Explorer les 8 diwanes',
    overviewPillars: [
      {
        tag: 'Louange',
        title: 'Exalter Allah et Son Messager',
        body: 'Les ouvertures des diwanes layènes commencent traditionnellement par le hamd (Alhamdu li Llâhi) et les prières sur le Prophète (PSL) et le Mahdi (PSL).',
      },
      {
        tag: 'Mémoire',
        title: 'Transmettre l’histoire de l’Appel',
        body: 'En wolof comme en arabe, les vers fixent les dates, les épreuves et les enseignements fondateurs de Yoff, Cambérène et Ngor.',
      },
      {
        tag: 'Zikroulahi',
        title: 'Accompagner les assemblées',
        body: 'Chantés lors des veillées et célébrations communautaires, les poèmes unissent les générations dans la dévotion et la dignité.',
      },
    ],
    diwanesEyebrow: 'Répertoire des auteurs',
    diwanesTitle: 'Diwanes des poètes layènes',
    diwanesLead:
      'Parcourez les huit recueils poétiques de la tradition layène : choisissez un auteur pour lire ses poèmes intégraux et écouter ses interprétations audio.',
    allPoetsHeading: 'Les 8 diwanes & poètes layènes',
    readDiwane: 'Lire & écouter',
    diwaneHeading: 'Textes & écoutes du diwane',
    diwaneSubtitle: 'Sélectionnez un poème pour le lire intégralement et lancer son écoute audio.',
    themesHeading: 'Thèmes dominants',
    poemsUnit: 'poèmes',
    poemSingular: 'poème',
    audiosUnit: 'audios',
    audioSingular: 'audio',
    searchPlaceholder: 'Filtrer un poème…',
    noSearchResults: 'Aucun poème ne correspond à cette recherche.',
    playLabel: 'Lire l’audio',
    pauseLabel: 'Mettre en pause',
    muteLabel: 'Couper le son',
    unmuteLabel: 'Rétablir le son',
    seekLabel: 'Position de lecture',
    audioSectionTitle: 'Écoute du poème',
    audioVersionsLabel: 'Interprétations',
    audioError: 'Impossible de charger cet enregistrement pour le moment. Vérifiez votre connexion.',
    textSizeLabel: 'Taille du texte',
    decreaseText: 'Réduire la taille du texte',
    increaseText: 'Agrandir la taille du texte',
    fontFamilyLabel: 'Style de lecture',
    fontSerif: 'Livre',
    fontSans: 'Moderne',
    copyText: 'Copier',
    copiedText: 'Copié',
    prevPoemLabel: 'Poème précédent',
    nextPoemLabel: 'Poème suivant',
    audioOnlyTitle: 'Écoute audio disponible',
    audioOnlyBody:
      'La version récitée de ce poème est écoutable ci-dessus. La transcription complète du texte est en cours de finalisation éditoriale.',
    textPendingTitle: 'Texte en cours de transcription',
    textPendingBody:
      'Ce poème figure au répertoire de l’auteur. Sa transcription intégrale et son enregistrement audio seront ajoutés dès validation.',
    emptyDiwaneTitle: 'Recueil en cours de numérisation',
    emptyDiwaneBody:
      'Les textes et enregistrements audio de ce diwane sont en cours de préparation et de vérification pour intégration sur Espace Layène.',
    editorialNoteTitle: 'Préservation du patrimoine poétique',
    editorialNoteBody:
      'Les textes wolofs et arabes sont restitués dans leur graphie communautaire d’origine afin de respecter la métrique, les rimes et les variantes dialectales des auteurs.',
    prevLabel: 'Diwane précédent',
    nextLabel: 'Diwane suivant',
    backToIndex: 'Tous les diwanes',
    stats: [
      { value: '8', label: 'Poètes & diwanes' },
      { value: '53', label: 'Poèmes recensés' },
      { value: '55', label: 'Pistes audio' },
    ],
  },
  AR: {
    breadcrumbHome: 'الرئيسية',
    breadcrumbRoot: 'القصائد',
    overviewLabel: 'نظرة عامة',
    diwanesIndexLabel: 'دواوين الشعراء اللايينيين',
    overviewEyebrow: 'التراث الشعري · أهل الله',
    overviewTitle: 'القصائد والدواوين اللايينية',
    overviewLead:
      'اقرأ النصوص الكاملة واستمع إلى إنشاد كبار شعراء الجماعة اللايينية في مدح الله والنبي ﷺ وسيدنا الإمام المهدي عليه السلام وسيدنا عيسى روح الله عليه السلام.',
    overviewIntro: [
      'يحتل الشعر الديني (الديوان والذكر) مكانة محورية في الروحانية اللايينية؛ فهو يحفظ ذاكرة النداء، ويُحيي مجالس الذكر، ويقرّب معاني القرآن والسنة باللغتين الولوفية والعربية.',
      'تجمع هذه المكتبة الشعرية في فضاء لايين ثمانية دواوين رئيسية بنصوصها الكاملة وتسجيلاتها الصوتية للاستماع المباشر في كل صفحة.',
    ],
    overviewCalloutTitle: 'قراءة واستماع مباشر',
    overviewCalloutBody:
      'يضم كل ديوان النصوص الكاملة بقراءة مريحة مع التسجيلات الصوتية المتاحة وتعدد أصوات المنشدين لمرافقة التأمل ومجالس الذكر.',
    overviewCalloutCta: 'استعراض الدواوين الثمانية',
    overviewPillars: [
      {
        tag: 'المديح',
        title: 'تعظيم الله والصلاة على نبيه',
        body: 'تفتتح الدواوين اللايينية بالحمد لله والصلاة على النبي ﷺ وعلى سيدنا الإمام المهدي عليه السلام.',
      },
      {
        tag: 'الذاكرة',
        title: 'توثيق تاريخ النداء',
        body: 'تحفظ القصائد بالعربية والولوفية محطات يوف وكامبيرين ونغور وتنقلها عبر الأجيال.',
      },
      {
        tag: 'الذكر',
        title: 'مرافقة المجالس الدينية',
        body: 'تُتلى وتُنشد هذه القصائد في الاحتفالات واللقاءات لتوحيد القلوب في الخشوع والوقار.',
      },
    ],
    diwanesEyebrow: 'فهرس الشعراء',
    diwanesTitle: 'دواوين الشعراء اللايينيين',
    diwanesLead:
      'تصفح الدواوين الثمانية في التراث اللاييني: اختر شاعراً لقراءة قصائده الكاملة والاستماع إلى الإنشاد الصوتي.',
    allPoetsHeading: 'الدواوين والشعراء الثمانية',
    readDiwane: 'قراءة واستماع',
    diwaneHeading: 'نصوص وتسجيلات الديوان',
    diwaneSubtitle: 'اختر قصيدة لقراءتها كاملة وتشغيل التسجيل الصوتي المرافق لها.',
    themesHeading: 'المحاور البارزة',
    poemsUnit: 'قصائد',
    poemSingular: 'قصيدة',
    audiosUnit: 'تسجيلات',
    audioSingular: 'تسجيل',
    searchPlaceholder: 'ابحث عن قصيدة…',
    noSearchResults: 'لا توجد قصيدة مطابقة لهذا البحث.',
    playLabel: 'تشغيل الصوت',
    pauseLabel: 'إيقاف مؤقت',
    muteLabel: 'كتم الصوت',
    unmuteLabel: 'إعادة الصوت',
    seekLabel: 'موضع التشغيل',
    audioSectionTitle: 'الاستماع للقصيدة',
    audioVersionsLabel: 'الإصدارات الصوتية',
    audioError: 'تعذّر تحميل هذا التسجيل حالياً. يرجى التحقق من الاتصال.',
    textSizeLabel: 'حجم الخط',
    decreaseText: 'تصغير الخط',
    increaseText: 'تكبير الخط',
    fontFamilyLabel: 'نمط القراءة',
    fontSerif: 'كلاسيكي',
    fontSans: 'حديث',
    copyText: 'نسخ',
    copiedText: 'تم النسخ',
    prevPoemLabel: 'القصيدة السابقة',
    nextPoemLabel: 'القصيدة التالية',
    audioOnlyTitle: 'التسجيل الصوتي متاح',
    audioOnlyBody:
      'يمكنك الاستماع إلى إنشاد هذه القصيدة أعلاه، بينما يجري استكمال التحرير النصي للقصيدة.',
    textPendingTitle: 'النص قيد التوثيق',
    textPendingBody:
      'هذه القصيدة مدرجة ضمن أعمال الشاعر، وسيُضاف نصها الكامل وتسجيلها الصوتي فور التحقق منهما.',
    emptyDiwaneTitle: 'الديوان قيد الرقمنة',
    emptyDiwaneBody:
      'يجري حالياً إعداد ومراجعة نصوص وتسجيلات هذا الديوان لإدراجها في فضاء لايين.',
    editorialNoteTitle: 'صون التراث الشعري',
    editorialNoteBody:
      'تُعرض النصوص الولوفية والعربية بصيغتها التراثية المعتمدة حفاظاً على الوزن والقافية وروح النص الأصلي.',
    prevLabel: 'الديوان السابق',
    nextLabel: 'الديوان التالي',
    backToIndex: 'جميع الدواوين',
    stats: [
      { value: '8', label: 'شعراء ودواوين' },
      { value: '53', label: 'قصيدة موثّقة' },
      { value: '55', label: 'تسجيلاً صوتياً' },
    ],
  },
  WO: {
    breadcrumbHome: 'Dalal',
    breadcrumbRoot: 'Taalif yi',
    overviewLabel: 'Gis-gis bu jëkk',
    diwanesIndexLabel: 'Diwaan yu taalifkat Layen yi',
    overviewEyebrow: 'Cosaanu taalif · Ahlu Lahi',
    overviewTitle: 'Taalif ak diwaani Layène yi',
    overviewLead:
      'Jàngal mbind yi ci seen lépp te déglu audio yi ci diwaani taalifkat yu mag yu mbooloo Layène — tagg Yàlla, Yonent bi (PSL), Seydina Limamou Lahi al Mahdi (PSL) ak Seydina Issa Rohou Lahi (PSL).',
    overviewIntro: [
      'Ci yoonu Layène, taalif ak zikroulahi am nañu solo bu mag : ñoo di aar taariixu Woote bi, yee xol yi ci julli yi ak leerale njàngaley Alxuraan ci wolof ak araab.',
      'Pàcc bii dajale na ci Espace Layène juróom-ñetti diwaan yi ak seeni mbind yu mat ak audio yi nga man a déglu fii ci barab bi.',
    ],
    overviewCalloutTitle: 'Jàng te déglu fii',
    overviewCalloutBody:
      'Diwaan bu nekk dafa boole taalif yi ci seen lépp ak audio yi (ak woykat yu wuute bu ñu amee) ngir gën a teey ci xalaat ak Zikroulahi.',
    overviewCalloutCta: 'Ubbi 8 diwaan yi',
    overviewPillars: [
      {
        tag: 'Tagg',
        title: 'Sànt Yàlla ak Yonent bi',
        body: 'Diwaan yu bari dañuy tàmbalee ci Alhamdu li Llâhi ak julli ci Yonent bi (PSL) ak Mahdi (PSL).',
      },
      {
        tag: 'Taariix',
        title: 'Aar xel mi ci Woote bi',
        body: 'Ci wolof ak araab, taalif yi dañuy fàttali jaar-jaari Yoff, Cambérène ak Ngor.',
      },
      {
        tag: 'Zikroulahi',
        title: 'And ak mbooloo mi',
        body: 'Ñu ngi leen di woy ci guddiy zikroulahi ngir boole xol yi ci teey.',
      },
    ],
    diwanesEyebrow: 'Limu taalifkat yi',
    diwanesTitle: 'Diwaan yu taalifkat Layen yi',
    diwanesLead:
      'Tànnal benn taalifkat ci juróom-ñetti diwaan yi ngir jàng taalifam yi te déglu woykat yi.',
    allPoetsHeading: 'Juróom-ñetti diwaan ak taalifkat yi',
    readDiwane: 'Jàng & déglu',
    diwaneHeading: 'Mbind ak audio yu diwaan bi',
    diwaneSubtitle: 'Tànnal benn taalif ngir jàng ko ci lépp te déglu audiom.',
    themesHeading: 'Li ñuy waxtaane',
    poemsUnit: 'taalif',
    poemSingular: 'taalif',
    audiosUnit: 'audio',
    audioSingular: 'audio',
    searchPlaceholder: 'Seet ab taalif…',
    noSearchResults: 'Amul taalif bu méngoo ak seet bii.',
    playLabel: 'Tàmbali audio bi',
    pauseLabel: 'Taxawal audio bi',
    muteLabel: 'Fey baat bi',
    unmuteLabel: 'Ubbi baat bi',
    seekLabel: 'Barabu audio bi',
    audioSectionTitle: 'Déglu taalif bi',
    audioVersionsLabel: 'Woykat yi',
    audioError: 'Audio bi mëneesu koo ubbi léegi. Seetal sa connexion.',
    textSizeLabel: 'Dayoo mbind mi',
    decreaseText: 'Wàññi dayoo mbind mi',
    increaseText: 'Yokku dayoo mbind mi',
    fontFamilyLabel: 'Mbind mi',
    fontSerif: 'Téere',
    fontSans: 'Bu bees',
    copyText: 'Duppi',
    copiedText: 'Duppi na',
    prevPoemLabel: 'Taalif bi jiitu',
    nextPoemLabel: 'Taalif bi ci topp',
    audioOnlyTitle: 'Audio bi am na',
    audioOnlyBody:
      'Man nga déglu woykat yi ci kaw. Mbind mu mat mi ngi ci yoonu waajal.',
    textPendingTitle: 'Mbind mi ngi ci yoonu waajal',
    textPendingBody:
      'Taalif bii bokk na ci diwaanu taalifkat bi. Mbindam ak audiom dinañu fi duggal bu ñu paree.',
    emptyDiwaneTitle: 'Diwaan bi ngi ci yoonu waajal',
    emptyDiwaneBody:
      'Mbind yi ak audio yi ci diwaan bii ñu ngi leen di waajal te wóorlu leen ngir Espace Layène.',
    editorialNoteTitle: 'Aar cosaanu taalif bi',
    editorialNoteBody:
      'Mbindi wolof ak araab yi ñu ngi leen bàyyi ni leen taalifkat yi binde woon ngir aar seen xel ak seen baat.',
    prevLabel: 'Diwaan bi jiitu',
    nextLabel: 'Diwaan bi ci topp',
    backToIndex: 'Diwaan yépp',
    stats: [
      { value: '8', label: 'Diwaan ak taalifkat' },
      { value: '53', label: 'Taalif yu ñu lim' },
      { value: '55', label: 'Audio yu ñuy déglu' },
    ],
  },
}

export const LAYENE_POETS: PoetProfile[] = [
  {
    slug: 'libasse-niang',
    href: '/poesies/libasse-niang',
    number: '01',
    displayName: 'Baay Libasse Niang',
    dates: '† env. 1944',
    portrait: '/images/poetes/libasse-niang.jpg',
    portraitKind: 'medallion',
    heroImage: '/images/bg-piliers-mosquee.jpg',
    heroPosition: 'center 42%',
    counts: { poems: 8, texts: 8, audios: 14 },
    role: {
      FR: 'Poète classique en wolof · Forgeron à Cambérène et Malika',
      AR: 'شاعر كلاسيكي بالولوفية · كامبيرين وماليكا',
      WO: 'Taalifkat bu mag ci wolof · Cambérène ak Malika',
    },
    shortSummary: {
      FR: 'Maître de la rime wolofe dont les huit grands poèmes et leurs chants accompagnent les veillées de Zikroulahi.',
      AR: 'أحد أعلام الشعر الولوفي الذين تُنشد قصائدهم الثماني في مجالس الذكر اللايينية.',
      WO: 'Boroom xam-xamu taalif ci wolof bu ñuy woy ci guddiy Zikroulahi.',
    },
    biography: {
      FR: [
        'Baay Libasse Niang compte parmi les figures les plus aimées de la poésie layène en langue wolof. Forgeron établi entre Cambérène et Malika, il consacra sa plume à la louange d’Allah, du Prophète (PSL) et de Seydina Limamou Lahi al Mahdi (PSL).',
        'Son prénom rend hommage à l’un des surnoms de Seydina Limamou Lahi (PSL). Rappelé à Dieu vers 1944, il laisse un diwane largement repris et chanté par les plus grandes voix du Zikroulahi.',
      ],
      AR: [
        'يُعدّ باي لباس نيانغ من أبرز شعراء الجماعة اللايينية باللغة الولوفية. عاش بين كامبيرين وماليكا حداداً متقناً لعمله، وكرّس شعره لمدح الله والنبي ﷺ وسيدنا الإمام المهدي عليه السلام.',
        'وتوفي نحو سنة 1944 تاركاً ديواناً واسع الانتشار يُنشد في مجالس الذكر والمناسبات اللايينية.',
      ],
      WO: [
        'Baay Libasse Niang bokk na ci taalifkat yi gën a siiw ci wolof ci yoonu Layène. Tëgg la woon ci diggante Cambérène ak Malika, di tagg Yàlla, Yonent bi (PSL) ak Seydina Limamou Lahi (PSL).',
        'Wuyuji na Boroomam ci atum 1944, bàyyi diwaan bu ñuy woy ci guddiy Zikroulahi yépp.',
      ],
    },
    themes: {
      FR: ['Louange du Mahdi (PSL)', 'Rime wolofe classique', 'Zikroulahi & dévotion'],
      AR: ['مدح المهدي عليه السلام', 'الشعر الولوفي الكلاسيكي', 'مجالس الذكر'],
      WO: ['Tagg Mahdi (PSL)', 'Taalif ci wolof', 'Zikroulahi'],
    },
  },
  {
    slug: 'imam-sakhir-gaye',
    href: '/poesies/imam-sakhir-gaye',
    number: '02',
    displayName: 'Imam Mouhamadou Sakhir Gaye',
    dates: '1925–2001',
    portrait: '/images/poetes/imam-sakhir-gaye.png',
    portraitKind: 'medallion',
    heroImage: '/images/bg-horaires-mosquee.jpg',
    heroPosition: 'center 28%',
    counts: { poems: 9, texts: 7, audios: 15 },
    role: {
      FR: 'Érudit, poète & imam de la grande mosquée de Yeumbeul (1981–2001)',
      AR: 'عالم وشاعر وإمام المسجد الكبير في يومبول (1981–2001)',
      WO: 'Boroom xam-xam, taalifkat ak imam bu Yeumbeul (1981–2001)',
    },
    shortSummary: {
      FR: 'Grande figure savante layène, auteur de poèmes didactiques, d’élégies (marsiya) et d’invocations en wolof et en arabe.',
      AR: 'عالم لاييني كبير ترك ديواناً تعليمياً وقصائد رثاء وابتهالات بالعربية والولوفية.',
      WO: 'Boroom xam-xam bu mag bu bind diwaan, taalif yu jàngale ak marsiya.',
    },
    biography: {
      FR: [
        'Né en 1925 à Yeumbeul (fils de Cheikh Djibril Gaye et de Sokhna Farmata Lô) et rappelé à Dieu en 2001, l’Imam Mouhamadou Sakhir Gaye — affectueusement appelé Baye Sakhir — a été imam de la grande mosquée de Yeumbeul durant vingt ans (1981–2001).',
        'Pionnier dans la traduction et le commentaire des sermons en wolof, il était reconnu pour son érudition coranique et sa grande ouverture envers toutes les familles religieuses du Sénégal. Son diwane mêle panégyriques, rappels sur la fin des temps et poèmes pédagogiques sur les rites.',
      ],
      AR: [
        'وُلد الإمام محمد صخير غاي سنة 1925 في يومبول وتوفي سنة 2001، وتولى إمامة المسجد الكبير فيها عشرين عاماً (1981–2001).',
        'تميّز بتمكنه من العربية والقرآن الكريم وشرح الخطب بالولوفية وانفتاحه على سائر الطرق الصوفية في السنغال، وجمع ديوانه بين المديح والوعظ والمنظومات التعليمية.',
      ],
      WO: [
        'Juddu ci 1925 ci Yeumbeul, wuyuji Boroomam ci 2001, Imam Mouhamadou Sakhir Gaye (Baye Sakhir) doon na imam bu jàkka ju mag ju Yeumbeul lu tollu ci 20 at (1981–2001).',
        'Ràññee nañu ko ci xam-xamam ci Alxuraan, firi xutba yi ci wolof ak ubbikum ci yeneen tarixa yi.',
      ],
    },
    themes: {
      FR: ['Pédagogie religieuse & fiqh', 'Marsiya & hommages', 'Rappel de la fin des temps'],
      AR: ['الفقه والتعليم الديني', 'الرثاء والوفاء', 'تذكير آخر الزمان'],
      WO: ['Jàngale diine ak fiqh', 'Marsiya ak tagg', 'Fàttali mujji jamono'],
    },
  },
  {
    slug: 'mamadou-l-ndir',
    href: '/poesies/mamadou-l-ndir',
    number: '03',
    displayName: 'Mamadou L. Ndir',
    portrait: '/images/poetes/mamadou-l-ndir.png',
    portraitKind: 'medallion',
    heroImage: '/images/hero-unite-blanc.jpg',
    heroPosition: 'center 42%',
    counts: { poems: 5, texts: 1, audios: 0 },
    role: {
      FR: 'Poète & voix emblématique du répertoire layène',
      AR: 'شاعر ومنشد بارز في التراث اللاييني',
      WO: 'Taalifkat ak woykat bu siiw ci yoonu Layène',
    },
    shortSummary: {
      FR: 'El Hadji Mamadou Laye Ndir, poète et chantre majeur des louanges de Seydina Limamou Lahi et Seydina Issa (PSL).',
      AR: 'الحاج مامادو لاي ندير، أحد أبرز الأصوات الشعرية والإنشادية في الجماعة اللايينية.',
      WO: 'El Hadji Mamadou Laye Ndir, taalifkat ak woykat bu mag ci tagg Mahdi ak Issa (PSL).',
    },
    biography: {
      FR: [
        'El Hadji Mamadou Laye Ndir (souvent abrégé Mamadou L. Ndir) est une voix majeure de la transmission orale et poétique layène. Initié au wird layène en 1964 auprès de Seydi Mamour Diakhaté à Ngakham, il a consacré son œuvre à chanter l’héritage du Mahdi (PSL) et du Messie (PSL).',
        'Son diwane rassemble plusieurs invocations et panégyriques classiques mêlant louanges divines, prières sur le Prophète (PSL) et hommage aux figures spirituelles qui ont jalonné son parcours.',
      ],
      AR: [
        'يُعدّ الحاج مامادو لاي ندير من أبرز شعراء ومنشدي التراث اللاييني، وقد كرّس حياته وصوته لتخليد تعاليم سيدنا الإمام المهدي وسيدنا عيسى روح الله عليهما السلام.',
        'ويضم ديوانه قصائد وابتهالات معروفة تمزج بين الحمد والصلاة على النبي ﷺ والوفاء لشيوخه.',
      ],
      WO: [
        'El Hadji Mamadou Laye Ndir bokk na ci taalifkat yi gën a siiw ci cosaanu Layène. Ci 1964 la dugg ci wird bi ci Ngakham ci Seydi Mamour Diakhaté.',
        'Diwaanam dajale na taalif ak ñaan yu bari ci tagg Yàlla, Yonent bi (PSL) ak Mahdi (PSL).',
      ],
    },
    themes: {
      FR: ['Invocations & louanges', 'Prières sur le Prophète (PSL)', 'Hommages spirituels'],
      AR: ['الابتهالات والحمد', 'الصلاة على النبي ﷺ', 'الوفاء الروحي'],
      WO: ['Ñaan ak tagg', 'Julli ci Yonent bi (PSL)', 'Tagg kilifa yi'],
    },
  },
  {
    slug: 'serigne-ablaye',
    href: '/poesies/serigne-ablaye',
    number: '04',
    displayName: 'Serigne Ablaye',
    portrait: '/images/poetes/serigne-ablaye.jpg',
    portraitPosition: '50% 12%',
    portraitKind: 'photo',
    heroImage: '/images/hero-grotte-recueillement.jpg',
    heroPosition: 'center 42%',
    counts: { poems: 2, texts: 2, audios: 1 },
    role: {
      FR: 'Poète & témoin de la mémoire layène',
      AR: 'شاعر وشاهد على الذاكرة اللايينية',
      WO: 'Taalifkat ak seede ci taariixu Layène',
    },
    shortSummary: {
      FR: 'Auteur des poèmes « Salli Yaa Rabbi alaa Seydi Limaamoo » et « Ku maandoo ni moom » transmis avec leur écoute audio.',
      AR: 'صاحب القصيدتين «صلِّ يا ربّ على سيدي ليمامو» و«كو ماندو ني موم» مع التسجيل الصوتي.',
      WO: 'Ku bind « Salli Yaa Rabbi alaa Seydi Limaamoo » ak « Ku maandoo ni moom ».',
    },
    biography: {
      FR: [
        'Le diwane de Serigne Ablaye occupe une place singulière dans la mémoire communautaire layène, mêlant ferveur spirituelle, fidélité historique et souffle poétique.',
        'Ses vers entonnés en wolof et ponctués d’invocations arabes exaltent la proximité spirituelle de Seydina Limamou Lahi (PSL), rendent hommage à Seydina Mandione Lahi et rappellent les épreuves traversées aux origines de l’Appel.',
      ],
      AR: [
        'يحتل ديوان سيرين أبلاي مكانة مميزة في الذاكرة الجماعية اللايينية لما يجمع فيه بين الروحانية والوفاء لتاريخ الدعوة.',
        'تمتزج في قصائده الابتهالات العربية بالشعر الولوفي في محبة سيدنا الإمام المهدي عليه السلام وتخليد مآثر أهل البيت المهدوي.',
      ],
      WO: [
        'Diwaanu Serigne Ablaye am na barab bu mag ci taariixu mbooloo mi, di boole mbëggeel ak seede ci yoonu Layène.',
        'Taalifam yi dañuy boole ñaan ci araab ak tagg ci wolof ci mbëggeelu Seydina Limamou Lahi (PSL) ak Seydina Mandione Lahi.',
      ],
    },
    themes: {
      FR: ['Prière sur Seydina Limamou (PSL)', 'Hommage à Seydina Mandione Lahi', 'Récit des origines'],
      AR: ['الصلاة على سيدنا ليمامو', 'مديح سيدنا مانديون لاي', 'ذاكرة البدايات'],
      WO: ['Julli ci Seydina Limamou (PSL)', 'Tagg Seydina Mandione Lahi', 'Taariixu njëlbéen gi'],
    },
  },
  {
    slug: 'cheikh-mbacke-laye',
    href: '/poesies/cheikh-mbacke-laye',
    number: '05',
    displayName: 'Cheikh Mbacké Laye',
    portrait: '/images/poetes/cheikh-mbacke-laye.png',
    portraitKind: 'medallion',
    heroImage: '/images/bibliotheque-espace-layene.jpg',
    heroPosition: 'center 25%',
    counts: { poems: 0, texts: 0, audios: 0 },
    role: {
      FR: 'Poète & figure religieuse · Initiateur de la Journée du Saint Coran',
      AR: 'شاعر وشخصية دينية · صاحب مبادرة يوم القرآن الكريم',
      WO: 'Taalifkat ak kilifa gu diine · Journée du Saint Coran',
    },
    shortSummary: {
      FR: 'Fils de Serigne Ablaye Thiaw Laye et petit-fils de Seydina Issa Laye (PSL), auteur d’un diwane de poèmes et de sikar.',
      AR: 'نجل سيرين أبلاي تياو لاي وحفيد سيدنا عيسى روح الله، صاحب ديوان من القصائد والذكر.',
      WO: 'Doomu Serigne Ablaye Thiaw Laye ak sëtu Seydina Issa (PSL), boroom diwaanu sikar ak taalif.',
    },
    biography: {
      FR: [
        'Fils de Serigne Ablaye Thiaw Laye et petit-fils de Seydina Issa Rohou Lahi (PSL), Cheikh Mbacké Laye s’inscrit dans la continuité spirituelle et éducative de la famille du Mahdi (PSL).',
        'Engagé pour la diffusion du Coran — notamment à travers son initiative de la Journée du Saint Coran — il est l’auteur d’un diwane de poèmes mystiques et de chants de sikar interprétés dans les rassemblements layènes.',
      ],
      AR: [
        'ينتمي الشيخ مباكي لاي إلى الأسرة الروحية للمهدي عليه السلام؛ فهو نجل سيرين أبلاي تياو لاي وحفيد أول خليفة عام سيدنا عيسى روح الله عليه السلام.',
        'ويُعرف بجهوده في خدمة القرآن الكريم عبر مبادرة يوم القرآن الكريم، وبإرثه الشعري المدوّن في ديوانه من قصائد المديح والذكر.',
      ],
      WO: [
        'Doomu Serigne Ablaye Thiaw Laye ak sëtu Seydina Issa Rohou Lahi (PSL), Cheikh Mbacké Laye dafay wéyal liggéeyu diine ak jàngale Alxuraan.',
        'Ràññee nañu ko ci Journée du Saint Coran ak diwaanam bu sikar ak taalif yu ñuy woy ci dajey Layène yi.',
      ],
    },
    themes: {
      FR: ['Service du Saint Coran', 'Sikar & chants mystiques', 'Filiation de Seydina Issa (PSL)'],
      AR: ['خدمة القرآن الكريم', 'الذكر والمديح', 'امتداد سيدنا عيسى عليه السلام'],
      WO: ['Alxuraan', 'Sikar ak taalif', 'Ndono Seydina Issa (PSL)'],
    },
  },
  {
    slug: 'mamadou-bara-samb-laye',
    href: '/poesies/mamadou-bara-samb-laye',
    number: '06',
    displayName: 'Mamadou Bara Samb Laye',
    dates: '† mars 2024',
    portrait: '/images/poetes/mamadou-bara-samb-laye.png',
    portraitKind: 'medallion',
    heroImage: '/images/hero-jeunesse-pirogues.jpg',
    heroPosition: 'center 45%',
    counts: { poems: 12, texts: 12, audios: 10 },
    role: {
      FR: 'Oustaz, poète contemporain (#lejeunepoete) & acteur du numérique',
      AR: 'أستاذ وشاعر معاصر (#lejeunepoete) وفاعل في الإعلام الرقمي',
      WO: 'Oustaz, taalifkat bu bees (#lejeunepoete) ak liggéeykat ci numérique',
    },
    shortSummary: {
      FR: 'Petit-fils de l’Imam Mouhamadou Sakhir Gaye, diplômé d’Al-Azhar — 12 poèmes complets et 10 interprétations audio.',
      AR: 'حفيد الإمام محمد صخير غاي وخريج الأزهر — 12 قصيدة كاملة و10 تسجيلات صوتية.',
      WO: 'Sëtu Imam Mouhamadou Sakhir Gaye, jàng ci Al-Azhar — 12 taalif yu mat ak 10 audio.',
    },
    biography: {
      FR: [
        'Petit-fils de l’Imam Mouhamadou Sakhir Gaye et diplômé de l’université Al-Azhar du Caire, Oustaz Mamadou Bara Samb Laye — connu sous le nom de #lejeunepoete — a bâti un pont remarquable entre la tradition islamique layène et les outils numériques contemporains.',
        'Membre actif de la commission scientifique et de la communication de la communauté, rappelé à Dieu en mars 2024 à Paris, il laisse un recueil vibrant d’invocations (Dagaan), de marsiya et d’exhortations spirituelles très appréciées de la jeunesse.',
      ],
      AR: [
        'حفيد الإمام محمد صخير غاي وخريج جامعة الأزهر بالقاهرة، مثّل الأستاذ مامادو بارا صامب لاي جسراً بين الأصالة اللايينية والحداثة الرقمية.',
        'ساهم في اللجنة العلمية والتواصلية للجماعة قبل وفاته في باريس في مارس 2024، تاركاً اثنتي عشرة قصيدة بين الابتهالات والمراثي والمواعظ.',
      ],
      WO: [
        'Sëtu Imam Mouhamadou Sakhir Gaye, jàng ci Al-Azhar ci Misra, Oustaz Mamadou Bara Samb Laye (#lejeunepoete) boole na cosaanu Layène ak jumtukaay yu bees yi.',
        'Wuyuji na Boroomam ci mars 2024 ci Pari, bàyyi diwaan bu am 12 taalif yu am doole ak 10 audio.',
      ],
    },
    themes: {
      FR: ['Poésie soufie contemporaine', 'Dagaan & marsiya', 'Jeunesse & transmission'],
      AR: ['الشعر الصوفي المعاصر', 'الابتهال والرثاء', 'الشباب والنقل الرقمي'],
      WO: ['Taalif bu bees', 'Dagaan ak marsiya', 'Ndaw ñi ak jottali'],
    },
  },
  {
    slug: 'saliou-hane-laye',
    href: '/poesies/saliou-hane-laye',
    number: '07',
    displayName: 'Saliou Hane Laye',
    portrait: '/images/poetes/saliou-hane-laye.jpg',
    portraitPosition: '28% 12%',
    portraitKind: 'photo',
    heroImage: '/images/bg-event-appel.jpg',
    heroPosition: 'center 42%',
    counts: { poems: 16, texts: 16, audios: 15 },
    role: {
      FR: 'Lettré, poète & interprète de la tradition Ahlu Lahi',
      AR: 'أديب وشاعر ومنشد من التراث اللاييني',
      WO: 'Bindkat, taalifkat ak woykat ci cosaanu Ahlu Lahi',
    },
    shortSummary: {
      FR: 'Un riche diwane de 16 poèmes complets et 15 pistes audio consacrés à l’Appel, au Coran et aux grandes figures layènes.',
      AR: 'ديوان ثري يضم 16 قصيدة كاملة و15 تسجيلاً صوتياً حول النداء والقرآن وأعلام الجماعة.',
      WO: 'Diwaan bu yaa bu am 16 taalif yu mat ak 15 audio ci Woote bi, Alxuraan ak kilifa yi.',
    },
    biography: {
      FR: [
        'Saliou Hane Laye est l’auteur d’un des diwanes les plus complets du répertoire poétique contemporain layène, unissant la profondeur des hommages spirituels à la clarté de la langue wolofe.',
        'Ses seize compositions, presque toutes accompagnées de sa propre interprétation audio, célèbrent la préparation de l’Appel, le Saint Coran, les figures fondatrices de la communauté et l’éthique quotidienne du croyant.',
      ],
      AR: [
        'يُعدّ ساليو هان لاي من أغزر شعراء الجماعة المعاصرين عطاءً، حيث يجمع في ديوانه بين عمق المديح والوفاء ووضوح اللغة الولوفية.',
        'تتناول قصائده الست عشرة — ومعظمها بصوته — الاستعداد للنداء، والقرآن الكريم، وأعلام الجماعة، وأخلاق المؤمن.',
      ],
      WO: [
        'Saliou Hane Laye bokk na ci taalifkat yi gën a am diwaan bu mat ci cosaanu Ahlu Lahi, di boole xam-xam ak wolof bu leer.',
        'Fukki taalif ak juróom-benn yi (ak 15 audio ci baatam) dañuy tagg Waajal Wooté Bi, Alxuraan ak kilifa yu mag yu yoon wi.',
      ],
    },
    themes: {
      FR: ['Préparation de l’Appel', 'Coran & éthique', 'Hommages aux figures layènes'],
      AR: ['الاستعداد للنداء', 'القرآن والأخلاق', 'الوفاء لأعلام الجماعة'],
      WO: ['Waajal Wooté Bi', 'Alxuraan ak yar', 'Tagg kilifa yi'],
    },
  },
  {
    slug: 'assane-sylla',
    href: '/poesies/assane-sylla',
    number: '08',
    displayName: 'Professeur Assane Sylla',
    dates: '1928–2012',
    portrait: '/images/poetes/assane-sylla.jpg',
    portraitPosition: '50% 18%',
    portraitKind: 'photo',
    heroImage: '/images/hero-mosquee-cotiere.png',
    heroPosition: 'center 55%',
    counts: { poems: 1, texts: 1, audios: 0 },
    role: {
      FR: 'Chercheur (IFAN / UCAD), philosophe & poète layène',
      AR: 'باحث جامعي (IFAN) وفيلسوف وشاعر لاييني',
      WO: 'Seetkat (IFAN / UCAD), filosof ak taalifkat Layène',
    },
    shortSummary: {
      FR: 'Auteur du célèbre poème « Buur Yalla di kéémtaan » et pionnier de la transcription de la poésie philosophique wolofe.',
      AR: 'صاحب القصيدة الشهيرة «بور يلا دي كيمتان» ورائد تدوين الشعر الفلسفي والديني الولوفي.',
      WO: 'Ku bind « Buur Yalla di kéémtaan » ak téere yu mag ci xam-xamu wolof.',
    },
    biography: {
      FR: [
        'Grand intellectuel sénégalais et ancien chercheur à l’IFAN (Université Cheikh Anta Diop de Dakar), le Professeur Assane Sylla (1928–2012) a joué un rôle fondateur dans la sauvegarde écrite du patrimoine lébou et layène.',
        'Outre ses livres majeurs — dont Les prophètes : Seydina Limamou le Mahdi et Seydina Issa Rohou Lahi et ses travaux de transcription de poèmes layènes — il a composé le célèbre poème de méditation « Buur Yalla di kéémtaan », reproduit ici dans son intégralité.',
      ],
      AR: [
        'يُعدّ الأستاذ أسان سيلا (1928–2012)، الباحث السابق في معهد IFAN بجامعة داكار، أحد أبرز أعلام الثقافة والبحث في السنغال وصون التراث الليبو واللاييني.',
        'إلى جانب مؤلفاته المرجعية في السيرة والتاريخ وتدوين الشعر الولوفي، نظم قصيدته التأملية الشهيرة «Buur Yalla di kéémtaan» المعروضة هنا كاملة.',
      ],
      WO: [
        'Seetkat bu mag ci IFAN (UCAD), Pr. Assane Sylla (1928–2012) def na liggéey bu réy ci aar cosaanu Lébou ak Layène.',
        'Bés ci téereem yu mag yi, bind na taalif bu xóot bii « Buur Yalla di kéémtaan », nekk fii ci léppam.',
      ],
    },
    themes: {
      FR: ['Méditation sur la puissance divine', 'Transcription du wolof', 'Philosophie & patrimoine'],
      AR: ['التأمل في قدرة الله', 'تدوين اللغة الولوفية', 'الفلسفة والتراث'],
      WO: ['Xalaat ci kàttanu Yàlla', 'Mbindum wolof', 'Xam-xam ak cosaan'],
    },
  },
]

export function getPoetBySlug(slug: string): PoetProfile | undefined {
  return LAYENE_POETS.find((poet) => poet.slug === slug)
}
