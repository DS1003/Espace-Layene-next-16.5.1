'use client'

import Image from 'next/image'
import Link from 'next/link'
import ArrowUpRight from 'reicon-react/icons/ArrowUpRight'
import { CampaignJourney, TransmissionFormats } from '@/components/campaign-sections'
import { FivePillars } from '@/components/five-pillars'
import { HeroSlider } from '@/components/hero-slider'
import { HomeActualiteSection } from '@/components/home-actualite-section'
import { HomeHighlights } from '@/components/home-highlights'
import { HomePrayerSection } from '@/components/home-prayer-section'
import { KhalifBiography } from '@/components/khalif-biography'
import { useLocale } from '@/components/locale-provider'
import { MotionReveal, MotionStagger, MotionStaggerItem } from '@/components/motion-reveal'
import { SiteFooter } from '@/components/site-footer'
import { SiteNavigation } from '@/components/site-navigation'
import { StatisticsStrip } from '@/components/statistics-strip'
import { TeamSection } from '@/components/team-section'
import type { ArticleSummary } from '@/lib/articles-types'
import type { PublicTeamData } from '@/lib/team-content'
import ScrollFloat from '@/components/ScrollFloat'
import ScrollReveal from '@/components/ScrollReveal'
import TextLoop from '@/components/TextLoop'

