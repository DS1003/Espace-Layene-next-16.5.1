-- 005_prayer_schedule.sql
-- Dynamic prayer times table for Grande Mosquée Layène (Yoff) and future cities,
-- editable directly from /admin/horaires-priere.

CREATE TABLE IF NOT EXISTS prayer_schedule (
  city_id TEXT PRIMARY KEY CHECK (city_id ~ '^[a-z0-9-]{2,32}$'),
  mosque_label TEXT NOT NULL DEFAULT 'Grande Mosquée Layène (Yoff)',
  reference_date TEXT NOT NULL DEFAULT '25 décembre 2026',
  hijri_wolof TEXT NOT NULL DEFAULT '15 Ndeyi Koor 1448',
  fajr_time TEXT NOT NULL CHECK (fajr_time ~ '^([01][0-9]|2[0-3]):[0-5][0-9]$'),
  fajr_call TEXT NOT NULL CHECK (fajr_call ~ '^([01][0-9]|2[0-3]):[0-5][0-9]$'),
  dhuhr_time TEXT NOT NULL CHECK (dhuhr_time ~ '^([01][0-9]|2[0-3]):[0-5][0-9]$'),
  dhuhr_call TEXT NOT NULL CHECK (dhuhr_call ~ '^([01][0-9]|2[0-3]):[0-5][0-9]$'),
  asr_time TEXT NOT NULL CHECK (asr_time ~ '^([01][0-9]|2[0-3]):[0-5][0-9]$'),
  asr_call TEXT NOT NULL CHECK (asr_call ~ '^([01][0-9]|2[0-3]):[0-5][0-9]$'),
  maghrib_time TEXT NOT NULL CHECK (maghrib_time ~ '^([01][0-9]|2[0-3]):[0-5][0-9]$'),
  maghrib_call TEXT NOT NULL CHECK (maghrib_call ~ '^([01][0-9]|2[0-3]):[0-5][0-9]$'),
  isha_time TEXT NOT NULL CHECK (isha_time ~ '^([01][0-9]|2[0-3]):[0-5][0-9]$'),
  isha_call TEXT NOT NULL CHECK (isha_call ~ '^([01][0-9]|2[0-3]):[0-5][0-9]$'),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

INSERT INTO prayer_schedule (
  city_id,
  mosque_label,
  reference_date,
  hijri_wolof,
  fajr_time,
  fajr_call,
  dhuhr_time,
  dhuhr_call,
  asr_time,
  asr_call,
  maghrib_time,
  maghrib_call,
  isha_time,
  isha_call
)
VALUES (
  'yoff',
  'Grande Mosquée Layène (Yoff)',
  '25 décembre 2026',
  '15 Ndeyi Koor 1448',
  '06:49',
  '06:34',
  '15:00',
  '14:30',
  '17:30',
  '17:20',
  '19:01',
  '18:56',
  '20:03',
  '19:56'
)
ON CONFLICT (city_id) DO NOTHING;
