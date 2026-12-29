import { getDbPool, isDatabaseConfigured } from '@/lib/db'
import {
  clockTimeToMinutes,
  isValidClockTime,
  YOFF_OFFICIAL_SCHEDULE_REF,
  type PrayerScheduleSlot,
  type YoffPrayerSchedule,
} from '@/lib/prayer-times'

type PrayerScheduleRow = {
  city_id: string
  mosque_label: string
  reference_date: string
  hijri_wolof: string
  fajr_time: string
  fajr_call: string
  dhuhr_time: string
  dhuhr_call: string
  asr_time: string
  asr_call: string
  maghrib_time: string
  maghrib_call: string
  isha_time: string
  isha_call: string
  updated_at: Date | string
}

function mapRow(row: PrayerScheduleRow): YoffPrayerSchedule {
  return {
    cityId: row.city_id,
    mosqueLabel: row.mosque_label,
    gregorian: row.reference_date,
    hijriWolof: row.hijri_wolof,
    fajr: { time: row.fajr_time, call: row.fajr_call },
    dhuhr: { time: row.dhuhr_time, call: row.dhuhr_call },
    asr: { time: row.asr_time, call: row.asr_call },
    maghrib: { time: row.maghrib_time, call: row.maghrib_call },
    isha: { time: row.isha_time, call: row.isha_call },
    updatedAt:
      row.updated_at instanceof Date
        ? row.updated_at.toISOString()
        : String(row.updated_at),
  }
}

function sanitizeLabel(raw: unknown, maxLen: number): string {
  if (typeof raw !== 'string') return ''
  return raw
    .replace(/[\r\n\t\0<>]/g, ' ')
    .replace(/\s{2,}/g, ' ')
    .trim()
    .slice(0, maxLen)
}

function parseSlot(
  raw: unknown,
  label: string,
): { ok: true; slot: PrayerScheduleSlot } | { ok: false; error: string } {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) {
    return { ok: false, error: `Créneau ${label} invalide.` }
  }
  const obj = raw as Record<string, unknown>
  const time = typeof obj.time === 'string' ? obj.time.trim() : ''
  const call = typeof obj.call === 'string' ? obj.call.trim() : ''

  if (!isValidClockTime(time)) {
    return { ok: false, error: `Heure de prière ${label} invalide (format HH:MM requis).` }
  }
  if (!isValidClockTime(call)) {
    return { ok: false, error: `Heure d’appel ${label} invalide (format HH:MM requis).` }
  }
  if (clockTimeToMinutes(call) > clockTimeToMinutes(time)) {
    return {
      ok: false,
      error: `L’heure d’appel de ${label} (${call}) ne peut pas être après la prière (${time}).`,
    }
  }
  return { ok: true, slot: { time, call } }
}

export type ValidatedPrayerScheduleInput = {
  mosqueLabel: string
  gregorian: string
  hijriWolof: string
  fajr: PrayerScheduleSlot
  dhuhr: PrayerScheduleSlot
  asr: PrayerScheduleSlot
  maghrib: PrayerScheduleSlot
  isha: PrayerScheduleSlot
}

