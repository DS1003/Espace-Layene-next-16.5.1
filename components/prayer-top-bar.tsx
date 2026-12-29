'use client'

import Link from 'next/link'
import ArrowUpRight from 'reicon-react/icons/ArrowUpRight'
import MapPoint from 'reicon-react/icons/MapPoint'
import { useEffect, useState } from 'react'
import { useLocale } from '@/components/locale-provider'
import { usePrayerSchedule } from '@/components/prayer-schedule-provider'
import type { SiteLocale } from '@/components/site-architecture'
import {
  applyYoffMosqueSchedule,
  computePrayerTimes,
  getNextPrayer,
  getNowMinutesInTimeZone,
  PRAYER_CITIES,
  type PrayerName,
} from '@/lib/prayer-times'

export const PRAYER_CITY_STORAGE_KEY = 'espace-layene-prayer-city'
export const PRAYER_CITY_EVENT = 'espace-layene-city-change'

const topBarCopy: Record<
  SiteLocale,
  {
    ariaLabel: string
    inShort: (h: number, m: number) => string
    viewAll: string
    prayers: Record<Exclude<PrayerName, 'sunrise'>, string>
  }
> = {
  FR: {
    ariaLabel: 'Horaires de prière du jour',
    inShort: (h, m) => (h > 0 ? `dans ${h}h${String(m).padStart(2, '0')}` : `dans ${m} min`),
    viewAll: 'Horaires',
    prayers: {
      fajr: 'Suba',
      dhuhr: 'Tisbar',
      asr: 'Takussan',
      maghrib: 'Timis',
      isha: 'Guéé',
    },
  },
  AR: {
    ariaLabel: 'مواقيت الصلاة اليوم',
    inShort: (h, m) => (h > 0 ? `بعد ${h}س ${String(m).padStart(2, '0')}د` : `بعد ${m}د`),
    viewAll: 'المواقيت',
    prayers: {
      fajr: 'الفجر',
      dhuhr: 'الظهر',
      asr: 'العصر',
      maghrib: 'المغرب',
      isha: 'العشاء',
    },
  },
  WO: {
    ariaLabel: 'Waxtuy julli tay',
    inShort: (h, m) => (h > 0 ? `ci ${h}h${String(m).padStart(2, '0')}` : `ci ${m} sim.`),
    viewAll: 'Waxtu yi',
    prayers: {
      fajr: 'Suba',
      dhuhr: 'Tisbar',
      asr: 'Takussan',
      maghrib: 'Timis',
      isha: 'Guéé',
    },
  },
}

function getShortCityLabel(cityId: string, fullName: string, locale: SiteLocale): string {
  if (cityId === 'yoff') {
    return locale === 'AR' ? 'يوف' : 'Yoff'
  }
  return fullName.replace(/\s*\([^)]*\)/g, '').trim()
}

function formatCompactHijri(year: number, month: number, day: number, locale: SiteLocale): string | null {
  try {
    const dt = new Date(Date.UTC(year, month - 1, day, 12, 0, 0))
    const intlLocale = locale === 'AR' ? 'ar-SA-u-ca-islamic-umalqura' : 'fr-FR-u-ca-islamic-umalqura'
    return new Intl.DateTimeFormat(intlLocale, {
      timeZone: 'UTC',
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    }).format(dt)
  } catch {
    return null
  }
}

/**
 * 2027-grade top utility bar with live city switcher, Hijri date, prayer schedule, and countdown.
 */
