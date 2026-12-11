'use client'

import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { CampaignJourney, CampaignTimeline, TransmissionFormats } from '@/components/campaign-sections'
import { HomeHighlights } from '@/components/home-highlights'
import { useLocale } from '@/components/locale-provider'
import { SiteFooter } from '@/components/site-footer'
import { SiteNavigation } from '@/components/site-navigation'
import { StatisticsStrip } from '@/components/statistics-strip'

const copy = {
  FR: {
    eyebrow: 'Une mémoire vivante, un héritage à transmettre',
    title: 'La transmission,\nau cœur de notre histoire.',
    intro: 'Espace Layène rassemble, préserve et partage les ressources de la communauté — pour que chaque génération puisse découvrir un héritage vivant.',
    explore: 'Découvrir notre mission',
    library: 'Explorer les ressources',
    note: 'Une plateforme au service de la mémoire et de la transmission',
    sectionLabel: 'NOTRE RAISON D’ÊTRE',
    sectionTitle: 'Faire vivre la mémoire.\nOuvrir le chemin.',
    sectionBody: 'Connaître l’histoire, comprendre les enseignements et transmettre l’héritage de Seydina Limamou Lahi aux générations présentes et futures.',
    posterAlt: 'Affiche de l’Appel 2026 avec un chapelet et l’identité d’Espace Layène.',
    missionCaption: 'APPEL 2026 · TRANSMISSION',
    principles: [
      ['01', 'Préserver', 'Constituer une mémoire numérique durable, organisée et accessible.'],
      ['02', 'Transmettre', 'Rendre les ressources plus faciles à découvrir et à partager.'],
      ['03', 'Rassembler', 'Créer un espace de transmission ouvert à toutes les générations.'],
    ],
    libraryEyebrow: 'LA MÉMOIRE EN PARTAGE',
    libraryTitle: 'Un espace pour\napprendre et découvrir.',
    libraryBody: 'La bibliothèque numérique a vocation à réunir sermons, ibadates, archives et ressources audiovisuelles, avec le soin et les références qu’ils méritent.',
    libraryLink: 'Découvrir la bibliothèque',
    eventLabel: 'TEMPS FORT',
    eventTitle: 'L’Appel, un rendez-vous de transmission.',
    eventBody: 'À l’occasion de l’Appel, Espace Layène accompagne la mobilisation par des contenus utiles, des repères partagés et une mémoire qui se prolonge.',
    cta: 'Suivre les actualités',
  },
  AR: {
    eyebrow: 'ذاكرة حيّة وإرث للأجيال',
    title: 'رسالةٌ متواصلة،\nوجذورٌ لا تُنسى.',
    intro: 'يجمع فضاء لايين موارد الجماعة ويحفظها ويشاركها، كي تكتشف الأجيال إرثًا حيًا.',
    explore: 'اكتشف رسالتنا',
    library: 'اكتشف الموارد',
    note: 'منصة لخدمة الذاكرة ونقل الإرث',
    sectionLabel: 'رسالتنا',
    sectionTitle: 'نحفظ الذاكرة،\nونفتح الطريق.',
    sectionBody: 'معرفة التاريخ وفهم التعاليم ونقل إرث سيدنا الإمام لامَن لحجي إلى الأجيال الحاضرة والقادمة.',
    posterAlt: 'ملصق النداء 2026 مع المسبحة وهوية فضاء لايين.',
    missionCaption: 'نداء 2026 · نقل الإرث',
    principles: [
      ['01', 'حفظ', 'بناء ذاكرة رقمية مستدامة ومنظمة ومتاحة.'],
      ['02', 'نقل', 'تسهيل اكتشاف الموارد ومشاركتها.'],
      ['03', 'جمع', 'إنشاء فضاء يجمع الأجيال حول الإرث.'],
    ],
    libraryEyebrow: 'ذاكرة مشتركة',
    libraryTitle: 'مساحة للتعلّم\nوالاكتشاف.',
    libraryBody: 'تهدف المكتبة الرقمية إلى جمع الخطب والعبادات والأرشيف والموارد السمعية البصرية مع العناية بمصادرها.',
    libraryLink: 'اكتشف المكتبة',
    eventLabel: 'موعد مهم',
    eventTitle: 'النداء موعدٌ لنقل الإرث.',
    eventBody: 'بمناسبة النداء، يرافق فضاء لايين المشاركة بمحتوى مفيد وذاكرة تستمر.',
    cta: 'تابع الأخبار',
  },
  WO: {
    eyebrow: 'Xel mu dëgër, cosaan bu ñuy jottali',
    title: 'Jottali cosaan,\nngir ëllëg.',
    intro: 'Espace Layène dajale, aar te séddoo jumtukaayi mbooloo mi, ngir ati ñépp man a xam cosaan wu dund.',
    explore: 'Xam sunu liggéey',
    library: 'Seetal jumtukaay yi',
    note: 'Jumtukaay bu taxawu xel ak jottali',
    sectionLabel: 'SUNU LIGGÉEY',
    sectionTitle: 'Aar xel mi.\nUbbi yoon wi.',
    sectionBody: 'Xam cosaan, dégg njàngale yi, te jottali cosaanu Seydina Limamou Lahi ci askan wi.',
    posterAlt: 'Nataalu Appel 2026 ak kurus ak màndargay Espace Layène.',
    missionCaption: 'APPEL 2026 · JOTTALI',
    principles: [
      ['01', 'Aar', 'Defar xel bu sax te ñépp man koo jot.'],
      ['02', 'Jottali', 'Yombal seet ak séddoo jumtukaay yi.'],
      ['03', 'Dajale', 'Sos barab bu dajale ati ñépp.'],
    ],
    libraryEyebrow: 'XEL MI CI ÑÉPP',
    libraryTitle: 'Barab bu ñuy\njàng te seet.',
    libraryBody: 'Bibliothèque numérique bi dafay dajale kàddu, ibadates, archives ak nataal yi, ak seetlu ci seeni njël.',
    libraryLink: 'Seetal bibliothèque bi',
    eventLabel: 'BÉS BU AM SOLO',
    eventTitle: 'Appel bi, bésu jottali cosaan.',
    eventBody: 'Espace Layène dafay toppatoo waxtaan ak xibaar yi ngir Appel bi am solo te xel mi sax.',
    cta: 'Seetal xibaar yi',
  },
}

