'use client'

import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { CampaignJourney, CampaignTimeline, TransmissionFormats } from '@/components/campaign-sections'
import { FivePillars } from '@/components/five-pillars'
import { HeroSlider } from '@/components/hero-slider'
import { HomeHighlights } from '@/components/home-highlights'
import { HomePrayerSection } from '@/components/home-prayer-section'
import { KhalifBiography } from '@/components/khalif-biography'
import { useLocale } from '@/components/locale-provider'
import { MotionReveal, MotionStagger, MotionStaggerItem } from '@/components/motion-reveal'
import { SiteFooter } from '@/components/site-footer'
import { SiteNavigation } from '@/components/site-navigation'
import { StatisticsStrip } from '@/components/statistics-strip'
import ScrollFloat from '@/components/ScrollFloat'
import ScrollReveal from '@/components/ScrollReveal'
import TextLoop from '@/components/TextLoop'

const copy = {
  FR: {
    eyebrow: 'Une mémoire vivante, un héritage à transmettre',
    title: 'La transmission,\nau cœur de notre histoire.',
    intro: 'Espace Layène rassemble, préserve et partage les ressources de la communauté — pour que chaque génération puisse découvrir un héritage vivant.',
    explore: 'Découvrir notre mission',
    library: 'Explorer les ressources',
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
    marquee: 'Espace Layène\u00A0\u00A0-\u00A0\u00A0Une vitrine du Mahdi et du Messie (PSE)',
  },
  AR: {
    eyebrow: 'ذاكرة حيّة وإرث للأجيال',
    title: 'رسالةٌ متواصلة،\nوجذورٌ لا تُنسى.',
    intro: 'يجمع فضاء لايين موارد الجماعة ويحفظها ويشاركها، كي تكتشف الأجيال إرثًا حيًا.',
    explore: 'اكتشف رسالتنا',
    library: 'اكتشف الموارد',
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
    marquee: 'فضاء لايين\u00A0\u00A0-\u00A0\u00A0نافذة على المهدي والمسيح عليهما السلام',
  },
  WO: {
    eyebrow: 'Xel mu dëgër, cosaan bu ñuy jottali',
    title: 'Jottali cosaan,\nngir ëllëg.',
    intro: 'Espace Layène dajale, aar te séddoo jumtukaayi mbooloo mi, ngir ati ñépp man a xam cosaan wu dund.',
    explore: 'Xam sunu liggéey',
    library: 'Seetal jumtukaay yi',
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
    marquee: 'Espace Layène\u00A0\u00A0-\u00A0\u00A0Benn gis-gis ci Mahdi ak Al Massih (PSE)',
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
      <SiteNavigation />

      <main id="main-content">
        <HeroSlider locale={locale} />

        <section className="text-loop-band" aria-label={t.eyebrow}>
          <TextLoop
            text={t.marquee}
            shape="wave"
            curviness={0}
            tilt={0}
            speed={34}
            direction={isArabic ? 'reverse' : 'forward'}
            separatorImage="/images/logo-espace-layene-header.png"
            separatorImageHeight={26}
            fontSize={16}
            fontWeight={600}
            letterSpacing={isArabic ? 0 : 1.2}
            uppercase={!isArabic}
            color="#E6F0F5"
            ribbon
            ribbonColor="#0E5585"
            ribbonWidth={42}
            edgeFade={0.18}
            draggable
            scrollBoost={1.1}
            pauseOnHover={false}
          />
        </section>

        <KhalifBiography locale={locale} />
        <StatisticsStrip locale={locale} />
        <HomePrayerSection locale={locale} />
        <HomeHighlights locale={locale} />
        <FivePillars locale={locale} />

        <section className="mission section-pad" id="histoire">
          <div className="mission-layout">
            <MotionReveal className="mission-art" y={24} scale={0.97}>
              <Image
                className="mission-poster"
                src="/images/affiche-appel-2026.png"
                alt={t.posterAlt}
                width={640}
                height={800}
              />
              <span className="mission-art-caption">{t.missionCaption}</span>
            </MotionReveal>
            <div className="mission-content">
              <p className="eyebrow">
                <span />
                {t.sectionLabel}
              </p>
              <ScrollFloat
                splitBy={isArabic ? 'words' : 'chars'}
                fromColor="#CEA12B"
                ease="power3.out"
                stagger={0.028}
                distance={105}
                stretch={1.7}
                smoothing={0.8}
                scrollStart="top bottom+=8%"
                scrollEnd="center center"
              >
                {t.sectionTitle.replace(/\n/g, ' ')}
              </ScrollFloat>
              <ScrollReveal
                as="p"
                mode="scrub"
                effect="fade"
                highlightColor="#CEA12B"
                enableBlur
                blurStrength={4}
                baseOpacity={0.14}
                baseRotation={1.2}
                baseOffset={8}
                smoothing={0.65}
                stagger={0.04}
                rotationEnd="center center+=15%"
                wordAnimationEnd="center center+=15%"
              >
                {t.sectionBody}
              </ScrollReveal>
              <Link href="/a-propos" className="underlined-link">
                {t.explore}
                <ArrowUpRight size={15} aria-hidden="true" />
              </Link>
            </div>
          </div>
          <MotionStagger className="principles" id="transmission" stagger={0.09}>
            {t.principles.map(([number, title, body]) => (
              <MotionStaggerItem className="principle" key={number}>
                <span className="principle-number">{number}</span>
                <div>
                  <h3>{title}</h3>
                  <p>{body}</p>
                </div>
                <span className="principle-arrow" aria-hidden="true">↗</span>
              </MotionStaggerItem>
            ))}
          </MotionStagger>
        </section>

        <CampaignJourney locale={locale} />
        <CampaignTimeline locale={locale} />
        <TransmissionFormats locale={locale} />

        <section className="library section-pad" id="ressources">
          <MotionReveal className="library-art" y={24} scale={0.97}>
            <div className="arch arch-outer" aria-hidden="true">
              <div className="arch arch-middle">
                <div className="arch arch-inner">
                  <span>✳</span>
                </div>
              </div>
            </div>
            <div className="art-caption" aria-hidden="true">الذاكرة · MÉMOIRE · JOTTALI</div>
          </MotionReveal>
          <div className="library-content">
            <p className="eyebrow">
              <span />
              {t.libraryEyebrow}
            </p>
            <ScrollFloat
              splitBy={isArabic ? 'words' : 'chars'}
              fromColor="#CEA12B"
              ease="power3.out"
              stagger={0.028}
              distance={105}
              stretch={1.7}
              smoothing={0.8}
              scrollStart="top bottom+=8%"
              scrollEnd="center center"
            >
              {t.libraryTitle.replace(/\n/g, ' ')}
            </ScrollFloat>
            <ScrollReveal
              as="p"
              containerClassName="library-description"
              mode="scrub"
              effect="fade"
              highlightColor="#CEA12B"
              enableBlur
              blurStrength={4}
              baseOpacity={0.14}
              baseRotation={1.2}
              baseOffset={8}
              smoothing={0.65}
              stagger={0.04}
              rotationEnd="center center+=15%"
              wordAnimationEnd="center center+=15%"
            >
              {t.libraryBody}
            </ScrollReveal>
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
            <ScrollFloat
              splitBy={isArabic ? 'words' : 'chars'}
              fromColor="#F2D67D"
              ease="power3.out"
              stagger={0.028}
              distance={105}
              stretch={1.7}
              smoothing={0.8}
              scrollStart="top bottom+=8%"
              scrollEnd="bottom bottom-=10%"
            >
              {t.eventTitle}
            </ScrollFloat>
            <ScrollReveal
              as="p"
              mode="scrub"
              effect="fade"
              highlightColor="#F2D67D"
              enableBlur
              blurStrength={4}
              baseOpacity={0.16}
              baseRotation={1.2}
              baseOffset={8}
              smoothing={0.65}
              stagger={0.04}
              rotationEnd="bottom bottom-=8%"
              wordAnimationEnd="bottom bottom-=8%"
            >
              {t.eventBody}
            </ScrollReveal>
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
