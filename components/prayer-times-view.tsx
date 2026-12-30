'use client'

import '@/app/styles/subpages.css'
import Image from 'next/image'
import Link from 'next/link'
import CalendarDays from 'reicon-react/icons/CalendarDays'
import ChevronLeft from 'reicon-react/icons/ChevronLeft'
import ChevronRight from 'reicon-react/icons/ChevronRight'
import Clock3 from 'reicon-react/icons/Clock3'
import CloudSun from 'reicon-react/icons/CloudSun'
import InfoCircle from 'reicon-react/icons/InfoCircle'
import MapPoint from 'reicon-react/icons/MapPoint'
import MoonStars from 'reicon-react/icons/MoonStars'
import Sun from 'reicon-react/icons/Sun'
import Sun2 from 'reicon-react/icons/Sun2'
import Sunrise from 'reicon-react/icons/Sunrise'
import Sunset from 'reicon-react/icons/Sunset'
import { useEffect, useState } from 'react'
import { useLocale } from '@/components/locale-provider'
import { usePrayerSchedule } from '@/components/prayer-schedule-provider'
import {
  PRAYER_CITY_EVENT,
  PRAYER_CITY_STORAGE_KEY,
} from '@/components/prayer-top-bar'
import ScrollReveal from '@/components/ScrollReveal'
import { type SiteLocale } from '@/components/site-architecture'
import { SiteFooter } from '@/components/site-footer'
import { SiteNavigation } from '@/components/site-navigation'
import {
  applyYoffMosqueSchedule,
  computePrayerTimes,
  getNextPrayer,
  getNowMinutesInTimeZone,
  PRAYER_CITIES,
  PRAYER_METHODS,
  type PrayerMethodId,
  type PrayerName,
  type PrayerTimeEntry,
} from '@/lib/prayer-times'

const QUICK_SITES = [
  { id: 'yoff', label: { FR: 'Yoff', AR: 'يوف', WO: 'Yoff' } },
  { id: 'camberene', label: { FR: 'Cambérène', AR: 'كامبيرين', WO: 'Kambereen' } },
  { id: 'ngor', label: { FR: 'Ngor', AR: 'نغور', WO: 'Ngor' } },
] as const

type PrayerCopy = {
  breadcrumbHome: string
  breadcrumbCurrent: string
  eyebrow: string
  title: string
  intro: string
  quickSitesLabel: string
  cityLabel: string
  methodLabel: string
  prevDay: string
  today: string
  nextDay: string
  nextPrayerLabel: string
  inDuration: (hours: number, mins: number) => string
  yoffBadge: string
  solarNote: string
  prayers: Record<PrayerName, { title: string; sub: string }>
  callLabels: Record<Exclude<PrayerName, 'sunrise'>, string>
  tableTitle: string
  otherDayNotice: string
  quoteText: string
  quoteAuthor: string
  noteTitle: string
  noteBody: string
}

