'use client'

import Link from 'next/link'
import { RotateCcw } from 'lucide-react'
import { useState } from 'react'
import { useLocale } from '@/components/locale-provider'
import ScrollReveal from '@/components/ScrollReveal'
import { type SiteLocale } from '@/components/site-architecture'
import { SiteFooter } from '@/components/site-footer'
import { SiteNavigation } from '@/components/site-navigation'

type CurrencyCode = 'XOF' | 'EUR' | 'USD'
type NisabMetal = 'gold' | 'silver'

type CurrencyConfig = {
  code: CurrencyCode
  label: string
  intlCurrency: string
  defaultGoldPerGram: number
  defaultSilverPerGram: number
}

const CURRENCIES: Record<CurrencyCode, CurrencyConfig> = {
  XOF: {
    code: 'XOF',
    label: 'FCFA (XOF)',
    intlCurrency: 'XOF',
    defaultGoldPerGram: 55000,
    defaultSilverPerGram: 700,
  },
  EUR: {
    code: 'EUR',
    label: 'EUR (€)',
    intlCurrency: 'EUR',
    defaultGoldPerGram: 84,
    defaultSilverPerGram: 1.05,
  },
  USD: {
    code: 'USD',
    label: 'USD ($)',
    intlCurrency: 'USD',
    defaultGoldPerGram: 90,
    defaultSilverPerGram: 1.15,
  },
}

const GOLD_GRAMS = 85
const SILVER_GRAMS = 595
const ZAKAT_RATE = 0.025

type ZakatCopy = {
  breadcrumbHome: string
  breadcrumbCurrent: string
  eyebrow: string
  title: string
  intro: string
  parametersTitle: string
  currencyLabel: string
  nisabStandardLabel: string
  goldStandard: string
  silverStandard: string
  gramPriceLabel: (metal: NisabMetal) => string
  gramPriceHint: string
  assetsTitle: string
  cashLabel: string
  cashHint: string
  preciousLabel: string
  preciousHint: string
  savingsLabel: string
  savingsHint: string
  businessLabel: string
  businessHint: string
  debtsTitle: string
  debtsLabel: string
  debtsHint: string
  summaryTitle: string
  totalAssetsLabel: string
  debtsDeductedLabel: string
  netBaseLabel: string
  nisabThresholdLabel: string
  statusDue: string
  statusBelow: string
  zakatDueLabel: string
  rateNote: string
  resetLabel: string
  conditionsTitle: string
  conditionsBody: string
  disclaimer: string
}

