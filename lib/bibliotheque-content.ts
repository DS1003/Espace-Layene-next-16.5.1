import type { SiteLocale } from '@/components/site-architecture'

export type BiblioSlug =
  | ''
  | 'sermon-du-mahdi'
  | 'sermon-du-messie'
  | 'enseignements'
  | 'livres'

export type SermonAudioTrack = {
  url: string
  label: string
  sublabel?: string
}

export type BiblioSermon = {
  id: string
  number: string
  tag: string
  title: string
  subtitle: string
  preamble?: string
  readingMinutes: number
  excerpt: string
  text: string
  audios: SermonAudioTrack[]
}

export type EnseignementCategory =
  | 'all'
  | 'purification'
  | 'priere'
  | 'wird'
  | 'sourates'

export type InvocationBlock = {
  id: string
  label?: string
  note?: string
  repeat?: number
  repeatLabel?: string
  arabic?: string
  phonetic: string
}

export type RitualStepItem = {
  id: string
  text: string
  repeat?: number
  repeatLabel?: string
}

export type PrayerHourRef = {
  id: string
  wolof: string
  translit: string
  arabic: string
}

export type DayRef = {
  id: string
  french: string
  translit: string
  arabic: string
}

export type PrayerRakkaSpec = {
  id: string
  name: string
  group: 'obligatoire' | 'chafa-witr' | 'surerogatoire'
  timing?: string
  rakkas: {
    label: string
    recitation: string
  }[]
  verses?: {
    id: string
    ref: string
    arabic: string
    phonetic: string
  }[]
}

export type SurahItem = {
  id: string
  number?: number
  name: string
  kind: 'sourate' | 'salat'
  basmala?: string
  verses?: string[]
  arabic?: string
  phonetic?: string
}

export type TasbihStep = {
  id: string
  label: string
  arabic?: string
  phonetic: string
  target: number
}

export type GuideBlock =
  | { kind: 'heading'; id?: string; text: string; subtitle?: string }
  | { kind: 'steps'; id?: string; title?: string; items: RitualStepItem[]; checklist?: boolean }
  | { kind: 'invocation'; item: InvocationBlock }
  | { kind: 'invocations'; title?: string; items: InvocationBlock[] }
  | { kind: 'note'; tone: 'info' | 'gold' | 'warning'; title?: string; text: string }
  | { kind: 'quote'; author?: string; text: string }
  | { kind: 'list'; tone?: 'neutral' | 'caution'; title: string; items: string[] }
  | { kind: 'intention-builder'; hours: PrayerHourRef[]; days: DayRef[] }
  | { kind: 'tasbih'; id: string; title: string; intro?: string; steps: TasbihStep[]; closing?: InvocationBlock }
  | { kind: 'prayer-schedules'; prayers: PrayerRakkaSpec[] }
  | { kind: 'surah-browser'; surahs: SurahItem[] }
  | { kind: 'recitation-badges'; title?: string; items: { label: string; count: string }[] }

export type BiblioEnseignement = {
  id: string
  number: string
  category: Exclude<EnseignementCategory, 'all'>
  title: string
  shortTitle: string
  subtitle: string
  badge: string
  keywords: string[]
  quickLinks?: { id: string; label: string }[]
  blocks: GuideBlock[]
}

export type BookFilter = 'all' | 'layene' | 'sources' | 'downloadable'

export type BiblioBookItem = {
  id: string
  category: 'layene' | 'sources'
  cover: string
  coverFit?: 'contain' | 'cover'
  title: Record<SiteLocale, string>
  author: Record<SiteLocale, string>
  languages: string[]
  description: Record<SiteLocale, string>
  highlights?: Record<SiteLocale, string>
  pdfHref?: string
  pdfSize?: string
  pdfPages?: number
  internalHref?: string
  internalCta?: Record<SiteLocale, string>
  externalHref?: Record<SiteLocale, string>
  externalCta?: Record<SiteLocale, string>
}

export type BiblioSectionMeta = {
  slug: BiblioSlug
  href: string
  number: string
  heroImage: string
  heroPosition: string
  eyebrow: Record<SiteLocale, string>
  title: Record<SiteLocale, string>
  shortLabel: Record<SiteLocale, string>
  lead: Record<SiteLocale, string>
  cardSummary: Record<SiteLocale, string>
  badges: Record<SiteLocale, string[]>
}