const prayerCopy: Record<SiteLocale, PrayerCopy> = {
  FR: {
    breadcrumbHome: 'Accueil',
    breadcrumbCurrent: 'Horaires de prière',
    eyebrow: 'Grande Mosquée Layène · Repères quotidiens',
    title: 'Heures de prières',
    intro:
      'Consultez les horaires quotidiens (Suba, Tisbar, Takussan, Timis, Guéé) pour Yoff, Cambérène, Ngor, le Sénégal et la diaspora.',
    quickSitesLabel: 'Sites Layènes',
    cityLabel: 'Autres localités',
    methodLabel: 'Méthode de calcul',
    prevDay: 'Jour précédent',
    today: 'Aujourd’hui',
    nextDay: 'Jour suivant',
    nextPrayerLabel: 'Prochaine prière',
    inDuration: (h, m) => (h > 0 ? `dans ${h}h${String(m).padStart(2, '0')}` : `dans ${m} min`),
    yoffBadge: 'Horaires Yoff',
    solarNote: 'Repère solaire',
    prayers: {
      fajr: { title: 'Suba', sub: 'Fajr' },
      sunrise: { title: 'Lever du soleil', sub: 'Shuruq' },
      dhuhr: { title: 'Tisbar', sub: 'Dhuhr' },
      asr: { title: 'Takussan', sub: 'Asr' },
      maghrib: { title: 'Timis', sub: 'Maghrib' },
      isha: { title: 'Guéé', sub: 'Isha' },
    },
    callLabels: {
      fajr: 'Salatou',
      dhuhr: 'Appel',
      asr: 'Appel',
      maghrib: 'Appel',
      isha: 'Appel',
    },
    tableTitle: 'Horaires du jour',
    otherDayNotice: 'Prévision pour la date sélectionnée.',
    quoteText:
      '« La première chose sur laquelle on questionnera l’homme, le jour du jugement dernier, c’est l’accomplissement de la prière, ainsi que le respect de ses règles et conditions d’exécution. »',
    quoteAuthor: 'Seydina Limamou Lahi al Mahdi (PSL)',
    noteTitle: 'Précision et usage local',
    noteBody:
      'Pour Yoff, les horaires affichés suivent la fiche officielle de la Grande Mosquée Layène (15 Ndeyi Koor 1448 · 25 décembre 2026) : Suba 06:49 (Salatou 06:34), Tisbar 15:00 (Appel 14:30), Takussan 17:30 (Appel 17:20), Timis 19:01 (Appel 18:56) et Guéé 20:03 (Appel 19:56). Les autres localités sont calculées astronomiquement (rite malikite pour le Takussan).',
  },
  AR: {
    breadcrumbHome: 'الرئيسية',
    breadcrumbCurrent: 'مواقيت الصلاة',
    eyebrow: 'الجامع الكبير اللاييني · مواعيد يومية',
    title: 'مواقيت الصلاة',
    intro:
      'اطّلع على مواقيت الصلاة اليومية في يوف وكامبيرين ونغور وداكار والمدن السنغالية والمهجر.',
    quickSitesLabel: 'المواقع اللايينية',
    cityLabel: 'مدن أخرى',
    methodLabel: 'طريقة الحساب',
    prevDay: 'اليوم السابق',
    today: 'اليوم',
    nextDay: 'اليوم التالي',
    nextPrayerLabel: 'الصلاة القادمة',
    inDuration: (h, m) => (h > 0 ? `بعد ${h}س ${String(m).padStart(2, '0')}د` : `بعد ${m}د`),
    yoffBadge: 'مواقيت يوف',
    solarNote: 'شروق الشمس',
    prayers: {
      fajr: { title: 'الفجر', sub: 'Suba' },
      sunrise: { title: 'الشروق', sub: 'Shuruq' },
      dhuhr: { title: 'الظهر', sub: 'Tisbar' },
      asr: { title: 'العصر', sub: 'Takussan' },
      maghrib: { title: 'المغرب', sub: 'Timis' },
      isha: { title: 'العشاء', sub: 'Guéé' },
    },
    callLabels: {
      fajr: 'الصلاة',
      dhuhr: 'الأذان',
      asr: 'الأذان',
      maghrib: 'الأذان',
      isha: 'الأذان',
    },
    tableTitle: 'أوقات اليوم',
    otherDayNotice: 'معاينة للتاريخ المحدد.',
    quoteText:
      '« أول ما يُحاسب عليه العبد يوم القيامة الصلاة، وإتقان أركانها وشروط أدائها. »',
    quoteAuthor: 'سيدنا الإمام المهدي (عليه السلام)',
    noteTitle: 'الدقة والاعتماد المحلي',
    noteBody:
      'في يوف تُعتمد المواعيد الرسمية للجامع الكبير اللاييني (15 Ndeyi Koor 1448 · 25 ديسمبر 2026): الفجر 06:49، الظهر 15:00، العصر 17:30، المغرب 19:01، والعشاء 20:03. وتُحسب بقية المدن فلكياً وفق المذهب المالكي لصلاة العصر.',
  },
  WO: {
    breadcrumbHome: 'Dalal',
    breadcrumbCurrent: 'Waxtuy julli',
    eyebrow: 'Jàkka ju mag Layène · Waxtuy bés bi',
    title: 'Waxtuy julli',
    intro:
      'Seetal waxtuy julli yi (Suba, Tisbar, Takussan, Timis, Guéé) ngir Yoff, Kambereen, Ngor, Senegaal ak bitim-réew.',
    quickSitesLabel: 'Dëkki Layène yi',
    cityLabel: 'Yeneen dëkk',
    methodLabel: 'Anamu waññi gi',
    prevDay: 'Bés bi jiitu',
    today: 'Tay',
    nextDay: 'Bés bi ci topp',
    nextPrayerLabel: 'Julli gi topp',
    inDuration: (h, m) => (h > 0 ? `ci ${h}h${String(m).padStart(2, '0')}` : `ci ${m} sim.`),
    yoffBadge: 'Waxtuy Yoff',
    solarNote: 'Fenku jant',
    prayers: {
      fajr: { title: 'Suba', sub: 'Fajr' },
      sunrise: { title: 'Fenku jant bi', sub: 'Shuruq' },
      dhuhr: { title: 'Tisbar', sub: 'Dhuhr' },
      asr: { title: 'Takussan', sub: 'Asr' },
      maghrib: { title: 'Timis', sub: 'Maghrib' },
      isha: { title: 'Guéé', sub: 'Isha' },
    },
    callLabels: {
      fajr: 'Salatou',
      dhuhr: 'Appel',
      asr: 'Appel',
      maghrib: 'Appel',
      isha: 'Appel',
    },
    tableTitle: 'Waxtuy tay',
    otherDayNotice: 'Waxtu yi ngir bés bi nga tànn.',
    quoteText:
      '« Li ñuy njëkk a laaj nit ki bés pénc, mooy julli gi ak sàmm sarti julli gi. »',
    quoteAuthor: 'Seydina Limamou Lahi al Mahdi (PSL)',
    noteTitle: 'Seetlu ci jàkka yi',
    noteBody:
      'Ci Yoff, waxtu yi dañuy topp këyit bu bees bu Jàkka ju mag Layène (15 Ndeyi Koor 1448 · 25 décembre 2026) : Suba 06:49 (Salatou 06:34), Tisbar 15:00 (Appel 14:30), Takussan 17:30 (Appel 17:20), Timis 19:01 (Appel 18:56) ak Guéé 20:03 (Appel 19:56). Yeneen dëkk yi dañu leen waññi ci xam-xamu asamaan.',
  },
}