const zakatCopy: Record<SiteLocale, ZakatCopy> = {
  FR: {
    breadcrumbHome: 'Accueil',
    breadcrumbCurrent: 'Calcul de la Zakat',
    eyebrow: 'REPÈRE PRATIQUE',
    title: 'Calculateur de la Zakat',
    intro:
      'Estimez facilement la Zakat sur vos biens (2,5 %) selon le seuil du Nisab et la devise de votre choix.',
    parametersTitle: 'Devise et seuil du Nisab',
    currencyLabel: 'Devise',
    nisabStandardLabel: 'Référence du Nisab',
    goldStandard: 'Or (85 g)',
    silverStandard: 'Argent (595 g)',
    gramPriceLabel: (metal) =>
      metal === 'gold' ? 'Cours indicatif du gramme d’or' : 'Cours indicatif du gramme d’argent',
    gramPriceHint: 'Modifiable selon le cours du jour dans votre localité.',
    assetsTitle: 'Actifs détenus depuis une année lunaire (Hawl)',
    cashLabel: 'Liquidités et comptes bancaires',
    cashHint: 'Espèces, comptes courants, portefeuilles mobiles (Wave, Orange Money…).',
    preciousLabel: 'Or et argent détenus (valeur marchande)',
    preciousHint: 'Valeur estimée des métaux précieux conservés comme réserve ou placement.',
    savingsLabel: 'Épargne et placements disponibles',
    savingsHint: 'Livrets, dépôts à terme ou titres liquides.',
    businessLabel: 'Marchandises et créances recouvrables',
    businessHint: 'Stock destiné à la vente et créances dont le recouvrement est certain.',
    debtsTitle: 'Dettes déductibles',
    debtsLabel: 'Dettes exigibles à court terme',
    debtsHint: 'Montants dus immédiatement ou échéances courantes à régler.',
    summaryTitle: 'Résultat de l’estimation',
    totalAssetsLabel: 'Total des actifs',
    debtsDeductedLabel: 'Dettes déduites',
    netBaseLabel: 'Assiette nette zakatable',
    nisabThresholdLabel: 'Seuil du Nisab retenu',
    statusDue: 'Zakat exigible (2,5 %)',
    statusBelow: 'En dessous du Nisab — non exigible',
    zakatDueLabel: 'Montant estimé de la Zakat',
    rateNote: 'Taux appliqué : 2,5 % sur l’assiette nette lorsque celle-ci atteint ou dépasse le Nisab.',
    resetLabel: 'Réinitialiser',
    conditionsTitle: 'Rappel des conditions essentielles',
    conditionsBody:
      'La Zakat sur l’épargne et les biens commerciaux devient due lorsque le patrimoine net atteint le seuil du Nisab (équivalent de 85 g d’or ou 595 g d’argent) et reste détenu pendant une année lunaire complète (Hawl).',
    disclaimer:
      'Cet outil fournit une estimation indicative. Pour les situations particulières (agriculture, bétail, biens mixtes ou dettes à long terme), rapprochez-vous d’un savant ou d’un référent qualifié.',
  },
  AR: {
    breadcrumbHome: 'الرئيسية',
    breadcrumbCurrent: 'حساب الزكاة',
    eyebrow: 'أداة عملية',
    title: 'حاسبة الزكاة',
    intro: 'احسب زكاة المال بسهولة (2.5٪) وفق نصاب الذهب أو الفضة وبالعملة التي تختارها.',
    parametersTitle: 'العملة ومعيار النصاب',
    currencyLabel: 'العملة',
    nisabStandardLabel: 'معيار النصاب',
    goldStandard: 'الذهب (85 غ)',
    silverStandard: 'الفضة (595 غ)',
    gramPriceLabel: (metal) =>
      metal === 'gold' ? 'سعر غرام الذهب التقريبي' : 'سعر غرام الفضة التقريبي',
    gramPriceHint: 'يمكنك تعديل السعر حسب السوق المحلي اليوم.',
    assetsTitle: 'الأصول التي حال عليها الحول القمري',
    cashLabel: 'السيولة النقدية والحسابات البنكية',
    cashHint: 'النقد المتوفر والحسابات الجارية والمحافظ الإلكترونية.',
    preciousLabel: 'الذهب والفضة المدّخران (القيمة السوقية)',
    preciousHint: 'القيمة التقديرية للذهب أو الفضة المعدّين للادخار.',
    savingsLabel: 'المدخرات والاستثمارات المتاحة',
    savingsHint: 'الودائع الادخارية والأسهم أو الأصول السائلة.',
    businessLabel: 'عروض التجارة والديون المرجو سدادها',
    businessHint: 'قيمة البضائع المعدة للبيع والديون التي يُرجى تحصيلها.',
    debtsTitle: 'الديون المستحقة',
    debtsLabel: 'الديون الحالة قصيرة الأجل',
    debtsHint: 'الالتزامات المالية المستحقة السداد حالياً.',
    summaryTitle: 'نتيجة الحساب',
    totalAssetsLabel: 'إجمالي الأصول',
    debtsDeductedLabel: 'الديون المخصومة',
    netBaseLabel: 'الوعاء الزكوي الصافي',
    nisabThresholdLabel: 'قيمة النصاب المعتمدة',
    statusDue: 'تجب الزكاة (2.5٪)',
    statusBelow: 'دون النصاب — لا زكاة واجبة',
    zakatDueLabel: 'مقدار الزكاة التقديري',
    rateNote: 'النسبة المطبقة: 2.5٪ من صافي المال إذا بلغ النصاب أو تجاوزه.',
    resetLabel: 'إعادة ضبط',
    conditionsTitle: 'تذكير بالشروط الأساسية',
    conditionsBody:
      'تجب زكاة المال إذا بلغ صافي الممتلكات النصاب (ما يعادل 85 غراماً من الذهب أو 595 غراماً من الفضة) وحال عليه حول قمري كامل.',
    disclaimer:
      'توفّر هذه الأداة تقديراً استرشادياً. في الحالات الخاصة كالزروع والأنعام أو الديون طويلة الأجل، يُنصح باستشارة أهل العلم.',
  },
  WO: {
    breadcrumbHome: 'Dalal',
    breadcrumbCurrent: 'Sàkku Zakat',
    eyebrow: 'JUMTUKAAY BU AM SOLO',
    title: 'Nattukaayu Zakat',
    intro: 'Waññil sa Zakat ci yomb (2,5 %) ci sa xaalis ak alal, ci xaalis bi nga tànn ak nattub Nisab.',
    parametersTitle: 'Xaalis bi ak nattub Nisab',
    currencyLabel: 'Xaalis bi',
    nisabStandardLabel: 'Nattub Nisab',
    goldStandard: 'Wurus (85 g)',
    silverStandard: 'Xaalis-wurus / Argent (595 g)',
    gramPriceLabel: (metal) =>
      metal === 'gold' ? 'Njëgu benn garaamu wurus' : 'Njëgu benn garaamu argent',
    gramPriceHint: 'Man nga soppi njëg gi su fekkee dafa soppeeku tay.',
    assetsTitle: 'Alal ji mat atum weer (Hawl)',
    cashLabel: 'Xaalis bi ci loxo ak ci bànk',
    cashHint: 'Xaalis bi nekk ci loxo, ci bànk walla ci téléphone (Wave, Orange Money…).',
    preciousLabel: 'Wurus ak argent yi nga denc',
    preciousHint: 'Njëgu wurus walla argent yi nga denc ngir dencukaay.',
    savingsLabel: 'Dencukaay ak xaalis bu ñu dugal ci liggéey',
    savingsHint: 'Xaalis bu ñu denc te man koo jëfandikoo.',
    businessLabel: 'Jënd ak jaay ak bor yi ñu la war a fey',
    businessHint: 'Njëgu marsandiis yi ngay jaay ak bor yi nga xam ne dinañu ko fey.',
    debtsTitle: 'Bor yi ñu wara wàññi',
    debtsLabel: 'Bor yi nga wara fey léegi',
    debtsHint: 'Bor yi mat fey ci jamono jii.',
    summaryTitle: 'Li natt bi génne',
    totalAssetsLabel: 'Mbooleem alal ji',
    debtsDeductedLabel: 'Bor yi ñu wàññi',
    netBaseLabel: 'Alal ji des ngir Zakat',
    nisabThresholdLabel: 'Dayoob Nisab bi',
    statusDue: 'Zakat war na (2,5 %)',
    statusBelow: 'Matagul Nisab — Zakat warul',
    zakatDueLabel: 'Dayoob Zakat bi nga wara génne',
    rateNote: 'Natt bi mooy 2,5 % ci alal ji des su matee walla weesee Nisab.',
    resetLabel: 'Fomm li ci nekk',
    conditionsTitle: 'Fàttali ci sart yi',
    conditionsBody:
      'Zakat dafay war ci alal su fekkee mat na dayoob Nisab (85 g wurus walla 595 g argent) te toog na ci sa loxo mat benn atum weer (Hawl).',
    disclaimer:
      'Jumtukaay bii ab natt bu yomb la. Ngir mbir yu xóot (mbay, jur walla bor yu yàgg), laajtal boroom xam-xam yi.',
  },
}

