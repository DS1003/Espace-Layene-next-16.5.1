-- 008_og_image_and_domain.sql
-- Update default canonical domain to espacelayene.com and switch default Open Graph image
-- to the dedicated lightweight 1200x630 branded JPEG (/images/og-espace-layene.jpg).

ALTER TABLE seo_settings
  ALTER COLUMN site_url SET DEFAULT 'https://espacelayene.com',
  ALTER COLUMN default_og_image SET DEFAULT '/images/og-espace-layene.jpg',
  ALTER COLUMN default_og_image_alt SET DEFAULT 'Espace Layène — La transmission, au cœur de notre histoire.';

UPDATE seo_settings
SET
  site_url = CASE
    WHEN site_url = 'https://espacelayene.org' THEN 'https://espacelayene.com'
    ELSE site_url
  END,
  default_og_image = CASE
    WHEN default_og_image = '/images/hero-mosquee-cotiere.png' THEN '/images/og-espace-layene.jpg'
    ELSE default_og_image
  END,
  default_og_image_alt = CASE
    WHEN default_og_image_alt = 'Mosquée côtière sous la lune étoilée — Espace Layène' THEN 'Espace Layène — La transmission, au cœur de notre histoire.'
    ELSE default_og_image_alt
  END,
  updated_at = NOW()
WHERE id = 1;
