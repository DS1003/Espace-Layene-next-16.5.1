'use client'

import Link from 'next/link'
import CalendarDays from 'reicon-react/icons/CalendarDays'
import ChevronLeft from 'reicon-react/icons/ChevronLeft'
import ChevronRight from 'reicon-react/icons/ChevronRight'
import Clock3 from 'reicon-react/icons/Clock3'
import MapPoint from 'reicon-react/icons/MapPoint'
import { useEffect, useState } from 'react'
import { useLocale } from '@/components/locale-provider'
import ScrollReveal from '@/components/ScrollReveal'
import { type SiteLocale } from '@/components/site-architecture'
import { SiteFooter } from '@/components/site-footer'
import { SiteNavigation } from '@/components/site-navigation'
import {
  computePrayerTimes,
  getNextPrayer,
  getNowMinutesInTimeZone,
  PRAYER_CITIES,
  PRAYER_METHODS,
  type PrayerMethodId,
  type PrayerName,
} from '@/lib/prayer-times'

import {
  PRAYER_CITY_EVENT,
  PRAYER_CITY_STORAGE_KEY,
} from '@/components/prayer-top-bar'

type PrayerCopy = {
  breadcrumbHome: string
  breadcrumbCurrent: string
  eyebrow: string
  title: string
  intro: string
  cityLabel: string
  methodLabel: string
  prevDay: string
  today: string
  nextDay: string
  nextPrayerLabel: string
  inDuration: (hours: number, mins: number) => string
  prayers: Record<PrayerName, string>
  callLabels: Record<Exclude<PrayerName, 'sunrise'>, string>
  tableTitle: string
  quoteText: string
  quoteAuthor: string
  noteTitle: string
  noteBody: string
}