function parseAmount(raw: string): number {
  const normalized = raw.replace(/\s+/g, '').replace(',', '.')
  const num = Number.parseFloat(normalized)
  return Number.isFinite(num) && num > 0 ? num : 0
}

function formatMoney(amount: number, currency: CurrencyConfig, locale: SiteLocale): string {
  const intlLocale = locale === 'AR' ? 'ar-SA' : 'fr-FR'
  const maximumFractionDigits = currency.code === 'XOF' ? 0 : 2
  return new Intl.NumberFormat(intlLocale, {
    style: 'currency',
    currency: currency.intlCurrency,
    maximumFractionDigits,
  }).format(amount)
}

/**
 * Interactive Zakat calculator supporting FCFA/EUR/USD, gold/silver Nisab standards, and FR/AR/WO.
 */
export function ZakatCalculator() {
  const { locale } = useLocale()
  const t = zakatCopy[locale]
  const isArabic = locale === 'AR'

  const [currency, setCurrency] = useState<CurrencyCode>('XOF')
  const [metal, setMetal] = useState<NisabMetal>('gold')
  const [gramPriceInput, setGramPriceInput] = useState<string>(
    String(CURRENCIES.XOF.defaultGoldPerGram),
  )

  const [cash, setCash] = useState('')
  const [precious, setPrecious] = useState('')
  const [savings, setSavings] = useState('')
  const [business, setBusiness] = useState('')
  const [debts, setDebts] = useState('')

  const currencyCfg = CURRENCIES[currency]
  const gramPrice = parseAmount(gramPriceInput)
  const nisabThreshold = (metal === 'gold' ? GOLD_GRAMS : SILVER_GRAMS) * gramPrice

  const totalAssets =
    parseAmount(cash) + parseAmount(precious) + parseAmount(savings) + parseAmount(business)
  const totalDebts = parseAmount(debts)
  const netZakatable = Math.max(0, totalAssets - totalDebts)
  const isZakatDue = nisabThreshold > 0 && netZakatable >= nisabThreshold
  const zakatAmount = isZakatDue ? netZakatable * ZAKAT_RATE : 0

  function handleCurrencyChange(next: CurrencyCode) {
    setCurrency(next)
    const cfg = CURRENCIES[next]
    setGramPriceInput(String(metal === 'gold' ? cfg.defaultGoldPerGram : cfg.defaultSilverPerGram))
  }

  function handleMetalChange(next: NisabMetal) {
    setMetal(next)
    setGramPriceInput(
      String(next === 'gold' ? currencyCfg.defaultGoldPerGram : currencyCfg.defaultSilverPerGram),
    )
  }

  function handleReset() {
    setCash('')
    setPrecious('')
    setSavings('')
    setBusiness('')
    setDebts('')
    setGramPriceInput(
      String(metal === 'gold' ? currencyCfg.defaultGoldPerGram : currencyCfg.defaultSilverPerGram),
    )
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
          <div className="tool-grid">
            <div className="tool-form-stack">
              <div className="tool-card">
                <h2>{t.parametersTitle}</h2>
                <div className="tool-field-row">
                  <div className="tool-field">
                    <label htmlFor="zakat-currency">{t.currencyLabel}</label>
                    <select
                      id="zakat-currency"
                      className="tool-select"
                      value={currency}
                      onChange={(e) => handleCurrencyChange(e.target.value as CurrencyCode)}
                    >
                      {Object.values(CURRENCIES).map((cfg) => (
                        <option key={cfg.code} value={cfg.code}>
                          {cfg.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="tool-field">
                    <span className="tool-field-label">{t.nisabStandardLabel}</span>
                    <div className="tool-toggle-group" role="group" aria-label={t.nisabStandardLabel}>
                      <button
                        type="button"
                        className="tool-toggle-btn"
                        aria-pressed={metal === 'gold'}
                        onClick={() => handleMetalChange('gold')}
                      >
                        {t.goldStandard}
                      </button>
                      <button
                        type="button"
                        className="tool-toggle-btn"
                        aria-pressed={metal === 'silver'}
                        onClick={() => handleMetalChange('silver')}
                      >
                        {t.silverStandard}
                      </button>
                    </div>
                  </div>
                </div>

                <div className="tool-field">
                  <label htmlFor="zakat-gram-price">{t.gramPriceLabel(metal)}</label>
                  <input
                    id="zakat-gram-price"
                    className="tool-input"
                    type="number"
                    min="0"
                    step="any"
                    inputMode="decimal"
                    value={gramPriceInput}
                    onChange={(e) => setGramPriceInput(e.target.value)}
                  />
                  <span className="tool-hint">{t.gramPriceHint}</span>
                </div>
              </div>

              <div className="tool-card">
                <h2>{t.assetsTitle}</h2>
                <div className="tool-fields-stack">
                  <div className="tool-field">
                    <label htmlFor="zakat-cash">{t.cashLabel}</label>
                    <input
                      id="zakat-cash"
                      className="tool-input"
                      type="number"
                      min="0"
                      step="any"
                      inputMode="decimal"
                      placeholder="0"
                      value={cash}
                      onChange={(e) => setCash(e.target.value)}
                    />
                    <span className="tool-hint">{t.cashHint}</span>
                  </div>

                  <div className="tool-field">
                    <label htmlFor="zakat-precious">{t.preciousLabel}</label>
                    <input
                      id="zakat-precious"
                      className="tool-input"
                      type="number"
                      min="0"
                      step="any"
                      inputMode="decimal"
                      placeholder="0"
                      value={precious}
                      onChange={(e) => setPrecious(e.target.value)}
                    />
                    <span className="tool-hint">{t.preciousHint}</span>
                  </div>

                  <div className="tool-field">
                    <label htmlFor="zakat-savings">{t.savingsLabel}</label>
                    <input
                      id="zakat-savings"
                      className="tool-input"
                      type="number"
                      min="0"
                      step="any"
                      inputMode="decimal"
                      placeholder="0"
                      value={savings}
                      onChange={(e) => setSavings(e.target.value)}
                    />
                    <span className="tool-hint">{t.savingsHint}</span>
                  </div>

                  <div className="tool-field">
                    <label htmlFor="zakat-business">{t.businessLabel}</label>
                    <input
                      id="zakat-business"
                      className="tool-input"
                      type="number"
                      min="0"
                      step="any"
                      inputMode="decimal"
                      placeholder="0"
                      value={business}
                      onChange={(e) => setBusiness(e.target.value)}
                    />
                    <span className="tool-hint">{t.businessHint}</span>
                  </div>
                </div>
              </div>

              <div className="tool-card">
                <h2>{t.debtsTitle}</h2>
                <div className="tool-field">
                  <label htmlFor="zakat-debts">{t.debtsLabel}</label>
                  <input
                    id="zakat-debts"
                    className="tool-input"
                    type="number"
                    min="0"
                    step="any"
                    inputMode="decimal"
                    placeholder="0"
                    value={debts}
                    onChange={(e) => setDebts(e.target.value)}
                  />
                  <span className="tool-hint">{t.debtsHint}</span>
                </div>
              </div>
            </div>

            <aside className="tool-result-card" aria-live="polite">
              <h2>{t.summaryTitle}</h2>
              <span
                className={`tool-status-badge ${
                  isZakatDue ? 'tool-status-due' : 'tool-status-below'
                }`}
              >
                {isZakatDue ? t.statusDue : t.statusBelow}
              </span>

              <div className="tool-result-highlight">
                <span className="tool-result-label">{t.zakatDueLabel}</span>
                <strong className="tool-result-amount">
                  {formatMoney(zakatAmount, currencyCfg, locale)}
                </strong>
              </div>

              <dl className="tool-breakdown">
                <div>
                  <dt>{t.totalAssetsLabel}</dt>
                  <dd>{formatMoney(totalAssets, currencyCfg, locale)}</dd>
                </div>
                <div>
                  <dt>{t.debtsDeductedLabel}</dt>
                  <dd>{formatMoney(totalDebts, currencyCfg, locale)}</dd>
                </div>
                <div>
                  <dt>{t.netBaseLabel}</dt>
                  <dd>{formatMoney(netZakatable, currencyCfg, locale)}</dd>
                </div>
                <div>
                  <dt>{t.nisabThresholdLabel}</dt>
                  <dd>{formatMoney(nisabThreshold, currencyCfg, locale)}</dd>
                </div>
              </dl>

              <p className="tool-rate-note">{t.rateNote}</p>

              <button type="button" className="tool-reset-btn" onClick={handleReset}>
                <RotateCcw size={15} aria-hidden="true" />
                {t.resetLabel}
              </button>
            </aside>
          </div>

          <aside className="tool-disclaimer" aria-label={t.conditionsTitle}>
            <span className="editorial-validation-mark" aria-hidden="true">i</span>
            <div>
              <h2>{t.conditionsTitle}</h2>
              <ScrollReveal
                as="p"
                mode="scrub"
                effect="fade"
                highlightColor="#CEA12B"
                enableBlur
                blurStrength={4}
                baseOpacity={0.16}
                baseRotation={1}
                baseOffset={6}
                smoothing={0.65}
                stagger={0.035}
                rotationEnd="bottom bottom-=10%"
                wordAnimationEnd="bottom bottom-=10%"
              >
                {t.conditionsBody}
              </ScrollReveal>
              <p className="tool-disclaimer-sub">{t.disclaimer}</p>
            </div>
          </aside>
        </section>
      </main>

      <SiteFooter />
    </div>
  )
}
