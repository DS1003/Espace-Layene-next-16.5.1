# Audit SEO Initial — Espace Layène

Date de l’audit initial : **30 décembre 2026**  
Environnement mesuré : build de production Next.js **16.5.1 (Turbopack)**, React **19**, Tailwind CSS **v4**, TypeScript **5.7.3**, base **Neon Lakebase Postgres (`pg`)**.

## 1. Architecture & Technologies

| Élément | Constat initial |
| --- | --- |
| Framework | Next.js **16.5.1** App Router (Turbopack), React 19 |
| Rendu | SSR/SSG/ISR sur `/` (`revalidate = 60`), `/a-propos` (`revalidate = 60`), `/[...slug]` (SSG 27 routes), `/actualite` & `/actualite/[slug]` (`force-dynamic`) |
| Base de données | Neon Lakebase Postgres (`articles`, `contact_messages`, `prayer_schedule`, `team_members`, tables sécurité/audit) |
| Polices | WOFF2 auto-hébergées dans `public/fonts/` (`Amiri`, `Montserrat`, `Noto Sans Arabic`, `Poppins`) avec `font-display: swap` |
| Images | `next/image` avec `formats: ['image/avif', 'image/webp']` dans `next.config.mjs` |
| En-têtes sécurité | CSP, HSTS (prod), `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `poweredByHeader: false`, `X-Robots-Tag: noindex, nofollow, noarchive` sur `/admin/*` et `/api/admin/*` |
| Langues | Français (`FR`), Arabe (`AR`, RTL), Wolof (`WO`) via `LocaleProvider` **côté client** (`localStorage`) |

## 2. Inventaire des routes publiques auditées (38 routes statiques/SSG)

Avant optimisation, l’audit SSR automatisé sur `sitemap.xml` a vérifié les **38 routes publiques** suivantes :

- **Pages principales (6)** : `/`, `/a-propos`, `/zakat`, `/horaires-priere`, `/jy-serai`, `/contact`
- **Actualité & sous-rubriques (5)** : `/actualite`, `/actualite/appel`, `/actualite/gamou`, `/actualite/niane`, `/actualite/federation`
- **Dossier doctrinal Le Mahdi (8)** : `/le-mahdi` + 7 sous-pages (`dans-le-coran`, `dans-la-sunna`, `selon-les-savants`, `les-signes`, `apparition`, `miracles`, `issa`)
- **Bibliothèque (5)** : `/bibliotheque`, `/bibliotheque/sermon-du-mahdi`, `/bibliotheque/sermon-du-messie`, `/bibliotheque/enseignements`, `/bibliotheque/livres`
- **Poésies & diwanes (10)** : `/poesies`, `/poesies/diwanes-poetes` + 8 pages de poètes
- **Lieux & Personnages (4)** : `/lieux-personnages`, `/lieux-personnages/lieux-saints`, `/lieux-personnages/khalifs`, `/lieux-personnages/compagnons`
- **Pages dynamiques DB** : `/actualite/[slug]` (articles publiés dans `articles`)

## 3. Résultats chiffrés avant intervention

| Contrôle SEO | Résultat initial | Gravité |
| --- | --- | --- |
| Balises `<link rel="canonical">` | **0 / 38** pages (absent partout) | Critique |
| Données structurées JSON-LD (`Schema.org`) | **0 / 38** pages | Élevée |
| Articles publiés dans `sitemap.xml` | **Absents** (sitemap purement statique) | Critique |
| `lastmod` dans `sitemap.xml` | **Date artificielle codée en dur** (`2026-12-28T00:00:00.000Z`) sur les 38 URLs | Élevée |
| `NEXT_PUBLIC_SITE_URL` en `.env` | **Non défini** (repli silencieux sur `https://espacelayene.org`) | Élevée |
| Métadonnées `openGraph` / `twitter` | Incomplètes sur `/horaires-priere` et `/zakat` (pas d’`og:url` ni `og:site_name` global) | Moyenne |
| Titres trop longs (> 65 car.) ou redondants | `/bibliotheque` (« Espace Layène — Espace Layène »), `/bibliotheque/enseignements` (85 car.), `/bibliotheque/sermon-du-messie` (71 car.), `/bibliotheque/sermon-du-mahdi` (68 car.), `/poesies/imam-sakhir-gaye` (67 car.), `/a-propos` (66 car.) | Moyenne |
| Titre trop court | `/actualite` (`Actualité — Espace Layène`, 25 car.) | Faible |
| Meta descriptions trop longues (> 165 car.) | `/bibliotheque/enseignements` (238 car.), `/a-propos` (212 car.), `/poesies` (203 car.), `/bibliotheque/livres` (193 car.), `/bibliotheque/sermon-du-mahdi` (188 car.), `/bibliotheque` (177 car.), `/bibliotheque/sermon-du-messie` (169 car.) | Moyenne |
| Versions multilingues SSR (`hreflang`) | **0 / 38** : le changement `FR / AR / WO` est purement client-side (`localStorage`) ; aucun chemin serveur `/fr/`, `/ar/` ou `/wo/` n’existe | Structurelle |
| Balise `<h1>` | **38 / 38** pages ont exactement **1 `<h1>`** | Conforme |
| Attributs `alt` manquants sur `<img>` | **0 image** sans attribut `alt` ; les `alt=""` restants correspondent aux fonds décoratifs, logos doublés d’un texte visible et miniatures de boutons déjà labellisés | Conforme |
| Liens internes cassés (hors `/admin`, `/api`, `/docs`) | **0 lien cassé** sur 38 destinations vérifiées | Conforme |
| Pages `noindex` présentes dans le sitemap | **0** | Conforme |
| Gestion SEO dans l’admin | **Absente** (aucune table ni écran dédié, aucun champ SEO par article) | Élevée |
| Page `404` (`app/not-found.tsx`) | Pas de directive explicite `robots: noindex` | Faible |

## 4. Images volumineuses, PDF & Core Web Vitals

### Fichiers médias lourds repérés dans `public/`
- `public/images/poetes/mamadou-bara-samb-laye.png` : **3,47 Mo**
- `public/images/poetes/cheikh-mbacke-laye.png` : **2,28 Mo**
- `public/images/poetes/mamadou-l-ndir.png` : **1,86 Mo**
- `public/images/hero-mosquee-cotiere.png` : **1,75 Mo** *(aussi utilisée comme `og:image` par défaut — les robots sociaux chargent le fichier brut sans passe AVIF/WebP de `next/image`)*
- `public/images/avatar-accueil-layene.png` : **1,71 Mo**
- `public/images/affiche-appel-2026.png` : **1,35 Mo**
- `public/images/poetes/imam-sakhir-gaye.png` : **1,30 Mo**
- `public/images/logo-espace-layene.png` : **798,6 Ko**

### Documents PDF publics (`public/docs/`)
- `sermons-seydina-limamou-ar.pdf` (1,87 Mo) — lié depuis `/bibliotheque/sermon-du-mahdi` et `/bibliotheque/livres`
- `diwane-baay-libasse-niang.pdf` (0,83 Mo) — lié depuis `/bibliotheque/livres`
- `joie-des-amis-reveil-des-egares.pdf` (0,73 Mo) — lié depuis `/bibliotheque/livres`

### Points de vigilance Core Web Vitals
- **LCP** : le composant `SiteLoader` (`components/site-loader.tsx`) masque le viewport pendant **1,55 à 2,2 secondes** (`overflow: hidden` + `clipPath`) lors du premier chargement. Cette animation identitaire peut retarder le LCP mesuré par PageSpeed Insights / Lighthouse. Elle a été **préservée** pour ne pas altérer le design sans validation.
- **INP / JS** : présence d’animations `framer-motion`, `gsap` et `lenis` sur les pages riches ; les animations respectent `prefers-reduced-motion`.
- **CLS** : la majorité des images utilisent `fill` ou `width/height` explicites, et les polices locales utilisent `font-display: swap`.
- **Image externe article** : `components/actualite-page.tsx` utilisait un `<img>` brut (warning ESLint) pour les couvertures HTTPS externes.
