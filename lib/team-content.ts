import type { SiteLocale } from '@/components/site-architecture'

export type TeamPole = 'direction' | 'media' | 'edition-tech'

export type TeamTone =
  | 'ocean'
  | 'azure'
  | 'champagne'
  | 'lagoon'
  | 'slate'
  | 'midnight'
  | 'mist'
  | 'bronze'
  | 'celestial'

export type TeamIconKey =
  | 'crown'
  | 'message'
  | 'coins'
  | 'camera'
  | 'video'
  | 'document'
  | 'translate'
  | 'shield'

export type TeamMember = {
  id: string
  name: string
  pole: TeamPole
  tone: TeamTone
  icon?: TeamIconKey
  roles: Record<SiteLocale, string[]>
  photo?: string
  hideAvatar?: boolean
  featured?: boolean
}

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: 'atoumane-laye-thiaw',
    name: 'Atoumane Laye Thiaw',
    pole: 'direction',
    tone: 'ocean',
    icon: 'crown',
    featured: true,
    roles: {
      FR: ['Coordonnateur général', 'Responsable Graphisme et identité visuelle'],
      AR: ['المنسق العام', 'مسؤول التصميم والهوية البصرية'],
      WO: ['Kooñkat bu mag bi', 'Kilifa nataal ak màndarga'],
    },
  },
  {
    id: 'abdoulaye-ndoye',
    name: 'Abdoulaye Ndoye',
    pole: 'direction',
    tone: 'azure',
    icon: 'message',
    featured: true,
    roles: {
      FR: ['Secrétaire général', 'Community manager'],
      AR: ['الأمين العام', 'مدير التواصل الاجتماعي'],
      WO: ['Sëkriñ bu mag bi', 'Saytukat jokkoo yi ci réseaux yi'],
    },
  },
  {
    id: 'libasse-mbaye',
    name: 'Libasse Mbaye',
    pole: 'media',
    tone: 'slate',
    icon: 'video',
    featured: true,
    roles: {
      FR: ['Responsable Audiovisuel et vidéo'],
      AR: ['مسؤول السمعي البصري والفيديو'],
      WO: ['Kilifa widewo ak baat yi'],
    },
  },
  {
    id: 'diarra-laye',
    name: 'Diarra Laye',
    pole: 'direction',
    tone: 'champagne',
    icon: 'coins',
    featured: true,
    roles: {
      FR: ['Trésorier'],
      AR: ['أمين المال'],
      WO: ['Saytukat xaalis bi'],
    },
  },
  {
    id: 'libasse-laye-ndiaye',
    name: 'Libasse Laye Ndiaye',
    pole: 'media',
    tone: 'lagoon',
    icon: 'camera',
    featured: true,
    roles: {
      FR: ['Responsable photographe'],
      AR: ['مسؤول التصوير الفوتوغرافي'],
      WO: ['Kilifa nataalkat yi'],
    },
  },
  {
    id: 'seydina-mame-alassane-laye-seck',
    name: 'Seydina Mame Alassane Laye Seck',
    pole: 'edition-tech',
    tone: 'mist',
    icon: 'document',
    roles: {
      FR: ['Responsable Rédaction et documentation'],
      AR: ['مسؤول التحرير والتوثيق'],
      WO: ['Kilifa mbind ak dajale téere yi'],
    },
  },
  {
    id: 'baye-laye-diop',
    name: 'Baye Laye Diop',
    pole: 'edition-tech',
    tone: 'bronze',
    icon: 'translate',
    roles: {
      FR: ['Traduction et transcription'],
      AR: ['الترجمة والتفريغ النصي'],
      WO: ['Firi ak bind kàddu yi'],
    },
  },
  {
    id: 'ibou-fall',
    name: 'Ibou Fall',
    pole: 'edition-tech',
    tone: 'celestial',
    icon: 'shield',
    roles: {
      FR: ['Modération et qualité'],
      AR: ['الإشراف وضمان الجودة'],
      WO: ['Toppatoo ak rafetaayu liggéey bi'],
    },
  },
  {
    id: 'seydina-mouhammad-diop',
    name: 'Seydina Mouhammad Diop',
    pole: 'edition-tech',
    tone: 'midnight',
    hideAvatar: true,
    roles: {
      FR: ['Développement informatique et solutions numériques'],
      AR: ['التطوير المعلوماتي والحلول الرقمية'],
      WO: ['Defar jumtukaay yu informatik ak numérique'],
    },
  }
]

export type TeamCollaborator = {
  id: string
  name: string
  tone: TeamTone
  photo?: string
}

export const TEAM_COLLABORATORS: TeamCollaborator[] = [
  {
    id: 'seydina-issa-laye-ndoye',
    name: 'Seydina Issa Laye Ndoye',
    tone: 'ocean',
  },
  {
    id: 'mouhamadou-moctar-sylla',
    name: 'Mouhamadou Moctar Sylla',
    tone: 'lagoon',
  },
  {
    id: 'mamadou-moustapha-sow',
    name: 'Mamadou Moustapha Sow',
    tone: 'azure',
  },
  {
    id: 'papa-ndiaye',
    name: 'Papa Ndiaye',
    tone: 'slate',
  },
  {
    id: 'baye-mbaye-sarr',
    name: 'Babacar Laye Sarr',
    tone: 'bronze',
  },
]

