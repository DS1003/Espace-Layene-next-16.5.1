'use client'

import Link from 'next/link'
import { ArrowUpRight, CloudSun, MapPin, MoonStar, Sun, Sunrise, Sunset } from 'lucide-react'
import { useEffect, useState } from 'react'
import { MotionReveal, MotionStagger, MotionStaggerItem } from '@/components/motion-reveal'
import type { SiteLocale } from '@/components/site-architecture'
import {
  computePrayerTimes,
  getNextPrayer,
  getNowMinutesInTimeZone,
  PRAYER_CITIES,
  type PrayerName,
  type PrayerTimeEntry,
} from '@/lib/prayer-times'

type ObligatoryPrayer = Exclude<PrayerName, 'sunrise'>

type HomePrayerCopy = {
  eyebrow: string
  mosqueName: string
  methodBadge: string
  nextBadge: string
  inShort: (h: number, m: number) => string
  sahurLabel: string
  iftarLabel: string
  salatouLabel: string
  appelLabel: string
  quote: string
  quoteAuthor: string
  cta: string
  prayers: Record<ObligatoryPrayer, { title: string; sub: string }>
}

const copy: Record<SiteLocale, HomePrayerCopy> = {
  FR: {
    eyebrow: 'Heures de prières',
    mosqueName: 'Grande Mosquée Layène (Yoff)',
    methodBadge: 'Yoff · Repères quotidiens',
    nextBadge: 'Prochaine',
    inShort: (h, m) => (h > 0 ? `dans ${h}h${String(m).padStart(2, '0')}` : `dans ${m} min`),
    sahurLabel: 'Suba',
    iftarLabel: 'Timis',
    salatouLabel: 'Salatou',
    appelLabel: 'Appel',
    quote:
      'Celui qui sous-estime la prière est un destructeur de la religion de Dieu. Cependant, les prières de celui qui ne paie pas la Zakat de sa fortune ne seront pas agréées.',
    quoteAuthor: 'Seydina Limamou Lahi al Mahdi (PSL)',
    cta: 'Calendrier complet & détails',
    prayers: {
      fajr: { title: 'Suba', sub: 'Fajr' },
      dhuhr: { title: 'Tisbar', sub: 'Dhuhr' },
      asr: { title: 'Takussan', sub: 'Asr' },
      maghrib: { title: 'Timis', sub: 'Maghrib' },
      isha: { title: 'Guéé', sub: 'Isha' },
    },
  },
  AR: {
    eyebrow: 'مواقيت الصلاة',
    mosqueName: 'الجامع الكبير اللاييني (يوف)',
    methodBadge: 'يوف · مواعيد يومية',
    nextBadge: 'التالية',
    inShort: (h, m) => (h > 0 ? `بعد ${h}س ${String(m).padStart(2, '0')}د` : `بعد ${m}د`),
    sahurLabel: 'الفجر',
    iftarLabel: 'المغرب',
    salatouLabel: 'صلاة',
    appelLabel: 'الأذان',
    quote:
      'من استهان بالصلاة فهو هادمٌ لدين الله، غير أن صلاة من لا يؤدّي زكاة ماله لا تُقبل.',
    quoteAuthor: 'سيدنا الإمام المهدي عليه السلام',
    cta: 'التقويم الكامل والتفاصيل',
    prayers: {
      fajr: { title: 'الفجر', sub: 'الصبح' },
      dhuhr: { title: 'الظهر', sub: 'الظهر' },
      asr: { title: 'العصر', sub: 'العصر' },
      maghrib: { title: 'المغرب', sub: 'المغرب' },
      isha: { title: 'العشاء', sub: 'العشاء' },
    },
  },
  WO: {
    eyebrow: 'Waxtuy julli',
    mosqueName: 'Jàkka ju mag Layène (Yoff)',
    methodBadge: 'Yoff · Waxtuy bés bi',
    nextBadge: 'Ci topp',
    inShort: (h, m) => (h > 0 ? `ci ${h}h${String(m).padStart(2, '0')}` : `ci ${m} sim.`),
    sahurLabel: 'Suba',
    iftarLabel: 'Timis',
    salatouLabel: 'Salatou',
    appelLabel: 'Appel',
    quote:
      'Ku xeeb julli dafay yàq diiney Yàlla. Waaye julliy ku dul génne asakay alalam du nangu.',
    quoteAuthor: 'Seydina Limamou Lahi al Mahdi (PSL)',
    cta: 'Seet waxtu yi ci lépp',
    prayers: {
      fajr: { title: 'Suba', sub: 'Fajr' },
      dhuhr: { title: 'Tisbar', sub: 'Dhuhr' },
      asr: { title: 'Takussan', sub: 'Asr' },
      maghrib: { title: 'Timis', sub: 'Maghrib' },
      isha: { title: 'Guéé', sub: 'Isha' },
    },
  },
}