export const BIBLIO_SECTIONS: BiblioSectionMeta[] = [
  {
    slug: 'sermon-du-mahdi',
    href: '/bibliotheque/sermon-du-mahdi',
    number: '01',
    heroImage: '/images/bg-piliers-mosquee.jpg',
    heroPosition: 'center 40%',
    eyebrow: {
      FR: 'Bibliothèque · 01 · Sermons fondateurs',
      AR: 'المكتبة · 01 · الخطب المؤسِّسة',
      WO: 'Jumtukaay yi · 01 · Xutba yu njëkk yi',
    },
    title: {
      FR: 'Sermons de Seydinâ Limâmou Lâhi (PSL)',
      AR: 'خطب سيدنا الإمام المهدي عليه السلام',
      WO: 'Kàdduy Seydina Limamou Lahi (PSL)',
    },
    shortLabel: {
      FR: 'Sermon du Mahdi',
      AR: 'خطبة المهدي',
      WO: 'Kàddu Mahdi',
    },
    lead: {
      FR: 'Lisez l’introduction d’El Hadji Mouhamadou Sakhir Gaye et les six sermons complets de Seydinâ Limâmou Lâhi al Mahdi (PSL), accompagnés de leurs lectures audio et de l’édition arabe en PDF.',
      AR: 'اقرأ المقدمة والخطب الست الكاملة لسيدنا الإمام المهدي عليه السلام مع التسجيلات الصوتية والنسخة العربية الكاملة بصيغة PDF.',
      WO: 'Jàngal njëlbéen gi ak juróom-benni xutba yu mat yu Seydina Limamou Lahi (PSL), boole ko ak audio yi ak téere PDF bi ci araab.',
    },
    cardSummary: {
      FR: 'Les six sermons intégraux du Mahdi (PSL), leur introduction savante, 6 enregistrements audio et le recueil arabe téléchargeable.',
      AR: 'الخطب الست الكاملة للمهدي عليه السلام مع المقدمة و6 تسجيلات صوتية والنسخة العربية بصيغة PDF.',
      WO: 'Juróom-benni xutba yu mat yu Mahdi (PSL), 6 audio ak téere araab bi nga man a téléchargé.',
    },
    badges: {
      FR: ['7 textes', '6 audios', 'PDF arabe'],
      AR: ['7 نصوص', '6 تسجيلات', 'PDF عربي'],
      WO: ['7 mbind', '6 audio', 'PDF araab'],
    },
  },
  {
    slug: 'sermon-du-messie',
    href: '/bibliotheque/sermon-du-messie',
    number: '02',
    heroImage: '/images/hero-grotte-recueillement.jpg',
    heroPosition: 'center 42%',
    eyebrow: {
      FR: 'Bibliothèque · 02 · Premier Khalif général',
      AR: 'المكتبة · 02 · الخليفة العام الأول',
      WO: 'Jumtukaay yi · 02 · Xaliifa bu njëkk bi',
    },
    title: {
      FR: 'Sermons de Seydina Issa Rohou Lahi (PSL)',
      AR: 'خطب سيدنا عيسى روح الله عليه السلام',
      WO: 'Kàdduy Seydina Issa Rohou Lahi (PSL)',
    },
    shortLabel: {
      FR: 'Sermon du Messie',
      AR: 'خطبة المسيح',
      WO: 'Kàddu Al Massih',
    },
    lead: {
      FR: 'Découvrez les deux sermons majeurs de Seydina Issa Rohou Lahi (PSL), fils aîné et premier Khalif du Mahdi (PSL), disponibles en texte intégral avec leurs lectures audio.',
      AR: 'اكتشف خطبتي سيدنا عيسى روح الله عليه السلام، النجل الأكبر والخليفة الأول للمهدي، بنصيهما الكاملين مع الاستماع الصوتي.',
      WO: 'Jàngal ñaari xutba yu mag yu Seydina Issa Rohou Lahi (PSL) ci seen lépp ak seen audio.',
    },
    cardSummary: {
      FR: 'Fidélité à l’Appel, constance dans l’adoration et réforme des cérémonies : les deux sermons complets avec audio.',
      AR: 'الوفاء للنداء والاستقامة في العبادة وتوجيه المراسم: الخطبتان الكاملتان مع الصوت.',
      WO: 'Ñaari xutba yu mat yu Seydina Issa Rohou Lahi (PSL) ak audio yi.',
    },
    badges: {
      FR: ['2 sermons complets', '2 audios'],
      AR: ['خطبتان كاملتان', 'تسجيلان'],
      WO: ['2 xutba yu mat', '2 audio'],
    },
  },
  {
    slug: 'enseignements',
    href: '/bibliotheque/enseignements',
    number: '03',
    heroImage: '/images/hero-unite-blanc.jpg',
    heroPosition: 'center 42%',
    eyebrow: {
      FR: 'Bibliothèque · 03 · Guide pratique de culte',
      AR: 'المكتبة · 03 · الدليل العملي للعبادات',
      WO: 'Jumtukaay yi · 03 · Gindikaayu jaamu Yàlla',
    },
    title: {
      FR: 'Enseignements pratiques : ablutions, prière & wird',
      AR: 'التعاليم العملية: الوضوء والصلاة والورد',
      WO: 'Njàngale yu jëf : njàpp, julli ak wird',
    },
    shortLabel: {
      FR: 'Enseignements',
      AR: 'التعاليم',
      WO: 'Njàngale yi',
    },
    lead: {
      FR: 'Guide complet pour la pratique quotidienne : ablutions mineures (Njapp), grande ablution (Sangou Janaba), prière (Joulli), Tassab, Xunuut, Wird Layène, formules du quotidien, 10 sourates et Çalatoul Fatiha en arabe vocalisé et phonétique.',
      AR: 'دليل عملي شامل للوضوء الأصغر والغسل الأكبر والصلاة والتسبيح والقنوت والورد اللاييني والأذكار اليومية والسور العشر وصلاة الفاتح بالعربية المشكّلة والكتابة الصوتية.',
      WO: 'Gindikaay bu mat ngir njàpp, sangu janaba, julli, tassab, xunuut, wird layène, ñaan yu bés bu nekk, 10 saar yi ak Çalatoul Fatiha ci araab ak fonetik.',
    },
    cardSummary: {
      FR: 'Étapes guidées des ablutions, déroulement de la prière avec générateur d’intention, compteurs Tasbih (Tassab, Wird, Yoor-Yoor) et sourates essentielles.',
      AR: 'خطوات الوضوء والغسل، وصفة الصلاة مع صياغة النية، ومسبحة تفاعلية للتسبيح والورد والسور الأساسية.',
      WO: 'Njàpp, sangu janaba, julli ak nittéem, compteurs Tasbih (Tassab, Wird, Yoor-Yoor) ak saar yu am solo.',
    },
    badges: {
      FR: ['9 chapitres guidés', 'Arabe & phonétique', 'Tasbih intégré'],
      AR: ['9 فصول عملية', 'عربي وصوتي', 'مسبحة تفاعلية'],
      WO: ['9 pàcc yu mat', 'Araab & fonetik', 'Tasbih bu nekk ci biir'],
    },
  },
  {
    slug: 'livres',
    href: '/bibliotheque/livres',
    number: '04',
    heroImage: '/images/bibliotheque-espace-layene.jpg',
    heroPosition: 'center 25%',
    eyebrow: {
      FR: 'Bibliothèque · 04 · Ouvrages & recueils',
      AR: 'المكتبة · 04 · الكتب والمؤلفات',
      WO: 'Jumtukaay yi · 04 · Téere yi',
    },
    title: {
      FR: 'Livres & ouvrages de référence',
      AR: 'الكتب والمؤلفات المرجعية',
      WO: 'Téere yu mag yi',
    },
    shortLabel: {
      FR: 'Livres',
      AR: 'الكتب',
      WO: 'Téere yi',
    },
    lead: {
      FR: 'Consultez les ouvrages fondamentaux de l’Islam et du patrimoine layène : lecture intégrale sur place de « Joie des amis et réveil des égarés », téléchargements PDF directs et fiches détaillées.',
      AR: 'تصفح أمهات الكتب الإسلامية ومؤلفات التراث اللاييني مع القراءة الكاملة لكتاب «بشرى المحبين» وملفات PDF مباشرة.',
      WO: 'Seetal téere yu mag yu Lislaam ak cosaanu Layène : jàng « Joie des amis » ci lépp, téléchargé PDF yi te seet kàddu yi.',
    },
    cardSummary: {
      FR: 'Saint Coran, Sahih al-Boukhari, Sahih Muslim, ouvrages de Cheikh Makhtar Lô et Pr. Assane Sylla, PDFs directs et lecture en ligne.',
      AR: 'القرآن الكريم وصحيح البخاري وصحيح مسلم ومؤلفات التراث اللاييني مع ملفات PDF مباشرة.',
      WO: 'Alxuraan, Sahih Boukhari ak Muslim, téerey Cheikh Makhtar Lô ak Pr. Assane Sylla ak PDF yi.',
    },
    badges: {
      FR: ['10 ouvrages', '3 PDF directs', 'Lecture intégrale'],
      AR: ['10 مؤلفات', '3 ملفات PDF', 'قراءة كاملة'],
      WO: ['10 téere', '3 PDF', 'Jàng ci lépp'],
    },
  },
]