export const TEAM_COPY: Record<
  SiteLocale,
  {
    homeEyebrow: string
    homeTitle: string
    homeIntro: string
    viewAllCta: string
    railCtaEyebrow: string
    railCtaTitle: string
    railCtaSub: string
    prevLabel: string
    nextLabel: string
    fullEyebrow: string
    fullTitle: string
    fullIntro: string
    countBadge: string
    collabEyebrow: string
    collabTitle: string
    collabRoleLabel: string
    collabCountBadge: string
    avatarAltPrefix: string
    filtersLabel: string
    poleLabels: Record<'all' | TeamPole, string>
    poleBadges: Record<TeamPole, string>
  }
> = {
  FR: {
    homeEyebrow: 'L’équipe Espace Layène',
    homeTitle: 'Des compétences réunies au service de l’Appel.',
    homeIntro:
      'Coordination, création visuelle, documentation, numérique, traduction et modération : responsables et collaborateurs font vivre le portail au quotidien.',
    viewAllCta: 'Voir toute l’équipe',
    railCtaEyebrow: 'Responsables & collaborateurs',
    railCtaTitle: 'Découvrir toute l’équipe',
    railCtaSub: '9 responsables · 5 collaborateurs engagés',
    prevLabel: 'Membre précédent',
    nextLabel: 'Membre suivant',
    fullEyebrow: 'Les responsables',
    fullTitle: 'Les responsables d’Espace Layène.',
    fullIntro:
      'Chaque pôle contribue à la préservation, à la production éditoriale et à la diffusion rigoureuse des ressources de la communauté layène.',
    countBadge: '9 responsables',
    collabEyebrow: 'Soutien & engagement',
    collabTitle: 'Les collaborateurs',
    collabRoleLabel: 'Collaborateur',
    collabCountBadge: '5 collaborateurs',
    avatarAltPrefix: 'Portrait de',
    filtersLabel: 'Filtrer par pôle',
    poleLabels: {
      all: 'Tous',
      direction: 'Direction',
      media: 'Média & Visuel',
      'edition-tech': 'Tech & Édition',
    },
    poleBadges: {
      direction: 'Direction',
      media: 'Média',
      'edition-tech': 'Édition',
    },
  },
  AR: {
    homeEyebrow: 'فريق فضاء لايين',
    homeTitle: 'كفاءاتٌ مجتمعة في خدمة النداء.',
    homeIntro:
      'تنسيق وتصميم وتوثيق وحلول رقمية وترجمة وإشراف: مسؤولون ومتعاونون يعملون يومياً لإحياء البوابة وخدمة الجماعة.',
    viewAllCta: 'عرض كامل الفريق',
    railCtaEyebrow: 'المسؤولون والمتعاونون',
    railCtaTitle: 'تعرّف على كامل الفريق',
    railCtaSub: '9 مسؤولين · 5 متعاونين',
    prevLabel: 'العضو السابق',
    nextLabel: 'العضو التالي',
    fullEyebrow: 'المسؤولون',
    fullTitle: 'مسؤولو فضاء لايين.',
    fullIntro:
      'يساهم كل قسم في الحفظ والإنتاج التحريري ونشر موارد الجماعة اللايينية بدقة ومسؤولية.',
    countBadge: '9 مسؤولين',
    collabEyebrow: 'الدعم والمشاركة',
    collabTitle: 'المتعاونون',
    collabRoleLabel: 'متعاون',
    collabCountBadge: '5 متعاونين',
    avatarAltPrefix: 'صورة',
    filtersLabel: 'تصفية حسب القسم',
    poleLabels: {
      all: 'الكل',
      direction: 'الإدارة',
      media: 'الإعلام والتصوير',
      'edition-tech': 'التقنية والتحرير',
    },
    poleBadges: {
      direction: 'الإدارة',
      media: 'الإعلام',
      'edition-tech': 'التحرير',
    },
  },
  WO: {
    homeEyebrow: 'Mbooloo Espace Layène',
    homeTitle: 'Xam-xam yu dajale ngir liggéeyal Woote bi.',
    homeIntro:
      'Kooñ, nataal, mbind, informatik, firi ak toppatoo : kilifa yi ak jàppalekat yi ñoo yor barab bi bés bu nekk.',
    viewAllCta: 'Gis mbooloo mi lépp',
    railCtaEyebrow: 'Kilifa ak jàppalekat yi',
    railCtaTitle: 'Xam mbooloo mi lépp',
    railCtaSub: '9 kilifa · 5 jàppalekat',
    prevLabel: 'Nit ki jiitu',
    nextLabel: 'Nit ki ci topp',
    fullEyebrow: 'Kilifa yi',
    fullTitle: 'Kilifay Espace Layène.',
    fullIntro:
      'Pàcc bu nekk dafay jàppale ci aar, bind ak jottali cosaanu mbooloo Layène ci anam bu wóor.',
    countBadge: '9 kilifa',
    collabEyebrow: 'Jàppale ak booloo',
    collabTitle: 'Jàppalekat yi',
    collabRoleLabel: 'Jàppalekat',
    collabCountBadge: '5 jàppalekat',
    avatarAltPrefix: 'Nataalu',
    filtersLabel: 'Tànn pàcc bi',
    poleLabels: {
      all: 'Yépp',
      direction: 'Kooñ bi',
      media: 'Média & Nataal',
      'edition-tech': 'Tech & Mbind',
    },
    poleBadges: {
      direction: 'Kooñ',
      media: 'Média',
      'edition-tech': 'Mbind',
    },
  },
}