const copy = {
  FR: {
    eyebrow: 'Espace Layène · Une vitrine du Mahdi et du Messie (PSE)',
    title: 'La transmission,\nau cœur de notre histoire.',
    intro: 'Espace Layène rassemble, préserve et partage les ressources de la communauté — pour que chaque génération puisse découvrir un héritage vivant.',
    explore: 'Découvrir Espace Layène',
    library: 'Explorer les ressources',
    sectionLabel: 'ESPACE LAYÈNE · NOTRE RAISON D’ÊTRE',
    brandBadge: 'Espace Layène',
    sectionTitle: 'Espace Layène,\nla mémoire vivante de l’Appel.',
    sectionBody: 'Pensé comme une vitrine du Mahdi et du Messie (PSE), Espace Layène rassemble en un même lieu les enseignements de Seydina Limamou Lahi al Mahdi (PSL), la mémoire des Khalifs, la bibliothèque numérique et les repères quotidiens de la communauté.',
    posterAlt: 'Jeune fidèle layène vêtue de blanc devant une coupole de mosquée sous un ciel bleu — Espace Layène.',
    missionCaptionEyebrow: 'VITRINE DU MAHDI ET DU MESSIE (PSE)',
    missionCaption: 'Espace Layène',
    principles: [
      ['01', 'Préserver la mémoire', 'Archives, sermons, poésies et témoignages de la communauté réunis dans une bibliothèque numérique durable et sourcée.'],
      ['02', 'Transmettre l’héritage', 'Mettre en lumière les enseignements du Mahdi (PSL), du Messie (PSL) et des Khalifs pour toutes les générations.'],
      ['03', 'Rassembler la communauté', 'Offrir au Sénégal et à la diaspora des repères quotidiens — horaires de prière, Zakat et actualités — en français, arabe et wolof.'],
    ],
    libraryEyebrow: 'LA MÉMOIRE EN PARTAGE',
    libraryTitle: 'Un espace pour\napprendre et découvrir.',
    libraryBody: 'La bibliothèque numérique d’Espace Layène réunit sermons, ibadates, archives et ressources audiovisuelles, avec le soin et les références qu’ils méritent.',
    libraryPhotoAlt: 'Fidèle layène en prière levant les mains avec son chapelet face au soleil couchant — Espace Layène.',
    libraryBadgeEyebrow: 'BIBLIOTHÈQUE ESPACE LAYÈNE',
    libraryBadgeTitle: 'الذاكرة · MÉMOIRE · JOTTALI',
    libraryTopics: [
      ['Sermon du Mahdi', '/bibliotheque/sermon-du-mahdi'],
      ['Sermon du Messie', '/bibliotheque/sermon-du-messie'],
      ['Enseignements', '/bibliotheque/enseignements'],
      ['Livres', '/bibliotheque/livres'],
    ],
    libraryLink: 'Découvrir la bibliothèque',
    eventLabel: 'TEMPS FORT',
    eventEdition: '147e ANNIVERSAIRE',
    eventDayRange: '09–10',
    eventMonthYear: 'Janvier 2027',
    eventPlaces: 'Cambérène · Ngor · Yoff',
    eventTitle: 'L’Appel, un rendez-vous de transmission.',
    eventBody: 'À l’occasion de l’Appel, Espace Layène accompagne la mobilisation par des contenus utiles, des repères partagés et une mémoire qui se prolonge.',
    cta: 'Suivre les actualités',
    marquee: 'Espace Layène\u00A0\u00A0-\u00A0\u00A0Une vitrine du Mahdi et du Messie (PSE)',
  },
  AR: {
    eyebrow: 'ذاكرة حيّة وإرث للأجيال',
    title: 'رسالةٌ متواصلة،\nوجذورٌ لا تُنسى.',
    intro: 'يجمع فضاء لايين موارد الجماعة ويحفظها ويشاركها، كي تكتشف الأجيال إرثًا حيًا.',
    explore: 'اكتشف فضاء لايين',
    library: 'اكتشف الموارد',
    sectionLabel: 'فضاء لايين · رسالتنا',
    brandBadge: 'فضاء لايين',
    sectionTitle: 'فضاء لايين،\nالذاكرة الحيّة للنداء.',
    sectionBody: 'صُمّم فضاء لايين ليكون نافذةً على المهدي والمسيح عليهما السلام؛ يجمع في مكان واحد تعاليم سيدنا الإمام المهدي عليه السلام، وذاكرة الخلفاء، والمكتبة الرقمية، والمواقيت والموارد اليومية للجماعة.',
    posterAlt: 'مؤمنة لايينية ترتدي البياض أمام قبة مسجد تحت سماء صافية — فضاء لايين.',
    missionCaptionEyebrow: 'نافذة على المهدي عليه السلام',
    missionCaption: 'فضاء لايين',
    principles: [
      ['01', 'حفظ الذاكرة', 'جمع الأرشيف والخطب والقصائد والشهادات في مكتبة رقمية موثّقة ومستدامة.'],
      ['02', 'نقل الإرث', 'إبراز تعاليم المهدي والمسيح عليهما السلام وسيرة الخلفاء لجميع الأجيال.'],
      ['03', 'جمع الجماعة', 'توفير معالم يومية موثوقة في السنغال والمهجر — مواقيت الصلاة والزكاة والأخبار — بالعربية والفرنسية والولوفية.'],
    ],
    libraryEyebrow: 'ذاكرة مشتركة',
    libraryTitle: 'مساحة للتعلّم\nوالاكتشاف.',
    libraryBody: 'تجمع المكتبة الرقمية لفضاء لايين الخطب والعبادات والأرشيف والموارد السمعية البصرية مع العناية بمصادرها.',
    libraryPhotoAlt: 'مؤمن لاييني يرفع يديه بالدعاء مع المسبحة عند الغروب — فضاء لايين.',
    libraryBadgeEyebrow: 'مكتبة فضاء لايين',
    libraryBadgeTitle: 'الذاكرة · MÉMOIRE · JOTTALI',
    libraryTopics: [
      ['خطبة المهدي', '/bibliotheque/sermon-du-mahdi'],
      ['خطبة المسيح', '/bibliotheque/sermon-du-messie'],
      ['التعاليم', '/bibliotheque/enseignements'],
      ['الكتب', '/bibliotheque/livres'],
    ],
    libraryLink: 'اكتشف المكتبة',
    eventLabel: 'موعد مهم',
    eventEdition: 'الذكرى 147',
    eventDayRange: '09–10',
    eventMonthYear: 'يناير 2027',
    eventPlaces: 'كامبيرين · نغور · يوف',
    eventTitle: 'النداء موعدٌ لنقل الإرث.',
    eventBody: 'بمناسبة النداء، يرافق فضاء لايين المشاركة بمحتوى مفيد وذاكرة تستمر.',
    cta: 'تابع الأخبار',
    marquee: 'فضاء لايين\u00A0\u00A0-\u00A0\u00A0نافذة على المهدي والمسيح عليهما السلام',
  },
  WO: {
    eyebrow: 'Xel mu dëgër, cosaan bu ñuy jottali',
    title: 'Jottali cosaan,\nngir ëllëg.',
    intro: 'Espace Layène dajale, aar te séddoo jumtukaayi mbooloo mi, ngir ati ñépp man a xam cosaan wu dund.',
    explore: 'Xam Espace Layène',
    library: 'Seetal jumtukaay yi',
    sectionLabel: 'ESPACE LAYÈNE · SUNU LIGGÉEY',
    brandBadge: 'Espace Layène',
    sectionTitle: 'Espace Layène,\nxel mu dund ci Woote bi.',
    sectionBody: 'Espace Layène dafay nekk benn gis-gis ci Mahdi ak Al Massih (PSL) : dafay dajale ci benn barab njàngaley Seydina Limamou Lahi al Mahdi (PSL), taarixu Khalif yi, bibliothèque numérique bi ak waxtuy bés bi ngir mbooloo mi.',
    posterAlt: 'Ndaw si sol yére yu weex ci kanamub jàkka ci asamaan su leer — Espace Layène.',
    missionCaptionEyebrow: 'GIS-GIS CI MAHDI (PSL)',
    missionCaption: 'Espace Layène',
    principles: [
      ['01', 'Aar xel mi', 'Dajale archives, kàddu, xasida ak seetlu yi ci bibliothèque numérique bu sax te wóor.'],
      ['02', 'Jottali cosaan', 'Wone njàngaley Mahdi (PSL), Al Massih (PSL) ak Khalif yi ngir ati ñépp.'],
      ['03', 'Dajale mbooloo mi', 'Joxe ci Senegaal ak bitim-réew waxtuy julli, Zakat ak xibaar yi ci faranse, araab ak wolof.'],
    ],
    libraryEyebrow: 'XEL MI CI ÑÉPP',
    libraryTitle: 'Barab bu ñuy\njàng te seet.',
    libraryBody: 'Bibliothèque numérique bu Espace Layène dafay dajale kàddu, ibadates, archives ak nataal yi, ak seetlu ci seeni njël.',
    libraryPhotoAlt: 'Jullit Layène bu yékkati ay loxoom ak kurusam di ñaan ci tàkkusaan — Espace Layène.',
    libraryBadgeEyebrow: 'BIBLIOTHÈQUE ESPACE LAYÈNE',
    libraryBadgeTitle: 'الذاكرة · MÉMOIRE · JOTTALI',
    libraryTopics: [
      ['Kàddu Mahdi', '/bibliotheque/sermon-du-mahdi'],
      ['Kàddu Al Massih', '/bibliotheque/sermon-du-messie'],
      ['Njàngale yi', '/bibliotheque/enseignements'],
      ['Téere yi', '/bibliotheque/livres'],
    ],
    libraryLink: 'Seetal bibliothèque bi',
    eventLabel: 'BÉS BU AM SOLO',
    eventEdition: '147e AT',
    eventDayRange: '09–10',
    eventMonthYear: 'Sanwiye 2027',
    eventPlaces: 'Cambérène · Ngor · Yoff',
    eventTitle: 'Appel bi, bésu jottali cosaan.',
    eventBody: 'Espace Layène dafay toppatoo waxtaan ak xibaar yi ngir Appel bi am solo te xel mi sax.',
    cta: 'Seetal xibaar yi',
    marquee: 'Espace Layène\u00A0\u00A0-\u00A0\u00A0Benn gis-gis ci Mahdi ak Al Massih (PSE)',
  },
}

