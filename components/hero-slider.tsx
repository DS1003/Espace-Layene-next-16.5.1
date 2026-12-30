'use client'

import Image from 'next/image'
import Link from 'next/link'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import ArrowLeft from 'reicon-react/icons/ArrowLeft'
import ArrowRight from 'reicon-react/icons/ArrowRight'
import ArrowUpRight from 'reicon-react/icons/ArrowUpRight'
import { useCallback, useEffect, useState } from 'react'
import type { SiteLocale } from '@/components/site-architecture'

type HeroSlide = {
  id: string
  image: string
  objectPosition: string
  eyebrow: string
  title: string
  intro: string
  primaryLabel: string
  primaryHref: string
  secondaryLabel: string
  secondaryHref: string
}

const SLIDE_DURATION_MS = 6500
const EASE_OUT = [0.22, 1, 0.36, 1] as const

const slidesByLocale: Record<
  SiteLocale,
  {
    carouselLabel: string
    prevLabel: string
    nextLabel: string
    slideLabel: (index: number) => string
    slides: HeroSlide[]
  }
> = {
  FR: {
    carouselLabel: 'Diaporama principal Espace Layène',
    prevLabel: 'Diapositive précédente',
    nextLabel: 'Diapositive suivante',
    slideLabel: (index) => `Aller à la diapositive ${index}`,
    slides: [
      {
        id: 'transmission',
        image: '/images/hero-mosquee-cotiere.png',
        objectPosition: 'center 48%',
        eyebrow: 'Espace Layène · Une vitrine du Mahdi et du Messie (PSE)',
        title: 'La transmission,\nau cœur de notre histoire.',
        intro:
          'Espace Layène rassemble, préserve et partage les ressources de la communauté — pour que chaque génération puisse découvrir un héritage vivant.',
        primaryLabel: 'Découvrir notre mission',
        primaryHref: '#histoire',
        secondaryLabel: 'Explorer les ressources',
        secondaryHref: '/bibliotheque',
      },
      {
        id: 'unite-blanc',
        image: '/images/hero-unite-blanc.jpg',
        objectPosition: 'center 42%',
        eyebrow: 'Le blanc · Unité, harmonie et paix',
        title: 'Le blanc, symbole\nd’unité et de paix.',
        intro:
          'Vêtus de blanc dans un même élan spirituel, les fidèles incarnent la pureté du cœur, l’égalité et l’harmonie fraternelle.',
        primaryLabel: 'Le Mahdi (PSL)',
        primaryHref: '/le-mahdi',
        secondaryLabel: 'Découvrir les poésies',
        secondaryHref: '/poesies',
      },
      {
        id: 'recueillement',
        image: '/images/hero-grotte-recueillement.jpg',
        objectPosition: 'center 32%',
        eyebrow: 'Lieux saints & Repères quotidiens',
        title: 'Savoir, prière\net recueillement.',
        intro:
          'Consultez les horaires de prière (Suba, Tisbar, Takussan, Timis, Guéé), calculez votre Zakat et explorez la mémoire spirituelle des lieux saints.',
        primaryLabel: 'Horaires de prière',
        primaryHref: '/horaires-priere',
        secondaryLabel: 'Calcul de la Zakat',
        secondaryHref: '/zakat',
      },
      {
        id: 'communaute',
        image: '/images/hero-jeunesse-pirogues.jpg',
        objectPosition: 'center 25%',
        eyebrow: 'Fraternité, pureté et jeunesse',
        title: 'Une communauté unie,\nfidèle à l’Appel.',
        intro:
          'Des rivages de Yoff aux générations nouvelles, la voie Layène cultive l’humilité, la paix et l’attachement aux valeurs de Seydina Limamou Lahi (PSL).',
        primaryLabel: 'À propos de la communauté',
        primaryHref: '/a-propos',
        secondaryLabel: 'Lieux & Personnages',
        secondaryHref: '/lieux-personnages',
      },
    ],
  },
  AR: {
    carouselLabel: 'العرض الرئيسي لفضاء لايين',
    prevLabel: 'الشريحة السابقة',
    nextLabel: 'الشريحة التالية',
    slideLabel: (index) => `الانتقال إلى الشريحة ${index}`,
    slides: [
      {
        id: 'transmission',
        image: '/images/hero-mosquee-cotiere.png',
        objectPosition: 'center 48%',
        eyebrow: 'ذاكرة حيّة وإرث للأجيال',
        title: 'رسالةٌ متواصلة،\nوجذورٌ لا تُنسى.',
        intro:
          'يجمع فضاء لايين موارد الجماعة ويحفظها ويشاركها، كي تكتشف الأجيال إرثًا حيًا.',
        primaryLabel: 'اكتشف رسالتنا',
        primaryHref: '#histoire',
        secondaryLabel: 'اكتشف المكتبة',
        secondaryHref: '/bibliotheque',
      },
      {
        id: 'unite-blanc',
        image: '/images/hero-unite-blanc.jpg',
        objectPosition: 'center 42%',
        eyebrow: 'اللون الأبيض · وحدة وانسجام وسلام',
        title: 'البياض رمزُ\nالوحدة والسلام.',
        intro:
          'في صفوفٍ متراصة باللباس الأبيض، يجسّد المريدون صفاء القلب والمساواة والانسجام الأخوي.',
        primaryLabel: 'المهدي عليه السلام',
        primaryHref: '/le-mahdi',
        secondaryLabel: 'اكتشف القصائد',
        secondaryHref: '/poesies',
      },
      {
        id: 'recueillement',
        image: '/images/hero-grotte-recueillement.jpg',
        objectPosition: 'center 32%',
        eyebrow: 'المقامات المقدّسة · مواعيد يومية',
        title: 'العلم والصلاة\nوالخشوع في متناولك.',
        intro:
          'اطّلع على مواقيت الصلاة اليومية، واحسب زكاتك بسهولة، واستكشف الذاكرة الروحية للمقامات اللايينية.',
        primaryLabel: 'مواقيت الصلاة',
        primaryHref: '/horaires-priere',
        secondaryLabel: 'حساب الزكاة',
        secondaryHref: '/zakat',
      },
      {
        id: 'communaute',
        image: '/images/hero-jeunesse-pirogues.jpg',
        objectPosition: 'center 25%',
        eyebrow: 'الأخوّة والنقاء والشباب',
        title: 'جماعةٌ موحّدة،\nوفيّةٌ للنداء.',
        intro:
          'من شواطئ يوف إلى الأجيال الصاعدة، تجسّد الطريقة اللايينية التواضع والسلام والتمسّك بقيم سيدنا الإمام المهدي عليه السلام.',
        primaryLabel: 'عن الجماعة',
        primaryHref: '/a-propos',
        secondaryLabel: 'الأماكن والشخصيات',
        secondaryHref: '/lieux-personnages',
      },
    ],
  },
  WO: {
    carouselLabel: 'Nataali dalal yi ci Espace Layène',
    prevLabel: 'Nataal bi jiitu',
    nextLabel: 'Nataal bi ci topp',
    slideLabel: (index) => `Dem ci nataal ${index}`,
    slides: [
      {
        id: 'transmission',
        image: '/images/hero-mosquee-cotiere.png',
        objectPosition: 'center 48%',
        eyebrow: 'Xel mu dëgër, cosaan bu ñuy jottali',
        title: 'Jottali cosaan,\nngir ëllëg.',
        intro:
          'Espace Layène dajale, aar te séddoo jumtukaayi mbooloo mi, ngir ati ñépp man a xam cosaan wu dund.',
        primaryLabel: 'Xam sunu liggéey',
        primaryHref: '#histoire',
        secondaryLabel: 'Seetal jumtukaay yi',
        secondaryHref: '/bibliotheque',
      },
      {
        id: 'unite-blanc',
        image: '/images/hero-unite-blanc.jpg',
        objectPosition: 'center 42%',
        eyebrow: 'Wéex gi · Bennoo, jàmm ak teey',
        title: 'Wéex gi, màndarga\nbennoo ak jàmm.',
        intro:
          'Ci benn yëngu-yëngu ruu ci yére yu wéex, taalibe yi dañuy jëmmal sellal xol, yamoo ak mbokkoo.',
        primaryLabel: 'Al Mahdi (PSL)',
        primaryHref: '/le-mahdi',
        secondaryLabel: 'Seetal xasida yi',
        secondaryHref: '/poesies',
      },
      {
        id: 'recueillement',
        image: '/images/hero-grotte-recueillement.jpg',
        objectPosition: 'center 32%',
        eyebrow: 'Béréb yu sell · Waxtuy bés bi',
        title: 'Xam-xam, julli\nak sàmm diine.',
        intro:
          'Seetal waxtuy julli yi (Suba, Tisbar, Takussan, Timis, Guéé), waññi sa Zakat te xam taarixu béréb yu sell yi.',
        primaryLabel: 'Waxtuy julli',
        primaryHref: '/horaires-priere',
        secondaryLabel: 'Sàkku Zakat',
        secondaryHref: '/zakat',
      },
      {
        id: 'communaute',
        image: '/images/hero-jeunesse-pirogues.jpg',
        objectPosition: 'center 25%',
        eyebrow: 'Mbokkoo, sellal ak ndaw ñi',
        title: 'Mbooloo mu bennoo,\ntakk ci Woote bi.',
        intro:
          'Li ko dalee ci tefesu Yoff ba ci ati tay, yoonu Layène dafay jàngale teey, jàmm ak sàmm njàngaley Seydina Limamou Lahi (PSL).',
        primaryLabel: 'Ci mbirum mbooloo mi',
        primaryHref: '/a-propos',
        secondaryLabel: 'Béréb ak Kilifa yi',
        secondaryHref: '/lieux-personnages',
      },
    ],
  },
}

