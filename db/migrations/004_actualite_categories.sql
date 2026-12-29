-- 004_actualite_categories.sql
-- Expand articles.category constraint to support the 4 official Actualité sub-rubrics:
-- Appel, Gamou, Niane, Fédération (while preserving existing categories).

ALTER TABLE articles
  DROP CONSTRAINT IF EXISTS articles_category_check;

ALTER TABLE articles
  ADD CONSTRAINT articles_category_check
  CHECK (
    category IN (
      'appel',
      'gamou',
      'niane',
      'federation',
      'actualite',
      'communaute',
      'culture',
      'communique'
    )
  );

