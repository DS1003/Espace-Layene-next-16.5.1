# Checklist de Validation SEO — Espace Layène

## A. Contrôles techniques automatisés (à vérifier à chaque mise en production)

- [ ] `corepack pnpm run db:migrate` exécuté (`seo_settings`, `seo_page_overrides`, colonnes SEO sur `articles` présentes).
- [ ] `corepack pnpm run typecheck` : 0 erreur.
- [ ] `corepack pnpm run lint` : 0 erreur.
- [ ] `corepack pnpm run build` : compilation réussie sans erreur.
- [ ] `GET /robots.txt` renvoie `200`, autorise `/`, bloque `/admin`, `/admin/`, `/api/` et déclare `Sitemap: https://<domaine>/sitemap.xml`.
- [ ] `GET /sitemap.xml` renvoie `200`, contient les pages publiques indexables + les articles publiés, aucun brouillon, aucune URL `/admin` ou `/api`, et aucun `lastmod` factice sur les routes statiques.
- [ ] Chaque page publique renvoie un statut `200`, exactement **1 `<h1>`**, un `<title>` unique, une `<meta name="description">`, un `<link rel="canonical">` absolu `https://`, et les balises Open Graph / Twitter Card.
- [ ] Les pages `/admin/*` et `/api/admin/*` renvoient `X-Robots-Tag: noindex, nofollow, noarchive` et bloquent tout accès non authentifié (`401`).
- [ ] Les balises `<script type="application/ld+json">` sont du JSON valide sur les pages publiques.
- [ ] Les liens internes fonctionnent sans erreur `404`.
- [ ] La page `404` expose `<meta name="robots" content="noindex, follow">`.

## B. Configuration manuelle requise en production

- [ ] **Domaine officiel** : définir `NEXT_PUBLIC_SITE_URL=https://votre-domaine-officiel` dans Vercel (et vérifier l’URL principale dans `/admin/seo`), sans slash final.
- [ ] **Google Search Console** :
  1. Créer la propriété domaine ou préfixe URL.
  2. Copier le jeton de la balise meta `google-site-verification` (uniquement la valeur `content`).
  3. Le coller dans `/admin/seo` → *Vérifications & Analytics* → *Enregistrer*.
  4. Vérifier la propriété, puis soumettre `https://<domaine>/sitemap.xml`.
- [ ] **Bing Webmaster Tools** :
  1. Importer la propriété depuis Google Search Console ou récupérer la valeur `msvalidate.01`.
  2. Renseigner le jeton dans `/admin/seo` → *Bing Webmaster Tools* → *Enregistrer*.
- [ ] **Google Analytics 4 (optionnel)** :
  1. Renseigner l’ID `G-XXXXXXXXXX` dans `/admin/seo`.
  2. **Important** : la CSP actuelle (`next.config.mjs`) bloque les scripts tiers par sécurité. Si vous activez GA4, ajoutez `https://www.googletagmanager.com` à `script-src` et `https://www.google-analytics.com https://region1.google-analytics.com` à `connect-src`, puis validez la conformité vie privée / consentement cookies si applicable.
- [ ] **Google Rich Results Test** : tester `/`, `/actualite/<un-article>`, `/jy-serai`, `/bibliotheque/livres`, `/lieux-personnages/lieux-saints`, `/lieux-personnages/khalifs`.
- [ ] **PageSpeed Insights (mobile & desktop)** : relever LCP, INP et CLS sur `/`, `/bibliotheque/enseignements` et `/actualite`.

## C. Contrôles éditoriaux continus

- [ ] Chaque nouvel article publié possède un titre unique, un chapeau clair (70–160 car.), un texte ALT descriptif et une catégorie adaptée (`appel`, `gamou`, `niane`, `federation`, etc.).
- [ ] Vérifier l’onglet `/admin/seo` → *Pages éditoriales* et *Articles* après chaque ajout majeur pour détecter tout doublon de titre/description, ALT manquant ou URL invalide.
- [ ] Mettre à jour ou désactiver les données structurées `Event` de l’Appel 2027 une fois l’édition passée (préparer l’édition suivante avec des dates réelles vérifiées).