export const BIBLIO_BOOKS: BiblioBookItem[] = [
  {
    id: 'joie-des-amis',
    category: 'layene',
    cover: '/images/books/joie-des-amis.jpg',
    coverFit: 'contain',
    title: {
      FR: 'Joie des amis et réveil des égarés',
      AR: 'بشرى المحبين وتيقيظ الجاهلين',
      WO: 'Joie des amis et réveil des égarés',
    },
    author: {
      FR: 'Cheikh Makhtar Lô',
      AR: 'الشيخ مختار لو',
      WO: 'Cheikh Makhtar Lô',
    },
    languages: ['FR', 'AR'],
    description: {
      FR: 'Œuvre biographique et doctrinale majeure consacrée à Seydinâ Limâmou Lâhi al Mahdi (PSL) : sa naissance, son Appel, ses preuves et ses enseignements.',
      AR: 'مؤلَّف مرجعي جامع في سيرة سيدنا الإمام المهدي عليه السلام ودعوته وبراهينه وتعاليمه.',
      WO: 'Téere bu mag bu wax ci dundu Seydina Limamou Lahi (PSL), Wootem ak njàngaleem.',
    },
    highlights: {
      FR: 'Édition PDF intégrale (31 pages) consultable dans le lecteur PDF intégré ou téléchargeable.',
      AR: 'النسخة الكاملة بصيغة PDF (31 صفحة) قابلة للتصفح في قارئ PDF المدمج أو للتحميل.',
      WO: 'Téere PDF bu mat (31 xët) bu nga man a jàng ci lecteur PDF bi walla téléchargé.',
    },
    pdfHref: '/docs/joie-des-amis-reveil-des-egares.pdf',
    pdfSize: '748 Ko',
    pdfPages: 31,
  },
  {
    id: 'ensemble-sermons-ar',
    category: 'layene',
    cover: '/images/bg-piliers-mosquee.jpg',
    coverFit: 'cover',
    title: {
      FR: 'L’ensemble des sermons de Seydinâ Limâmou Lâhi (PSL) — Version arabe',
      AR: 'خطب سيدنا إمام الله المهدي — النسخة العربية الكاملة',
      WO: 'Xutba yépp yu Seydina Limamou Lahi (PSL) — Ci araab',
    },
    author: {
      FR: 'Seydinâ Limâmou Lâhi (PSL) · Recueil établi par Imam M. Sakhir Gaye',
      AR: 'سيدنا الإمام المهدي عليه السلام · جمع الإمام محمد صخير غاي',
      WO: 'Seydina Limamou Lahi (PSL) · Dajale ci Imam M. Sakhir Gaye',
    },
    languages: ['AR', 'FR'],
    description: {
      FR: 'L’édition arabe complète (48 pages) réunissant les sermons authentifiés de Seydinâ Limâmou Lâhi (PSL), consultable dans le lecteur PDF et en français avec audio.',
      AR: 'النسخة العربية الكاملة (48 صفحة) التي تجمع خطب سيدنا الإمام المهدي عليه السلام بصيغة PDF.',
      WO: 'Téere bu mat ci araab (48 xët) bu dajale xutbay Seydina Limamou Lahi (PSL) ci PDF.',
    },
    pdfHref: '/docs/sermons-seydina-limamou-ar.pdf',
    pdfSize: '1,9 Mo',
    pdfPages: 48,
    internalHref: '/bibliotheque/sermon-du-mahdi',
    internalCta: {
      FR: 'Lire & écouter (FR)',
      AR: 'قراءة واستماع',
      WO: 'Jàng & déglu',
    },
  },
  {
    id: 'diwane-libasse-niang',
    category: 'layene',
    cover: '/images/books/diwane-libasse-niang.jpg',
    coverFit: 'contain',
    title: {
      FR: 'Le Diwane de Baay Libasse Niang',
      AR: 'ديوان باي لباس نيانغ',
      WO: 'Diwaanu Baay Libasse Niang',
    },
    author: {
      FR: 'Baay Libasse Niang († env. 1944)',
      AR: 'باي لباس نيانغ',
      WO: 'Baay Libasse Niang',
    },
    languages: ['WO', 'FR'],
    description: {
      FR: 'Recueil complet (50 pages) des poèmes classiques en wolof de Baay Libasse Niang dédiés au Prophète (PSL) et à Seydinâ Limâmou Lâhi (PSL), en PDF et en édition audio interactive.',
      AR: 'الديوان الكامل (50 صفحة) لقصائد الشاعر باي لباس نيانغ بالولوفية بصيغة PDF مع النسخة الصوتية التفاعلية.',
      WO: 'Diwaan bu mat (50 xët) bu Baay Libasse Niang ci PDF ak 14 audio yi nga man a déglu.',
    },
    pdfHref: '/docs/diwane-baay-libasse-niang.pdf',
    pdfSize: '854 Ko',
    pdfPages: 50,
    internalHref: '/poesies/libasse-niang',
    internalCta: {
      FR: 'Lire & écouter (14 audios)',
      AR: 'القراءة والاستماع (14 صوتاً)',
      WO: 'Jàng & déglu (14 audio)',
    },
  },
  {
    id: 'le-saint-coran',
    category: 'sources',
    cover: '/images/books/le-saint-coran.jpg',
    coverFit: 'contain',
    title: {
      FR: 'Le Saint Coran',
      AR: 'القرآن الكريم',
      WO: 'Alxuraan ju tedd ji',
    },
    author: {
      FR: 'Révélation divine · Texte arabe (Mushaf) & traductions',
      AR: 'كلام الله المنزل · المصحف الشريف والتراجم',
      WO: 'Kàddug Yàlla · Araab ak firi ci làkk yi',
    },
    languages: ['AR', 'FR'],
    description: {
      FR: 'Source première de la foi et de la jurisprudence islamique, cœur vivant de la spiritualité layène et de chaque assemblée de récitation et de méditation.',
      AR: 'المصدر الأول للعقيدة والشريعة الإسلامية وقلب الروحانية اللايينية ومجالس التلاوة والتدبر.',
      WO: 'Njël bu njëkk ci diine Lislaam ak yoonu Layène.',
    },
    highlights: {
      FR: 'Accès direct au Mushaf numérique interactif avec récitations audio et traduction française.',
      AR: 'وصول مباشر إلى المصحف الرقمي التفاعلي مع التلاوات الصوتية والتفسير.',
      WO: 'Ubbi Mushaf bi ak firi ci farañse ak déglu tàjwiid.',
    },
    externalHref: {
      FR: 'https://quran.com/fr',
      AR: 'https://quran.com/ar',
      WO: 'https://quran.com/fr',
    },
    externalCta: {
      FR: 'Lire le Coran en ligne',
      AR: 'قراءة المصحف الشريف',
      WO: 'Jàng Alxuraan ci internet',
    },
  },
  {
    id: 'sahihu-al-boukhari',
    category: 'sources',
    cover: '/images/books/sahihu-al-boukhari.jpg',
    coverFit: 'contain',
    title: {
      FR: 'Sahihu al-Boukhari (Tomes 1 à 4)',
      AR: 'صحيح البخاري (المجلدات 1 إلى 4)',
      WO: 'Sahihu al-Boukhari (Tome 1 ba 4)',
    },
    author: {
      FR: 'Imam Mouhammad ibn Ismaïl al-Boukhari (810–870)',
      AR: 'الإمام محمد بن إسماعيل البخاري',
      WO: 'Imam al-Boukhari',
    },
    languages: ['AR', 'FR'],
    description: {
      FR: 'Recueil de référence des hadiths authentiques du Prophète Mouhammad (PSL), structuré en quatre grands volumes couvrant la révélation, la foi, l’adoration, l’éthique et les signes de l’Heure.',
      AR: 'أصح كتب الحديث النبوي الشريف، جامع لأبواب الوحي والإيمان والعبادات والآداب وأشراط الساعة.',
      WO: 'Téere bu njëkk ci hadiis yu wóor yu Yonent bi (PSL), am ñeenti tome.',
    },
    highlights: {
      FR: 'Référencé dans le dossier « Dans la Sunna » et « Les signes ».',
      AR: 'معتمد في قسم «في السنة النبوية» وقسم «العلامات».',
      WO: 'Nekk ci pàccu « Ci Sunna » ak « Màndarga yi ».',
    },
    internalHref: '/le-mahdi/dans-la-sunna',
    internalCta: {
      FR: 'Voir les hadiths cités',
      AR: 'عرض الأحاديث الموثقة',
      WO: 'Seetal hadiis yi',
    },
  },
  {
    id: 'sahihu-muslim',
    category: 'sources',
    cover: '/images/books/sahihu-muslim.jpg',
    coverFit: 'contain',
    title: {
      FR: 'Sahihu Muslim',
      AR: 'صحيح مسلم',
      WO: 'Sahihu Muslim',
    },
    author: {
      FR: 'Imam Muslim ibn al-Hajjaj (821–875)',
      AR: 'الإمام مسلم بن الحجاج النيسابوري',
      WO: 'Imam Muslim',
    },
    languages: ['AR', 'FR'],
    description: {
      FR: 'Deuxième grand corpus canonique de la Sunna prophétique, célèbre pour la rigueur de ses chaînes de transmission et ses chapitres sur la foi, la piété et la fin des temps.',
      AR: 'ثاني أصح كتب الحديث النبوي، يتميز بدقة أسانيده وترتيب أبواب الإيمان والفتن وأشراط الساعة.',
      WO: 'Ñaareelu téere bu mag ci hadiis yu wóor yu Yonent bi (PSL).',
    },
    internalHref: '/le-mahdi/les-signes',
    internalCta: {
      FR: 'Explorer les signes dans la Sunna',
      AR: 'استعراض العلامات في السنة',
      WO: 'Seetal màndarga yi',
    },
  },
  {
    id: 'mahdi-soleil-occident',
    category: 'layene',
    cover: '/images/books/le-mahdi-soleil-occident.png',
    coverFit: 'contain',
    title: {
      FR: 'Le Mahdi Seydina Mouhamadou Limamou Lahi — Soleil de l’Occident',
      AR: 'المهدي سيدنا محمد ليمامو لاي — شمس الغرب',
      WO: 'Le Mahdi Seydina Mouhamadou Limamou Lahi — Soleil de l’Occident',
    },
    author: {
      FR: 'Professeur Assane Sylla (IFAN · UCAD)',
      AR: 'الأستاذ أسان سيلا (معهد IFAN · داكار)',
      WO: 'Pr. Assane Sylla (IFAN · UCAD)',
    },
    languages: ['FR'],
    description: {
      FR: 'Étude historique et philosophique de référence sur la mission universelle de Seydinâ Limâmou Lâhi (PSL), l’émergence de son Appel à l’extrême ouest du continent africain et sa portée spirituelle.',
      AR: 'دراسة تاريخية وفكرية مرجعية حول رسالة سيدنا الإمام المهدي العالمية وظهور ندائه في أقصى غرب أفريقيا.',
      WO: 'Téere bu mag bu Pr. Assane Sylla bind ci Woote Seydina Limamou Lahi (PSL) ak leeram.',
    },
    internalHref: '/le-mahdi/apparition',
    internalCta: {
      FR: 'Lire le dossier Apparition',
      AR: 'قراءة ملف الظهور',
      WO: 'Jàng ci feeñug Mahdi',
    },
  },
  {
    id: 'prophetes-du-senegal',
    category: 'layene',
    cover: '/images/books/les-prophetes-senegal.jpg',
    coverFit: 'contain',
    title: {
      FR: 'Les prophètes : Seydina Mouhamadou Limamou et Seydina Issa Rohou Lahi',
      AR: 'سيدنا محمد ليمامو وسيدنا عيسى روح الله في السنغال',
      WO: 'Les prophètes : Seydina Limamou ak Seydina Issa Rohou Lahi',
    },
    author: {
      FR: 'Professeur Assane Sylla (IFAN · UCAD)',
      AR: 'الأستاذ أسان سيلا (معهد IFAN · داكار)',
      WO: 'Pr. Assane Sylla',
    },
    languages: ['FR'],
    description: {
      FR: 'Ouvrage fondateur retraçant en parallèle les biographies, les sermons, les miracles et l’héritage communautaire de Seydinâ Limâmou Lâhi (PSL) et de Seydina Issa Rohou Lahi (PSL).',
      AR: 'مؤلف تأسيسي يعرض سيرة وخطب ومآثر سيدنا الإمام المهدي وسيدنا عيسى روح الله عليهما السلام.',
      WO: 'Téere bu wax ci dundu ak liggéeyu Seydina Limamou ak Seydina Issa Rohou Lahi (PSL).',
    },
    internalHref: '/bibliotheque/enseignements',
    internalCta: {
      FR: 'Ouvrir le guide pratique',
      AR: 'فتح الدليل العملي',
      WO: 'Ubbi gindikaay bi',
    },
  },
  {
    id: 'seydina-issa-fils-mahdi',
    category: 'layene',
    cover: '/images/books/seydina-issa-fils-mahdi.jpg',
    coverFit: 'contain',
    title: {
      FR: 'Seydina Issa Rohou Laye, fils du Mahdi',
      AR: 'سيدنا عيسى روح الله نجل المهدي',
      WO: 'Seydina Issa Rohou Laye, doomu Mahdi bi',
    },
    author: {
      FR: 'Patrimoine éditorial Ahlu Lahi',
      AR: 'التراث التحريري لأهل الله',
      WO: 'Cosaanu mbind Ahlu Lahi',
    },
    languages: ['FR'],
    description: {
      FR: 'Monographie consacrée à la vie, au premier khalifat (1909–1949), à la diplomatie spirituelle et à l’organisation de la communauté layène par Seydina Issa Rohou Lahi (PSL).',
      AR: 'كتاب مخصص لحياة سيدنا عيسى روح الله وخلافته الأولى (1909–1949) ودوره في ترسيخ الجماعة.',
      WO: 'Téere bu wax ci dundu Seydina Issa Rohou Lahi (PSL) ak xalifaam (1909–1949).',
    },
    internalHref: '/bibliotheque/sermon-du-messie',
    internalCta: {
      FR: 'Lire ses sermons & audios',
      AR: 'قراءة خطبه والاستماع لها',
      WO: 'Jàng xutbaam yi',
    },
  },
  {
    id: 'la-derniere-ere',
    category: 'layene',
    cover: '/images/books/la-derniere-ere.jpg',
    coverFit: 'contain',
    title: {
      FR: 'La Dernière Ère — La fin des temps et son décryptage',
      AR: 'الحقبة الأخيرة — آخر الزمان وقراءته',
      WO: 'La Dernière Ère — Mujji jamono ak firi gi',
    },
    author: {
      FR: 'Étude eschatologique · Patrimoine Layène',
      AR: 'دراسة في علامات آخر الزمان · التراث اللاييني',
      WO: 'Xam-xam ci mujji jamono · Cosaanu Layène',
    },
    languages: ['FR'],
    description: {
      FR: 'Analyse des textes coraniques et des hadiths relatifs à la fin des temps, aux signes annonciateurs du Mahdi (PSL) et au renouveau spirituel de la dernière époque.',
      AR: 'قراءة في النصوص القرآنية والأحاديث المتعلقة بآخر الزمان وبشارات المهدي عليه السلام.',
      WO: 'Firi aayay Alxuraan ak hadiis yi jëm ci mujji jamono ak màndargay Mahdi (PSL).',
    },
    internalHref: '/le-mahdi/selon-les-savants',
    internalCta: {
      FR: 'Lire le dossier Selon les savants',
      AR: 'قراءة ملف عند العلماء',
      WO: 'Jàng ci waxi boroom xam-xam yi',
    },
  },
]

