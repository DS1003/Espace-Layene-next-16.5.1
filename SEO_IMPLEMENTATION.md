# Implémentation SEO — Espace Layène

Ce document recense les modifications techniques, base de données et d’administration déployées suite à l’audit initial (`SEO_AUDIT.md`), sans casser aucune route existante ni inventer de données historiques ou linguistiques.

## 1. Base de données (`007_seo_management.sql`)

- **`seo_settings`** (singleton `id = 1`) : nom du site, slogan, description par défaut, `site_url` (`https://`), `default_og_image` + `default_og_image_alt`, `twitter_handle` optionnel, `robots_index_enabled`, `google_site_verification`, `bing_site_verification`, `ga4_measurement_id` (`^G-[A-Z0-9]{6,12}$`).
- **`seo_page_overrides`** : personnalisation optionnelle par route (`path`, `seo_title`, `seo_description`, `focus_keyword`, `og_image`, `image_alt`, `canonical_url`, `robots_index`).
- **Extension optionnelle de `articles`** : colonnes nullables `seo_title`, `seo_description`, `seo_keyword`, `seo_og_image`, `seo_image_alt`, `seo_canonical_url`. La publication reste possible sans renseigner ces champs.
- Vérification ajoutée dans `scripts/migrate.mjs`.

## 2. Architecture technique `lib/seo/` (SOLID / DRY)

- **`lib/seo/types.ts`** : types partagés client/serveur, validateurs (`isValidAbsoluteHttpsUrl`, `isValidGa4MeasurementId`, `isValidTwitterHandle`, `isValidVerificationToken`, `isValidSeoImageUrl`), et diagnostic réel (`evaluateSeoItemIssues`, `buildDuplicateSets`) sans score arbitraire.
- **`lib/seo/catalog.ts`** : source unique de vérité des **38 routes publiques statiques/SSG**, avec titres calibrés (suppression du doublon de marque sur `/bibliotheque`, raccourcissement de `/bibliotheque/enseignements`, `/bibliotheque/sermon-du-mahdi`, `/bibliotheque/sermon-du-messie`, `/a-propos`, `/poesies/imam-sakhir-gaye`) et meta descriptions uniques calibrées (≤ 160 car.).
- **`lib/seo/settings-db.ts`** : accès Postgres paramétré sans `SELECT *`, mémoïsé par requête via React `cache()`, repli gracieux vers les valeurs par défaut si la base est indisponible.
- **`lib/seo/metadata.ts`** : générateur `buildPageMetadata()` centralisant `title`, `description`, `alternates.canonical` absolu, `openGraph` (`siteName`, `url`, `locale: 'fr_SN'`, `images` avec `alt`), `twitter` (`summary_large_image`), et `robots` (`max-image-preview: large`).
- **`lib/seo/structured-data.ts`** : générateurs JSON-LD (`Schema.org`) strictement fidèles au contenu visible :
  - `Organization` & `WebSite` (graphe global `@id` dans `app/layout.tsx`, sans fausses informations ni faux profils sociaux).
  - `WebPage` / `AboutPage` / `ContactPage` / `CollectionPage` selon la nature de la route.
  - `BreadcrumbList` sur toutes les pages intérieures.
  - `BlogPosting` sur `/actualite/[slug]`.
  - `Event` uniquement pour le **147ᵉ anniversaire de l’Appel (09–10 janvier 2027, Cambérène, Ngor et Yoff)** sur `/`, `/jy-serai` et `/actualite/appel`.
  - `Book` (`ItemList`) sur `/bibliotheque/livres` (titres, auteurs, descriptions et URLs PDF réels).
  - `Place` (`ItemList`) sur `/lieux-personnages/lieux-saints`.
  - `Person` sur `/le-mahdi/issa`, `/lieux-personnages/khalifs` et les pages poètes `/poesies/[poet]`.
- **`components/json-ld.tsx`** : balise native `<script type="application/ld+json">` avec échappement `<` → `\u003c` (prévention XSS conforme à la documentation Next.js 16.5.1).
- **`components/google-analytics.tsx`** : chargeur GA4 optionnel (`afterInteractive`), strictement inactif tant qu’aucun `G-XXXXXXXXXX` valide n’est saisi.