function PrayerMomentIcon({ prayer }: { prayer: ObligatoryPrayer }) {
  switch (prayer) {
    case 'fajr':
      return <Sunrise size={18} strokeWidth={1.8} aria-hidden="true" />
    case 'dhuhr':
      return <Sun size={18} strokeWidth={1.8} aria-hidden="true" />
    case 'asr':
      return <CloudSun size={18} strokeWidth={1.8} aria-hidden="true" />
    case 'maghrib':
      return <Sunset size={18} strokeWidth={1.8} aria-hidden="true" />
    case 'isha':
      return <MoonStar size={18} strokeWidth={1.8} aria-hidden="true" />
  }
}

function formatFullDates(year: number, month: number, day: number, locale: SiteLocale) {
  try {
    const dt = new Date(Date.UTC(year, month - 1, day, 12, 0, 0))
    const lang = locale === 'AR' ? 'ar-SA' : 'fr-FR'
    const greg = new Intl.DateTimeFormat(lang, {
      timeZone: 'UTC',
      weekday: 'long',
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    }).format(dt)
    const hijri = new Intl.DateTimeFormat(`${lang}-u-ca-islamic-umalqura`, {
      timeZone: 'UTC',
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    }).format(dt)
    return `${greg.charAt(0).toUpperCase()}${greg.slice(1)} · ${hijri}`
  } catch {
    return ''
  }
}

/**
 * Applies the official Grande Mosquée Layène (Yoff) fixed jama'ah times for Tisbar (15:00) & Takussan (17:30).
 */
function applyMosqueSchedule(entries: PrayerTimeEntry[]): PrayerTimeEntry[] {
  return entries.map((entry) => {
    if (entry.key === 'dhuhr') {
      return { ...entry, minutes: 15 * 60, formatted: '15:00', callFormatted: '14:30' }
    }
    if (entry.key === 'asr') {
      return { ...entry, minutes: 17 * 60 + 30, formatted: '17:30', callFormatted: '17:20' }
    }
    return entry
  })
}

/**
 * Homepage prayer times showcase aligned with the Grande Mosquée Layène schedule and Espace Layène DA.
 */
