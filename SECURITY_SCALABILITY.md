# Sécurité, Anti-DDoS & Haute Disponibilité (+1 000 utilisateurs simultanés) — Espace Layène

Ce document résume les protections applicatives réellement mises en œuvre dans le dépôt et les réglages d’infrastructure indispensables pour absorber une attaque DDoS ou un pic de trafic majeur (ex. nuit de l’Appel 2027).

> **Transparence technique** : aucun code Next.js seul ne peut stopper une attaque DDoS volumétrique L3/L4 ou distribuée L7 mondiale. La résilience repose sur **2 couches complémentaires** : le code applicatif (durci ici) + le pare-feu/CDN amont (Vercel Firewall / Cloudflare).

## 1. Protections applicatives déjà actives

### Couche 1 — Proxy Edge (`proxy.ts`)
- Périmètre étendu à `/admin/:path*` et `/api/:path*` (les pages publiques statiques/ISR restent servies directement par le CDN sans surcoût Edge).
- **Anti-burst mémoire par IP** (nettoyage borné à 5 000 clés max pour éviter toute fuite RAM sur IP spoofées) :
  - `/api/articles*` et `/api/prayer-times` : `90 req / 10 s` par IP (`429` + `Retry-After`).
  - `/api/contact` : `12 req / 60 s` par IP (en plus du rate-limit Postgres persistant de `5 messages / 10 min`).
  - `/api/admin/auth` (`POST`) : `12 req / 60 s` par IP (anti credential-stuffing).
- **Rejet immédiat des méthodes HTTP interdites** (`405 Method Not Allowed`) sur les APIs publiques en lecture seule et sur `/api/contact`.
- **Plafonds `Content-Length`** avant d’invoquer Node/DB : `32 Ko` (`/api/contact`), `8 Ko` (`/api/admin/auth`), `300 Ko` (`/api/admin/*`), `6 Mo` (`/api/admin/team/upload`).
- **Fast-reject `401`** des appels `/api/admin/*` sans cookie de session au format valide, et en-têtes `Cache-Control: no-store` + `X-Robots-Tag: noindex, nofollow, noarchive`.

### Couche 2 — Durcissement API & Données (`lib/security.ts`, `lib/db.ts`)
- **Lecture en streaming bornée** dans `readJsonBodyWithLimit()` : coupe immédiatement le flux si la taille réelle dépasse `maxBytes`, même en `Transfer-Encoding: chunked` sans `Content-Length` (empêche l’épuisement RAM).
- **Support IP amont** : `x-vercel-forwarded-for`, `cf-connecting-ip`, `x-real-ip`, `x-forwarded-for` (stockées uniquement en HMAC-SHA256 salé).
- **Pool Postgres Neon durci** (`lib/db.ts`) :
  - `statement_timeout: 5000 ms`, `query_timeout: 6000 ms`, `connectionTimeoutMillis: 5000 ms`.
  - `idleTimeoutMillis: 15000 ms`, `allowExitOnIdle: true`, `max` configurable via `PG_POOL_MAX` (défaut `10`).
  - Écouteur `pool.on('error')` pour éviter tout crash lors de la mise en veille / reconnexion Neon.
- **Authentification & Autorisation** : cookies `HttpOnly`, `SameSite=Strict`, `Secure` (prod), sessions révocables en base (`admin_sessions`), comparaison `timingSafeEqual` sur empreintes SHA-256, contrôle CSRF `Origin/Referer`, RBAC par permission, journal d’audit (`admin_audit_logs`), uploads Cloudinary signés côté serveur avec vérification des *magic bytes* (SVG interdit).
- **En-têtes HTTP (`next.config.mjs`)** : CSP, HSTS (prod), `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, `COOP`, `Permissions-Policy`, `poweredByHeader: false`, source maps désactivées en prod.

### Couche 3 — Mise en cache CDN pour +1 000 utilisateurs simultanés
- **Pages publiques** : toutes les pages éditoriales (`/`, `/a-propos`, `/horaires-priere`, `/zakat`, `/jy-serai`, `/contact`, `/[...slug]`, **`/actualite`** et **`/actualite/[slug]`**) utilisent **SSG / ISR (`revalidate = 60` à `300`)** au lieu de `force-dynamic`. Les modifications admin invalident immédiatement les chemins concernés (`revalidatePath`).
- **APIs publiques** :
  - `GET /api/prayer-times` : `revalidate = 60` + `Cache-Control: public, s-maxage=60, stale-while-revalidate=300` (invalidation instantanée via `/api/admin/prayer-times`).
  - `GET /api/articles` et `GET /api/articles/[slug]` : `s-maxage=60, stale-while-revalidate=300` (et `s-maxage=30, stale-while-revalidate=60` sur les `404` pour stopper les floods sur slugs aléatoires).
- **Client** (`PrayerScheduleProvider`) : n’utilise plus `cache: 'no-store'` pour les visiteurs et limite le rafraîchissement sur changement d’onglet à 1 fois toutes les 2 minutes.
- **Assets statiques (`next.config.mjs`)** :
  - `/fonts/*` : `public, max-age=31536000, immutable`
  - `/images/*` : `public, max-age=604800, stale-while-revalidate=2592000`
  - `/docs/*` : `public, max-age=86400, stale-while-revalidate=604800`
  - `images.minimumCacheTTL: 86400`

## 2. Actions infrastructure indispensables en production

### A. Vercel Firewall / WAF (recommandé en priorité)
Dans **Vercel → Project → Firewall** :
1. Activer **Attack Challenge Mode** (à portée de clic en cas de pic suspect ou d’attaque L7).
2. Créer des règles **Rate Limiting** globales :
   - `/api/contact` : max `5` requêtes / `10 min` par IP → `429`.
   - `/api/admin/auth` (`POST`) : max `10` requêtes / `5 min` par IP → `429`.
   - `/api/*` : max `60` requêtes / `10 s` par IP → `Challenge` ou `429`.
3. Activer la **protection contre les bots** / règles gérées OWASP si disponible sur votre plan.

### B. Option Cloudflare devant le domaine (bouclier DDoS avancé)
- Si vous attendez des campagnes virales massives, placez Cloudflare (plan gratuit ou Pro) en proxy DNS (nuage orange) devant `espacelayene.com` avec *Bot Fight Mode*, *Under Attack Mode* (en urgence) et SSL mode **Full (strict)**. Notre code prend déjà en charge l’en-tête `cf-connecting-ip`.

### C. Base de données Neon Postgres
- Toujours utiliser l’URL **poolée** (`DATABASE_URL` avec `-pooler`) en production (jamais `DATABASE_URL_UNPOOLED` pour les requêtes web).
- Vérifier l’**autoscaling Compute** Neon (ex. `0.25–2 CU` minimum lors des grands événements comme l’Appel) et désactiver le *scale-to-zero* pendant les 48 h de l’Appel pour éviter la latence de réveil à froid.
- Pour un rate-limit distribué globalement entre toutes les régions Edge, prévoir **Upstash Redis** ultérieurement (non installé par défaut pour éviter des dépendances superflues).

### D. Vérification de charge recommandée (en préproduction uniquement)
Ne jamais lancer de test de charge agressif sur la base de production sans prévenir. Sur une URL de *Preview* Vercel :
```bash
npx autocannon -c 200 -d 30 https://votre-preview.vercel.app/
npx autocannon -c 100 -d 20 https://votre-preview.vercel.app/actualite
```
Objectif : taux de réponses `200` ≈ 100 %, latence stable grâce au HIT CDN (`x-vercel-cache: HIT`), et zéro saturation Neon.