/**
 * Main landing page for Espace Layène with persistent multilingual support and semantic landmarks.
 */
export function HomePage() {
  const { locale } = useLocale()
  const t = copy[locale]
  const isArabic = locale === 'AR'

  return (
    <div id="top" className="site-shell" lang={locale.toLowerCase()} dir={isArabic ? 'rtl' : 'ltr'}>
      <div className="announcement">
        <span className="announcement-dot" aria-hidden="true" />
        <span>{t.note}</span>
        <span className="announcement-mark" aria-hidden="true">✳</span>
      </div>

      <SiteNavigation />

      <main id="main-content">
        <section className="hero" id="accueil">
          <Image
            className="hero-background"
            src="/images/hero-mosquee-cotiere.png"
            alt=""
            fill
            priority
            sizes="100vw"
          />
          <div className="hero-copy">
            <p className="hero-calligraphy" aria-hidden="true" dir="rtl">
              بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
            </p>
            <p className="eyebrow">
              <span />
              {t.eyebrow}
            </p>
            <h1>
              {t.title.split('\n').map((line, index) => (
                <span key={index}>{line}</span>
              ))}
            </h1>
            <p className="hero-intro">{t.intro}</p>
            <div className="hero-actions">
              <a className="button-primary" href="#histoire">
                {t.explore}
                <ArrowUpRight size={16} aria-hidden="true" />
              </a>
              <a className="text-link" href="#ressources">
                {t.library}
                <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            </div>
          </div>
        </section>

        <StatisticsStrip locale={locale} />
        <HomeHighlights locale={locale} />

        <section className="mission section-pad" id="histoire">
          <div className="mission-layout">
            <div className="mission-art">
              <Image
                className="mission-poster"
                src="/images/affiche-appel-2026.png"
                alt={t.posterAlt}
                width={640}
                height={800}
              />
              <span className="mission-art-caption">{t.missionCaption}</span>
            </div>
            <div className="mission-content">
              <p className="eyebrow">
                <span />
                {t.sectionLabel}
              </p>
              <h2>
                {t.sectionTitle.split('\n').map((line, index) => (
                  <span key={index}>{line}</span>
                ))}
              </h2>
              <p>{t.sectionBody}</p>
              <Link href="/a-propos" className="underlined-link">
                {t.explore}
                <ArrowUpRight size={15} aria-hidden="true" />
              </Link>
            </div>
          </div>
          <div className="principles" id="transmission">
            {t.principles.map(([number, title, body]) => (
              <article className="principle" key={number}>
                <span className="principle-number">{number}</span>
                <div>
                  <h3>{title}</h3>
                  <p>{body}</p>
                </div>
                <span className="principle-arrow" aria-hidden="true">↗</span>
              </article>
            ))}
          </div>
        </section>

        <CampaignJourney locale={locale} />
        <CampaignTimeline locale={locale} />
        <TransmissionFormats locale={locale} />

        <section className="library section-pad" id="ressources">
          <div className="library-art" aria-hidden="true">
            <div className="arch arch-outer">
              <div className="arch arch-middle">
                <div className="arch arch-inner">
                  <span>✳</span>
                </div>
              </div>
            </div>
            <div className="art-caption">الذاكرة · MÉMOIRE · JOTTALI</div>
          </div>
          <div className="library-content">
            <p className="eyebrow">
              <span />
              {t.libraryEyebrow}
            </p>
            <h2>
              {t.libraryTitle.split('\n').map((line, index) => (
                <span key={index}>{line}</span>
              ))}
            </h2>
            <p className="library-description">{t.libraryBody}</p>
            <Link href="/bibliotheque" className="button-outline">
              {t.libraryLink}
              <span aria-hidden="true">↗</span>
            </Link>
          </div>
          <span className="library-vertical" aria-hidden="true">ESPACE LAYÈNE</span>
        </section>

        <section className="event-section section-pad" id="actualites">
          <div className="event-top">
            <p className="eyebrow">
              <span />
              {t.eventLabel}
            </p>
            <span className="event-date">ESPACE LAYÈNE</span>
          </div>
          <div className="event-content">
            <h2>{t.eventTitle}</h2>
            <p>{t.eventBody}</p>
            <Link className="button-primary" href="/actualite">
              {t.cta}
              <span aria-hidden="true">↗</span>
            </Link>
          </div>
          <div className="event-decoration" aria-hidden="true">٭</div>
        </section>
      </main>

      <SiteFooter />
    </div>
  )
}