const prayerCopy: Record<SiteLocale, PrayerCopy> = {
  FR: {
    breadcrumbHome: 'Accueil',
    breadcrumbCurrent: 'Horaires de prière',
    eyebrow: 'GRANDE MOSQUÉE LAYÈNE · #FARLOOTI CI APPEL BI',
    title: 'Heures de prières',
    intro:
      'Consultez les horaires de prière (Suba, Tisbar, Takussan, Timis, Guéé) pour la Grande Mosquée Layène, le Sénégal et la diaspora.',
    cityLabel: 'Localité',
    methodLabel: 'Méthode de calcul',
    prevDay: 'Jour précédent',
    today: 'Aujourd’hui',
    nextDay: 'Jour suivant',
    nextPrayerLabel: 'Prochaine prière',
    inDuration: (h, m) => (h > 0 ? `dans ${h} h ${String(m).padStart(2, '0')} min` : `dans ${m} min`),
    prayers: {
      fajr: 'Suba',
      sunrise: 'Lever du soleil',
      dhuhr: 'Tisbar',
      asr: 'Takussan',
      maghrib: 'Timis',
      isha: 'Guéé',
    },
    callLabels: {
      fajr: 'Salatou',
      dhuhr: 'Appel',
      asr: 'Appel',
      maghrib: 'Appel',
      isha: 'Appel',
    },
    tableTitle: 'Horaires du jour',
    quoteText:
      '« La première chose sur laquelle on questionnera l’homme, le jour du jugement dernier, c’est l’accomplissement de la prière, ainsi que le respect de ses règles et conditions d’exécution. »',
    quoteAuthor: 'Seydina Limamou Lahi al Mahdi (PSL)',
    noteTitle: 'Précision et usage local',
    noteBody:
      'Ces horaires sont issus d’un calcul astronomique (rite malikite pour le Takussan). Référez-vous aux appels de la Grande Mosquée Layène et des mosquées locales en cas de décalage de quelques minutes.',
  },
  AR: {
    breadcrumbHome: 'الرئيسية',
    breadcrumbCurrent: 'مواقيت الصلاة',
    eyebrow: 'الجامع الكبير اللاييني',
    title: 'مواقيت الصلاة',
    intro:
      'اطّلع على مواقيت الصلاة المحسوبة للجامع الكبير اللاييني (يوف) وكامبيرين وداكار والمدن السنغالية والمهجر.',
    cityLabel: 'المدينة',
    methodLabel: 'طريقة الحساب',
    prevDay: 'اليوم السابق',
    today: 'اليوم',
    nextDay: 'اليوم التالي',
    nextPrayerLabel: 'الصلاة القادمة',
    inDuration: (h, m) => (h > 0 ? `بعد ${h} س ${String(m).padStart(2, '0')} د` : `بعد ${m} دقيقة`),
    prayers: {
      fajr: 'الفجر (Suba)',
      sunrise: 'الشروق',
      dhuhr: 'الظهر (Tisbar)',
      asr: 'العصر (Takussan)',
      maghrib: 'المغرب (Timis)',
      isha: 'العشاء (Guéé)',
    },
    callLabels: {
      fajr: 'الصلاة',
      dhuhr: 'الأذان',
      asr: 'الأذان',
      maghrib: 'الأذان',
      isha: 'الأذان',
    },
    tableTitle: 'أوقات اليوم',
    quoteText:
      '« أول ما يُحاسب عليه العبد يوم القيامة الصلاة، وإتقان أركانها وشروط أدائها. »',
    quoteAuthor: 'سيدنا الإمام المهدي (عليه السلام)',
    noteTitle: 'الدقة والاعتماد المحلي',
    noteBody:
      'تُحسب هذه المواقيت فلكياً (وفق المذهب المالكي لصلاة العصر). يُرجى مراعاة أذان الجامع الكبير اللاييني والمساجد المحلية عند وجود فارق بسيط.',
  },
  WO: {
    breadcrumbHome: 'Dalal',
    breadcrumbCurrent: 'Waxtuy julli',
    eyebrow: 'JÀKKA JU MAG LAYÈNE · #FARLOOTI CI APPEL BI',
    title: 'Waxtuy julli',
    intro:
      'Seetal waxtuy julli yi (Suba, Tisbar, Takussan, Timis, Guéé) ngir Jàkka ju mag Layène, dëkki Senegaal yi ak bitim-réew.',
    cityLabel: 'Dëkk bi',
    methodLabel: 'Anamu waññi gi',
    prevDay: 'Bés bi jiitu',
    today: 'Tay',
    nextDay: 'Bés bi ci topp',
    nextPrayerLabel: 'Julli gi topp',
    inDuration: (h, m) => (h > 0 ? `ci ${h} waxtu ${String(m).padStart(2, '0')} sim.` : `ci ${m} simili`),
    prayers: {
      fajr: 'Suba',
      sunrise: 'Fenku jant bi',
      dhuhr: 'Tisbar',
      asr: 'Takussan',
      maghrib: 'Timis',
      isha: 'Guéé',
    },
    callLabels: {
      fajr: 'Salatou',
      dhuhr: 'Appel',
      asr: 'Appel',
      maghrib: 'Appel',
      isha: 'Appel',
    },
    tableTitle: 'Waxtuy tay',
    quoteText:
      '« Li ñuy njëkk a laaj nit ki bés pénc, mooy julli gi ak sàmm sarti julli gi. »',
    quoteAuthor: 'Seydina Limamou Lahi al Mahdi (PSL)',
    noteTitle: 'Seetlu ci jàkka yi',
    noteBody:
      'Waxtu yii dañu ko waññi ci xam-xamu asamaan (ci yoonu Maliki ngir Takussan). Toppal noddu Jàkka ju mag Layène ci Yoff walla jàkka yi ci sa gox su fekkee am na lu ko wuute ci ay simili.',
  },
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
  return new Intl.DateTimeFormat(intlLocale, {
    timeZone: 'UTC',
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(dt)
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

/**
 * Interactive prayer times viewer with city selector, date navigation, Hijri date, and live countdown.
 */
export function PrayerTimesView() {
  const { locale } = useLocale()
  const t = prayerCopy[locale]
  const isArabic = locale === 'AR'

  const [cityId, setCityId] = useState<string>('yoff')
  const [methodId, setMethodId] = useState<PrayerMethodId>('mwl')
  const [dayOffset, setDayOffset] = useState<number>(0)
  const [now, setNow] = useState<Date | null>(null)

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(PRAYER_CITY_STORAGE_KEY)
      if (saved && PRAYER_CITIES.some((c) => c.id === saved)) {
        setCityId(saved)
      }
    } catch {
      // Ignore storage access errors.
    }

    const syncCity = (event: Event) => {
      const custom = event as CustomEvent<string>
      if (custom.detail && PRAYER_CITIES.some((c) => c.id === custom.detail)) {
        setCityId(custom.detail)
      }
    }

    window.addEventListener(PRAYER_CITY_EVENT, syncCity)
    setNow(new Date())
    const timer = window.setInterval(() => setNow(new Date()), 30000)
    return () => {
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
    : { year: 2026, month: 12, day: 12, minutes: 0 }

  const viewDate = addDays(baseDate.year, baseDate.month, baseDate.day, dayOffset)
  const times = computePrayerTimes(city, viewDate.year, viewDate.month, viewDate.day, methodId)
  const nextPrayer = now && dayOffset === 0 ? getNextPrayer(times, baseDate.minutes) : null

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
        <section className="structured-hero">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <span className="breadcrumb-item">
              <Link href="/">{t.breadcrumbHome}</Link>
              <span aria-hidden="true">/</span>
            </span>
            <span aria-current="page">{t.breadcrumbCurrent}</span>
          </nav>
          <p className="eyebrow">
            <span />
            {t.eyebrow}
          </p>
          <h1>{t.title}</h1>
          <p className="structured-intro">{t.intro}</p>
        </section>

        <section className="tool-section" aria-label={t.title}>
          <div className="prayer-toolbar tool-card">
            <div className="tool-field">
              <label htmlFor="prayer-city">
                <MapPoint size={15} aria-hidden="true" />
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
                <Clock3 size={15} aria-hidden="true" />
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

            <div className="prayer-date-nav">
              <div className="prayer-date-display">
                <CalendarDays size={16} aria-hidden="true" />
                <div>
                  <strong>{gregorianLabel}</strong>
                  {hijriLabel ? <span>{hijriLabel}</span> : null}
                </div>
              </div>
              <div className="prayer-date-buttons">
                <button
                  type="button"
                  className="tool-toggle-btn"
                  onClick={() => setDayOffset((d) => d - 1)}
                  aria-label={t.prevDay}
                >
                  <ChevronLeft size={16} aria-hidden="true" />
                  <span>{t.prevDay}</span>
                </button>
                <button
                  type="button"
                  className="tool-toggle-btn"
                  aria-pressed={dayOffset === 0}
                  onClick={() => setDayOffset(0)}
                >
                  {t.today}
                </button>
                <button
                  type="button"
                  className="tool-toggle-btn"
                  onClick={() => setDayOffset((d) => d + 1)}
                  aria-label={t.nextDay}
                >
                  <span>{t.nextDay}</span>
                  <ChevronRight size={16} aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>

          {nextPrayer ? (
            <div className="prayer-next-banner" role="status" aria-live="polite">
              <div>
                <span className="prayer-next-label">{t.nextPrayerLabel}</span>
                <strong className="prayer-next-name">{t.prayers[nextPrayer.entry.key]}</strong>
              </div>
              <div className="prayer-next-time-group">
                <span className="prayer-next-time">{nextPrayer.entry.formatted}</span>
                <span className="prayer-next-countdown">
                  {t.inDuration(
                    Math.floor(nextPrayer.remainingMinutes / 60),
                    nextPrayer.remainingMinutes % 60,
                  )}
                </span>
              </div>
            </div>
          ) : null}

          <div className="tool-card prayer-schedule-card">
            <h2>{t.tableTitle}</h2>
            <ul className="prayer-list">
              {times.map((entry) => {
                const isNext = nextPrayer?.entry.key === entry.key
                const callLabel =
                  entry.key !== 'sunrise' && entry.callFormatted
                    ? `${t.callLabels[entry.key]} ${entry.callFormatted}`
                    : null
                return (
                  <li
                    key={entry.key}
                    className={`prayer-row ${isNext ? 'prayer-row-active' : ''}`}
                  >
                    <div className="prayer-row-main">
                      <span className="prayer-row-name">{t.prayers[entry.key]}</span>
                      {callLabel ? <span className="prayer-call-pill">{callLabel}</span> : null}
                    </div>
                    <span className="prayer-row-time">{entry.formatted}</span>
                  </li>
                )
              })}
            </ul>
          </div>

          <blockquote className="prayer-quote">
            <ScrollReveal
              as="p"
              mode="scrub"
              effect="fade"
              highlightColor="#F2D67D"
              enableBlur
              blurStrength={4}
              baseOpacity={0.18}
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

          <aside className="tool-disclaimer" aria-label={t.noteTitle}>
            <span className="editorial-validation-mark" aria-hidden="true">i</span>
            <div>
              <h2>{t.noteTitle}</h2>
              <p>{t.noteBody}</p>
            </div>
          </aside>
        </section>
      </main>

      <SiteFooter />
    </div>
  )
}
