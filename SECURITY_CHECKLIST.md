# SECURITY CHECKLIST — MISE EN PRODUCTION ESPACE LAYÈNE

> Document de suivi des contrôles de sécurité validés et des vérifications pré-lancement.  
> **Dernière mise à jour** : 29 décembre 2026

---

## 1. Authentification & Sessions (`/admin`)
- [x] Comparaison de mot de passe en temps constant sur digests SHA-256 (`lib/admin-auth.ts`)
- [x] Politique de longueur minimale imposée en production (`ADMIN_PASSWORD >= 12`, `ADMIN_SESSION_SECRET >= 32`, aucun fallback implicite)
- [x] Cookie de session admin durci : `HttpOnly`, `SameSite=Strict`, `Secure` en production, TTL `12h`
- [x] Persistance des sessions par empreinte SHA-256 en base (`admin_sessions`) et **révocation serveur immédiate** à la déconnexion (`DELETE /api/admin/auth`)
- [x] Rotation automatique de session à chaque nouvelle connexion (anti session fixation)
- [x] Limitation anti-brute-force persistante Postgres : **5 échecs / 15 min** par IP hachée → `429 Too Many Requests` + `Retry-After`
- [x] Journalisation des événements d’authentification dans `admin_audit_logs`
- [x] Aucun nom de variable interne ni état de configuration divulgué sur `/api/admin/auth`
- [ ] *(Pré-lancement prod)* Définir des valeurs fortes et uniques pour `ADMIN_PASSWORD` et `ADMIN_SESSION_SECRET` dans les variables d’environnement de l’hébergeur (Vercel)
- [ ] *(Phase suivante)* Activer des comptes administrateurs nominatifs avec MFA/2FA (TOTP)

## 2. Protection du Panel Administrateur
- [x] Layout indépendant totalement isolé du site public (`app/admin/layout.tsx`, `components/public-chrome.tsx`)
- [x] Proxy bordure Next.js 16 (`proxy.ts`) bloquant en `401` les appels API privés sans cookie et appliquant `no-store` / `noindex`
- [x] Garde serveur centralisé `requireAdminApiAccess()` vérifiant CSRF Same-Origin, session non révoquée et permission RBAC sur tous les endpoints `/api/admin/*`
- [x] Vérification serveur de session + permission dans toutes les pages RSC `/admin`, `/admin/articles`, `/admin/messages`, `/admin/[module]`
- [x] Suppression des liens publics pointant vers `/admin` sur `/actualite`
- [x] Exclusion de `/admin`, `/admin/` et `/api/` dans `app/robots.ts`