export function HomePrayerSection({ locale }: { locale: SiteLocale }) {
  const t = copy[locale]
  const [now, setNow] = useState<Date | null>(null)

  useEffect(() => {
    setNow(new Date())
    const timer = window.setInterval(() => setNow(new Date()), 30000)
    return () => window.clearInterval(timer)
  }, [])

  const yoffCity = PRAYER_CITIES[0]
  const current = now
    ? getNowMinutesInTimeZone(now, yoffCity.timeZone)
    : { year: 2026, month: 12, day: 17, minutes: 0 }

  const allTimes = applyMosqueSchedule(
    computePrayerTimes(yoffCity, current.year, current.month, current.day, 'mwl'),
  )
  const obligatoryTimes = allTimes.filter(
    (entry): entry is { key: ObligatoryPrayer; minutes: number; formatted: string; callFormatted?: string } =>
      entry.key !== 'sunrise',
  )

  const fajrEntry = obligatoryTimes.find((e) => e.key === 'fajr')
  const maghribEntry = obligatoryTimes.find((e) => e.key === 'maghrib')

  const nextPrayer = now ? getNextPrayer(allTimes, current.minutes) : null
  const nextMinutes = nextPrayer?.remainingMinutes ?? 0
  const countdownText = nextPrayer
    ? t.inShort(Math.floor(nextMinutes / 60), nextMinutes % 60)
    : ''
  const dateLabel = formatFullDates(current.year, current.month, current.day, locale)

  return (
    <section
      className="home-prayer-section section-pad"
      id="horaires"
      aria-labelledby="home-prayer-title"
    >
      <svg
        className="home-prayer-silhouette"
        viewBox="0 0 1200 180"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path d="M0 180V135h55v-22h18l7-24 7 24h18v22h60V98c0-26 24-44 45-52 21 8 45 26 45 52v37h75v-18h20v-42l8-28 8 28v42h20v18h88V90c0-32 32-56 64-66 32 10 64 34 64 66v45h72v-24h18v-54l7-26 7 26v54h18v24h85v-34c0-20 18-34 36-40 18 6 36 20 36 40v34h76v-16h16v-38l6-22 6 22v38h16v16h78V180H0Z" />
      </svg>

      <MotionReveal className="home-prayer-header" y={18}>
        <div className="home-prayer-title-block">
          <p className="eyebrow">
            <span />
            {t.eyebrow}
          </p>
          <h2 id="home-prayer-title">
            <MapPin size={22} className="home-prayer-title-pin" aria-hidden="true" />
            <span>{t.mosqueName}</span>
          </h2>
        </div>

        <div className="home-prayer-meta-block">
          {dateLabel ? <p className="home-prayer-date">{dateLabel}</p> : null}
          <div className="home-prayer-badges">
            <span className="home-prayer-method">{t.methodBadge}</span>
            {fajrEntry && maghribEntry ? (
              <span className="home-prayer-fasting">
                {t.sahurLabel} {fajrEntry.formatted} · {t.iftarLabel} {maghribEntry.formatted}
              </span>
            ) : null}
          </div>
        </div>
      </MotionReveal>

      <MotionStagger className="home-prayer-cards" stagger={0.06}>
        {obligatoryTimes.map((entry) => {
          const isNext = nextPrayer?.entry.key === entry.key
          const label = t.prayers[entry.key]
          const callText = entry.callFormatted
            ? `${entry.key === 'fajr' ? t.salatouLabel : t.appelLabel} ${entry.callFormatted}`
            : label.sub

          return (
            <MotionStaggerItem key={entry.key} className="home-prayer-card-slot">
              <article className={`home-prayer-card ${isNext ? 'is-next' : ''}`}>
                <div className="home-prayer-card-head">
                  {isNext ? (
                    <span className="home-prayer-next-badge">
                      <span className="prayer-live-dot" aria-hidden="true" />
                      {t.nextBadge}
                    </span>
                  ) : (
                    <span className="home-prayer-sub-label">{label.sub}</span>
                  )}
                  <span className="home-prayer-card-icon">
                    <PrayerMomentIcon prayer={entry.key} />
                  </span>
                </div>

                <h3>{label.title}</h3>
                <strong className="home-prayer-card-time">{entry.formatted}</strong>

                <div className="home-prayer-card-foot">
                  <span className="home-prayer-card-call">{callText}</span>
                  {isNext && countdownText ? (
                    <span className="home-prayer-card-countdown">{countdownText}</span>
                  ) : null}
                </div>
              </article>
            </MotionStaggerItem>
          )
        })}
      </MotionStagger>

      <div className="home-prayer-bottom">
        <blockquote className="home-prayer-quote">
          <p>« {t.quote} »</p>
          <footer>{t.quoteAuthor}</footer>
        </blockquote>
        <Link href="/horaires-priere" className="home-prayer-more">
          <span>{t.cta}</span>
          <ArrowUpRight size={15} aria-hidden="true" />
        </Link>
      </div>
    </section>
  )
}
