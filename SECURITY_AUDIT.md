# AUDIT DE SÉCURITÉ GLOBAL — ESPACE LAYÈNE

> **Date de l’audit** : 29 décembre 2026  
> **Périmètre** : Application complète Espace Layène (site public, API REST, back-office `/admin`, base Neon Lakebase Postgres, actifs documentaires `/docs`, dépendances et configuration Next.js 16.5.1)  
> **Statut post-durcissement** : **0 vulnérabilité CRITICAL / HIGH non résolue** · **71/71 tests de sécurité validés** · **0 CVE npm (`pnpm audit`)** · **TypeScript & ESLint 0 erreur** · **Build de production validé**

---

## 1. Résumé exécutif

Un audit de sécurité technique approfondi a été mené sur l’ensemble de la plateforme **Espace Layène** préalablement à sa mise en production. L’audit a couvert les 10 domaines de sécurité critiques : authentification et sessions, protection du panneau administrateur, API backend, base de données PostgreSQL, gestion des fichiers et documents PDF, sécurité frontend/navigateur (CSP & en-têtes HTTP), gestion des secrets, infrastructure, dépendances npm et protection du formulaire de contact.

L’audit initial a mis en évidence **4 vulnérabilités HIGH**, **7 faiblesses MEDIUM**, **3 points LOW** et **2 observations INFO** (0 CRITICAL). Les points les plus sensibles concernaient :
- l’absence de limitation anti-brute-force sur la connexion administrateur et l’absence de révocation serveur des sessions après déconnexion ;
- le contournement possible du rate-limiting du formulaire de contact (mémoire volatile et exemption lorsque `x-forwarded-for` est absent) ;
- l’absence de vérification explicite d’origine (CSRF) et de contrôle centralisé des permissions RBAC sur les endpoints `/api/admin/*` ;
- des validations insuffisantes sur certains paramètres (identifiants numériques partiels, URL d’images de couverture exposées à la traversée de chemin ou au SSRF, upload SVG potentiel côté affiche `/jy-serai`, échappement `ILIKE` et bornes de taille JSON) ;
- l’absence d’en-têtes `Cache-Control: no-store` et `X-Robots-Tag: noindex` dédiés sur `/admin*` et `/api/admin/*`, ainsi qu’une vulnérabilité Moderate sur la dépendance transitive `semver@6.3.1`.

**L’ensemble des 4 vulnérabilités HIGH, 7 faiblesses MEDIUM et 3 points LOW ont été corrigés**, migrés en base (`003_security_hardening.sql`) et validés par une suite automatisée de **71 contrôles de sécurité** exécutés sur le build de production local (`next start`), ainsi que par `tsc --noEmit`, `eslint .`, `pnpm audit` et `next build`.

---

## 2. Architecture et technologies réellement auditées

| Couche | Technologie réelle vérifiée | Détails & fichiers clés |
|---|---|---|
| Framework web | **Next.js `16.5.1`** (App Router, Turbopack) + **React `19`** | `package.json`, `next.config.mjs`, `proxy.ts` |
| Langage & typage | **TypeScript `5.7.3`** (`strict: true`) | `tsconfig.json` |
| Base de données | **Neon Lakebase Postgres** via **`pg@8.23.1`** + `@vercel/functions` | `lib/db.ts`, `db/migrations/001..003`, `scripts/migrate.mjs` |
| Authentification admin | Session signée HMAC-SHA256 + persistance/révocation DB (`admin_sessions`) + cookie `HttpOnly; SameSite=Strict` | `lib/admin-auth.ts`, `lib/admin/session.ts`, `lib/admin/api-guard.ts`, `app/api/admin/auth/route.ts` |
| Autorisations (RBAC) | Matrice de permissions serveur (`super_admin`, `editor`, `moderator`) | `lib/admin/permissions.ts`, `lib/admin/api-guard.ts`, `app/admin/**` |
| API publiques | `GET /api/articles`, `GET /api/articles/[slug]`, `POST /api/contact` | `app/api/articles/**`, `app/api/contact/route.ts` |
| API administratives | `GET/POST/DELETE /api/admin/auth`, `GET/POST /api/admin/articles`, `GET/PATCH/DELETE /api/admin/articles/[id]`, `GET /api/admin/messages`, `PATCH/DELETE /api/admin/messages/[id]` | `app/api/admin/**` |
| Server Actions | **Aucune** (`"use server"` absent du projet) | Toutes les mutations passent par les Route Handlers `/api/*` |
| Bibliothèque & PDF | Fichiers statiques vérifiés sous `public/docs/*.pdf` rendus par `pdfjs-dist@6.5.438` (sans exécution HTML) | `components/pdf-reader.tsx`, `public/docs/` |
| Traitement d’image client | Canvas 100 % local navigateur sur `/jy-serai` (aucun upload serveur) | `components/poster-generator.tsx` |
| Services externes | Neon Postgres (TLS `verify-full`), Vercel Analytics (`@vercel/analytics`), flux audio distants (`https://music.wixstatic.com`) | `app/layout.tsx`, `next.config.mjs` |