export function PrayerTopBar() {
  const { locale } = useLocale()
  const schedule = usePrayerSchedule()
  const t = topBarCopy[locale]

  const [cityId, setCityId] = useState('yoff')
  const [now, setNow] = useState<Date | null>(null)

  useEffect(() => {
    const raf = window.requestAnimationFrame(() => {
      try {
        const saved = window.localStorage.getItem(PRAYER_CITY_STORAGE_KEY)
        if (saved && PRAYER_CITIES.some((c) => c.id === saved)) {
          setCityId(saved)
        }
      } catch {
        // Ignore storage access errors.
      }
      setNow(new Date())
    })

    const syncCity = (event: Event) => {
      const custom = event as CustomEvent<string>
      if (custom.detail && PRAYER_CITIES.some((c) => c.id === custom.detail)) {
        setCityId(custom.detail)
      }
    }

    window.addEventListener(PRAYER_CITY_EVENT, syncCity)
    const timer = window.setInterval(() => setNow(new Date()), 30000)
    return () => {
      window.cancelAnimationFrame(raf)
      window.removeEventListener(PRAYER_CITY_EVENT, syncCity)
      window.clearInterval(timer)
    }
  }, [])

  const city = PRAYER_CITIES.find((c) => c.id === cityId) ?? PRAYER_CITIES[0]
  const shortCityLabel = getShortCityLabel(city.id, city.name[locale], locale)
  const current = now
    ? getNowMinutesInTimeZone(now, city.timeZone)
    : { year: 2026, month: 12, day: 25, minutes: 0 }

  const allTimes = applyYoffMosqueSchedule(
    city.id,
    computePrayerTimes(city, current.year, current.month, current.day, 'mwl'),
    schedule,
  )
  const obligatoryTimes = allTimes.filter(
    (entry): entry is { key: Exclude<PrayerName, 'sunrise'>; minutes: number; formatted: string } =>
      entry.key !== 'sunrise',
  )
  const nextPrayer = now ? getNextPrayer(allTimes, current.minutes) : null
  const hijriLabel = now ? formatCompactHijri(current.year, current.month, current.day, locale) : null
  const countdownText = nextPrayer
    ? t.inShort(Math.floor(nextPrayer.remainingMinutes / 60), nextPrayer.remainingMinutes % 60)
    : null

  return (
    <div className="prayer-topbar" role="region" aria-label={t.ariaLabel}>
      <div className="prayer-topbar-inner">
        <div className="prayer-topbar-left">
          <Link href="/horaires-priere" className="prayer-topbar-city-badge">
            <MapPoint size={13} aria-hidden="true" />
            <span className="prayer-topbar-city-full">{city.name[locale]}</span>
            <span className="prayer-topbar-city-short">{shortCityLabel}</span>
          </Link>

          {hijriLabel ? <span className="prayer-topbar-hijri">{hijriLabel}</span> : null}
        </div>

        <Link href="/horaires-priere" className="prayer-topbar-list" aria-label={t.ariaLabel}>
          {obligatoryTimes.map((entry) => {
            const isNext = nextPrayer?.entry.key === entry.key
            return (
              <span
                key={entry.key}
                className={`prayer-topbar-item ${isNext ? 'is-next' : ''}`}
              >
                {isNext ? <span className="prayer-live-dot" aria-hidden="true" /> : null}
                <span className="prayer-topbar-name">{t.prayers[entry.key]}</span>
                <strong className="prayer-topbar-time">{entry.formatted}</strong>
              </span>
            )
          })}
        </Link>

        <Link href="/horaires-priere" className="prayer-topbar-mobile-next">
          <span className="prayer-live-dot" aria-hidden="true" />
          <span>
            {nextPrayer
              ? `${t.prayers[nextPrayer.entry.key as Exclude<PrayerName, 'sunrise'>]} ${nextPrayer.entry.formatted}`
              : `${t.prayers.fajr} ${obligatoryTimes[0]?.formatted ?? ''}`}
          </span>
          {countdownText ? <span className="prayer-topbar-countdown">{countdownText}</span> : null}
        </Link>

        <div className="prayer-topbar-right">
          {countdownText ? (
            <span className="prayer-topbar-countdown-pill">{countdownText}</span>
          ) : null}
          <Link href="/horaires-priere" className="prayer-topbar-cta">
            <span>{t.viewAll}</span>
            <ArrowUpRight size={13} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </div>
  )
}
