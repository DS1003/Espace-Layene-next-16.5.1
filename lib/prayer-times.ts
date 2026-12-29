import type { SiteLocale } from '@/components/site-architecture'

export type PrayerCity = {
  id: string
  name: Record<SiteLocale, string>
  lat: number
  lng: number
  timeZone: string
}

export type PrayerMethodId = 'mwl' | 'senegal'

export type PrayerMethod = {
  id: PrayerMethodId
  fajrAngle: number
  ishaAngle: number
  label: Record<SiteLocale, string>
}

export type PrayerName = 'fajr' | 'sunrise' | 'dhuhr' | 'asr' | 'maghrib' | 'isha'

export type PrayerTimeEntry = {
  key: PrayerName
  minutes: number
  formatted: string
  callFormatted?: string
}

export const PRAYER_CITIES: PrayerCity[] = [
  {
    id: 'yoff',
    name: {
      FR: 'Grande Mosquée Layène (Yoff)',
      AR: 'الجامع الكبير اللاييني (يوف)',
      WO: 'Jàkka ju mag Layène (Yoff)',
    },
    lat: 14.7606,
    lng: -17.4847,
    timeZone: 'Africa/Dakar',
  },
  {
    id: 'camberene',
    name: { FR: 'Cambérène (Dakar)', AR: 'كامبيرين (داكار)', WO: 'Kambereen (Dakar)' },
    lat: 14.7681,
    lng: -17.4342,
    timeZone: 'Africa/Dakar',
  },
  {
    id: 'ngor',
    name: { FR: 'Ngor (Dakar)', AR: 'نغور (داكار)', WO: 'Ngor (Dakar)' },
    lat: 14.7492,
    lng: -17.515,
    timeZone: 'Africa/Dakar',
  },
  {
    id: 'dakar',
    name: { FR: 'Dakar Plateau', AR: 'داكار بلاتو', WO: 'Dakar Plateau' },
    lat: 14.6928,
    lng: -17.4467,
    timeZone: 'Africa/Dakar',
  },
  {
    id: 'rufisque',
    name: { FR: 'Rufisque', AR: 'روفيسك', WO: 'Tëngéej (Rufisque)' },
    lat: 14.7167,
    lng: -17.2667,
    timeZone: 'Africa/Dakar',
  },
  {
    id: 'thies',
    name: { FR: 'Thiès', AR: 'تييس', WO: 'Cees' },
    lat: 14.791,
    lng: -16.9359,
    timeZone: 'Africa/Dakar',
  },
  {
    id: 'saint-louis',
    name: { FR: 'Saint-Louis', AR: 'سانت لويس', WO: 'Ndar' },
    lat: 16.0179,
    lng: -16.4896,
    timeZone: 'Africa/Dakar',
  },
  {
    id: 'touba',
    name: { FR: 'Touba', AR: 'طوبى', WO: 'Tuubaa' },
    lat: 14.85,
    lng: -15.8833,
    timeZone: 'Africa/Dakar',
  },
  {
    id: 'kaolack',
    name: { FR: 'Kaolack', AR: 'كولخ', WO: 'Kawlax' },
    lat: 14.1519,
    lng: -16.0726,
    timeZone: 'Africa/Dakar',
  },
  {
    id: 'ziguinchor',
    name: { FR: 'Ziguinchor', AR: 'زيغينشور', WO: 'Sigicoor' },
    lat: 12.5681,
    lng: -16.2719,
    timeZone: 'Africa/Dakar',
  },
  {
    id: 'paris',
    name: { FR: 'Paris', AR: 'باريس', WO: 'Pari' },
    lat: 48.8566,
    lng: 2.3522,
    timeZone: 'Europe/Paris',
  },
  {
    id: 'new-york',
    name: { FR: 'New York', AR: 'نيويورك', WO: 'New York' },
    lat: 40.7128,
    lng: -74.006,
    timeZone: 'America/New_York',
  },
]

export const PRAYER_METHODS: Record<PrayerMethodId, PrayerMethod> = {
  mwl: {
    id: 'mwl',
    fajrAngle: 18,
    ishaAngle: 17,
    label: {
      FR: 'Ligue Islamique Mondiale (18° / 17°)',
      AR: 'رابطة العالم الإسلامي (18° / 17°)',
      WO: 'Ligue Islamique Mondiale (18° / 17°)',
    },
  },
  senegal: {
    id: 'senegal',
    fajrAngle: 18,
    ishaAngle: 18,
    label: {
      FR: 'Convention 18° / 18°',
      AR: 'معيار 18° / 18°',
      WO: 'Natt 18° / 18°',
    },
  },
}

const deg2rad = (deg: number) => (deg * Math.PI) / 180
const rad2deg = (rad: number) => (rad * 180) / Math.PI
const fixAngle = (angle: number) => angle - 360 * Math.floor(angle / 360)
const fixHour = (hour: number) => hour - 24 * Math.floor(hour / 24)