## 3. API & Backend
- [x] Toutes les requêtes SQL sont 100 % paramétrées (`$1`, `$2`, …) — aucune interpolation directe de valeur utilisateur
- [x] Échappement des jokers `ILIKE` (`\`, `%`, `_`) avec `ESCAPE '\'` sur les recherches admin
- [x] Validation stricte des identifiants entiers (`parsePositiveIntId`), slugs (`parseSafeSlug`), catégories et statuts
- [x] Protection CSRF Same-Origin (`verifySameOrigin`) sur toutes les méthodes mutantes (`POST`, `PATCH`, `DELETE`)
- [x] Enforcement `Content-Type: application/json` (`415`) et limites de taille JSON (`4 Ko` auth, `16 Ko` contact/messages, `256 Ko` articles → `413`)
- [x] Validation stricte des URL de couverture (`isValidCoverUrl` : rejet path traversal `..`, `.svg`, credentials et IP privées/localhost/metadata anti-SSRF)
- [x] Bornes strictes sur toutes les chaînes de texte (titres, résumés, contenus, notes internes)
- [x] Gestion sécurisée des erreurs (aucune stack trace ni détail SQL exposé au client)
- [x] Journal d’audit des opérations sensibles (`article.create/update/delete`, `message.update/delete`)

## 4. Base de données (Neon Lakebase Postgres)
- [x] Connexion serveur uniquement (`lib/db.ts` jamais importé dans un Client Component)
- [x] TLS strict `sslmode=verify-full` dans `lib/db.ts` et `scripts/migrate.mjs`
- [x] Contraintes d’intégrité SQL (`CHECK`, `UNIQUE`, `NOT NULL`, clés primaires) sur toutes les tables
- [x] Migrations transactionnelles idempotentes suivies dans `_schema_migrations` (`001`, `002`, `003`)
- [ ] *(Pré-lancement prod)* Vérifier l’activation de la fenêtre de restauration instantanée (PITR) dans la console Neon
- [ ] *(Recommandé)* Créer un rôle Postgres applicatif à privilèges minimaux (sans DDL) pour le runtime de production

## 5. Fichiers & Bibliothèque documentaire
- [x] Aucun endpoint serveur d’upload arbitraire exposé
- [x] Lecteur PDF (`components/pdf-reader.tsx`) restreint strictement aux fichiers internes `/docs/*.pdf` (anti path traversal)
- [x] En-têtes sécurisés sur `/docs/:path*` (`Content-Disposition: inline`, `X-Content-Type-Options: nosniff`)
- [x] Générateur d’affiche `/jy-serai` (100 % client) durci : rejet `image/svg+xml`, plafond 15 Mo et contrôle des magic bytes binaires

## 6. Frontend, Navigateur & En-têtes HTTP
- [x] Zéro `dangerouslySetInnerHTML`, `innerHTML`, `eval`, `new Function`, `document.write` dans le code source
- [x] Tous les liens `target="_blank"` incluent `rel="noopener noreferrer"`
- [x] Sanitisation défensive des caractères `\r\n` dans les liens `mailto:` / `tel:` du panneau admin
- [x] En-têtes HTTP configurés (`next.config.mjs`) : `Content-Security-Policy`, `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, `Permissions-Policy`, `Cross-Origin-Opener-Policy: same-origin`, `X-DNS-Prefetch-Control: off`, `X-Permitted-Cross-Domain-Policies: none`, `Strict-Transport-Security` (prod)
- [x] `poweredByHeader: false` et `productionBrowserSourceMaps: false`
- [x] `Cache-Control: no-store, no-cache, must-revalidate, private` sur `/admin/:path*`, `/api/admin/:path*` et `/api/contact`

## 7. Secrets & Configuration
- [x] `.env*` ignoré dans `.gitignore` (seul `.env.example` sans valeurs réelles est prévu pour suivi)
- [x] Aucune variable secrète préfixée `NEXT_PUBLIC_` (seule `NEXT_PUBLIC_SITE_URL` est publique)
- [x] Zéro fuite de `DATABASE_URL`, `ADMIN_PASSWORD` ou `ADMIN_SESSION_SECRET` dans les réponses HTML/API
- [ ] *(Pré-lancement prod)* Vérifier sur le dépôt Git distant qu’aucun ancien commit ne contient `.env` ; effectuer une rotation préventive des identifiants si un doute existe

## 8. Formulaire de contact (`/contact`)
- [x] Validation complète serveur (nom, e-mail ou téléphone obligatoire, format, longueurs)
- [x] Blocage des injections d’en-têtes CRLF (`\r`, `\n`, `\0`)
- [x] Protection anti-spam honeypot silencieux (aucune écriture en base si déclenché)
- [x] Rate-limiting persistant Postgres (5 soumissions / 10 min par IP hachée, jamais contournable par absence d’en-tête IP)
- [x] Protection CSRF Same-Origin et limite de taille 16 Ko

## 9. Dépendances, Build & Validation Technique
- [x] `corepack pnpm audit` : **0 vulnérabilité** (`semver@>=6.3.2` appliqué via `pnpm-workspace.yaml`)
- [x] `corepack pnpm run typecheck` (`tsc --noEmit`) : **0 erreur**
- [x] `corepack pnpm run lint` (`eslint .`) : **0 erreur**
- [x] `corepack pnpm run build` : **réussi** (37/37 pages statiques + Proxy Middleware)
- [x] Suite automatisée de sécurité (`71/71` contrôles passés)
- [x] Suite de non-régression back-office (`37/37` contrôles passés)

## 10. Vérifications Hébergeur / Infrastructure (à confirmer sur Vercel au déploiement)
- [ ] Certificat SSL/TLS actif et redirection automatique HTTP → HTTPS sur le domaine final
- [ ] Variable `NEXT_PUBLIC_SITE_URL` renseignée avec l’URL HTTPS exacte de production
- [ ] `NODE_ENV=production` actif (active `Secure` sur cookies, HSTS et CSP `upgrade-insecure-requests`)
- [ ] Vérification finale des en-têtes HTTP et d’un test de connexion/déconnexion sur l’URL de production déployée