const EMPTY_ARTICLES: ArticleSummary[] = []

/**
 * Main landing page for Espace Layène with persistent multilingual support and semantic landmarks.
 */
export function HomePage({
  latestArticles = EMPTY_ARTICLES,
  team,
}: {
  latestArticles?: ArticleSummary[]
  team?: PublicTeamData
}) {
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
          <div className="mission-watermark" aria-hidden="true">
            <Image
              src="/images/pattern-logo-layene.png"
              alt=""
              width={900}
              height={900}
              sizes="(max-width: 768px) 60vw, 480px"
              className="mission-watermark-img"
            />
          </div>
          <div className="mission-layout">
            <MotionReveal className="mission-art" y={24} scale={0.97}>
              <div className="mission-frame">
                <Image
                  className="mission-poster"
                  src="/images/mission-espace-layene.jpg"
                  alt={t.posterAlt}
                  width={960}
                  height={1140}
                  sizes="(max-width: 980px) 92vw, 44vw"
                />
                <div className="mission-caption-badge">
                  <span className="mission-caption-logo">
                    <Image
                      src="/images/logo-espace-layene-header.png"
                      alt=""
                      width={34}
                      height={34}
                      sizes="34px"
                    />
                  </span>
                  <div className="mission-caption-text">
                    <span>{t.missionCaptionEyebrow}</span>
                    <strong>{t.missionCaption}</strong>
                  </div>
                </div>
              </div>
            </MotionReveal>
            <div className="mission-content">
              <div className="mission-brand-row">
                <p className="eyebrow">
                  <span />
                  {t.sectionLabel}
                </p>
                <span className="mission-brand-pill">
                  <Image
                    src="/images/logo-espace-layene-header.png"
                    alt=""
                    width={24}
                    height={24}
                    sizes="24px"
                  />
                  <span>{t.brandBadge}</span>
                </span>
              </div>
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
              <Link href="/a-propos" className="button-outline">
                {t.explore}
                <ArrowUpRight size={15} aria-hidden="true" />
              </Link>
            </div>
          </div>
          <MotionStagger className="principles" id="transmission" stagger={0.09}>
            {t.principles.map(([number, title, body]) => (
              <MotionStaggerItem className="principle-slot" key={number}>
                <article className="principle">
                  <div className="principle-head">
                    <span className="principle-number">{number}</span>
                    <span className="principle-tick" aria-hidden="true" />
                  </div>
                  <h3>{title}</h3>
                  <p>{body}</p>
                </article>
              </MotionStaggerItem>
            ))}
          </MotionStagger>
        </section>

        <CampaignJourney locale={locale} />
        <TransmissionFormats locale={locale} />

        <section className="library section-pad" id="ressources">
          <MotionReveal className="library-art" y={24} scale={0.97}>
            <div className="library-frame">
              <Image
                src="/images/bibliotheque-espace-layene.jpg"
                alt={t.libraryPhotoAlt}
                width={891}
                height={1152}
                sizes="(max-width: 980px) 92vw, 42vw"
                className="library-photo"
              />
              <div className="library-caption">
                <span>{t.libraryBadgeEyebrow}</span>
                <strong>{t.libraryBadgeTitle}</strong>
              </div>
            </div>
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
            <div className="library-topics">
              {t.libraryTopics.map(([label, href]) => (
                <Link key={href} href={href} className="library-topic-pill">
                  <span>{label}</span>
                  <ArrowUpRight size={13} aria-hidden="true" />
                </Link>
              ))}
            </div>
            <Link href="/bibliotheque" className="button-outline">
              <span>{t.libraryLink}</span>
              <ArrowUpRight size={15} aria-hidden="true" />
            </Link>
          </div>
        </section>

        <HomeActualiteSection locale={locale} articles={latestArticles} />

        <TeamSection locale={locale} variant="home" team={team} />

        <section className="event-section section-pad" id="actualites">
          <div className="event-bg" aria-hidden="true">
            <Image
              src="/images/bg-event-appel.jpg"
              alt=""
              fill
              sizes="100vw"
              className="event-bg-img"
            />
          </div>
          <div className="event-top">
            <p className="eyebrow">
              <span />
              {t.eventLabel}
            </p>
            <span className="event-date">
              {t.eventEdition.includes('147e ') ? (
                <>
                  147<sup className="ord-sup">e</sup> {t.eventEdition.slice(5)}
                </>
              ) : (
                t.eventEdition
              )}
            </span>
          </div>
          <div className="event-main">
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
                <span>{t.cta}</span>
                <ArrowUpRight size={15} aria-hidden="true" />
              </Link>
            </div>
            <div className="event-date-lockup">
              <span className="event-date-days" dir="ltr">{t.eventDayRange}</span>
              <span className="event-date-month">{t.eventMonthYear}</span>
              <span className="event-date-places">{t.eventPlaces}</span>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  )
}
