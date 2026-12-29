-- 001_create_articles.sql
-- Articles table for Espace Layène (/actualite + /admin) on Lakebase Postgres (Neon).

CREATE TABLE IF NOT EXISTS articles (
  id BIGSERIAL PRIMARY KEY,
  slug TEXT NOT NULL UNIQUE,
  title_fr TEXT NOT NULL,
  title_ar TEXT,
  title_wo TEXT,
  excerpt_fr TEXT NOT NULL,
  excerpt_ar TEXT,
  excerpt_wo TEXT,
  content_fr TEXT NOT NULL,
  content_ar TEXT,
  content_wo TEXT,
  category TEXT NOT NULL DEFAULT 'actualite'
    CHECK (category IN ('appel', 'communaute', 'culture', 'communique', 'actualite')),
  author TEXT NOT NULL DEFAULT 'Rédaction Espace Layène',
  cover_image TEXT,
  status TEXT NOT NULL DEFAULT 'draft'
    CHECK (status IN ('draft', 'published')),
  featured BOOLEAN NOT NULL DEFAULT FALSE,
  reading_minutes INTEGER NOT NULL DEFAULT 3 CHECK (reading_minutes >= 1),
  published_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_articles_public_listing
  ON articles (status, featured DESC, published_at DESC NULLS LAST, created_at DESC);

CREATE INDEX IF NOT EXISTS idx_articles_category_status
  ON articles (category, status);