/**
 * Modern Framer Motion hero slider with Ken Burns background, swipe support, and progress indicators.
 */
export function HeroSlider({ locale }: { locale: SiteLocale }) {
  const prefersReduced = useReducedMotion()
  const isArabic = locale === 'AR'
  const copy = slidesByLocale[locale]
  const total = copy.slides.length

  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)

  const goTo = useCallback(
    (nextIndex: number) => {
      const wrapped = ((nextIndex % total) + total) % total
      setIndex(wrapped)
    },
    [total],
  )

  const nextSlide = useCallback(() => goTo(index + 1), [goTo, index])
  const prevSlide = useCallback(() => goTo(index - 1), [goTo, index])

  useEffect(() => {
    if (prefersReduced || paused) return
    const timer = window.setInterval(nextSlide, SLIDE_DURATION_MS)
    return () => window.clearInterval(timer)
  }, [nextSlide, paused, prefersReduced])

  const activeSlide = copy.slides[index]

  return (
    <section
      className="hero hero-slider"
      id="accueil"
      aria-roledescription="carousel"
      aria-label={copy.carouselLabel}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
      onKeyDown={(event) => {
        if (event.key === 'ArrowRight') {
          isArabic ? prevSlide() : nextSlide()
        } else if (event.key === 'ArrowLeft') {
          isArabic ? nextSlide() : prevSlide()
        }
      }}
    >
      <AnimatePresence initial={false} mode="sync">
        <motion.div
          key={activeSlide.id}
          className="hero-slide-bg"
          initial={prefersReduced ? { opacity: 1 } : { opacity: 0, scale: 1.06 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={prefersReduced ? { opacity: 0 } : { opacity: 0 }}
          transition={{
            opacity: { duration: 0.75, ease: 'easeInOut' },
            scale: { duration: 6.5, ease: 'easeOut' },
          }}
        >
          <Image
            className="hero-background"
            src={activeSlide.image}
            alt=""
            fill
            preload={index === 0}
            loading={index === 0 ? undefined : 'eager'}
            fetchPriority={index === 0 ? 'high' : 'auto'}
            sizes="100vw"
            style={{ objectPosition: activeSlide.objectPosition }}
          />
        </motion.div>
      </AnimatePresence>

      <motion.div
        className="hero-copy"
        drag={prefersReduced ? false : 'x'}
        dragConstraints={{ left: 0, right: 0 }}
        dragElastic={0.15}
        onDragEnd={(_, info) => {
          if (info.offset.x < -50) {
            isArabic ? prevSlide() : nextSlide()
          } else if (info.offset.x > 50) {
            isArabic ? nextSlide() : prevSlide()
          }
        }}
      >
        <p className="hero-calligraphy" aria-hidden="true" dir="rtl">
          بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
        </p>

        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={`${locale}-${activeSlide.id}`}
            className="hero-slide-content"
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 12, filter: 'blur(4px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -10, filter: 'blur(4px)' }}
            transition={{ duration: 0.42, ease: EASE_OUT }}
          >
            <p className="eyebrow">
              <span />
              {activeSlide.eyebrow}
            </p>
            <h1>
              {activeSlide.title.split('\n').map((line, i) => (
                <span key={i}>{line}</span>
              ))}
            </h1>
            <p className="hero-intro">{activeSlide.intro}</p>
            <div className="hero-actions">
              {activeSlide.primaryHref.startsWith('#') ? (
                <a className="button-primary" href={activeSlide.primaryHref}>
                  {activeSlide.primaryLabel}
                  <ArrowUpRight size={16} aria-hidden="true" />
                </a>
              ) : (
                <Link className="button-primary" href={activeSlide.primaryHref}>
                  {activeSlide.primaryLabel}
                  <ArrowUpRight size={16} aria-hidden="true" />
                </Link>
              )}

              {activeSlide.secondaryHref.startsWith('#') ? (
                <a className="text-link" href={activeSlide.secondaryHref}>
                  {activeSlide.secondaryLabel}
                  <ArrowUpRight size={15} aria-hidden="true" />
                </a>
              ) : (
                <Link className="text-link" href={activeSlide.secondaryHref}>
                  {activeSlide.secondaryLabel}
                  <ArrowUpRight size={15} aria-hidden="true" />
                </Link>
              )}
            </div>
          </motion.div>
        </AnimatePresence>
      </motion.div>

      <div className="hero-controls">
        <div className="hero-dock" role="group" aria-label={copy.carouselLabel}>
          <button
            type="button"
            className="hero-arrow-btn hero-arrow-prev"
            onClick={prevSlide}
            aria-label={copy.prevLabel}
          >
            <ArrowLeft size={14} strokeWidth={1.75} aria-hidden="true" />
          </button>

          <div className="hero-pagination" role="tablist" aria-label={copy.carouselLabel}>
            <div className="hero-dots">
              {copy.slides.map((slide, i) => {
                const active = i === index
                return (
                  <button
                    key={slide.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    aria-label={copy.slideLabel(i + 1)}
                    className={`hero-dot ${active ? 'is-active' : ''}`}
                    onClick={() => goTo(i)}
                  >
                    <span className="hero-dot-track" aria-hidden="true">
                      {active && !prefersReduced && !paused ? (
                        <motion.span
                          key={`prog-${index}`}
                          className="hero-dot-progress"
                          initial={{ scaleX: 0 }}
                          animate={{ scaleX: 1 }}
                          transition={{ duration: SLIDE_DURATION_MS / 1000, ease: 'linear' }}
                        />
                      ) : active ? (
                        <span className="hero-dot-progress is-static" />
                      ) : null}
                    </span>
                  </button>
                )
              })}
            </div>
            <span className="hero-counter" aria-hidden="true">
              0{index + 1}<span>/0{total}</span>
            </span>
          </div>

          <button
            type="button"
            className="hero-arrow-btn hero-arrow-next"
            onClick={nextSlide}
            aria-label={copy.nextLabel}
          >
            <ArrowRight size={14} strokeWidth={1.75} aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  )
}
