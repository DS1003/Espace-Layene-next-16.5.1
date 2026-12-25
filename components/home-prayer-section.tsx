'use client'

import Image from 'next/image'
import Link from 'next/link'
import ArrowUpRight from 'reicon-react/icons/ArrowUpRight'
import CloudSun from 'reicon-react/icons/CloudSun'
import MapPoint from 'reicon-react/icons/MapPoint'
import MoonStars from 'reicon-react/icons/MoonStars'
import Sun from 'reicon-react/icons/Sun'
import Sunrise from 'reicon-react/icons/Sunrise'
import Sunset from 'reicon-react/icons/Sunset'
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

function PrayerMomentIcon({ prayer, size = 18 }: { prayer: ObligatoryPrayer; size?: number }) {
  switch (prayer) {
    case 'fajr':
      return <Sunrise size={size} strokeWidth={1.8} aria-hidden="true" />
    case 'dhuhr':
      return <Sun size={size} strokeWidth={1.8} aria-hidden="true" />
    case 'asr':
      return <CloudSun size={size} strokeWidth={1.8} aria-hidden="true" />
    case 'maghrib':
      return <Sunset size={size} strokeWidth={1.8} aria-hidden="true" />
    case 'isha':
      return <MoonStars size={size} strokeWidth={1.8} aria-hidden="true" />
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

  const featuredEntry =
    (nextPrayer ? obligatoryTimes.find((entry) => entry.key === nextPrayer.entry.key) : undefined) ??
    (now ? obligatoryTimes.find((entry) => entry.minutes > current.minutes) : undefined) ??
    fajrEntry ??
    obligatoryTimes[0]
  const featuredLabel = t.prayers[featuredEntry.key]
  const isFeaturedLiveNext = nextPrayer?.entry.key === featuredEntry.key
  const featuredCallText = featuredEntry.callFormatted
    ? `${featuredEntry.key === 'fajr' ? t.salatouLabel : t.appelLabel} ${featuredEntry.callFormatted}`
    : featuredLabel.sub

  return (
    <section
      className="home-prayer-section section-pad"
      id="horaires"
      aria-labelledby="home-prayer-title"
    >
      <div className="home-prayer-bg" aria-hidden="true">
        <Image
          src="/images/bg-horaires-mosquee.jpg"
          alt=""
          fill
          sizes="100vw"
          className="home-prayer-bg-img"
        />
      </div>

      <MotionReveal className="home-prayer-header" y={18}>
        <div className="home-prayer-title-block">
          <p className="eyebrow">
            <span />
            {t.eyebrow}
          </p>
          <h2 id="home-prayer-title">
            <MapPoint size={20} className="home-prayer-title-pin" aria-hidden="true" />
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

      <div className="home-prayer-mobile">
        <article className={`home-prayer-hero-mobile ${isFeaturedLiveNext ? 'is-next' : ''}`}>
          <div className="home-prayer-hero-main">
            <div className="home-prayer-hero-kicker">
              {isFeaturedLiveNext ? (
                <span className="home-prayer-next-badge">
                  <span className="prayer-live-dot" aria-hidden="true" />
                  {t.nextBadge}
                </span>
              ) : (
                <span className="home-prayer-sub-label">{featuredLabel.sub}</span>
              )}
            </div>
            <h3>{featuredLabel.title}</h3>
            <p className="home-prayer-hero-meta">
              <span>{featuredCallText}</span>
              {isFeaturedLiveNext && countdownText ? (
                <>
                  <span className="home-prayer-hero-sep" aria-hidden="true">
                    ·
                  </span>
                  <span className="home-prayer-card-countdown">{countdownText}</span>
                </>
              ) : null}
            </p>
          </div>
          <div className="home-prayer-hero-side">
            <span className="home-prayer-hero-icon" aria-hidden="true">
              <PrayerMomentIcon prayer={featuredEntry.key} size={18} />
            </span>
            <strong className="home-prayer-hero-time">{featuredEntry.formatted}</strong>
          </div>
        </article>

        <ul className="home-prayer-list-mobile" aria-label={t.eyebrow}>
          {obligatoryTimes.map((entry) => {
            const isNext = nextPrayer?.entry.key === entry.key
            const label = t.prayers[entry.key]
            const callText = entry.callFormatted
              ? `${entry.key === 'fajr' ? t.salatouLabel : t.appelLabel} ${entry.callFormatted}`
              : label.sub

            return (
              <li
                key={entry.key}
                className={`home-prayer-row-mobile ${isNext ? 'is-next' : ''}`}
                aria-current={isNext ? 'time' : undefined}
              >
                <span className="home-prayer-row-icon" aria-hidden="true">
                  <PrayerMomentIcon prayer={entry.key} size={17} />
                </span>
                <div className="home-prayer-row-info">
                  <span className="home-prayer-row-name">
                    <strong>{label.title}</strong>
                    {isNext ? <span className="prayer-live-dot" aria-hidden="true" /> : null}
                  </span>
                  <span className="home-prayer-row-sub">
                    {entry.callFormatted ? `${label.sub} · ${callText}` : label.sub}
                  </span>
                </div>
                <strong className="home-prayer-row-time">{entry.formatted}</strong>
              </li>
            )
          })}
        </ul>
      </div>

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