> **Note d’inventaire** : Aucune API d’upload serveur de fichiers, aucun moteur NoSQL et aucune Server Action ne sont présents dans le projet.

---

## 3. Vulnérabilités identifiées, gravité et fichiers concernés

| ID | Gravité | Titre | Fichiers concernés | Statut |
|---|---|---|---|---|
| **HIGH-01** | **HIGH** | Absence d’anti-brute-force sur la connexion admin, sessions stateless non révocables côté serveur, comparaison de longueur sur mot de passe et fallback secret implicite | `lib/admin-auth.ts`, `app/api/admin/auth/route.ts` | **Corrigé & vérifié** |
| **HIGH-02** | **HIGH** | Absence de vérification CSRF (`Origin`/`Referer`), d’application centralisée des permissions RBAC et de limite de taille JSON sur `/api/admin/*` | `app/api/admin/articles/**`, `app/api/admin/messages/**`, `app/api/admin/auth/route.ts` | **Corrigé & vérifié** |
| **HIGH-03** | **HIGH** | Contournement trivial du rate-limiting de `POST /api/contact` (exemption `ip === 'unknown'`, stockage mémoire non persistant, absence de borne JSON et de contrôle CRLF) | `app/api/contact/route.ts`, `lib/contact-messages.ts` | **Corrigé & vérifié** |
| **HIGH-04** | **HIGH** | Validation insuffisante des entrées : `coverImage` exposé au path traversal (`..`), `.svg` et URL privées (SSRF), contenus sans borne max, parsing permissif d’ID (`parseInt('12abc')`), jokers `ILIKE` non échappés | `lib/articles-types.ts`, `lib/articles.ts`, `app/api/admin/articles/[id]/route.ts`, `app/api/admin/messages/[id]/route.ts`, `app/api/articles/[slug]/route.ts` | **Corrigé & vérifié** |
| **MED-01** | **MEDIUM** | Absence d’en-têtes `Cache-Control: no-store, private` et `X-Robots-Tag: noindex` sur `/admin*` et `/api/admin/*` ; `/admin` et `/api/` non exclus de `robots.txt` | `next.config.mjs`, `app/robots.ts` | **Corrigé & vérifié** |
| **MED-02** | **MEDIUM** | Exposition directe de liens vers `/admin` sur la page publique `/actualite` et absence de proxy bordure Next.js 16 | `components/actualite-page.tsx`, `proxy.ts` | **Corrigé & vérifié** |
| **MED-03** | **MEDIUM** | Upload photo client `/jy-serai` acceptant `image/svg+xml`, sans limite de taille ni vérification des magic bytes binaires | `components/poster-generator.tsx` | **Corrigé & vérifié** |
| **MED-04** | **MEDIUM** | En-têtes navigateur incomplets (`COOP`, `X-DNS-Prefetch-Control`, `X-Permitted-Cross-Domain-Policies`), `productionBrowserSourceMaps` non explicite, HSTS actif hors prod | `next.config.mjs` | **Corrigé & vérifié** |
| **MED-05** | **MEDIUM** | Dépendance transitive vulnérable `semver@6.3.1` (ReDoS `GHSA-rfgr-cjwv-66j6`, Moderate) | `pnpm-workspace.yaml`, `pnpm-lock.yaml` | **Corrigé & vérifié** |
| **MED-06** | **MEDIUM** | Absence de configuration ESLint et 18 erreurs React Hooks / Next.js non détectées | `package.json`, `eslint.config.mjs`, 11 composants UI | **Corrigé & vérifié** |
| **MED-07** | **MEDIUM** | Divulgation de l’état `configured` sur `GET /api/admin/auth` et du nom de variable serveur `ADMIN_PASSWORD` en erreur `503` | `app/api/admin/auth/route.ts` | **Corrigé & vérifié** |
| **LOW-01** | **LOW** | `scripts/migrate.mjs` ne normalisait pas `sslmode=require` vers `sslmode=verify-full` | `scripts/migrate.mjs` | **Corrigé & vérifié** |
| **LOW-02** | **LOW** | `PdfReaderModal` ne restreignait pas `doc.src` au répertoire interne `/docs/*.pdf` | `components/pdf-reader.tsx`, `next.config.mjs` | **Corrigé & vérifié** |
| **LOW-03** | **LOW** | Absence de sanitisation défensive des caractères `\r\n` dans les liens `mailto:` / `tel:` du panneau Messages | `components/admin/messages-manager.tsx` | **Corrigé & vérifié** |
| **INFO-01** | **INFO** | Compte administrateur unique protégé par mot de passe partagé (sans MFA/2FA multi-comptes) | `lib/admin-auth.ts`, `lib/admin/permissions.ts` | **Documenté (phase suivante)** |
| **INFO-02** | **INFO** | Dépendance CSS `tw-animate-css@1.4.0` marquée dépréciée par npm | `package.json` | **Documenté** |

