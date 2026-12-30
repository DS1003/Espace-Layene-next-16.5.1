export type AdminNavIconKey =
  | 'dashboard'
  | 'stats'
  | 'articles'
  | 'horaires'
  | 'bibliotheque'
  | 'poesies'
  | 'actualites'
  | 'lieux'
  | 'messages'
  | 'notifications'
  | 'users'
  | 'translations'
  | 'seo'
  | 'settings'
  | 'security'

export type AdminModuleStatus = 'active' | 'planned'

export type AdminNavItem = {
  id: string
  slug: string
  href: string
  label: string
  shortDescription: string
  sectionId: AdminNavSectionId
  sectionLabel: string
  icon: AdminNavIconKey
  status: AdminModuleStatus
  requiredPermission:
    | 'dashboard:view'
    | 'articles:manage'
    | 'messages:manage'
    | 'content:manage'
    | 'admin:settings'
  publicHref?: string
}

export type AdminNavSectionId = 'principal' | 'contents' | 'communication' | 'administration'

export type AdminNavSection = {
  id: AdminNavSectionId
  label: string
  items: AdminNavItem[]
}

export const ADMIN_NAV_SECTIONS: AdminNavSection[] = [
  {
    id: 'principal',
    label: 'PRINCIPAL',
    items: [
      {
        id: 'dashboard',
        slug: '',
        href: '/admin',
        label: 'Tableau de bord',
        shortDescription: 'Vue d’ensemble, indicateurs réels et activité récente de la plateforme.',
        sectionId: 'principal',
        sectionLabel: 'Principal',
        icon: 'dashboard',
        status: 'active',
        requiredPermission: 'dashboard:view',
      },
      {
        id: 'statistiques',
        slug: 'statistiques',
        href: '/admin/statistiques',
        label: 'Statistiques',
        shortDescription: 'Analyse d’audience, lectures et indicateurs d’usage de la plateforme.',
        sectionId: 'principal',
        sectionLabel: 'Principal',
        icon: 'stats',
        status: 'planned',
        requiredPermission: 'dashboard:view',
      },
    ],
  },
  {
    id: 'contents',
    label: 'GESTION DES CONTENUS',
    items: [
      {
        id: 'articles',
        slug: 'articles',
        href: '/admin/articles',
        label: 'Articles',
        shortDescription: 'Création, édition multilingue (FR/AR/WO), identifiants, slugs et publication.',
        sectionId: 'contents',
        sectionLabel: 'Gestion des contenus',
        icon: 'articles',
        status: 'active',
        requiredPermission: 'articles:manage',
        publicHref: '/actualite',
      },
      {
        id: 'horaires-priere',
        slug: 'horaires-priere',
        href: '/admin/horaires-priere',
        label: 'Horaires de prière',
        shortDescription: 'Mise à jour en direct des 5 horaires officiels de la Grande Mosquée Layène (Yoff).',
        sectionId: 'contents',
        sectionLabel: 'Gestion des contenus',
        icon: 'horaires',
        status: 'active',
        requiredPermission: 'content:manage',
        publicHref: '/horaires-priere',
      },
      {
        id: 'equipe',
        slug: 'equipe',
        href: '/admin/equipe',
        label: 'Équipe',
        shortDescription: 'Ajout, édition, tri et photos Cloudinary des responsables et collaborateurs.',
        sectionId: 'contents',
        sectionLabel: 'Gestion des contenus',
        icon: 'users',
        status: 'active',
        requiredPermission: 'content:manage',
        publicHref: '/a-propos#equipe',
      },
      {
        id: 'bibliotheque',
        slug: 'bibliotheque',
        href: '/admin/bibliotheque',
        label: 'Bibliothèque',
        shortDescription: 'Sermons du Mahdi et du Messie (PSE), enseignements et livres PDF.',
        sectionId: 'contents',
        sectionLabel: 'Gestion des contenus',
        icon: 'bibliotheque',
        status: 'planned',
        requiredPermission: 'content:manage',
        publicHref: '/bibliotheque',
      },
      {
        id: 'poesies',
        slug: 'poesies',
        href: '/admin/poesies',
        label: 'Poésies',
        shortDescription: 'Diwanes des poètes layènes, textes de poèmes et enregistrements audio.',
        sectionId: 'contents',
        sectionLabel: 'Gestion des contenus',
        icon: 'poesies',
        status: 'planned',
        requiredPermission: 'content:manage',
        publicHref: '/poesies',
      },
      {
        id: 'actualites',
        slug: 'actualites',
        href: '/admin/actualites',
        label: 'Actualités et événements',
        shortDescription: 'Agenda communautaire, commémorations de l’Appel et communiqués programmés.',
        sectionId: 'contents',
        sectionLabel: 'Gestion des contenus',
        icon: 'actualites',
        status: 'planned',
        requiredPermission: 'content:manage',
        publicHref: '/actualite',
      },
      {
        id: 'lieux-personnages',
        slug: 'lieux-personnages',
        href: '/admin/lieux-personnages',
        label: 'Lieux et personnages',
        shortDescription: 'Lieux saints, lignée des Khalifs généraux et biographies des compagnons.',
        sectionId: 'contents',
        sectionLabel: 'Gestion des contenus',
        icon: 'lieux',
        status: 'planned',
        requiredPermission: 'content:manage',
        publicHref: '/lieux-personnages',
      },
    ],
  },
  {
    id: 'communication',
    label: 'COMMUNICATION',
    items: [
      {
        id: 'messages',
        slug: 'messages',
        href: '/admin/messages',
        label: 'Messages de contact',
        shortDescription: 'Réception, suivi des statuts, réponses directes et notes d’équipe.',
        sectionId: 'communication',
        sectionLabel: 'Communication',
        icon: 'messages',
        status: 'active',
        requiredPermission: 'messages:manage',
        publicHref: '/contact',
      },
      {
        id: 'notifications',
        slug: 'notifications',
        href: '/admin/notifications',
        label: 'Notifications',
        shortDescription: 'Centre d’alertes administratives et suivi des canaux de notification.',
        sectionId: 'communication',
        sectionLabel: 'Communication',
        icon: 'notifications',
        status: 'planned',
        requiredPermission: 'messages:manage',
      },
    ],
  },
  {
    id: 'administration',
    label: 'ADMINISTRATION',
    items: [
      {
        id: 'utilisateurs',
        slug: 'utilisateurs',
        href: '/admin/utilisateurs',
        label: 'Utilisateurs et rôles',
        shortDescription: 'Gestion des comptes administrateurs, rédacteurs et permissions d’accès.',
        sectionId: 'administration',
        sectionLabel: 'Administration',
        icon: 'users',
        status: 'planned',
        requiredPermission: 'admin:settings',
      },
      {
        id: 'traductions',
        slug: 'traductions',
        href: '/admin/traductions',
        label: 'Gestion des traductions',
        shortDescription: 'Harmonisation et suivi éditorial des contenus en français, arabe et wolof.',
        sectionId: 'administration',
        sectionLabel: 'Administration',
        icon: 'translations',
        status: 'planned',
        requiredPermission: 'admin:settings',
      },
      {
        id: 'seo',
        slug: 'seo',
        href: '/admin/seo',
        label: 'SEO & Référencement',
        shortDescription: 'Métadonnées globales, overrides par page, vérifications Google/Bing et diagnostics.',
        sectionId: 'administration',
        sectionLabel: 'Administration',
        icon: 'seo',
        status: 'active',
        requiredPermission: 'admin:settings',
        publicHref: '/sitemap.xml',
      },
      {
        id: 'parametres',
        slug: 'parametres',
        href: '/admin/parametres',
        label: 'Paramètres du site',
        shortDescription: 'Configuration générale, coordonnées officielles, SEO et maintenance.',
        sectionId: 'administration',
        sectionLabel: 'Administration',
        icon: 'settings',
        status: 'planned',
        requiredPermission: 'admin:settings',
      },
      {
        id: 'securite',
        slug: 'securite',
        href: '/admin/securite',
        label: 'Sécurité et journal d’activité',
        shortDescription: 'Sessions actives, contrôle d’accès et historique d’audit administratif.',
        sectionId: 'administration',
        sectionLabel: 'Administration',
        icon: 'security',
        status: 'planned',
        requiredPermission: 'admin:settings',
      },
    ],
  },
]

export const ALL_ADMIN_NAV_ITEMS: AdminNavItem[] = ADMIN_NAV_SECTIONS.flatMap((s) => s.items)

export function getAdminNavByPath(pathname: string): AdminNavItem {
  const clean = pathname.replace(/\/+$/, '') || '/admin'
  const exact = ALL_ADMIN_NAV_ITEMS.find((item) => item.href === clean)
  if (exact) return exact
  const prefix = ALL_ADMIN_NAV_ITEMS.find(
    (item) => item.href !== '/admin' && clean.startsWith(`${item.href}/`),
  )
  return prefix ?? ALL_ADMIN_NAV_ITEMS[0]
}

export function getPlannedAdminModule(slug: string): AdminNavItem | undefined {
  return ALL_ADMIN_NAV_ITEMS.find((item) => item.slug === slug && item.status === 'planned')
}
