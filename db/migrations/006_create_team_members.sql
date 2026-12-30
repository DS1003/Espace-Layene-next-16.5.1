-- 006_create_team_members.sql
-- Dynamic team management table (responsables & collaborateurs) editable from /admin/equipe
-- with server-side signed Cloudinary photo uploads.

CREATE TABLE IF NOT EXISTS team_members (
  id SERIAL PRIMARY KEY,
  slug TEXT NOT NULL UNIQUE CHECK (slug ~ '^[a-z0-9](?:[a-z0-9-]{0,94}[a-z0-9])?$'),
  name TEXT NOT NULL CHECK (char_length(name) BETWEEN 2 AND 120),
  member_type TEXT NOT NULL DEFAULT 'responsable' CHECK (member_type IN ('responsable', 'collaborateur')),
  pole TEXT NOT NULL DEFAULT 'edition-tech' CHECK (pole IN ('direction', 'media', 'edition-tech')),
  tone TEXT NOT NULL DEFAULT 'ocean' CHECK (tone IN (
    'ocean',
    'azure',
    'champagne',
    'lagoon',
    'slate',
    'midnight',
    'mist',
    'bronze',
    'celestial'
  )),
  icon TEXT CHECK (icon IS NULL OR icon IN (
    'crown',
    'message',
    'coins',
    'camera',
    'video',
    'document',
    'translate',
    'shield'
  )),
  roles_fr TEXT[] NOT NULL DEFAULT ARRAY[]::TEXT[],
  roles_ar TEXT[] NOT NULL DEFAULT ARRAY[]::TEXT[],
  roles_wo TEXT[] NOT NULL DEFAULT ARRAY[]::TEXT[],
  photo_url TEXT CHECK (photo_url IS NULL OR photo_url ~ '^(https://res\.cloudinary\.com/|/images/)'),
  photo_public_id TEXT CHECK (photo_public_id IS NULL OR char_length(photo_public_id) BETWEEN 4 AND 220),
  hide_avatar BOOLEAN NOT NULL DEFAULT FALSE,
  featured BOOLEAN NOT NULL DEFAULT FALSE,
  sort_order INTEGER NOT NULL DEFAULT 0,
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_team_members_order
  ON team_members (member_type, is_active, sort_order, id);

INSERT INTO team_members (
  slug, name, member_type, pole, tone, icon,
  roles_fr, roles_ar, roles_wo,
  hide_avatar, featured, sort_order, is_active
)
VALUES
  (
    'atoumane-laye-thiaw',
    'Atoumane Laye Thiaw',
    'responsable',
    'direction',
    'ocean',
    'crown',
    ARRAY['Coordonnateur général', 'Responsable Graphisme et identité visuelle'],
    ARRAY['المنسق العام', 'مسؤول التصميم والهوية البصرية'],
    ARRAY['Kooñkat bu mag bi', 'Kilifa nataal ak màndarga'],
    FALSE, TRUE, 10, TRUE
  ),
  (
    'abdoulaye-ndoye',
    'Abdoulaye Ndoye',
    'responsable',
    'direction',
    'azure',
    'message',
    ARRAY['Secrétaire général', 'Community manager'],
    ARRAY['الأمين العام', 'مدير التواصل الاجتماعي'],
    ARRAY['Sëkriñ bu mag bi', 'Saytukat jokkoo yi ci réseaux yi'],
    FALSE, TRUE, 20, TRUE
  ),
  (
    'libasse-mbaye',
    'Libasse Mbaye',
    'responsable',
    'media',
    'slate',
    'video',
    ARRAY['Responsable Audiovisuel et vidéo'],
    ARRAY['مسؤول السمعي البصري والفيديو'],
    ARRAY['Kilifa widewo ak baat yi'],
    FALSE, TRUE, 30, TRUE
  ),
  (
    'diarra-laye',
    'Diarra Laye',
    'responsable',
    'direction',
    'champagne',
    'coins',
    ARRAY['Trésorier'],
    ARRAY['أمين المال'],
    ARRAY['Saytukat xaalis bi'],
    FALSE, TRUE, 40, TRUE
  ),
  (
    'libasse-laye-ndiaye',
    'Libasse Laye Ndiaye',
    'responsable',
    'media',
    'lagoon',
    'camera',
    ARRAY['Responsable photographe'],
    ARRAY['مسؤول التصوير الفوتوغرافي'],
    ARRAY['Kilifa nataalkat yi'],
    FALSE, TRUE, 50, TRUE
  ),
  (
    'seydina-mame-alassane-laye-seck',
    'Seydina Mame Alassane Laye Seck',
    'responsable',
    'edition-tech',
    'mist',
    'document',
    ARRAY['Responsable Rédaction et documentation'],
    ARRAY['مسؤول التحرير والتوثيق'],
    ARRAY['Kilifa mbind ak dajale téere yi'],
    FALSE, FALSE, 60, TRUE
  ),
  (
    'baye-laye-diop',
    'Baye Laye Diop',
    'responsable',
    'edition-tech',
    'bronze',
    'translate',
    ARRAY['Traduction et transcription'],
    ARRAY['الترجمة والتفريغ النصي'],
    ARRAY['Firi ak bind kàddu yi'],
    FALSE, FALSE, 70, TRUE
  ),
  (
    'ibou-fall',
    'Ibou Fall',
    'responsable',
    'edition-tech',
    'celestial',
    'shield',
    ARRAY['Modération et qualité'],
    ARRAY['الإشراف وضمان الجودة'],
    ARRAY['Toppatoo ak rafetaayu liggéey bi'],
    FALSE, FALSE, 80, TRUE
  ),
  (
    'seydina-mouhammad-diop',
    'Seydina Mouhammad Diop',
    'responsable',
    'edition-tech',
    'midnight',
    NULL,
    ARRAY['Développement informatique et solutions numériques'],
    ARRAY['التطوير المعلوماتي والحلول الرقمية'],
    ARRAY['Defar jumtukaay yu informatik ak numérique'],
    TRUE, FALSE, 90, TRUE
  ),
  (
    'seydina-issa-laye-ndoye',
    'Seydina Issa Laye Ndoye',
    'collaborateur',
    'edition-tech',
    'ocean',
    NULL,
    ARRAY['Collaborateur'],
    ARRAY['متعاون'],
    ARRAY['Jàppalekat'],
    FALSE, FALSE, 10, TRUE
  ),
  (
    'mouhamadou-moctar-sylla',
    'Mouhamadou Moctar Sylla',
    'collaborateur',
    'edition-tech',
    'lagoon',
    NULL,
    ARRAY['Collaborateur'],
    ARRAY['متعاون'],
    ARRAY['Jàppalekat'],
    FALSE, FALSE, 20, TRUE
  ),
  (
    'mamadou-moustapha-sow',
    'Mamadou Moustapha Sow',
    'collaborateur',
    'edition-tech',
    'azure',
    NULL,
    ARRAY['Collaborateur'],
    ARRAY['متعاون'],
    ARRAY['Jàppalekat'],
    FALSE, FALSE, 30, TRUE
  ),
  (
    'papa-ndiaye',
    'Papa Ndiaye',
    'collaborateur',
    'edition-tech',
    'slate',
    NULL,
    ARRAY['Collaborateur'],
    ARRAY['متعاون'],
    ARRAY['Jàppalekat'],
    FALSE, FALSE, 40, TRUE
  ),
  (
    'baye-mbaye-sarr',
    'Babacar Laye Sarr',
    'collaborateur',
    'edition-tech',
    'bronze',
    NULL,
    ARRAY['Collaborateur'],
    ARRAY['متعاون'],
    ARRAY['Jàppalekat'],
    FALSE, FALSE, 50, TRUE
  ),
  (
    'daouda-laye-ndoye',
    'Daouda Laye Ndoye',
    'collaborateur',
    'edition-tech',
    'mist',
    NULL,
    ARRAY['Collaborateur'],
    ARRAY['متعاون'],
    ARRAY['Jàppalekat'],
    FALSE, FALSE, 60, TRUE
  )
ON CONFLICT (slug) DO NOTHING;
