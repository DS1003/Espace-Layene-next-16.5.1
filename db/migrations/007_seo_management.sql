-- 007_seo_management.sql
-- Global SEO configuration, per-route SEO overrides, and optional SEO columns on articles.

CREATE TABLE IF NOT EXISTS seo_settings (
  id SMALLINT PRIMARY KEY DEFAULT 1 CHECK (id = 1),
  site_name TEXT NOT NULL DEFAULT 'Espace Layène' CHECK (char_length(site_name) BETWEEN 2 AND 80),
  site_tagline TEXT NOT NULL DEFAULT 'Une vitrine du Mahdi et du Messie (PSE)' CHECK (char_length(site_tagline) BETWEEN 2 AND 160),
  default_description TEXT NOT NULL DEFAULT 'Espace Layène : mémoire, histoire, enseignements de Seydina Limamou Lahi (PSL) et de Seydina Issa Rohou Lahi (PSL), bibliothèque, poésies et actualités de la communauté layène.' CHECK (char_length(default_description) BETWEEN 20 AND 320),
  site_url TEXT NOT NULL DEFAULT 'https://espacelayene.org' CHECK (site_url ~ '^https://'),
  default_og_image TEXT NOT NULL DEFAULT '/images/hero-mosquee-cotiere.png' CHECK (char_length(default_og_image) BETWEEN 1 AND 512),
  default_og_image_alt TEXT NOT NULL DEFAULT 'Mosquée côtière sous la lune étoilée — Espace Layène' CHECK (char_length(default_og_image_alt) BETWEEN 2 AND 220),
  twitter_handle TEXT CHECK (twitter_handle IS NULL OR twitter_handle ~ '^@?[A-Za-z0-9_]{1,15}$'),
  robots_index_enabled BOOLEAN NOT NULL DEFAULT TRUE,
  google_site_verification TEXT CHECK (google_site_verification IS NULL OR char_length(google_site_verification) <= 128),
  bing_site_verification TEXT CHECK (bing_site_verification IS NULL OR char_length(bing_site_verification) <= 128),
  ga4_measurement_id TEXT CHECK (ga4_measurement_id IS NULL OR ga4_measurement_id ~ '^G-[A-Z0-9]{6,12}$'),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

INSERT INTO seo_settings (id) VALUES (1) ON CONFLICT (id) DO NOTHING;

CREATE TABLE IF NOT EXISTS seo_page_overrides (
  id SERIAL PRIMARY KEY,
  path TEXT NOT NULL UNIQUE CHECK (path ~ '^/(?:[a-z0-9-]+(?:/[a-z0-9-]+)*)?$'),
  seo_title TEXT CHECK (seo_title IS NULL OR char_length(seo_title) <= 180),
  seo_description TEXT CHECK (seo_description IS NULL OR char_length(seo_description) <= 320),
  focus_keyword TEXT CHECK (focus_keyword IS NULL OR char_length(focus_keyword) <= 120),
  og_image TEXT CHECK (og_image IS NULL OR char_length(og_image) <= 512),
  image_alt TEXT CHECK (image_alt IS NULL OR char_length(image_alt) <= 220),
  canonical_url TEXT CHECK (canonical_url IS NULL OR char_length(canonical_url) <= 512),
  robots_index BOOLEAN NOT NULL DEFAULT TRUE,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_seo_page_overrides_path ON seo_page_overrides (path);

ALTER TABLE articles
  ADD COLUMN IF NOT EXISTS seo_title TEXT CHECK (seo_title IS NULL OR char_length(seo_title) <= 180),
  ADD COLUMN IF NOT EXISTS seo_description TEXT CHECK (seo_description IS NULL OR char_length(seo_description) <= 320),
  ADD COLUMN IF NOT EXISTS seo_keyword TEXT CHECK (seo_keyword IS NULL OR char_length(seo_keyword) <= 120),
  ADD COLUMN IF NOT EXISTS seo_og_image TEXT CHECK (seo_og_image IS NULL OR char_length(seo_og_image) <= 512),
  ADD COLUMN IF NOT EXISTS seo_image_alt TEXT CHECK (seo_image_alt IS NULL OR char_length(seo_image_alt) <= 220),
  ADD COLUMN IF NOT EXISTS seo_canonical_url TEXT CHECK (seo_canonical_url IS NULL OR char_length(seo_canonical_url) <= 512);
