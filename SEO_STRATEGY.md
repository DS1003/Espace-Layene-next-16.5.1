# Stratégie SEO Éditoriale & Technique — Espace Layène (2026/2027)

> Objectif : bâtir progressivement une autorité documentaire durable autour de la communauté layène, sans suroptimisation ni promesse artificielle de classement Google.

## 1. Piliers sémantiques & maillage interne

Structurer les contenus et les liens internes autour de 4 cocons thématiques naturels :

1. **Communauté Layène** (`/`, `/a-propos`, `/horaires-priere`, `/zakat`, `/contact`)
   - Thématiques couvertes : communauté layène du Sénégal, Ahloulahi, histoire et valeurs de l’Appel, diaspora layène, repères pratiques quotidiens.
   - Maillage recommandé : chaque page outil (`horaires-priere`, `zakat`) renvoie vers les guides pratiques (`/bibliotheque/enseignements`) et les lieux saints (`/lieux-personnages/lieux-saints`).

2. **Figures religieuses et historiques** (`/le-mahdi/**`, `/lieux-personnages/**`)
   - Thématiques couvertes : Seydina Limamou Lahi (PSL), Seydina Issa Rohou Lahi (PSL), lignée des Khalifs généraux, compagnons historiques, histoire de la mission.
   - Évolution éditoriale à fort impact : créer à terme des **URLs dédiées et indexables** pour chaque Khalif général (`/lieux-personnages/khalifs/[slug]`) et chaque lieu saint (`/lieux-personnages/lieux-saints/[slug]`), aujourd’hui regroupés sur une page avec onglets interactifs. Les moteurs indexent bien mieux une page focalisée par entité historique.

3. **Ressources documentaires** (`/bibliotheque/**`, `/poesies/**`)
   - Thématiques couvertes : sermons, enseignements pratiques (ablutions, prière, wird), ouvrages de référence, poésies et khassaïdes / diwanes, archives documentaires.
   - Pour les PDF (`public/docs/`) : conserver des pages de présentation riches en HTML (titre, auteur, résumé, contexte, table des matières, lien de téléchargement descriptif). À terme, créer une fiche dédiée par ouvrage PDF majeur.

4. **Actualités & événements** (`/actualite`, `/actualite/{appel,gamou,niane,federation}`, `/actualite/[slug]`, `/jy-serai`)
   - Thématiques couvertes : préparatifs de l’Appel (148ᵉ édition les 09–10 janvier 2027), Gamou, Niane, activités de la Fédération, communiqués et activités communautaires.
   - Cadence éditoriale : publier des articles sourcés avec date réelle, auteur identifié, image dédiée + ALT, et lier chaque article aux dossiers de fond (`Le Mahdi`, `Bibliothèque`, `Lieux & Personnages`).

## 2. Feuille de route multilingue (FR / AR / WO) — Sans casser l’existant

Actuellement, la langue est gérée **côté client** (`LocaleProvider` + `localStorage`), ce qui signifie que Googlebot ne voit que le français (`<html lang="fr">`) et que **déclarer des balises `hreflang` aujourd’hui serait trompeur et contre-productif**.

Architecture cible recommandée (étape ultérieure dédiée) :
1. Introduire un segment de langue optionnel/explicite dans App Router : `app/[locale]/...` pour **`fr`**, **`ar`** (`dir="rtl"`) et **`wo`**.
2. Mettre en place des **redirections `301` permanentes** depuis les anciennes URLs racines (ex. `/a-propos` → `/fr/a-propos`) afin de préserver 100 % de l’historique et des backlinks.
3. N’émettre les balises `hreflang` réciproques (`alternates.languages`) et inclure une variante arabe/wolof dans `sitemap.xml` **uniquement pour les pages et articles réellement traduits** (titre + contenu complets validés).
4. Rendre côté serveur `<html lang="ar" dir="rtl">` pour les URLs `/ar/...` afin d’améliorer la compréhension RTL et les requêtes en langue arabe.

## 3. Priorités Core Web Vitals & Médias

1. **Image Open Graph dédiée et légère** : créer une image JPEG/WebP dédiée `public/images/og-espace-layene.jpg` (1200×630, ~120–180 Ko) à la place de `hero-mosquee-cotiere.png` (1,75 Mo) afin d’accélérer les aperçus sur WhatsApp, X, Facebook et LinkedIn.
2. **Compression des PNG de poètes (gain massif)** : convertir `mamadou-bara-samb-laye.png` (3,47 Mo), `cheikh-mbacke-laye.png` (2,28 Mo), `mamadou-l-ndir.png` (1,86 Mo) et `imam-sakhir-gaye.png` (1,30 Mo) en WebP/AVIF ou JPEG optimisé (< 250 Ko chacun) — tout en conservant une sauvegarde originale.
3. **Évaluation du `SiteLoader`** : mesurer l’impact exact sur le LCP mobile via PageSpeed Insights après mise en ligne. Si le LCP dépasse 2,5 s à cause du rideau d’introduction (1,55–2,2 s), envisager de :
   - réduire sa durée ou ne l’afficher qu’une fois par session (`sessionStorage`) ;
   - ou le rendre non bloquant pour l’affichage initial du héros sur mobile.
4. **Cadrage de `hero-mosquee-cotiere.png`** : remplacer la source brute de 1,75 Mo par une version optimisée pour accélérer le téléchargement initial.

## 4. Suivi & itération

- Suivre chaque mois dans **Google Search Console** : pages indexées vs exclues, erreurs de données structurées, requêtes émergentes (FR/AR), et taux de clic (CTR) sur les titres/descriptions.
- Alimenter les articles dans `/admin/articles` avec le bloc SEO optionnel (mot-clé principal, titre adapté, description claire, image + ALT).
- Corriger au fil de l’eau les alertes factuelles remontées dans `/admin/seo`.