/**
 * Returns the UTC offset in hours for a given calendar date and IANA timeZone.
 */
export function getTimezoneOffsetHours(year: number, month: number, day: number, timeZone: string): number {
  try {
    const noonUtc = new Date(Date.UTC(year, month - 1, day, 12, 0, 0))
    const parts = new Intl.DateTimeFormat('en-US', {
      timeZone,
      timeZoneName: 'shortOffset',
    }).formatToParts(noonUtc)
    const tzPart = parts.find((part) => part.type === 'timeZoneName')?.value ?? 'GMT'
    if (tzPart === 'GMT' || tzPart === 'UTC') return 0
    const match = tzPart.match(/GMT([+-])(\d{1,2})(?::(\d{2}))?/)
    if (!match) return 0
    const sign = match[1] === '-' ? -1 : 1
    const hours = Number.parseInt(match[2], 10)
    const mins = match[3] ? Number.parseInt(match[3], 10) : 0
    return sign * (hours + mins / 60)
  } catch {
    return 0
  }
}

function julianDay0Utc(year: number, month: number, day: number): number {
  const a = Math.floor((14 - month) / 12)
  const y = year + 4800 - a
  const m = month + 12 * a - 3
  return (
    day +
    Math.floor((153 * m + 2) / 5) +
    365 * y +
    Math.floor(y / 4) -
    Math.floor(y / 100) +
    Math.floor(y / 400) -
    32045 -
    0.5
  )
}

function solarPosition(jd: number): { decl: number; eqt: number } {
  const d = jd - 2451545.0
  const g = deg2rad(fixAngle(357.529 + 0.98560028 * d))
  const q = fixAngle(280.459 + 0.98564736 * d)
  const l = deg2rad(fixAngle(q + 1.915 * Math.sin(g) + 0.02 * Math.sin(2 * g)))
  const e = deg2rad(23.439 - 0.00000036 * d)
  const ra = rad2deg(Math.atan2(Math.cos(e) * Math.sin(l), Math.cos(l))) / 15
  const eqt = q / 15 - fixHour(ra)
  const decl = Math.asin(Math.sin(e) * Math.sin(l))
  return { decl, eqt }
}

function sunAngleOffsetHours(angleDeg: number, latRad: number, declRad: number): number {
  const num = Math.sin(deg2rad(-angleDeg)) - Math.sin(latRad) * Math.sin(declRad)
  const den = Math.cos(latRad) * Math.cos(declRad)
  const cosH = Math.max(-1, Math.min(1, num / den))
  return rad2deg(Math.acos(cosH)) / 15
}

function asrOffsetHours(factor: number, latRad: number, declRad: number): number {
  const angleRad = Math.atan(1 / (factor + Math.tan(Math.abs(latRad - declRad))))
  const num = Math.sin(angleRad) - Math.sin(latRad) * Math.sin(declRad)
  const den = Math.cos(latRad) * Math.cos(declRad)
  const cosH = Math.max(-1, Math.min(1, num / den))
  return rad2deg(Math.acos(cosH)) / 15
}

function hoursToMinutes(hours: number): number {
  const normalized = fixHour(hours)
  return Math.round(normalized * 60) % 1440
}

export function formatMinutes(totalMinutes: number): string {
  const wrapped = ((totalMinutes % 1440) + 1440) % 1440
  const hh = String(Math.floor(wrapped / 60)).padStart(2, '0')
  const mm = String(wrapped % 60).padStart(2, '0')
  return `${hh}:${mm}`
}

/**
 * Computes astronomical prayer times for a city and local calendar date (year, month 1-12, day).
 */
export function computePrayerTimes(
  city: PrayerCity,
  year: number,
  month: number,
  day: number,
  methodId: PrayerMethodId = 'mwl',
): PrayerTimeEntry[] {
  const method = PRAYER_METHODS[methodId]
  const tzOffset = getTimezoneOffsetHours(year, month, day, city.timeZone)
  const jdMidday = julianDay0Utc(year, month, day) + 0.5 - city.lng / 360
  const { decl, eqt } = solarPosition(jdMidday)
  const latRad = deg2rad(city.lat)

  const dhuhrHours = fixHour(12 + tzOffset - city.lng / 15 - eqt)
  const sunriseOffset = sunAngleOffsetHours(0.833, latRad, decl)
  const fajrOffset = sunAngleOffsetHours(method.fajrAngle, latRad, decl)
  const asrOffset = asrOffsetHours(1, latRad, decl)
  const ishaOffset = sunAngleOffsetHours(method.ishaAngle, latRad, decl)

  const entries: { key: PrayerName; hours: number }[] = [
    { key: 'fajr', hours: dhuhrHours - fajrOffset },
    { key: 'sunrise', hours: dhuhrHours - sunriseOffset },
    { key: 'dhuhr', hours: dhuhrHours },
    { key: 'asr', hours: dhuhrHours + asrOffset },
    { key: 'maghrib', hours: dhuhrHours + sunriseOffset },
    { key: 'isha', hours: dhuhrHours + ishaOffset },
  ]

  const callOffsets: Partial<Record<PrayerName, number>> = {
    fajr: -15,
    dhuhr: -30,
    asr: -10,
    maghrib: -5,
    isha: -7,
  }

  return entries.map(({ key, hours }) => {
    const minutes = hoursToMinutes(hours)
    const offset = callOffsets[key]
    return {
      key,
      minutes,
      formatted: formatMinutes(minutes),
      callFormatted: offset !== undefined ? formatMinutes(minutes + offset) : undefined,
    }
  })
}

