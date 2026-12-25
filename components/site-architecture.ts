export type SiteLocale = 'FR' | 'AR' | 'WO'

export type LocalizedText = Record<SiteLocale, string>

export type SitePageNode = {
  slug: string
  label: LocalizedText
  children?: SitePageNode[]
}

export type SitePageRoute = {
  node: SitePageNode
  path: string[]
  breadcrumbs: SitePageNode[]
}

const text = (fr: string, ar: string, wo: string): LocalizedText => ({ FR: fr, AR: ar, WO: wo })

export const siteArchitecture: SitePageNode[] = [
  {
    slug: '',
    label: text('Accueil', 'الرئيسية', 'Dalal'),
    children: [
      { slug: 'zakat', label: text('Calcul de la Zakat', 'حساب الزكاة', 'Sàkku Zakat') },
      { slug: 'horaires-priere', label: text('Horaires de prière', 'مواقيت الصلاة', 'Waxtuy julli') },
      { slug: 'biographie-khalif', label: text('Biographie du Khalif', 'سيرة الخليفة', 'Dundu Khalif') },
    ],
  },
  { slug: 'a-propos', label: text('À-propos', 'من نحن', 'Ci sunu mbir') },
  {
    slug: 'le-mahdi',
    label: text('Le Mahdi (PSL)', 'المهدي عليه السلام', 'Al Mahdi (PSL)'),
    children: [
      { slug: 'dans-le-coran', label: text('Dans le Coran', 'في القرآن الكريم', 'Ci Alxuraan') },
      { slug: 'dans-la-sunna', label: text('Dans la Sunna', 'في السنة النبوية', 'Ci Sunna') },
      { slug: 'selon-les-savants', label: text('Selon les savants', 'عند العلماء', 'Ci waxi xam-xam') },
      { slug: 'les-signes', label: text('Les signes', 'العلامات', 'Màndarga yi') },
      { slug: 'apparition', label: text('Apparition du Mahdi', 'ظهور المهدي', 'Feeñug Mahdi') },
      { slug: 'miracles', label: text('Miracles', 'المعجزات', 'Màndarga yu réy') },
      { slug: 'issa', label: text('Issa (PSL)', 'عيسى عليه السلام', 'Issa (PSL)') },
    ],
  },
  {
    slug: 'bibliotheque',
    label: text('Bibliothèque', 'المكتبة', 'Jumtukaay yi'),
    children: [
      { slug: 'sermon-du-mahdi', label: text('Sermon du Mahdi', 'خطبة المهدي', 'Kàddu Mahdi') },
      { slug: 'sermon-du-messie', label: text('Sermon du Messie', 'خطبة المسيح', 'Kàddu Al Massih') },
      { slug: 'enseignements', label: text('Enseignements', 'التعاليم', 'Njàngale yi') },
      { slug: 'livres', label: text('Livres', 'الكتب', 'Téere yi') },
    ],
  },
  {
    slug: 'poesies',
    label: text('Poésies', 'القصائد', 'Taalif yi'),
    children: [
      { slug: 'diwanes-poetes', label: text('Diwanes des poètes layènes', 'دواوين الشعراء اللايينيين', 'Diwaan yu taalifkat Layen yi') },
    ],
  },
  { slug: 'actualite', label: text('Actualité', 'الأخبار', 'Xibaar yi') },
  {
    slug: 'lieux-personnages',
    label: text('Lieux & Personnages', 'الأماكن والشخصيات', 'Barab ak nit ñi'),
    children: [
      { slug: 'lieux-saints', label: text('Lieux saints', 'الأماكن المقدسة', 'Barab yu sell yi') },
      { slug: 'khalifs', label: text('Khalifs', 'الخلفاء', 'Khalif yi') },
      { slug: 'compagnons', label: text('Compagnons', 'الصحابة', 'Nawle yi') }
    ],
  },
  { slug: 'contact', label: text('Contact', 'اتصل بنا', 'Jokkondoo') },
]

const pageRoutes = new Map<string, SitePageRoute>()

function indexPage(node: SitePageNode, parentPath: string[], parentBreadcrumbs: SitePageNode[]) {
  const path = node.slug ? [...parentPath, node.slug] : parentPath
  const breadcrumbs = [...parentBreadcrumbs, node]
  pageRoutes.set(path.join('/'), { node, path, breadcrumbs })
  node.children?.forEach((child) => indexPage(child, path, breadcrumbs))
}