export function validatePrayerScheduleInput(
  raw: Record<string, unknown>,
): { ok: true; data: ValidatedPrayerScheduleInput } | { ok: false; error: string } {
  const mosqueLabel =
    sanitizeLabel(raw.mosqueLabel, 80) || YOFF_OFFICIAL_SCHEDULE_REF.mosqueLabel
  const gregorian = sanitizeLabel(raw.gregorian, 60)
  const hijriWolof = sanitizeLabel(raw.hijriWolof, 60)

  if (!gregorian || gregorian.length < 3) {
    return { ok: false, error: 'La date grégorienne de référence est requise.' }
  }
  if (!hijriWolof || hijriWolof.length < 3) {
    return { ok: false, error: 'La date hégirienne / wolof est requise.' }
  }

  const fajr = parseSlot(raw.fajr, 'Suba')
  if (!fajr.ok) return fajr
  const dhuhr = parseSlot(raw.dhuhr, 'Tisbar')
  if (!dhuhr.ok) return dhuhr
  const asr = parseSlot(raw.asr, 'Takussan')
  if (!asr.ok) return asr
  const maghrib = parseSlot(raw.maghrib, 'Timis')
  if (!maghrib.ok) return maghrib
  const isha = parseSlot(raw.isha, 'Guéé')
  if (!isha.ok) return isha

  // Ensure chronological order across the 5 obligatory prayers
  const ordered: [string, number][] = [
    ['Suba', clockTimeToMinutes(fajr.slot.time)],
    ['Tisbar', clockTimeToMinutes(dhuhr.slot.time)],
    ['Takussan', clockTimeToMinutes(asr.slot.time)],
    ['Timis', clockTimeToMinutes(maghrib.slot.time)],
    ['Guéé', clockTimeToMinutes(isha.slot.time)],
  ]
  for (let i = 1; i < ordered.length; i++) {
    if (ordered[i][1] <= ordered[i - 1][1]) {
      return {
        ok: false,
        error: `Ordre chronologique invalide : ${ordered[i][0]} doit être après ${ordered[i - 1][0]}.`,
      }
    }
  }

  return {
    ok: true,
    data: {
      mosqueLabel,
      gregorian,
      hijriWolof,
      fajr: fajr.slot,
      dhuhr: dhuhr.slot,
      asr: asr.slot,
      maghrib: maghrib.slot,
      isha: isha.slot,
    },
  }
}

export async function getYoffPrayerSchedule(): Promise<YoffPrayerSchedule> {
  if (!isDatabaseConfigured()) {
    return YOFF_OFFICIAL_SCHEDULE_REF
  }
  try {
    const pool = getDbPool()
    const { rows } = await pool.query<PrayerScheduleRow>(
      `SELECT city_id, mosque_label, reference_date, hijri_wolof,
              fajr_time, fajr_call, dhuhr_time, dhuhr_call,
              asr_time, asr_call, maghrib_time, maghrib_call,
              isha_time, isha_call, updated_at
       FROM prayer_schedule
       WHERE city_id = $1
       LIMIT 1`,
      ['yoff'],
    )
    if (rows.length === 0) {
      return YOFF_OFFICIAL_SCHEDULE_REF
    }
    return mapRow(rows[0])
  } catch (err) {
    console.error('[prayer-schedule-db] read failed, using fallback:', err)
    return YOFF_OFFICIAL_SCHEDULE_REF
  }
}

export async function updateYoffPrayerSchedule(
  input: ValidatedPrayerScheduleInput,
): Promise<YoffPrayerSchedule> {
  const pool = getDbPool()
  const { rows } = await pool.query<PrayerScheduleRow>(
    `INSERT INTO prayer_schedule (
       city_id, mosque_label, reference_date, hijri_wolof,
       fajr_time, fajr_call, dhuhr_time, dhuhr_call,
       asr_time, asr_call, maghrib_time, maghrib_call,
       isha_time, isha_call, updated_at
     )
     VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, NOW())
     ON CONFLICT (city_id) DO UPDATE SET
       mosque_label   = EXCLUDED.mosque_label,
       reference_date = EXCLUDED.reference_date,
       hijri_wolof    = EXCLUDED.hijri_wolof,
       fajr_time      = EXCLUDED.fajr_time,
       fajr_call      = EXCLUDED.fajr_call,
       dhuhr_time     = EXCLUDED.dhuhr_time,
       dhuhr_call     = EXCLUDED.dhuhr_call,
       asr_time       = EXCLUDED.asr_time,
       asr_call       = EXCLUDED.asr_call,
       maghrib_time   = EXCLUDED.maghrib_time,
       maghrib_call   = EXCLUDED.maghrib_call,
       isha_time      = EXCLUDED.isha_time,
       isha_call      = EXCLUDED.isha_call,
       updated_at     = NOW()
     RETURNING city_id, mosque_label, reference_date, hijri_wolof,
               fajr_time, fajr_call, dhuhr_time, dhuhr_call,
               asr_time, asr_call, maghrib_time, maghrib_call,
               isha_time, isha_call, updated_at`,
    [
      'yoff',
      input.mosqueLabel,
      input.gregorian,
      input.hijriWolof,
      input.fajr.time,
      input.fajr.call,
      input.dhuhr.time,
      input.dhuhr.call,
      input.asr.time,
      input.asr.call,
      input.maghrib.time,
      input.maghrib.call,
      input.isha.time,
      input.isha.call,
    ],
  )
  return mapRow(rows[0])
}