---

## 4. Détail des corrections effectuées

### 4.1 Authentification, sessions révocables et anti-brute-force (`HIGH-01`, `MED-07`)
- **Migration SQL** (`db/migrations/003_security_hardening.sql`) appliquée sur Neon : création des tables `admin_sessions`, `security_rate_limits` et `admin_audit_logs`.
- **Comparaison à temps constant sans fuite de longueur** (`lib/admin-auth.ts`) : comparaison par `crypto.timingSafeEqual` sur digests SHA-256 à taille fixe.
- **Politique de secrets stricte en production** : exige `ADMIN_PASSWORD` (>= 12 caractères en prod) et `ADMIN_SESSION_SECRET` (>= 32 caractères en prod), sans secret de secours implicite.
- **Sessions révocables côté serveur & durée réduite** : TTL ramené de 7 jours à **12 heures**, cookie durci en `HttpOnly; SameSite=Strict; Secure (prod)`, persistance du hash SHA-256 du token dans `admin_sessions`, révocation immédiate lors du `DELETE /api/admin/auth` et rotation à la connexion (protection session fixation).
- **Rate-limiting persistant anti-brute-force** (`app/api/admin/auth/route.ts`, `lib/security.ts`) : maximum **5 tentatives échouées par IP hachée sur 15 minutes**, puis blocage `429 Too Many Requests` + en-tête `Retry-After` (y compris face à un mot de passe correct pendant le verrouillage).
- **Journal d’audit administratif** (`admin_audit_logs`) : enregistrement automatique des événements `auth.login_success`, `auth.login_failed`, `auth.login_rate_limited`, `auth.logout`, `article.create/update/delete` et `message.update/delete` avec empreinte IP hachée HMAC (aucune IP brute stockée).
- Suppression de la divulgation de `configured` et du nom de variable `ADMIN_PASSWORD` dans les réponses HTTP.

### 4.2 Protection du panel administrateur & défense en profondeur (`HIGH-02`, `MED-01`, `MED-02`)
- **Garde centralisé** (`lib/admin/api-guard.ts` — `requireAdminApiAccess`) appliqué à **toutes** les routes `/api/admin/articles*` et `/api/admin/messages*` : vérifie (1) `Origin`/`Referer` same-origin sur les méthodes mutantes (`403`), (2) session authentifiée non révoquée en base (`401`), (3) permission granulaire RBAC (`articles:manage`, `messages:manage` → `403`), et impose `Cache-Control: no-store, private`.
- **Proxy bordure Next.js 16** (`proxy.ts`) : première barrière sur `/admin/:path*` et `/api/admin/:path*` imposant `Cache-Control: no-store`, `Pragma: no-cache`, `X-Robots-Tag: noindex, nofollow, noarchive` et rejetant immédiatement en `401` les appels API privés sans cookie de format valide.
- **Réduction de surface** : retrait des liens publics pointant vers `/admin` depuis `components/actualite-page.tsx` et exclusion explicite de `/admin`, `/admin/` et `/api/` dans `app/robots.ts`.