const [homePage, ...topLevelPages] = siteArchitecture
indexPage(homePage, [], [])
topLevelPages.forEach((node) => indexPage(node, [], [homePage]))

export function getPageHref(path: string[]) {
  return path.length ? `/${path.join('/')}` : '/'
}

export function getSitePage(path: string[]) {
  return pageRoutes.get(path.join('/'))
}

export function getNodeHref(node: SitePageNode, parentPath: string[] = []) {
  return getPageHref(node.slug ? [...parentPath, node.slug] : parentPath)
}

const DEDICATED_ROUTES = new Set(['zakat', 'horaires-priere', 'a-propos'])

export function getStaticSiteParams() {
  return Array.from(pageRoutes.values())
    .filter((route) => route.path.length > 0 && !DEDICATED_ROUTES.has(route.path.join('/')))
    .map((route) => ({ slug: route.path }))
}

export const pageTemplateCopy: Record<SiteLocale, {
  breadcrumb: string
  overview: string
  intro: string
  sections: string
  editorialTitle: string
  editorialNotice: string
  home: string
}> = {
  FR: {
    breadcrumb: 'Fil d’Ariane',
    overview: 'Vue d’ensemble',
    intro: 'Cette rubrique est en cours de structuration.',
    sections: 'Rubriques',
    editorialTitle: 'Contenus en cours de structuration',
    editorialNotice: 'Les textes, dates, traductions et ressources de cette rubrique seront ajoutés après vérification des sources et validation éditoriale.',
    home: 'Accueil',
  },
  AR: {
    breadcrumb: 'مسار التصفح',
    overview: 'نظرة عامة',
    intro: 'يجري إعداد هذا القسم.',
    sections: 'الأقسام',
    editorialTitle: 'المحتوى قيد الإعداد',
    editorialNotice: 'ستُضاف النصوص والتواريخ والترجمات والموارد بعد التحقق من المصادر والمراجعة التحريرية.',
    home: 'الرئيسية',
  },
  WO: {
    breadcrumb: 'Yoon wi',
    overview: 'Xët wi',
    intro: 'Sàrtin bii ci waajal la.',
    sections: 'Sàrtin yi',
    editorialTitle: 'Xibaar yi ci waajal lañu nekk',
    editorialNotice: 'Dinañu yokk ci jukki yi, bés yi, tekki yi ak jumtukaay yi gannaaw seetlu ak nangu bindkat yi.',
    home: 'Dalal',
  },
}

export const siteNavigationCopy: Record<SiteLocale, {
  announcement: string
  label: string
  overview: string
  contact: string
  language: string
  openMenu: string
  closeMenu: string
  skipToContent: string
  logoAlt: string
}> = {
  FR: {
    announcement: 'Une plateforme au service de la mémoire et de la transmission',
    label: 'Navigation principale',
    overview: 'Vue d’ensemble',
    contact: 'Contact',
    language: 'Langue',
    openMenu: 'Ouvrir le menu',
    closeMenu: 'Fermer le menu',
    skipToContent: 'Aller au contenu principal',
    logoAlt: 'Logo Espace Layène',
  },
  AR: {
    announcement: 'منصة لخدمة الذاكرة ونقل الإرث',
    label: 'التنقل الرئيسي',
    overview: 'نظرة عامة',
    contact: 'اتصل بنا',
    language: 'اللغة',
    openMenu: 'فتح القائمة',
    closeMenu: 'إغلاق القائمة',
    skipToContent: 'الانتقال إلى المحتوى الرئيسي',
    logoAlt: 'شعار فضاء لايين',
  },
  WO: {
    announcement: 'Jumtukaay bu taxawu xel ak jottali',
    label: 'Toppatoo bu mag',
    overview: 'Xët wi',
    contact: 'Jokkondoo',
    language: 'Làkk',
    openMenu: 'Ubbi menu bi',
    closeMenu: 'Tëj menu bi',
    skipToContent: 'Dem ci biir xët wi',
    logoAlt: 'Logo Espace Layène',
  },
}