export const BIBLIO_UI_COPY: Record<
  SiteLocale,
  {
    breadcrumbHome: string
    breadcrumbRoot: string
    overviewLabel: string
    overviewEyebrow: string
    overviewTitle: string
    overviewLead: string
    overviewIntro: string[]
    overviewCalloutTitle: string
    overviewCalloutBody: string
    overviewCalloutCta: string
    sectionsHeading: string
    sectionsEyebrow: string
    openSection: string
    pdfsHeading: string
    pdfsSub: string
    downloadPdf: string
    readPdf: string
    pagesUnit: string
    readingTimeSuffix: string
    searchPlaceholder: string
    noResults: string
    playLabel: string
    pauseLabel: string
    muteLabel: string
    unmuteLabel: string
    seekLabel: string
    audioSectionTitle: string
    audioError: string
    textSizeLabel: string
    decreaseText: string
    increaseText: string
    fontFamilyLabel: string
    fontSerif: string
    fontSans: string
    preambleLabel: string
    notesLabel: string
    copyText: string
    copiedText: string
    prevItem: string
    nextItem: string
    prevSection: string
    nextSection: string
    backToOverview: string
    arabicPdfBannerTitle: string
    arabicPdfBannerSub: string
    categories: Record<EnseignementCategory, string>
    bookFilters: Record<BookFilter, string>
    inlineBookEyebrow: string
    editorialNoteTitle: string
    editorialNoteBody: string
    stats: { value: string; label: string }[]
    sermonUnit: string
    audioUnit: string
    studyUnit: string
    bookUnit: string
  }
