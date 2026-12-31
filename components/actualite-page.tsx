'use client'

import '@/app/styles/subpages.css'
import { useMemo, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import ArrowLeft from 'reicon-react/icons/ArrowLeft'
import ArrowUpRight from 'reicon-react/icons/ArrowUpRight'
import Calendar from 'reicon-react/icons/Calendar'
import Check from 'reicon-react/icons/Check'
import Clock from 'reicon-react/icons/Clock'
import Copy from 'reicon-react/icons/Copy'
import DocumentText from 'reicon-react/icons/DocumentText'
import Minus from 'reicon-react/icons/Minus'
import Plus from 'reicon-react/icons/Plus'
import Search from 'reicon-react/icons/Search'
import Star from 'reicon-react/icons/Star'
import { EditorialProse } from '@/components/editorial-text'
import { useLocale } from '@/components/locale-provider'
import { SiteFooter } from '@/components/site-footer'
import { SiteNavigation } from '@/components/site-navigation'
import type { SiteLocale } from '@/components/site-architecture'
import {
  ACTUALITE_RUBRICS,
  getActualiteRubricBySlug,
  type ActualiteRubric,
} from '@/lib/actualite-rubrics'
import {
  ARTICLE_CATEGORIES,
  ARTICLE_CATEGORY_LABELS,
  formatArticleDate,
  getLocalizedArticleContent,
  getLocalizedArticleExcerpt,
  getLocalizedArticleTitle,
  type ArticleCategory,
  type ArticleFull,
  type ArticleSummary,
} from '@/lib/articles-types'

const ACTU_COPY: Record<
  SiteLocale,
  {
    home: string
    root: string
    eyebrow: string
    title: string
    lead: string
    allCategories: string
    searchPlaceholder: string
    featuredBadge: string
    readArticle: string
    readingMinutes: string
    publishedUnit: string
    categoriesUnit: string
    rubricsHeading: string
    rubricsSub: string
    rubricArticlesHeading: string
    rubricEmptyBody: string
    languagesUnit: string
    emptyTitle: string
    emptyBody: string
    emptyAdminCta: string
    noSearchResults: string
    backToList: string
    relatedHeading: string
    fontFamilyLabel: string
    fontSerif: string
    fontSans: string
    textSizeLabel: string
    decreaseText: string
    increaseText: string
    copyLink: string
    copiedLink: string
    byAuthor: string
    adminLinkLabel: string
  }
> = {
  FR: {
    home: 'Accueil',
    root: 'Actualité',
    eyebrow: 'Journal & communiqués · Espace Layène',
    title: 'Actualités de la communauté',
    lead: 'Communiqués officiels, préparatifs de l’Appel, chroniques culturelles et repères partagés par la rédaction d’Espace Layène.',
    allCategories: 'Toutes',
    searchPlaceholder: 'Rechercher un article…',
    featuredBadge: 'À la une',
    readArticle: 'Lire l’article',
    readingMinutes: 'min de lecture',
    publishedUnit: 'articles publiés',
    categoriesUnit: 'sous-rubriques',
    rubricsHeading: 'Explorer par sous-rubrique',
    rubricsSub: 'Appel, Gamou, Niane et Fédération : retrouvez les dossiers dédiés et les articles publiés.',
    rubricArticlesHeading: 'Articles & communiqués publiés',
    rubricEmptyBody: 'Les prochains articles publiés dans cette sous-rubrique apparaîtront ici automatiquement.',
    languagesUnit: 'édition',
    emptyTitle: 'Aucun article publié pour le moment',
    emptyBody:
      'La rubrique Actualité est prête et connectée à la base de données. Créez et publiez vos premiers articles directement depuis l’espace rédaction.',
    emptyAdminCta: 'Ouvrir l’espace rédaction',
    noSearchResults: 'Aucun article ne correspond à cette recherche.',
    backToList: 'Toutes les actualités',
    relatedHeading: 'À lire également',
    fontFamilyLabel: 'Style de lecture',
    fontSerif: 'Livre',
    fontSans: 'Moderne',
    textSizeLabel: 'Taille du texte',
    decreaseText: 'Réduire la taille',
    increaseText: 'Agrandir la taille',
    copyLink: 'Copier le lien',
    copiedLink: 'Lien copié',
    byAuthor: 'Par',
    adminLinkLabel: 'Espace rédaction',
  },
  AR: {
    home: 'الرئيسية',
    root: 'الأخبار',
    eyebrow: 'أخبار وبيانات · فضاء لايين',
    title: 'أخبار الجماعة اللايينية',
    lead: 'البيانات الرسمية واستعدادات النداء والمقالات الثقافية والتقارير التحريرية لفضاء لايين.',
    allCategories: 'الكل',
    searchPlaceholder: 'ابحث عن مقال…',
    featuredBadge: 'مميز',
    readArticle: 'قراءة المقال',
    readingMinutes: 'دقيقة قراءة',
    publishedUnit: 'مقالات منشورة',
    categoriesUnit: 'أقسام فرعية',
    rubricsHeading: 'تصفح حسب القسم',
    rubricsSub: 'النداء والمولد والدعاء والفيدرالية: ملفات مخصصة ومقالات منشورة.',
    rubricArticlesHeading: 'المقالات والبيانات المنشورة',
    rubricEmptyBody: 'ستظهر المقالات المنشورة في هذا القسم تلقائياً هنا.',
    languagesUnit: 'لغات',
    emptyTitle: 'لا توجد مقالات منشورة حالياً',
    emptyBody:
      'قسم الأخبار جاهز ومتصل بقاعدة البيانات. يمكنك إنشاء ونشر أولى المقالات مباشرة من واجهة التحرير.',
    emptyAdminCta: 'فتح واجهة التحرير',
    noSearchResults: 'لا توجد مقالات مطابقة لهذا البحث.',
    backToList: 'جميع الأخبار',
    relatedHeading: 'اقرأ أيضاً',
    fontFamilyLabel: 'نمط القراءة',
    fontSerif: 'كلاسيكي',
    fontSans: 'حديث',
    textSizeLabel: 'حجم الخط',
    decreaseText: 'تصغير الخط',
    increaseText: 'تكبير الخط',
    copyLink: 'نسخ الرابط',
    copiedLink: 'تم النسخ',
    byAuthor: 'بقلم',
    adminLinkLabel: 'واجهة التحرير',
  },
  WO: {
    home: 'Dalal',
    root: 'Xibaar yi',
    eyebrow: 'Xibaar ak xamle · Espace Layène',
    title: 'Xibaari mbooloo Layène bi',
    lead: 'Xamle yu mag, waajtaayu Woote bi ak jukki yi jóge ci bindkati Espace Layène.',
    allCategories: 'Yépp',
    searchPlaceholder: 'Seet ab jukki…',
    featuredBadge: 'Bu mag',
    readArticle: 'Jàng jukki bi',
    readingMinutes: 'simili jàng',
    publishedUnit: 'jukki yu siiw',
    categoriesUnit: 'pàcc yu mag',
    rubricsHeading: 'Seet ci pàcc yépp',
    rubricsSub: 'Woote bi, Gàmmu, Ñaan ak Fédération : xibaar ak jukki yi ñu siiwal.',
    rubricArticlesHeading: 'Jukki ak xamle yi ñu siiwal',
    rubricEmptyBody: 'Jukki yi ñuy siiwal ci pàcc bii dinañu feeñ fii ci saa si.',
    languagesUnit: 'làkk',
    emptyTitle: 'Amagul jukki bu siiw léegi',
    emptyBody:
      'Pàccu Xibaar yi pare na te jokkoo ak base de données bi. Man nga bind te siiwal say jukki yu njëkk ci barabu admin bi.',
    emptyAdminCta: 'Ubbi barabu admin bi',
    noSearchResults: 'Amul jukki bu méngoo ak seet bii.',
    backToList: 'Xibaar yépp',
    relatedHeading: 'Yeneen jukki',
    fontFamilyLabel: 'Mbind mi',
    fontSerif: 'Téere',
    fontSans: 'Bu bees',
    textSizeLabel: 'Dayoo mbind mi',
    decreaseText: 'Wàññi',
    increaseText: 'Yokku',
    copyLink: 'Duppi lien bi',
    copiedLink: 'Duppi na',
    byAuthor: 'Bindkat :',
    adminLinkLabel: 'Barabu admin',
  },
}

function ArticleCoverMedia({
  src,
  alt,
  priority = false,
  sizes = '(max-width: 639px) 128px, (max-width: 1079px) 50vw, 400px',
}: {
  src: string | null
  alt: string
  priority?: boolean
  sizes?: string
}) {
  const resolved = src || '/images/bg-event-appel.jpg'
  if (resolved.startsWith('/')) {
    return (
      <Image
        src={resolved}
        alt={alt}
        fill
        preload={priority}
        fetchPriority={priority ? 'high' : undefined}
        sizes={sizes}
        className="actu-cover-img"
      />
    )
  }
  return (
    <Image
      src={resolved}
      alt={alt}
      fill
      unoptimized
      loading={priority ? 'eager' : 'lazy'}
      sizes={sizes}
      className="actu-cover-img is-raw"
    />
  )
}

export function ActualiteListPage({
  initialArticles,
}: {
  initialArticles: ArticleSummary[]
}) {
  const { locale } = useLocale()
  const ui = ACTU_COPY[locale]
  const isArabic = locale === 'AR'

  const [categoryFilter, setCategoryFilter] = useState<'all' | ArticleCategory>('all')
  const [searchQuery, setSearchQuery] = useState('')

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase()
    return initialArticles.filter((article) => {
      if (categoryFilter !== 'all' && article.category !== categoryFilter) return false
      if (!q) return true
      const title = getLocalizedArticleTitle(article, locale).toLowerCase()
      const excerpt = getLocalizedArticleExcerpt(article, locale).toLowerCase()
      return (
        title.includes(q) ||
        excerpt.includes(q) ||
        article.author.toLowerCase().includes(q)
      )
    })
  }, [initialArticles, categoryFilter, searchQuery, locale])

  const featuredArticle = useMemo(() => {
    if (categoryFilter !== 'all' || searchQuery.trim()) return null
    return filtered.find((a) => a.featured) ?? filtered[0] ?? null
  }, [filtered, categoryFilter, searchQuery])

  const gridArticles = useMemo(() => {
    if (!featuredArticle) return filtered
    return filtered.filter((a) => a.id !== featuredArticle.id)
  }, [filtered, featuredArticle])

  return (
    <div
      id="top"
      className="site-shell structured-page"
      lang={locale.toLowerCase()}
      dir={isArabic ? 'rtl' : 'ltr'}
    >
      <SiteNavigation />

      <main id="main-content" className="structured-main">
        <section className="structured-hero mahdi-hero">
          <div className="mahdi-hero-bg" aria-hidden="true">
            <Image
              src="/images/bg-event-appel.jpg"
              alt=""
              fill
              priority
              sizes="100vw"
              className="mahdi-hero-bg-img"
              style={{ objectPosition: 'center 42%' }}
            />
          </div>

          <div className="mahdi-hero-inner">
            <nav className="breadcrumb" aria-label="Breadcrumb">
              <span className="breadcrumb-item">
                <Link href="/">{ui.home}</Link>
                <span aria-hidden="true">/</span>
              </span>
              <span aria-current="page">{ui.root}</span>
            </nav>

            <div className="mahdi-hero-grid">
              <div>
                <p className="eyebrow">
                  <span />
                  {ui.eyebrow}
                </p>
                <h1>{ui.title}</h1>
                <p className="structured-intro">{ui.lead}</p>
              </div>

              <div className="mahdi-hero-metrics">
                <div className="mahdi-hero-metric">
                  <strong>{initialArticles.length}</strong>
                  <span>{ui.publishedUnit}</span>
                </div>
                <div className="mahdi-hero-metric">
                  <strong>{ACTUALITE_RUBRICS.length}</strong>
                  <span>{ui.categoriesUnit}</span>
                </div>
                <div className="mahdi-hero-metric">
                  <strong>FR · AR · WO</strong>
                  <span>{ui.languagesUnit}</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="mahdi-body">
          <div className="mahdi-inner">
            {/* 4 Official Sub-Rubrics Quick Access Grid */}
            <div className="actu-rubrics-section">
              <div className="actu-rubrics-head">
                <h2>{ui.rubricsHeading}</h2>
                <p>{ui.rubricsSub}</p>
              </div>
              <div className="actu-rubrics-grid">
                {ACTUALITE_RUBRICS.map((rubric) => {
                  const count = initialArticles.filter(
                    (a) => a.category === rubric.category,
                  ).length
                  return (
                    <Link key={rubric.slug} href={rubric.href} className="actu-rubric-card">
                      <div className="actu-rubric-card-top">
                        <span className="actu-cat-tag">{rubric.label[locale]}</span>
                        <span className="actu-rubric-count">{count}</span>
                      </div>
                      <h3>{rubric.title[locale]}</h3>
                      <p>{rubric.lead[locale]}</p>
                      <span className="actu-read-cta">
                        <span>{rubric.label[locale]}</span>
                        <ArrowUpRight size={14} aria-hidden="true" />
                      </span>
                    </Link>
                  )
                })}
              </div>
            </div>

            {initialArticles.length === 0 ? (
              <div className="actu-empty-state">
                <span className="actu-empty-icon" aria-hidden="true">
                  <DocumentText size={24} />
                </span>
                <h2>{ui.emptyTitle}</h2>
                <p>{ui.emptyBody}</p>
              </div>
            ) : (
              <>
                <div className="actu-controls-bar">
                  <div className="biblio-filter-bar actu-filter-chips" role="tablist">
                    <button
                      type="button"
                      role="tab"
                      aria-selected={categoryFilter === 'all'}
                      className={`biblio-filter-chip ${categoryFilter === 'all' ? 'is-active' : ''}`}
                      onClick={() => setCategoryFilter('all')}
                    >
                      <span>{ui.allCategories}</span>
                      <span className="biblio-filter-count">{initialArticles.length}</span>
                    </button>
                    {ARTICLE_CATEGORIES.map((cat) => {
                      const count = initialArticles.filter((a) => a.category === cat).length
                      if (count === 0) return null
                      const active = categoryFilter === cat
                      return (
                        <button
                          key={cat}
                          type="button"
                          role="tab"
                          aria-selected={active}
                          className={`biblio-filter-chip ${active ? 'is-active' : ''}`}
                          onClick={() => setCategoryFilter(cat)}
                        >
                          <span>{ARTICLE_CATEGORY_LABELS[cat][locale]}</span>
                          <span className="biblio-filter-count">{count}</span>
                        </button>
                      )
                    })}
                  </div>

                  <div className="actu-search-box">
                    <Search size={15} aria-hidden="true" />
                    <input
                      type="search"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder={ui.searchPlaceholder}
                      aria-label={ui.searchPlaceholder}
                    />
                  </div>
                </div>

                {filtered.length === 0 ? (
                  <div className="actu-empty-state">
                    <p>{ui.noSearchResults}</p>
                  </div>
                ) : (
                  <>
                    {featuredArticle ? (
                      <Link
                        href={`/actualite/${featuredArticle.slug}`}
                        className="actu-featured-card"
                      >
                        <div className="actu-featured-media">
                          <ArticleCoverMedia
                            src={featuredArticle.coverImage}
                            alt={getLocalizedArticleTitle(featuredArticle, locale)}
                            priority
                            sizes="(max-width: 819px) 100vw, 660px"
                          />
                          {featuredArticle.featured ? (
                            <span className="actu-featured-pill">
                              <Star size={12} weight="Filled" aria-hidden="true" />
                              <span>{ui.featuredBadge}</span>
                            </span>
                          ) : null}
                        </div>

                        <div className="actu-featured-body">
                          <div className="actu-meta-row">
                            <span className="actu-cat-tag">
                              {ARTICLE_CATEGORY_LABELS[featuredArticle.category][locale]}
                            </span>
                            {featuredArticle.publishedAt ? (
                              <span className="actu-meta-item">
                                <Calendar size={12} aria-hidden="true" />
                                <span>{formatArticleDate(featuredArticle.publishedAt, locale)}</span>
                              </span>
                            ) : null}
                            <span className="actu-meta-item">
                              <Clock size={12} aria-hidden="true" />
                              <span>
                                {featuredArticle.readingMinutes} {ui.readingMinutes}
                              </span>
                            </span>
                          </div>

                          <h2>{getLocalizedArticleTitle(featuredArticle, locale)}</h2>
                          <p>{getLocalizedArticleExcerpt(featuredArticle, locale)}</p>

                          <div className="actu-card-footer">
                            <span className="actu-author-name">{featuredArticle.author}</span>
                            <span className="actu-read-cta">
                              <span>{ui.readArticle}</span>
                              <ArrowUpRight size={14} aria-hidden="true" />
                            </span>
                          </div>
                        </div>
                      </Link>
                    ) : null}

                    {gridArticles.length > 0 ? (
                      <div className="actu-grid">
                        {gridArticles.map((article) => {
                          const title = getLocalizedArticleTitle(article, locale)
                          const excerpt = getLocalizedArticleExcerpt(article, locale)
                          return (
                            <Link
                              key={article.id}
                              href={`/actualite/${article.slug}`}
                              className="actu-card"
                            >
                              <div className="actu-card-media">
                                <ArticleCoverMedia src={article.coverImage} alt={title} />
                              </div>

                              <div className="actu-card-body">
                                <div className="actu-meta-row">
                                  <span className="actu-cat-tag">
                                    {ARTICLE_CATEGORY_LABELS[article.category][locale]}
                                  </span>
                                  {article.publishedAt ? (
                                    <span className="actu-meta-item">
                                      {formatArticleDate(article.publishedAt, locale)}
                                    </span>
                                  ) : null}
                                </div>

                                <h3>{title}</h3>
                                <p>{excerpt}</p>

                                <div className="actu-card-footer">
                                  <span className="actu-meta-item">
                                    <Clock size={12} aria-hidden="true" />
                                    <span>{article.readingMinutes} min</span>
                                  </span>
                                  <span className="actu-read-cta">
                                    <span>{ui.readArticle}</span>
                                    <ArrowUpRight size={14} aria-hidden="true" />
                                  </span>
                                </div>
                              </div>
                            </Link>
                          )
                        })}
                      </div>
                    ) : null}
                  </>
                )}
              </>
            )}
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  )
}