## 3. Routes techniques & publiques mises à jour

- **`app/layout.tsx`** : converti en `generateMetadata()` dynamique lisant `seo_settings`, tokens `verification` Google/Bing injectés uniquement si configurés, `Organization` + `WebSite` JSON-LD globaux, composant `GoogleAnalytics` optionnel.
- **`app/robots.ts`** : génération dynamique autorisant `/` et bloquant `/admin`, `/admin/`, `/api/` (ou tout le site si l’indexation globale est désactivée dans `/admin/seo`), avec déclaration `sitemap` et `host`.
- **`app/sitemap.ts`** : génération dynamique (`revalidate = 60` + `revalidatePath('/sitemap.xml')` sur les mutations d’articles/SEO) incluant :
  - les 38 routes publiques du catalogue (sauf celles passées en `noindex` dans `/admin/seo`), **sans `lastmod` artificiel** ;
  - tous les articles **publiés** de Neon Postgres (`listSitemapArticles()`), avec leur véritable `updated_at` / `published_at`.
  - Brouillons, articles supprimés et routes privées/admin exclus.
- **`app/not-found.tsx`** : ajout explicite de `robots: { index: false, follow: true }`.
- **Toutes les pages publiques** (`/`, `/a-propos`, `/zakat`, `/horaires-priere`, `/jy-serai`, `/contact`, `/actualite`, `/actualite/[slug]`, `/[...slug]`) : branchées sur `buildPageMetadata()` et `<JsonLd />`.
- **Articles multilingues honnêtes** : sur `/actualite/[slug]`, `openGraph.alternateLocale` (`ar_SN`, `wo_SN`) n’est émis que lorsque le titre **et** le contenu traduit existent réellement en base. Aucun faux `hreflang` pointant vers des URLs `/ar/` ou `/wo/` inexistantes n’a été ajouté.
- **`components/actualite-page.tsx`** : remplacement de l’`<img>` brut externe par `<Image unoptimized fill />` (0 warning ESLint sur ce fichier).

## 4. Administration SEO (`/admin/seo` + éditeur d’articles)

- **Navigation** : nouvelle entrée active **SEO & Référencement** (`/admin/seo`) dans `lib/admin/navigation.ts`, protégée par la permission `admin:settings`.
- **API sécurisées** (RBAC `admin:settings`, `readJsonBodyWithLimit`, `jsonNoStore`, `logAdminAudit`, revalidation immédiate) :
  - `GET / PUT /api/admin/seo` (`app/api/admin/seo/route.ts`)
  - `PUT / DELETE /api/admin/seo/pages` (`app/api/admin/seo/pages/route.ts`)
- **Interface `/admin/seo`** (`components/admin/seo-manager.tsx`) :
  - Onglet **SEO global & outils** (identité, URL canonique principale, OG par défaut, toggle d’indexation globale, tokens Google Search Console, Bing Webmaster Tools, GA4, liens directs vers `/sitemap.xml`, `/robots.txt`, Rich Results Test et PageSpeed Insights, aperçu Google).
  - Onglet **Pages éditoriales** (38 routes filtrables par section ou par alerte réelle, surcharge optionnelle titre/description/mot-clé/OG/ALT/canonical/noindex, aperçu Google, réinitialisation).
  - Onglet **Articles** (audit réel de doublons, longueurs, ALT, canonicals, avec accès direct vers `/admin/articles?edit=<id>`).
- **Éditeur d’articles** (`components/admin/articles-manager.tsx`, `app/api/admin/articles/**`) : ajout du bloc optionnel **« SEO & Aperçu Google »** et revalidation automatique de `/`, `/actualite`, `/actualite/[slug]` et `/sitemap.xml`.

## 5. Variables d’environnement documentées

- `.env.example` mis à jour avec `NEXT_PUBLIC_SITE_URL=https://espacelayene.org` (en complément des variables DB, Admin et Cloudinary).