> = {
  FR: {
    breadcrumbHome: 'Accueil',
    breadcrumbRoot: 'Bibliothèque',
    overviewLabel: 'Vue d’ensemble',
    overviewEyebrow: 'Médiathèque & savoir · Ahlu Lahi',
    overviewTitle: 'Bibliothèque numérique Espace Layène',
    overviewLead:
      'Sermons intégraux et lectures audio de Seydinâ Limâmou Lâhi (PSL) et de Seydina Issa Rohou Lahi (PSL), études doctrinales, ouvrages de référence et recueils PDF téléchargeables.',
    overviewIntro: [
      'La bibliothèque d’Espace Layène rassemble en un seul espace clair et vérifié les textes fondateurs de l’Appel : les six sermons du Mahdi (PSL) et les deux sermons du Messie (PSL) avec leurs enregistrements audio, le guide pratique des enseignements (ablutions, prière, Tassab, Wird Layène et sourates), ainsi que les ouvrages de référence.',
      'Tous les textes sont directement lisibles avec confort typographique (réglage de taille, copie et affichage arabe RTL) et les recueils PDF disponibles se téléchargent sans quitter la plateforme.',
    ],
    overviewCalloutTitle: 'Sermons, études & ouvrages',
    overviewCalloutBody:
      'Commencez par les six sermons fondateurs de Seydinâ Limâmou Lâhi (PSL), accompagnés de leur lecture audio par Oustaz Mbaye Basse et de l’édition arabe complète en PDF.',
    overviewCalloutCta: 'Lire les sermons du Mahdi',
    sectionsHeading: 'Les 4 pôles de la Bibliothèque',
    sectionsEyebrow: 'Exploration',
    openSection: 'Ouvrir la rubrique',
    pdfsHeading: 'Éditions PDF téléchargeables',
    pdfsSub: 'Téléchargez directement les recueils complets pour une lecture hors ligne.',
    downloadPdf: 'Télécharger',
    readPdf: 'Lire le PDF',
    pagesUnit: 'pages',
    readingTimeSuffix: 'min de lecture',
    searchPlaceholder: 'Rechercher un titre ou un auteur…',
    noResults: 'Aucun texte ne correspond à ce filtre.',
    playLabel: 'Lire l’audio',
    pauseLabel: 'Mettre en pause',
    muteLabel: 'Couper le son',
    unmuteLabel: 'Rétablir le son',
    seekLabel: 'Position de lecture',
    audioSectionTitle: 'Écoute du sermon',
    audioError: 'Impossible de charger cet enregistrement pour le moment. Vérifiez votre connexion.',
    textSizeLabel: 'Taille du texte',
    decreaseText: 'Réduire la taille',
    increaseText: 'Agrandir la taille',
    fontFamilyLabel: 'Style de lecture',
    fontSerif: 'Livre',
    fontSans: 'Moderne',
    preambleLabel: 'Note de présentation',
    notesLabel: 'Notes & références',
    copyText: 'Copier',
    copiedText: 'Copié',
    prevItem: 'Texte précédent',
    nextItem: 'Texte suivant',
    prevSection: 'Rubrique précédente',
    nextSection: 'Rubrique suivante',
    backToOverview: 'Bibliothèque',
    arabicPdfBannerTitle: 'Édition arabe complète des sermons (PDF)',
    arabicPdfBannerSub: 'خطب سيدنا إمام الله المهدي — Version intégrale téléchargeable (1,9 Mo)',
    categories: {
      all: 'Tout le guide',
      purification: 'Purification',
      priere: 'Prière (Joulli)',
      wird: 'Wird & Tassab',
      sourates: 'Sourates',
    },
    bookFilters: {
      all: 'Tous les ouvrages',
      layene: 'Patrimoine Layène',
      sources: 'Sources Islamiques',
      downloadable: 'PDF & Lecture directe',
    },
    inlineBookEyebrow: 'Lecture intégrale sur place',
    editorialNoteTitle: 'Fidélité aux textes & transmission',
    editorialNoteBody:
      'Les sermons, études et ouvrages sont présentés dans le respect de leurs traductions communautaires (Imam Mouhamadou Sakhir Gaye, Pr. Assane Sylla, Cheikh Makhtar Lô et Commission Scientifique Layène).',
    stats: [
      { value: '8', label: 'Sermons + 8 audios' },
      { value: '9', label: 'Chapitres pratiques' },
      { value: '10', label: 'Ouvrages & 3 PDF' },
    ],
    sermonUnit: 'textes',
    audioUnit: 'audios',
    studyUnit: 'chapitres',
    bookUnit: 'ouvrages',
  },
  AR: {
    breadcrumbHome: 'الرئيسية',
    breadcrumbRoot: 'المكتبة',
    overviewLabel: 'نظرة عامة',
    overviewEyebrow: 'المكتبة الرقمية · أهل الله',
    overviewTitle: 'المكتبة الرقمية لفضاء لايين',
    overviewLead:
      'خطب سيدنا الإمام المهدي عليه السلام وسيدنا عيسى روح الله عليه السلام كاملة مع الاستماع الصوتي، ودراسات في الإصلاحات والتاريخ، ومؤلفات مرجعية وملفات PDF مباشرة.',
    overviewIntro: [
      'تجمع مكتبة فضاء لايين في مكان واحد النصوص التأسيسية للدعوة: الخطب الست للمهدي عليه السلام وخطبتا المسيح عليه السلام مع التسجيلات الصوتية، والدليل العملي للوضوء والصلاة والورد والسور، وعشرة كتب ومراجع أساسية.',
      'جميع النصوص متاحة للقراءة المريحة مباشرة على الصفحة مع التحكم في حجم الخط والنسخ وتحميل ملفات PDF المتاحة.',
    ],
    overviewCalloutTitle: 'قراءة واستماع وتحميل',
    overviewCalloutBody:
      'ابدأ بقراءة الخطب الست المؤسِّسة لسيدنا الإمام المهدي عليه السلام مع الاستماع الصوتي والنسخة العربية الكاملة بصيغة PDF.',
    overviewCalloutCta: 'تصفح خطب المهدي',
    sectionsHeading: 'أقسام المكتبة الأربعة',
    sectionsEyebrow: 'الأقسام',
    openSection: 'فتح القسم',
    pdfsHeading: 'ملفات PDF للتحميل المباشر',
    pdfsSub: 'حمّل المجموعات الكاملة للقراءة دون اتصال.',
    downloadPdf: 'تحميل',
    readPdf: 'قراءة PDF',
    pagesUnit: 'صفحة',
    readingTimeSuffix: 'دقيقة قراءة',
    searchPlaceholder: 'ابحث عن عنوان أو مؤلف…',
    noResults: 'لا توجد نتائج مطابقة لهذا البحث.',
    playLabel: 'تشغيل الصوت',
    pauseLabel: 'إيقاف مؤقت',
    muteLabel: 'كتم الصوت',
    unmuteLabel: 'إعادة الصوت',
    seekLabel: 'موضع التشغيل',
    audioSectionTitle: 'الاستماع للخطبة',
    audioError: 'تعذّر تحميل هذا التسجيل حالياً. يرجى التحقق من الاتصال.',
    textSizeLabel: 'حجم الخط',
    decreaseText: 'تصغير الخط',
    increaseText: 'تكبير الخط',
    fontFamilyLabel: 'نمط القراءة',
    fontSerif: 'كلاسيكي',
    fontSans: 'حديث',
    preambleLabel: 'تقديم الخطبة',
    notesLabel: 'الهوامش والمراجع',
    copyText: 'نسخ',
    copiedText: 'تم النسخ',
    prevItem: 'النص السابق',
    nextItem: 'النص التالي',
    prevSection: 'القسم السابق',
    nextSection: 'القسم التالي',
    backToOverview: 'المكتبة',
    arabicPdfBannerTitle: 'النسخة العربية الكاملة للخطب (PDF)',
    arabicPdfBannerSub: 'خطب سيدنا إمام الله المهدي عليه السلام — نسخة كاملة للتحميل (1.9 Mo)',
    categories: {
      all: 'الدليل كاملاً',
      purification: 'الطهارة والوضوء',
      priere: 'الصلاة',
      wird: 'الورد والتسبيح',
      sourates: 'السور',
    },
    bookFilters: {
      all: 'جميع الكتب',
      layene: 'التراث اللاييني',
      sources: 'المصادر الإسلامية',
      downloadable: 'PDF وقراءة مباشرة',
    },
    inlineBookEyebrow: 'قراءة كاملة مباشرة',
    editorialNoteTitle: 'الأمانة العلمية ونقل التراث',
    editorialNoteBody:
      'تُعرض الخطب والدراسات والمؤلفات وفق النصوص والترجمات المعتمدة لدى علماء الجماعة اللايينية واللجنة العلمية.',
    stats: [
      { value: '8', label: 'خطب و8 صوتيات' },
      { value: '9', label: 'فصول عملية' },
      { value: '10', label: 'كتب و3 PDF' },
    ],
    sermonUnit: 'نصوص',
    audioUnit: 'صوتيات',
    studyUnit: 'فصول',
    bookUnit: 'مؤلفات',
  },
  WO: {
    breadcrumbHome: 'Dalal',
    breadcrumbRoot: 'Jumtukaay yi',
    overviewLabel: 'Gis-gis bu jëkk',
    overviewEyebrow: 'Mbind ak xam-xam · Ahlu Lahi',
    overviewTitle: 'Bibliothèque numérique Espace Layène',
    overviewLead:
      'Xutba yu mat ak audio yu Seydina Limamou Lahi (PSL) ak Seydina Issa Rohou Lahi (PSL), njàngale yu xóot, téere yu mag ak PDF yi nga man a téléchargé.',
    overviewIntro: [
      'Bibliothèque bu Espace Layène dajale na ci benn barab mbind yu mag yu Woote bi : juróom-benni xutbay Mahdi (PSL) ak ñaari xutbay Issa (PSL) ak seen audio, gindikaayu njàpp, julli, Tassab, Wird ak saar yi, ak 10 téere yu mag.',
      'Mbind yépp ñu ngi fi ngir jàng ci teey (yokku mbind mi, duppi ko) te PDF yi nga man leen a téléchargé fii ci barab bi.',
    ],
    overviewCalloutTitle: 'Jàng, déglu te téléchargé',
    overviewCalloutBody:
      'Tàmbalee ci juróom-benni xutba yu Seydina Limamou Lahi (PSL) ak audio yi ci Oustaz Mbaye Basse ak téere PDF bi ci araab.',
    overviewCalloutCta: 'Jàng xutbay Mahdi',
    sectionsHeading: 'Ñeenti pàcc yu Bibliothèque bi',
    sectionsEyebrow: 'Pàcc yi',
    openSection: 'Ubbi pàcc bi',
    pdfsHeading: 'Téere PDF yu nga man a téléchargé',
    pdfsSub: 'Téléchargél téere yu mat yi ngir jàng leen saa yu la neexee.',
    downloadPdf: 'Téléchargé',
    readPdf: 'Jàng PDF bi',
    pagesUnit: 'xët',
    readingTimeSuffix: 'simili jàng',
    searchPlaceholder: 'Seet ab tur walla bindkat…',
    noResults: 'Amul mbind bu méngoo ak seet bii.',
    playLabel: 'Tàmbali audio bi',
    pauseLabel: 'Taxawal audio bi',
    muteLabel: 'Fey baat bi',
    unmuteLabel: 'Ubbi baat bi',
    seekLabel: 'Barabu audio bi',
    audioSectionTitle: 'Déglu xutba bi',
    audioError: 'Audio bi mëneesu koo ubbi léegi. Seetal sa connexion.',
    textSizeLabel: 'Dayoo mbind mi',
    decreaseText: 'Wàññi dayoo mbind mi',
    increaseText: 'Yokku dayoo mbind mi',
    fontFamilyLabel: 'Mbind mi',
    fontSerif: 'Téere',
    fontSans: 'Bu bees',
    preambleLabel: 'Njëlbéenu xutba bi',
    notesLabel: 'Xamle ak njël yi',
    copyText: 'Duppi',
    copiedText: 'Duppi na',
    prevItem: 'Mbind mi jiitu',
    nextItem: 'Mbind mi ci topp',
    prevSection: 'Pàcc bi jiitu',
    nextSection: 'Pàcc bi ci topp',
    backToOverview: 'Bibliothèque',
    arabicPdfBannerTitle: 'Xutba yépp ci araab (PDF)',
    arabicPdfBannerSub: 'خطب سيدنا إمام الله المهدي — Téere bu mat (1,9 Mo)',
    categories: {
      all: 'Gindikaay bépp',
      purification: 'Setal & Njàpp',
      priere: 'Julli',
      wird: 'Wird & Tassab',
      sourates: 'Saar yi',
    },
    bookFilters: {
      all: 'Téere yépp',
      layene: 'Cosaanu Layène',
      sources: 'Téerey Lislaam',
      downloadable: 'PDF ak jàng fii',
    },
    inlineBookEyebrow: 'Jàng téere bi fii ci lépp',
    editorialNoteTitle: 'Aar mbind yi ak jottali gi',
    editorialNoteBody:
      'Xutba yi, njàngale yi ak téere yi ñu ngi leen bàyyi ci seen firi yu wóor yu Imam Sakhir Gaye, Pr. Assane Sylla, Cheikh Makhtar Lô ak Commission Scientifique Layène.',
    stats: [
      { value: '8', label: 'Xutba + 8 audio' },
      { value: '9', label: 'Pàcc yu jëf' },
      { value: '10', label: 'Téere + 3 PDF' },
    ],
    sermonUnit: 'mbind',
    audioUnit: 'audio',
    studyUnit: 'pàcc',
    bookUnit: 'téere',
  },
}

export function getBiblioSectionBySlug(slug: string): BiblioSectionMeta | undefined {
  return BIBLIO_SECTIONS.find((section) => section.slug === slug)
}