### 4.3 API, validations strictes, base de données & formulaire de contact (`HIGH-03`, `HIGH-04`, `LOW-01`, `LOW-03`)
- **Rate-limiting persistant de `POST /api/contact`** (`app/api/contact/route.ts`, `lib/security.ts`) : extraction sécurisée de l’IP (`x-vercel-forwarded-for` → `x-real-ip` → `x-forwarded-for` → `'direct-client'`, jamais exemptée), stockage atomique dans `security_rate_limits` (max **5 envois / 10 min**), protection CSRF Same-Origin, limite de taille **16 Ko** (`413`) et `Content-Type: application/json` (`415`).
- **Protection contre les injections CRLF/en-têtes** (`lib/contact-messages.ts`, `components/admin/messages-manager.tsx`) : rejet de `\r`, `\n`, `\0` sur nom, e-mail, téléphone et objet ; validation stricte e-mail & téléphone ; sanitisation des liens `mailto:` et `tel:`.
- **Validation stricte des articles et paramètres** (`lib/articles-types.ts`, `lib/articles.ts`, `lib/security.ts`) :
  - IDs validés par regex stricte `/^[1-9]\d{0,14}$/` (rejet de `12abc`, `-1`, `0`) et slugs par `/^[a-z0-9](?:[a-z0-9-]{0,118}[a-z0-9])?$/`.
  - Bornes de taille JSON (`256 Ko` sur articles, `16 Ko` sur messages/contact, `4 Ko` sur auth) et longueur max des champs texte (`content* <= 60 000`, `title* <= 180`, `excerpt* <= 500`, `adminNote <= 2 000`).
  - Durcissement de `isValidCoverUrl()` : autorise uniquement les fichiers bitmap `/images/...(.png|.jpg|.jpeg|.webp|.avif)` sans `..`/`//`/`\\` ni `.svg`, ou les URL `https://` publiques sans credentials et hors plages locales/privées/metadata (`127.0.0.0/8`, `10.0.0.0/8`, `172.16.0.0/12`, `192.168.0.0/16`, `169.254.0.0/16`, `localhost`, `::1`).
  - Échappement systématique des jokers `ILIKE` (`\`, `%`, `_`) avec `ESCAPE '\'` sur les recherches admin.
  - Normalisation TLS `sslmode=verify-full` alignée entre `lib/db.ts` et `scripts/migrate.mjs`.

### 4.4 Fichiers, navigateur, CSP, dépendances et qualité (`MED-03` à `MED-06`, `LOW-02`)
- **Durcissement `/jy-serai`** (`components/poster-generator.tsx`) : liste blanche stricte MIME/extensions bitmap (rejet explicite `image/svg+xml`), plafond **15 Mo** et validation des **magic bytes** binaires (JPEG/PNG/WebP/ISO-BMFF) avant création d’`ObjectURL`.
- **Durcissement lecteur PDF** (`components/pdf-reader.tsx`, `next.config.mjs`) : verrouillage strict sur `/docs/*.pdf` sans `..`/`\\` + en-têtes `Content-Disposition: inline` et `X-Content-Type-Options: nosniff`.
- **En-têtes HTTP & config production** (`next.config.mjs`) : `poweredByHeader: false`, `productionBrowserSourceMaps: false`, `Cross-Origin-Opener-Policy: same-origin`, `X-DNS-Prefetch-Control: off`, `X-Permitted-Cross-Domain-Policies: none`, `Strict-Transport-Security` activé uniquement en production, `Cache-Control: no-store` sur `/admin/:path*`, `/api/admin/:path*` et `/api/contact`.
- **Dépendances & ESLint** : override `semver@>=6.3.2` dans `pnpm-workspace.yaml` éliminant la vulnérabilité `GHSA-rfgr-cjwv-66j6`, ajout d’`eslint@10.17.0` + `eslint-config-next@16.5.1` (`eslint.config.mjs`) et résolution propre des 18 erreurs React Hooks / Next.js.

---

## 5. Tests exécutés et résultats

| Vérification | Commande / Suite | Résultat |
|---|---|---|
| Audit CVE dépendances | `corepack pnpm audit` | **PASS** — `No known vulnerabilities found` (0 Critical, 0 High, 0 Moderate, 0 Low) |
| Typage TypeScript | `corepack pnpm run typecheck` (`tsc --noEmit`) | **PASS** — 0 erreur |
| Analyse statique ESLint | `corepack pnpm run lint` (`eslint .`) | **PASS** — 0 erreur (5 avertissements non bloquants) |
| Build de production | `corepack pnpm run build` | **PASS** — 37/37 pages statiques + routes dynamiques + `Proxy (Middleware)` |
| Migration sécurité Neon | `node scripts/migrate.mjs` | **PASS** — `003_security_hardening.sql` appliquée, 5 tables vérifiées |
| Suite de sécurité automatisée (Phases 1–11) | `test-security-audit.mjs` sur `next start` | **PASS — 71/71 contrôles validés** (en-têtes HTTP, CSP, `robots.txt`, non-fuite de secrets, accès non authentifié pages/API `401`, cookies falsifiés/expirés `401`, brute-force `429 + Retry-After`, flags cookie `HttpOnly + SameSite=Strict + 12h`, **révocation serveur après logout `401`**, blocage CSRF cross-origin `403`, IDs/slugs/JSON/Content-Type invalides `400/415`, rejet `coverImage` path traversal/SVG/SSRF `400`, recherches `ILIKE` paramétrées, oversize `413`, injection CRLF `400`, honeypot silencieux, rate-limit contact `429`, CRUD + vérification `admin_audit_logs`, nettoyage complet) |
| Non-régression fonctionnelle back-office | `test-admin-backoffice.mjs` sur `next start` | **PASS — 37/37 contrôles validés** |

---

## 6. Risques résiduels et limites de vérification

1. **Authentification administrateur mono-facteur / mot de passe unique (`INFO-01`)** : la plateforme repose actuellement sur un mot de passe unique configuré via `ADMIN_PASSWORD`. Même avec le rate-limiting persistant, le stockage de sessions révocables et le journal d’audit, l’absence de comptes individuels et de MFA (TOTP) reste un risque résiduel si le mot de passe est partagé entre plusieurs personnes.
2. **Directive CSP `script-src 'unsafe-inline'`** : conservée pour compatibilité avec le runtime hydratation Next.js sans génération de nonces dynamiques par requête (une migration vers CSP nonce via `proxy.ts` pourra être envisagée ultérieurement). Les risques XSS sont fortement atténués par l’absence totale de `dangerouslySetInnerHTML`, `eval` et d’injection HTML dans l’application.
3. **Éléments non vérifiables depuis le poste local** :
   - Configuration effective de la plateforme d’hébergement production (certificats TLS/HTTPS, redirection HTTP→HTTPS, domaine personnalisé, secrets configurés dans le tableau de bord Vercel, protection DDoS/WAF CDN).
   - Historique complet du dépôt Git distant (le workspace local est un worktree pointant vers un dépôt parent hors périmètre d’inspection réseau).
   - Politique de sauvegarde/PITR et rôle Postgres à privilèges minimaux dans la console Neon (à confirmer avant bascule finale).

---

## 7. Recommandations complémentaires (post-lancement)

1. **Rotation immédiate des secrets avant la mise en ligne** : générer un `ADMIN_PASSWORD` fort (>= 16 caractères aléatoires) et un `ADMIN_SESSION_SECRET` aléatoire de 64 caractères hexadécimaux distincts entre local et production (jamais réutilisés ni committés).
2. **Évolution vers comptes nominatifs + MFA (2FA)** lors de l’implémentation du module *Utilisateurs et rôles* (`/admin/utilisateurs`) : hachage **Argon2id** (ou `scrypt`) par utilisateur, TOTP (Google Authenticator / 1Password) obligatoire pour les `super_admin`, et interface de consultation des journaux `admin_audit_logs` dans `/admin/securite`.
3. **Protection anti-bot avancée sur `/contact`** : si le trafic public augmente fortement, compléter le honeypot et le rate-limit Postgres par un challenge léger côté formulaire (ex. Cloudflare Turnstile).
4. **Rôle PostgreSQL applicatif dédié (moindre privilège)** : créer un rôle Neon dédié à l’exécution applicative ne disposant que des droits `SELECT, INSERT, UPDATE, DELETE` sur les 5 tables applicatives (sans privilèges DDL `CREATE/DROP`), en réservant le rôle propriétaire aux migrations.
5. **Remplacement de `tw-animate-css@1.4.0`** (déprécié) lors d’un prochain cycle de maintenance CSS.
6. **Alertes et supervision** : activer les alertes sur erreurs `5xx`, pics `429` et surveiller périodiquement `admin_audit_logs` et `pnpm audit` en CI/CD.

---

## 8. Checklist de mise en production

Voir le document de suivi opérationnel dédié : [`SECURITY_CHECKLIST.md`](./SECURITY_CHECKLIST.md).