export function ActualiteRubricPage({
  rubric,
  articles,
}: {
  rubric: ActualiteRubric
  articles: ArticleSummary[]
}) {
  const { locale } = useLocale()
  const ui = ACTU_COPY[locale]
  const isArabic = locale === 'AR'
  const [searchQuery, setSearchQuery] = useState('')

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase()
    if (!q) return articles
    return articles.filter((article) => {
      const title = getLocalizedArticleTitle(article, locale).toLowerCase()
      const excerpt = getLocalizedArticleExcerpt(article, locale).toLowerCase()
      return (
        title.includes(q) ||
        excerpt.includes(q) ||
        article.author.toLowerCase().includes(q)
      )
    })
  }, [articles, searchQuery, locale])

  return (
    <div
      id="top"
      className="site-shell structured-page"
      lang={locale.toLowerCase()}
      dir={isArabic ? 'rtl' : 'ltr'}
    >
      <SiteNavigation />

      <main id="main-content" className="structured-main">
        <section className="structured-hero mahdi-hero">
          <div className="mahdi-hero-bg" aria-hidden="true">
            <Image
              src={rubric.heroImage}
              alt=""
              fill
              priority
              sizes="100vw"
              className="mahdi-hero-bg-img"
              style={{ objectPosition: rubric.heroPosition ?? 'center 42%' }}
            />
          </div>

          <div className="mahdi-hero-inner">
            <nav className="breadcrumb" aria-label="Breadcrumb">
              <span className="breadcrumb-item">
                <Link href="/">{ui.home}</Link>
                <span aria-hidden="true">/</span>
              </span>
              <span className="breadcrumb-item">
                <Link href="/actualite">{ui.root}</Link>
                <span aria-hidden="true">/</span>
              </span>
              <span aria-current="page">{rubric.label[locale]}</span>
            </nav>

            <div className="mahdi-hero-grid">
              <div>
                <p className="eyebrow">
                  <span />
                  {rubric.eyebrow[locale]}
                </p>
                <h1>{rubric.title[locale]}</h1>
                <p className="structured-intro">{rubric.lead[locale]}</p>
              </div>

              <div className="mahdi-hero-metrics">
                {rubric.metrics.map((metric, idx) => (
                  <div key={idx} className="mahdi-hero-metric">
                    <strong>{metric.value[locale]}</strong>
                    <span>{metric.label[locale]}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="mahdi-body">
          <div className="mahdi-inner">
            {/* Horizontal Sub-Rubric Switcher Strip */}
            <nav className="actu-rubric-nav" aria-label={ui.rubricsHeading}>
              <Link href="/actualite" className="biblio-filter-chip">
                <span>{ui.allCategories}</span>
              </Link>
              {ACTUALITE_RUBRICS.map((item) => {
                const active = item.slug === rubric.slug
                return (
                  <Link
                    key={item.slug}
                    href={item.href}
                    className={`biblio-filter-chip ${active ? 'is-active' : ''}`}
                    aria-current={active ? 'page' : undefined}
                  >
                    <span>{item.label[locale]}</span>
                  </Link>
                )
              })}
            </nav>

            {/* Editorial Highlights / Key Pillars for this Sub-Rubric */}
            <div className="actu-rubric-highlights-wrap">
              <div className="mahdi-section-head">
                <p className="eyebrow">
                  <span />
                  {rubric.label[locale]}
                </p>
                <h2>{rubric.highlightsHeading[locale]}</h2>
              </div>

              <div className="actu-highlights-grid">
                {rubric.highlights.map((card, idx) => (
                  <article key={idx} className="actu-highlight-card">
                    <span className="actu-highlight-tag">{card.tag[locale]}</span>
                    <h3>{card.title[locale]}</h3>
                    <p>{card.body[locale]}</p>
                  </article>
                ))}
              </div>

              {rubric.actions.length > 0 ? (
                <div className="actu-rubric-actions">
                  {rubric.actions.map((action, idx) => (
                    <Link
                      key={action.href}
                      href={action.href}
                      className={idx === 0 ? 'biblio-btn-primary' : 'biblio-btn-secondary'}
                    >
                      <span>{action.label[locale]}</span>
                      <ArrowUpRight size={14} aria-hidden="true" />
                    </Link>
                  ))}
                </div>
              ) : null}
            </div>

            {/* Live Articles from Neon Postgres in this Sub-Rubric */}
            <div className="actu-rubric-articles">
              <div className="actu-controls-bar">
                <div className="actu-rubrics-head">
                  <h2>{ui.rubricArticlesHeading}</h2>
                </div>

                {articles.length > 1 ? (
                  <div className="actu-search-box">
                    <Search size={15} aria-hidden="true" />
                    <input
                      type="search"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder={ui.searchPlaceholder}
                      aria-label={ui.searchPlaceholder}
                    />
                  </div>
                ) : null}
              </div>

              {articles.length === 0 ? (
                <div className="actu-empty-state">
                  <span className="actu-empty-icon" aria-hidden="true">
                    <DocumentText size={24} />
                  </span>
                  <h2>{ui.emptyTitle}</h2>
                  <p>{ui.rubricEmptyBody}</p>
                </div>
              ) : filtered.length === 0 ? (
                <div className="actu-empty-state">
                  <p>{ui.noSearchResults}</p>
                </div>
              ) : (
                <div className="actu-grid">
                  {filtered.map((article) => {
                    const title = getLocalizedArticleTitle(article, locale)
                    const excerpt = getLocalizedArticleExcerpt(article, locale)
                    return (
                      <Link
                        key={article.id}
                        href={`/actualite/${article.slug}`}
                        className="actu-card"
                      >
                        <div className="actu-card-media">
                          <ArticleCoverMedia src={article.coverImage} alt={title} />
                        </div>

                        <div className="actu-card-body">
                          <div className="actu-meta-row">
                            <span className="actu-cat-tag">
                              {ARTICLE_CATEGORY_LABELS[article.category][locale]}
                            </span>
                            {article.publishedAt ? (
                              <span className="actu-meta-item">
                                <Calendar size={12} aria-hidden="true" />
                                <span>{formatArticleDate(article.publishedAt, locale)}</span>
                              </span>
                            ) : null}
                          </div>

                          <h3>{title}</h3>
                          <p>{excerpt}</p>

                          <div className="actu-card-footer">
                            <span className="actu-meta-item">
                              <Clock size={12} aria-hidden="true" />
                              <span>{article.readingMinutes} min</span>
                            </span>
                            <span className="actu-read-cta">
                              <span>{ui.readArticle}</span>
                              <ArrowUpRight size={14} aria-hidden="true" />
                            </span>
                          </div>
                        </div>
                      </Link>
                    )
                  })}
                </div>
              )}
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  )
}

export function ActualiteArticlePage({
  article,
  related,
}: {
  article: ArticleFull
  related: ArticleSummary[]
}) {
  const { locale } = useLocale()
  const ui = ACTU_COPY[locale]
  const isArabic = locale === 'AR'

  const [fontStep, setFontStep] = useState<0 | 1 | 2>(1)
  const [fontFamily, setFontFamily] = useState<'serif' | 'sans'>('serif')
  const [copied, setCopied] = useState(false)

  const title = getLocalizedArticleTitle(article, locale)
  const excerpt = getLocalizedArticleExcerpt(article, locale)
  const content = getLocalizedArticleContent(article, locale)
  const parentRubric = getActualiteRubricBySlug(article.category)
  const fontSizeKey: 'sm' | 'md' | 'lg' = fontStep === 0 ? 'sm' : fontStep === 2 ? 'lg' : 'md'

  const handleCopyUrl = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2200)
    } catch {
      // Clipboard unavailable
    }
  }

  return (
    <div
      id="top"
      className="site-shell structured-page"
      lang={locale.toLowerCase()}
      dir={isArabic ? 'rtl' : 'ltr'}
    >
      <SiteNavigation />

      <main id="main-content" className="structured-main">
        <section className="structured-hero mahdi-hero">
          <div className="mahdi-hero-bg" aria-hidden="true">
            <ArticleCoverMedia src={article.coverImage} alt="" priority />
          </div>

          <div className="mahdi-hero-inner">
            <nav className="breadcrumb" aria-label="Breadcrumb">
              <span className="breadcrumb-item">
                <Link href="/">{ui.home}</Link>
                <span aria-hidden="true">/</span>
              </span>
              <span className="breadcrumb-item">
                <Link href="/actualite">{ui.root}</Link>
                <span aria-hidden="true">/</span>
              </span>
              {parentRubric ? (
                <span className="breadcrumb-item">
                  <Link href={parentRubric.href}>{parentRubric.label[locale]}</Link>
                  <span aria-hidden="true">/</span>
                </span>
              ) : null}
              <span aria-current="page">{title}</span>
            </nav>

            <div className="actu-article-hero-content">
              <p className="eyebrow">
                <span />
                {ARTICLE_CATEGORY_LABELS[article.category][locale]}
              </p>
              <h1>{title}</h1>
              <div className="actu-hero-meta">
                <span>
                  {ui.byAuthor} <strong>{article.author}</strong>
                </span>
                {article.publishedAt ? (
                  <span>· {formatArticleDate(article.publishedAt, locale)}</span>
                ) : null}
                <span>
                  · {article.readingMinutes} {ui.readingMinutes}
                </span>
              </div>
            </div>
          </div>
        </section>

        <section className="mahdi-body">
          <div className="mahdi-inner">
            <article className="poesies-stage actu-article-sheet">
              <header className="poesies-stage-header">
                <Link
                  href={parentRubric ? parentRubric.href : '/actualite'}
                  className="actu-back-pill"
                >
                  <ArrowLeft size={14} aria-hidden="true" />
                  <span>{parentRubric ? parentRubric.label[locale] : ui.backToList}</span>
                </Link>

                <div className="poesies-stage-tools">
                  <div
                    className="editorial-font-toggle"
                    role="group"
                    aria-label={ui.fontFamilyLabel}
                  >
                    <button
                      type="button"
                      className={fontFamily === 'serif' ? 'is-active' : ''}
                      aria-pressed={fontFamily === 'serif'}
                      onClick={() => setFontFamily('serif')}
                    >
                      {ui.fontSerif}
                    </button>
                    <button
                      type="button"
                      className={fontFamily === 'sans' ? 'is-active' : ''}
                      aria-pressed={fontFamily === 'sans'}
                      onClick={() => setFontFamily('sans')}
                    >
                      {ui.fontSans}
                    </button>
                  </div>

                  <div
                    className="poesies-font-stepper"
                    role="group"
                    aria-label={ui.textSizeLabel}
                  >
                    <button
                      type="button"
                      onClick={() => setFontStep((s) => (s > 0 ? ((s - 1) as 0 | 1 | 2) : 0))}
                      disabled={fontStep === 0}
                      aria-label={ui.decreaseText}
                    >
                      <Minus size={13} aria-hidden="true" />
                    </button>
                    <span aria-hidden="true">Aa</span>
                    <button
                      type="button"
                      onClick={() => setFontStep((s) => (s < 2 ? ((s + 1) as 0 | 1 | 2) : 2))}
                      disabled={fontStep === 2}
                      aria-label={ui.increaseText}
                    >
                      <Plus size={13} aria-hidden="true" />
                    </button>
                  </div>

                  <button
                    type="button"
                    className={`poesies-copy-btn ${copied ? 'is-copied' : ''}`}
                    onClick={handleCopyUrl}
                  >
                    {copied ? (
                      <Check size={14} aria-hidden="true" />
                    ) : (
                      <Copy size={14} aria-hidden="true" />
                    )}
                    <span>{copied ? ui.copiedLink : ui.copyLink}</span>
                  </button>
                </div>
              </header>

              {article.coverImage ? (
                <figure className="actu-article-cover">
                  <ArticleCoverMedia src={article.coverImage} alt={title} />
                </figure>
              ) : null}

              <EditorialProse
                preamble={excerpt}
                text={content}
                fontSize={fontSizeKey}
                fontFamily={fontFamily}
              />
            </article>

            {related.length > 0 ? (
              <section className="actu-related-block" aria-label={ui.relatedHeading}>
                <div className="mahdi-section-head">
                  <p className="eyebrow">
                    <span />
                    {ui.root}
                  </p>
                  <h2>{ui.relatedHeading}</h2>
                </div>

                <div className="actu-grid">
                  {related.map((item) => {
                    const relTitle = getLocalizedArticleTitle(item, locale)
                    return (
                      <Link
                        key={item.id}
                        href={`/actualite/${item.slug}`}
                        className="actu-card"
                      >
                        <div className="actu-card-media">
                          <ArticleCoverMedia src={item.coverImage} alt={relTitle} />
                        </div>
                        <div className="actu-card-body">
                          <div className="actu-meta-row">
                            <span className="actu-cat-tag">
                              {ARTICLE_CATEGORY_LABELS[item.category][locale]}
                            </span>
                            {item.publishedAt ? (
                              <span className="actu-meta-item">
                                {formatArticleDate(item.publishedAt, locale)}
                              </span>
                            ) : null}
                          </div>
                          <h3>{relTitle}</h3>
                          <p>{getLocalizedArticleExcerpt(item, locale)}</p>
                        </div>
                      </Link>
                    )
                  })}
                </div>
              </section>
            ) : null}
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  )
}