/**
 * Returns the current minutes since midnight in the target city's timezone.
 */
export function getNowMinutesInTimeZone(date: Date, timeZone: string): {
  year: number
  month: number
  day: number
  minutes: number
} {
  try {
    const parts = new Intl.DateTimeFormat('en-CA', {
      timeZone,
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    }).formatToParts(date)
    const get = (type: string) => Number.parseInt(parts.find((p) => p.type === type)?.value ?? '0', 10)
    const hour = get('hour') % 24
    return {
      year: get('year'),
      month: get('month'),
      day: get('day'),
      minutes: hour * 60 + get('minute'),
    }
  } catch {
    return {
      year: date.getUTCFullYear(),
      month: date.getUTCMonth() + 1,
      day: date.getUTCDate(),
      minutes: date.getUTCHours() * 60 + date.getUTCMinutes(),
    }
  }
}

export type PrayerScheduleSlot = {
  time: string
  call: string
}

export type YoffPrayerSchedule = {
  cityId: string
  mosqueLabel: string
  gregorian: string
  hijriWolof: string
  fajr: PrayerScheduleSlot
  dhuhr: PrayerScheduleSlot
  asr: PrayerScheduleSlot
  maghrib: PrayerScheduleSlot
  isha: PrayerScheduleSlot
  updatedAt?: string | null
}

const CLOCK_TIME_RE = /^([01]\d|2[0-3]):([0-5]\d)$/

export function isValidClockTime(value: string): boolean {
  return CLOCK_TIME_RE.test(value)
}

export function clockTimeToMinutes(value: string): number {
  const match = value.match(CLOCK_TIME_RE)
  if (!match) return 0
  return Number.parseInt(match[1], 10) * 60 + Number.parseInt(match[2], 10)
}

export const YOFF_OFFICIAL_SCHEDULE_REF: YoffPrayerSchedule = {
  cityId: 'yoff',
  mosqueLabel: 'Grande Mosquée Layène (Yoff)',
  gregorian: '25 décembre 2026',
  hijriWolof: '15 Ndeyi Koor 1448',
  fajr: { time: '06:49', call: '06:34' },
  dhuhr: { time: '15:00', call: '14:30' },
  asr: { time: '17:30', call: '17:20' },
  maghrib: { time: '19:01', call: '18:56' },
  isha: { time: '20:03', call: '19:56' },
  updatedAt: null,
}

/**
 * Applies the official Grande Mosquée Layène (Yoff) schedule (dynamic DB override when provided,
 * otherwise the built-in official reference schedule).
 */
export function applyYoffMosqueSchedule(
  cityId: string,
  entries: PrayerTimeEntry[],
  override?: YoffPrayerSchedule | null,
): PrayerTimeEntry[] {
  if (cityId !== 'yoff') return entries
  const schedule = override ?? YOFF_OFFICIAL_SCHEDULE_REF
  return entries.map((entry) => {
    if (entry.key === 'sunrise') return entry
    const slot = schedule[entry.key]
    return {
      ...entry,
      minutes: clockTimeToMinutes(slot.time),
      formatted: slot.time,
      callFormatted: slot.call,
    }
  })
}

/**
 * Determines the next prayer (excluding sunrise unless all prayers passed) and minutes remaining.
 */
export function getNextPrayer(
  times: PrayerTimeEntry[],
  nowMinutes: number,
): { entry: PrayerTimeEntry; remainingMinutes: number } {
  const obligatory = times.filter((t) => t.key !== 'sunrise')
  const upcoming = obligatory.find((t) => t.minutes > nowMinutes)
  if (upcoming) {
    return { entry: upcoming, remainingMinutes: upcoming.minutes - nowMinutes }
  }
  const firstTomorrow = obligatory[0]
  return {
    entry: firstTomorrow,
    remainingMinutes: 1440 - nowMinutes + firstTomorrow.minutes,
  }
}