function PrayerMomentIcon({ prayer, size = 18 }: { prayer: PrayerName; size?: number }) {
  switch (prayer) {
    case 'fajr':
      return <Sunrise size={size} strokeWidth={1.75} aria-hidden="true" />
    case 'sunrise':
      return <Sun2 size={size} strokeWidth={1.6} aria-hidden="true" />
    case 'dhuhr':
      return <Sun size={size} strokeWidth={1.75} aria-hidden="true" />
    case 'asr':
      return <CloudSun size={size} strokeWidth={1.75} aria-hidden="true" />
    case 'maghrib':
      return <Sunset size={size} strokeWidth={1.75} aria-hidden="true" />
    case 'isha':
      return <MoonStars size={size} strokeWidth={1.75} aria-hidden="true" />
  }
}

function addDays(year: number, month: number, day: number, offset: number) {
  const dt = new Date(Date.UTC(year, month - 1, day + offset))
  return {
    year: dt.getUTCFullYear(),
    month: dt.getUTCMonth() + 1,
    day: dt.getUTCDate(),
  }
}

function formatGregorian(year: number, month: number, day: number, locale: SiteLocale): string {
  const dt = new Date(Date.UTC(year, month - 1, day, 12, 0, 0))
  const intlLocale = locale === 'AR' ? 'ar-SN' : 'fr-FR'
  const text = new Intl.DateTimeFormat(intlLocale, {
    timeZone: 'UTC',
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(dt)
  return `${text.charAt(0).toUpperCase()}${text.slice(1)}`
}

function formatHijri(year: number, month: number, day: number, locale: SiteLocale): string | null {
  try {
    const dt = new Date(Date.UTC(year, month - 1, day, 12, 0, 0))
    const intlLocale = locale === 'AR' ? 'ar-SA-u-ca-islamic-umalqura' : 'fr-FR-u-ca-islamic-umalqura'
    return new Intl.DateTimeFormat(intlLocale, {
      timeZone: 'UTC',
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    }).format(dt)
  } catch {
    return null
  }
}

function getPrayerIntervalProgress(
  times: PrayerTimeEntry[],
  nowMinutes: number,
): { prev: PrayerTimeEntry; next: PrayerTimeEntry; pct: number } | null {
  const obligatory = times.filter((item) => item.key !== 'sunrise')
  if (obligatory.length < 2) return null

  const nextIndex = obligatory.findIndex((item) => item.minutes > nowMinutes)
  if (nextIndex > 0) {
    const prev = obligatory[nextIndex - 1]
    const next = obligatory[nextIndex]
    const span = Math.max(1, next.minutes - prev.minutes)
    const pct = Math.max(3, Math.min(97, ((nowMinutes - prev.minutes) / span) * 100))
    return { prev, next, pct }
  }

  const prev = obligatory[obligatory.length - 1]
  const next = obligatory[0]
  const span = Math.max(1, 1440 - prev.minutes + next.minutes)
  const elapsed = nowMinutes >= prev.minutes ? nowMinutes - prev.minutes : 1440 - prev.minutes + nowMinutes
  const pct = Math.max(3, Math.min(97, (elapsed / span) * 100))
  return { prev, next, pct }
}

/**
 * Interactive prayer times page synced with the Grande Mosquée Layène (Yoff) schedule and global city bar.
 */
export function PrayerTimesView() {
  const { locale } = useLocale()
  const schedule = usePrayerSchedule()
  const t = prayerCopy[locale]
  const isArabic = locale === 'AR'

  const [cityId, setCityId] = useState<string>('yoff')
  const [methodId, setMethodId] = useState<PrayerMethodId>('mwl')
  const [dayOffset, setDayOffset] = useState<number>(0)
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

  function handleCityChange(nextId: string) {
    setCityId(nextId)
    try {
      window.localStorage.setItem(PRAYER_CITY_STORAGE_KEY, nextId)
    } catch {
      // Ignore storage write errors.
    }
    window.dispatchEvent(new CustomEvent(PRAYER_CITY_EVENT, { detail: nextId }))
  }

  const baseDate = now
    ? getNowMinutesInTimeZone(now, city.timeZone)
    : { year: 2026, month: 12, day: 25, minutes: 0 }

  const viewDate = addDays(baseDate.year, baseDate.month, baseDate.day, dayOffset)
  const times = applyYoffMosqueSchedule(
    city.id,
    computePrayerTimes(city, viewDate.year, viewDate.month, viewDate.day, methodId),
    schedule,
  )
  const fajrEntry = times.find((item) => item.key === 'fajr')
  const maghribEntry = times.find((item) => item.key === 'maghrib')

  const nextPrayer = now && dayOffset === 0 ? getNextPrayer(times, baseDate.minutes) : null
  const interval = now && dayOffset === 0 ? getPrayerIntervalProgress(times, baseDate.minutes) : null
  const featuredEntry = nextPrayer?.entry ?? fajrEntry ?? times[0]
  const featuredCallText =
    featuredEntry.key !== 'sunrise' && featuredEntry.callFormatted
      ? `${t.callLabels[featuredEntry.key]} ${featuredEntry.callFormatted}`
      : null

  const gregorianLabel = formatGregorian(viewDate.year, viewDate.month, viewDate.day, locale)
  const hijriLabel = formatHijri(viewDate.year, viewDate.month, viewDate.day, locale)

  return (
    <div
      id="top"
      className="site-shell structured-page"
      lang={locale.toLowerCase()}
      dir={isArabic ? 'rtl' : 'ltr'}
    >
      <SiteNavigation />

      <main id="main-content" className="structured-main">
        <section className="structured-hero prayer-hero">
          <div className="prayer-hero-bg" aria-hidden="true">
            <Image
              src="/images/bg-horaires-mosquee.jpg"
              alt=""
              fill
              priority
              sizes="100vw"
              className="prayer-hero-bg-img"
            />
          </div>
          <div className="prayer-hero-inner">
            <nav className="breadcrumb" aria-label="Breadcrumb">
              <span className="breadcrumb-item">
                <Link href="/">{t.breadcrumbHome}</Link>
                <span aria-hidden="true">/</span>
              </span>
              <span aria-current="page">{t.breadcrumbCurrent}</span>
            </nav>
            <div className="prayer-hero-grid">
              <div>
                <p className="eyebrow">
                  <span />
                  {t.eyebrow}
                </p>
                <h1>{t.title}</h1>
                <p className="structured-intro">{t.intro}</p>
              </div>
              {fajrEntry && maghribEntry ? (
                <div className="prayer-hero-summary">
                  <span className="prayer-hero-city">
                    <MapPoint size={14} aria-hidden="true" />
                    <span>{city.name[locale]}</span>
                  </span>
                  <div className="prayer-hero-bounds">
                    <span>
                      <small>{t.prayers.fajr.title}</small>
                      <strong>{fajrEntry.formatted}</strong>
                    </span>
                    <span className="prayer-hero-bounds-sep" aria-hidden="true" />
                    <span>
                      <small>{t.prayers.maghrib.title}</small>
                      <strong>{maghribEntry.formatted}</strong>
                    </span>
                  </div>
                </div>
              ) : null}
            </div>
          </div>
        </section>

        <section className="tool-section prayer-page-section" aria-label={t.title}>
          <div className="prayer-bento">
            <div className="prayer-quick-bar">
              <div className="prayer-quick-sites" role="group" aria-label={t.quickSitesLabel}>
                {QUICK_SITES.map((site) => {
                  const isActive = city.id === site.id
                  return (
                    <button
                      key={site.id}
                      type="button"
                      className={`prayer-site-chip ${isActive ? 'is-active' : ''}`}
                      aria-pressed={isActive}
                      onClick={() => handleCityChange(site.id)}
                    >
                      {site.label[locale]}
                    </button>
                  )
                })}
              </div>

              <div className="prayer-date-strip">
                <div className="prayer-date-display">
                  <CalendarDays size={15} aria-hidden="true" />
                  <div>
                    <strong>{gregorianLabel}</strong>
                    {hijriLabel ? <span>{hijriLabel}</span> : null}
                  </div>
                </div>
                <div className="prayer-date-stepper">
                  <button
                    type="button"
                    className="prayer-step-btn"
                    onClick={() => setDayOffset((d) => d - 1)}
                    aria-label={t.prevDay}
                    title={t.prevDay}
                  >
                    <ChevronLeft size={16} aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    className={`prayer-today-btn ${dayOffset === 0 ? 'is-active' : ''}`}
                    aria-pressed={dayOffset === 0}
                    onClick={() => setDayOffset(0)}
                  >
                    {t.today}
                  </button>
                  <button
                    type="button"
                    className="prayer-step-btn"
                    onClick={() => setDayOffset((d) => d + 1)}
                    aria-label={t.nextDay}
                    title={t.nextDay}
                  >
                    <ChevronRight size={16} aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>

            <div className="prayer-main-col">
              <div
                className={`prayer-next-card ${nextPrayer ? 'is-live' : ''}`}
                role="status"
                aria-live="polite"
              >
                <div className="prayer-next-top">
                  <div className="prayer-next-info">
                    <span className="prayer-next-label">
                      {nextPrayer ? <span className="prayer-live-dot" aria-hidden="true" /> : null}
                      <span>{nextPrayer ? t.nextPrayerLabel : t.otherDayNotice}</span>
                    </span>
                    <div className="prayer-next-title-row">
                      <strong className="prayer-next-name">{t.prayers[featuredEntry.key].title}</strong>
                      <span className="prayer-next-sub">{t.prayers[featuredEntry.key].sub}</span>
                    </div>
                    {featuredCallText ? (
                      <p className="prayer-next-call">{featuredCallText}</p>
                    ) : null}
                  </div>
                  <div className="prayer-next-right">
                    <span className="prayer-next-icon" aria-hidden="true">
                      <PrayerMomentIcon prayer={featuredEntry.key} size={20} />
                    </span>
                    <strong className="prayer-next-time">{featuredEntry.formatted}</strong>
                    {nextPrayer ? (
                      <span className="prayer-next-countdown">
                        {t.inDuration(
                          Math.floor(nextPrayer.remainingMinutes / 60),
                          nextPrayer.remainingMinutes % 60,
                        )}
                      </span>
                    ) : null}
                  </div>
                </div>

                {interval ? (
                  <div className="prayer-progress-wrap" aria-hidden="true">
                    <div className="prayer-progress-track">
                      <span
                        className="prayer-progress-fill"
                        style={{ width: `${interval.pct}%` }}
                      />
                    </div>
                    <div className="prayer-progress-labels">
                      <span>
                        {t.prayers[interval.prev.key].title} · {interval.prev.formatted}
                      </span>
                      <span>
                        {t.prayers[interval.next.key].title} · {interval.next.formatted}
                      </span>
                    </div>
                  </div>
                ) : null}
              </div>

              <div className="prayer-schedule-card">
                <div className="prayer-schedule-head">
                  <h2>{t.tableTitle}</h2>
                  {city.id === 'yoff' ? (
                    <span className="prayer-yoff-pill">{t.yoffBadge}</span>
                  ) : null}
                </div>
                <ul className="prayer-list">
                  {times.map((entry) => {
                    const isNext = nextPrayer?.entry.key === entry.key
                    const isSunrise = entry.key === 'sunrise'
                    const label = t.prayers[entry.key]
                    const callLabel =
                      entry.key !== 'sunrise' && entry.callFormatted
                        ? `${t.callLabels[entry.key]} ${entry.callFormatted}`
                        : null

                    return (
                      <li
                        key={entry.key}
                        className={`prayer-row ${isNext ? 'prayer-row-active' : ''} ${isSunrise ? 'is-sunrise' : ''}`}
                        aria-current={isNext ? 'time' : undefined}
                      >
                        <span className="prayer-row-icon" aria-hidden="true">
                          <PrayerMomentIcon prayer={entry.key} size={17} />
                        </span>
                        <div className="prayer-row-info">
                          <span className="prayer-row-title-line">
                            <span className="prayer-row-name">{label.title}</span>
                            {isNext ? <span className="prayer-live-dot" aria-hidden="true" /> : null}
                          </span>
                          <span className="prayer-row-meta">
                            <span>{isSunrise ? t.solarNote : label.sub}</span>
                            {callLabel ? (
                              <>
                                <span aria-hidden="true">·</span>
                                <span className="prayer-row-call">{callLabel}</span>
                              </>
                            ) : null}
                          </span>
                        </div>
                        <span className="prayer-row-time">{entry.formatted}</span>
                      </li>
                    )
                  })}
                </ul>
              </div>
            </div>

            <div className="prayer-side-col">
              <div className="prayer-settings-card">
                <div className="tool-field">
                  <label htmlFor="prayer-city">
                    <MapPoint size={14} aria-hidden="true" />
                    <span>{t.cityLabel}</span>
                  </label>
                  <select
                    id="prayer-city"
                    className="tool-select"
                    value={city.id}
                    onChange={(e) => handleCityChange(e.target.value)}
                  >
                    {PRAYER_CITIES.map((item) => (
                      <option key={item.id} value={item.id}>
                        {item.name[locale]}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="tool-field">
                  <label htmlFor="prayer-method">
                    <Clock3 size={14} aria-hidden="true" />
                    <span>{t.methodLabel}</span>
                  </label>
                  <select
                    id="prayer-method"
                    className="tool-select"
                    value={methodId}
                    onChange={(e) => setMethodId(e.target.value as PrayerMethodId)}
                  >
                    {Object.values(PRAYER_METHODS).map((method) => (
                      <option key={method.id} value={method.id}>
                        {method.label[locale]}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <blockquote className="prayer-quote">
                <ScrollReveal
                  as="p"
                  mode="scrub"
                  effect="fade"
                  highlightColor="#CEA12B"
                  enableBlur
                  blurStrength={4}
                  baseOpacity={0.22}
                  baseRotation={1}
                  baseOffset={8}
                  smoothing={0.65}
                  stagger={0.035}
                  rotationEnd="bottom bottom-=10%"
                  wordAnimationEnd="bottom bottom-=10%"
                >
                  {t.quoteText}
                </ScrollReveal>
                <cite>{t.quoteAuthor}</cite>
              </blockquote>

              <aside className="prayer-note" aria-label={t.noteTitle}>
                <InfoCircle size={17} className="prayer-note-icon" aria-hidden="true" />
                <div>
                  <h2>{t.noteTitle}</h2>
                  <p>
                    {locale === 'AR'
                      ? `في يوف تُعتمد المواعيد الرسمية للجامع الكبير اللاييني (${schedule.hijriWolof} · ${schedule.gregorian}): الفجر ${schedule.fajr.time}، الظهر ${schedule.dhuhr.time}، العصر ${schedule.asr.time}، المغرب ${schedule.maghrib.time}، والعشاء ${schedule.isha.time}. وتُحسب بقية المدن فلكياً وفق المذهب المالكي لصلاة العصر.`
                      : locale === 'WO'
                        ? `Ci Yoff, waxtu yi dañuy topp këyit bu bees bu Jàkka ju mag Layène (${schedule.hijriWolof} · ${schedule.gregorian}) : Suba ${schedule.fajr.time} (Salatou ${schedule.fajr.call}), Tisbar ${schedule.dhuhr.time} (Appel ${schedule.dhuhr.call}), Takussan ${schedule.asr.time} (Appel ${schedule.asr.call}), Timis ${schedule.maghrib.time} (Appel ${schedule.maghrib.call}) ak Guéé ${schedule.isha.time} (Appel ${schedule.isha.call}). Yeneen dëkk yi dañu leen waññi ci xam-xamu asamaan.`
                        : `Pour Yoff, les horaires affichés suivent la fiche officielle de la Grande Mosquée Layène (${schedule.hijriWolof} · ${schedule.gregorian}) : Suba ${schedule.fajr.time} (Salatou ${schedule.fajr.call}), Tisbar ${schedule.dhuhr.time} (Appel ${schedule.dhuhr.call}), Takussan ${schedule.asr.time} (Appel ${schedule.asr.call}), Timis ${schedule.maghrib.time} (Appel ${schedule.maghrib.call}) et Guéé ${schedule.isha.time} (Appel ${schedule.isha.call}). Les autres localités sont calculées astronomiquement (rite malikite pour le Takussan).`}
                  </p>
                </div>
              </aside>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  )
}
