'use client'

import '@/app/styles/subpages.css'
import Image from 'next/image'
import Link from 'next/link'
import { LayoutGroup, MotionConfig, motion } from 'framer-motion'
import Calculator from 'reicon-react/icons/Calculator'
import Coins from 'reicon-react/icons/Coins'
import MathIcon from 'reicon-react/icons/Math'
import HandHeart from 'reicon-react/icons/HandHeart'
import Minus from 'reicon-react/icons/Minus'
import PercentageCircle from 'reicon-react/icons/PercentageCircle'
import Plus from 'reicon-react/icons/Plus'
import RotateLeft from 'reicon-react/icons/RotateLeft'
import ShieldCheck from 'reicon-react/icons/ShieldCheck'
import { useRef, useState, type FormEvent } from 'react'
import { useLocale } from '@/components/locale-provider'
import { MotionStagger, MotionStaggerItem } from '@/components/motion-reveal'
import { type SiteLocale } from '@/components/site-architecture'
import { SiteFooter } from '@/components/site-footer'
import { SiteNavigation } from '@/components/site-navigation'
import {
  CURRENCIES,
  FITR_MUDD_PER_SA,
  FITR_SA_KG,
  calculateZakatAlFitr,
  calculateZakatByMethod,
  formatMoney,
  formatQuantity,
  parseAmount,
  parseCount,
  type CurrencyCode,
  type FitrPaymentMode,
  type ZakatCalculationMethod,
  type ZakatCategory,
} from '@/lib/zakat'

const TAB_SPRING = { type: 'spring' as const, stiffness: 500, damping: 38, mass: 0.55 }

type ZakatTabMeta = {
  id: ZakatCategory
  label: string
  sub: string
}

type InfoCard = {
  number: string
  tag: string
  title: string
  body: string
}

type ZakatCopy = {
  breadcrumbHome: string
  breadcrumbCurrent: string
  eyebrow: string
  methodBadge: string
  title: string
  intro: string
  tabsLabel: string
  tabs: ZakatTabMeta[]
  malCardStep: string
  malCardTitle: string
  currencyLabel: string
  savingsAmountLabel: string
  savingsAmountHint: string
  methodChoiceLabel: string
  methodRateTitle: string
  methodRateFormula: string
  methodRateExample: (amountText: string, zakatText: string) => string
  methodDiv40Title: string
  methodDiv40Formula: string
  methodDiv40Example: (amountText: string, zakatText: string) => string
  calculateButtonLabel: string
  malikiJewelryNote: string
  fitrTitle: string
  fitrPeopleLabel: string
  fitrPeopleHint: string
  fitrModeLabel: string
  fitrGrainMode: string
  fitrCashMode: string
  fitrUnitCashLabel: string
  fitrUnitCashHint: string
  fitrGrainNote: string
  summaryTitle: string
  statusRateBadge: string
  statusFitrReady: string
  zakatDueLabel: string
  fitrDueLabel: string
  enteredAmountLabel: string
  zakatRateRowLabel: string
  zakatRateRowValue: string
  methodUsedLabel: string
  methodRateUsedValue: string
  methodDiv40UsedValue: string
  formulaTitle: string
  fitrPeopleRowLabel: string
  fitrMeasureRowLabel: string
  fitrWeightRowLabel: string
  fitrDeadlineRowLabel: string
  fitrDeadlineValue: string
  kgUnit: string
  saUnit: (qty: number) => string
  muddUnit: (qty: number) => string
  rateNoteMal: string
  rateNoteFitr: string
  resetLabel: string
  infoEyebrow: string
  infoTitle: string
  infoIntro: string
  infoCards: InfoCard[]
  quoteText: string
  quoteAuthor: string
  quoteSub: string
}

const zakatCopy: Record<SiteLocale, ZakatCopy> = {
  FR: {
    breadcrumbHome: 'Accueil',
    breadcrumbCurrent: 'Calcul de la Zakat',
    eyebrow: 'REPÈRE PRATIQUE · ASAKA',
    methodBadge: 'Rite malékite · Confrérie Layène',
    title: 'Calculateur de la Zakat',
    intro:
      'Calculez votre Zakat selon les préceptes de l’Islam — 2,5 % de votre épargne annuelle (ou division par 40) — ainsi que le Mouroum Koor.',
    tabsLabel: 'Catégories de calcul de la Zakat',
    tabs: [
      { id: 'mal', label: 'Zakat al-Mal', sub: '2,5 % · ÷ 40' },
      { id: 'fitr', label: 'Mouroum Koor', sub: 'Zakat al-Fitr' },
    ],
    malCardStep: '01',
    malCardTitle: 'Épargne annuelle et méthode de calcul',
    currencyLabel: 'Devise',
    savingsAmountLabel: 'Montant total de votre épargne (Nisab)',
    savingsAmountHint:
      'Saisissez le montant net de votre épargne ou patrimoine détenu depuis une année lunaire (Hawl).',
    methodChoiceLabel: 'Choisissez votre méthode de calcul',
    methodRateTitle: 'Méthode 2,5 %',
    methodRateFormula: 'Montant × 0.025',
    methodRateExample: (amountText, zakatText) => `Ex : ${amountText} × 0.025 = ${zakatText}`,
    methodDiv40Title: 'Méthode Division par 40',
    methodDiv40Formula: 'Montant ÷ 40',
    methodDiv40Example: (amountText, zakatText) => `Ex : ${amountText} ÷ 40 = ${zakatText}`,
    calculateButtonLabel: 'Calculer la Zakat',
    malikiJewelryNote:
      'Rite malékite (confrérie Layène) : les bijoux usuels portés régulièrement pour la parure personnelle sont exonérés ; déduisez vos dettes exigibles à court terme avant de saisir le montant.',
    fitrTitle: 'Mouroum Koor (Zakat al-Fitr)',
    fitrPeopleLabel: 'Nombre de personnes à charge dans le foyer',
    fitrPeopleHint: 'Chef de famille et toute personne dont vous assurez l’entretien.',
    fitrModeLabel: 'Mode d’acquittement',
    fitrGrainMode: 'En nature (1 Sa‘ ≈ 2,5 kg)',
    fitrCashMode: 'En numéraire (tarif / pers.)',
    fitrUnitCashLabel: 'Montant indicatif par personne',
    fitrUnitCashHint:
      'Vérifiez chaque année le communiqué officiel du Khalifat Général des Layènes avant la Korité.',
    fitrGrainNote:
      'Selon le rite malékite, le don en nature d’un Sa‘ (4 Mudd, soit env. 2,5 kg de riz ou de mil) par personne est la voie privilégiée avant la prière de la Korité.',
    summaryTitle: 'Résultat du calcul',
    statusRateBadge: '2,5 % · Le quart du dixième',
    statusFitrReady: 'Obligatoire avant la Korité',
    zakatDueLabel: 'Votre Zakat due',
    fitrDueLabel: 'Mouroum Koor à acquitter',
    enteredAmountLabel: 'Montant saisi',
    zakatRateRowLabel: 'Taux de Zakat',
    zakatRateRowValue: '2,5 % (Le quart du dixième)',
    methodUsedLabel: 'Méthode utilisée',
    methodRateUsedValue: '2,5 % (Montant × 0.025)',
    methodDiv40UsedValue: 'Division par 40 (Montant ÷ 40)',
    formulaTitle: 'Formule de calcul :',
    fitrPeopleRowLabel: 'Personnes concernées',
    fitrMeasureRowLabel: 'Mesure prophétique',
    fitrWeightRowLabel: 'Équivalent en céréales',
    fitrDeadlineRowLabel: 'Échéance',
    fitrDeadlineValue: 'Avant la prière de la Korité',
    kgUnit: 'kg',
    saUnit: (qty) => `${qty} Sa‘`,
    muddUnit: (qty) => `${qty} Mudd`,
    rateNoteMal:
      'Les deux méthodes donnent exactement le même résultat : 2,5 % équivaut à un quarantième (1/40) du montant.',
    rateNoteFitr:
      'Calcul basé sur 1 Sa‘ (4 Mudd ≈ 2,5 kg) par personne, ou sa contre-valeur fixée par le Khalifat.',
    resetLabel: 'Réinitialiser',
    infoEyebrow: 'REPÈRES ESSENTIELS · CONFRÉRIE LAYÈNE',
    infoTitle: 'Informations sur la Zakat',
    infoIntro:
      'Comprendre les fondements de la Zakat (Asaka), le seuil du Nisab et son rôle solidaire au sein de la communauté layène.',
    infoCards: [
      {
        number: '01',
        tag: 'Fondement',
        title: 'Qu’est-ce que la Zakat ?',
        body: 'La Zakat est le troisième pilier de l’Islam. C’est une aumône obligatoire dont tout musulman doit s’acquitter lorsqu’il possède une certaine somme d’argent (Nisab) pendant une année lunaire complète.',
      },
      {
        number: '02',
        tag: 'Calcul',
        title: 'Taux de la Zakat',
        body: 'Le taux de la Zakat sur l’argent est de 2,5 % (un quart du dixième, soit ÷ 40). Ce taux s’applique à l’épargne, aux investissements et aux liquidités détenus depuis un an.',
      },
      {
        number: '03',
        tag: 'Seuil légal',
        title: 'Le Nisab',
        body: 'Le Nisab est le seuil minimum de richesse au-delà duquel la Zakat devient obligatoire. Il équivaut à 85 grammes d’or ou 595 grammes d’argent selon les écoles juridiques.',
      },
      {
        number: '04',
        tag: 'Solidarité Layène',
        title: 'Bénéficiaires',
        body: 'La Zakat est destinée aux pauvres, aux nécessiteux, aux endettés, aux voyageurs dans le besoin et aux ayants droit mentionnés dans le Coran (Sourate At-Tawba, verset 60), collectée sous l’égide du Khalifat Général.',
      },
    ],
    quoteText:
      'Celui qui sous-estime la prière est un destructeur de la religion de Dieu. Cependant, les prières de celui qui ne paie pas la Zakat de sa fortune ne seront pas agréées.',
    quoteAuthor: 'Seydina Limamou Lahi al Mahdi (PSL)',
    quoteSub: 'La Zakat comme « part de Dieu » purifiant les biens et la vie spirituelle.',
  },
  AR: {
    breadcrumbHome: 'الرئيسية',
    breadcrumbCurrent: 'حساب الزكاة',
    eyebrow: 'دليل عملي · الزكاة',
    methodBadge: 'المذهب المالكي · الطريقة اللايينية',
    title: 'حاسبة الزكاة',
    intro:
      'احسب زكاتك وفق تعاليم الإسلام — 2.5٪ من مدخراتك السنوية (أو القسمة على 40) — بالإضافة إلى زكاة الفطر (موروم كور).',
    tabsLabel: 'أنواع حساب الزكاة',
    tabs: [
      { id: 'mal', label: 'زكاة المال', sub: '2.5٪ · ÷ 40' },
      { id: 'fitr', label: 'زكاة الفطر', sub: 'موروم كور' },
    ],
    malCardStep: '01',
    malCardTitle: 'المبلغ المدّخر وطريقة الحساب',
    currencyLabel: 'العملة',
    savingsAmountLabel: 'إجمالي المبلغ المدّخر (النصاب)',
    savingsAmountHint: 'أدخل صافي المبلغ أو المدّخرات التي حال عليها الحول القمري.',
    methodChoiceLabel: 'اختر طريقة الحساب',
    methodRateTitle: 'طريقة 2.5٪',
    methodRateFormula: 'المبلغ × 0.025',
    methodRateExample: (amountText, zakatText) => `مثال: ${amountText} × 0.025 = ${zakatText}`,
    methodDiv40Title: 'طريقة القسمة على 40',
    methodDiv40Formula: 'المبلغ ÷ 40',
    methodDiv40Example: (amountText, zakatText) => `مثال: ${amountText} ÷ 40 = ${zakatText}`,
    calculateButtonLabel: 'احسب الزكاة',
    malikiJewelryNote:
      'في المذهب المالكي (الطريقة اللايينية): لا زكاة على حليّ الزينة المعتاد؛ ويُخصم الدَّين الحال قصير الأجل من صافي المال قبل الحساب.',
    fitrTitle: 'زكاة الفطر (موروم كور)',
    fitrPeopleLabel: 'عدد الأفراد في الأسرة',
    fitrPeopleHint: 'المكلّف ومن تلزمه نفقتهم.',
    fitrModeLabel: 'طريقة الإخراج',
    fitrGrainMode: 'إخراجها طعاماً (صاع ≈ 2.5 كغ)',
    fitrCashMode: 'إخراجها قيمةً نقدية',
    fitrUnitCashLabel: 'القيمة التقديرية للفرد',
    fitrUnitCashHint:
      'يُرجى مراجعة البيان السنوي الصادر عن الخلافة العامة للايين قبل صلاة العيد.',
    fitrGrainNote:
      'الأصل في المذهب المالكي إخراج صاعٍ نبوي (4 أمداد ≈ 2.5 كغ من الأرز أو الدخن) عن كل فرد قبل صلاة عيد الفطر.',
    summaryTitle: 'نتيجة الحساب',
    statusRateBadge: '2.5٪ · ربع العُشر',
    statusFitrReady: 'واجبة قبل صلاة العيد',
    zakatDueLabel: 'الزكاة الواجبة عليك',
    fitrDueLabel: 'مقدار زكاة الفطر الواجب',
    enteredAmountLabel: 'المبلغ المُدخل',
    zakatRateRowLabel: 'نسبة الزكاة',
    zakatRateRowValue: '2.5٪ (ربع العُشر)',
    methodUsedLabel: 'الطريقة المستخدمة',
    methodRateUsedValue: '2.5٪ (المبلغ × 0.025)',
    methodDiv40UsedValue: 'القسمة على 40 (المبلغ ÷ 40)',
    formulaTitle: 'معادلة الحساب:',
    fitrPeopleRowLabel: 'عدد الأفراد',
    fitrMeasureRowLabel: 'المقدار الشرعي',
    fitrWeightRowLabel: 'الوزن التقريبي',
    fitrDeadlineRowLabel: 'وقت الإخراج',
    fitrDeadlineValue: 'قبل صلاة عيد الفطر',
    kgUnit: 'كغ',
    saUnit: (qty) => `${qty} صاع`,
    muddUnit: (qty) => `${qty} مُدّ`,
    rateNoteMal: 'تُعطي الطريقتان النتيجة نفسها تماماً: 2.5٪ تساوي واحد على أربعين (1/40) من المبلغ.',
    rateNoteFitr: 'صاع نبوي (4 أمداد ≈ 2.5 كغ) عن كل فرد أو قيمته المعتمدة لدى الخلافة.',
    resetLabel: 'إعادة ضبط',
    infoEyebrow: 'معالم أساسية · الطريقة اللايينية',
    infoTitle: 'معلومات حول الزكاة',
    infoIntro:
      'تعرّف على أسس الزكاة ونصابها الشرعي ودورها التكافلي في الجماعة اللايينية.',
    infoCards: [
      {
        number: '01',
        tag: 'الأساس',
        title: 'ما هي الزكاة؟',
        body: 'الزكاة هي الركن الثالث من أركان الإسلام، وهي صدقة واجبة يؤديها المسلم متى بلغ ماله النصاب وحال عليه حول قمري كامل.',
      },
      {
        number: '02',
        tag: 'الحساب',
        title: 'نسبة الزكاة',
        body: 'نسبة زكاة المال هي 2.5٪ (ربع العُشر، أي القسمة على 40)، وتُطبق على المدخرات والاستثمارات والسيولة التي حال عليها الحول.',
      },
      {
        number: '03',
        tag: 'الحد الشرعي',
        title: 'النصاب',
        body: 'النصاب هو الحد الأدنى للثروة الذي تجب عنده الزكاة، ويعادل 85 غراماً من الذهب أو 595 غراماً من الفضة وفق المذاهب الفقهية.',
      },
      {
        number: '04',
        tag: 'التكافل اللاييني',
        title: 'المستحقون',
        body: 'تُصرف الزكاة للفقراء والمساكين والغارمين وابن السبيل وبقية الأصناف المذكورة في القرآن الكريم (سورة التوبة، الآية 60) بإشراف الخلافة العامة.',
      },
    ],
    quoteText:
      'من استهان بالصلاة فهو هادمٌ لدين الله، غير أن صلاة من لا يؤدّي زكاة ماله لا تُقبل.',
    quoteAuthor: 'سيدنا الإمام المهدي عليه السلام',
    quoteSub: 'الزكاة حقُّ الله في المال وتزكيةٌ للنفس والمجتمع.',
  },
  WO: {
    breadcrumbHome: 'Dalal',
    breadcrumbCurrent: 'Sàkku Zakat',
    eyebrow: 'JUMTUKAAY BU AM SOLO · ASAKA',
    methodBadge: 'Yoonu Maliki · Mbooloo mi Layène',
    title: 'Nattukaayu Zakat',
    intro:
      'Waññil sa Zakat ci yoonu Lislaam — 2,5 % ci sa xaalis bu mat at (walla xaaj ci 40) — ak Mouroum Koor.',
    tabsLabel: 'Anami waññi Zakat yi',
    tabs: [
      { id: 'mal', label: 'Zakat al-Mal', sub: '2,5 % · ÷ 40' },
      { id: 'fitr', label: 'Mouroum Koor', sub: 'Zakat al-Fitr' },
    ],
    malCardStep: '01',
    malCardTitle: 'Xaalis bi ak anamu waññi gi',
    currencyLabel: 'Xaalis bi',
    savingsAmountLabel: 'Mbooleem sa xaalis bi nga denc (Nisab)',
    savingsAmountHint: 'Bindal dayoob sa xaalis bi mat benn atum weer (Hawl).',
    methodChoiceLabel: 'Tànnal sa anamu waññi',
    methodRateTitle: 'Anamu 2,5 %',
    methodRateFormula: 'Xaalis × 0.025',
    methodRateExample: (amountText, zakatText) => `Misaal : ${amountText} × 0.025 = ${zakatText}`,
    methodDiv40Title: 'Anamu Xaaj ci 40',
    methodDiv40Formula: 'Xaalis ÷ 40',
    methodDiv40Example: (amountText, zakatText) => `Misaal : ${amountText} ÷ 40 = ${zakatText}`,
    calculateButtonLabel: 'Waññi Zakat bi',
    malikiJewelryNote:
      'Yoonu Maliki (mbooloo mi Layène) : takkaay yi jigéen ñi di takk bés bu nekk duñu ci génne Zakat ; wàññil say bor laata ngay waññi.',
    fitrTitle: 'Mouroum Koor (Zakat al-Fitr)',
    fitrPeopleLabel: 'Limu nit ñi ci kër gi',
    fitrPeopleHint: 'Yaw ak ñi nga yor seen dund.',
    fitrModeLabel: 'Anamu joxe gi',
    fitrGrainMode: 'Ci ñam (1 Sa‘ ≈ 2,5 kg)',
    fitrCashMode: 'Ci xaalis (natt / nit)',
    fitrUnitCashLabel: 'Xaalis bi ci kenn ku nekk',
    fitrUnitCashHint:
      'Seetal waxi Khalife Général bu Layène yi at mu nekk laata Korité.',
    fitrGrainNote:
      'Ci yoonu Maliki, joxe 1 Sa‘ (4 Mudd ≈ 2,5 kg ceeb walla dugub) ci nit ku nekk moo gën, laata julliy Korité.',
    summaryTitle: 'Li natt bi génne',
    statusRateBadge: '2,5 % · Ñeenteel ci fukk',
    statusFitrReady: 'War na laata Korité',
    zakatDueLabel: 'Zakat bi nga wara génne',
    fitrDueLabel: 'Mouroum Koor bi ñu wara joxe',
    enteredAmountLabel: 'Xaalis bi nga bind',
    zakatRateRowLabel: 'Nattub Zakat',
    zakatRateRowValue: '2,5 % (1/40)',
    methodUsedLabel: 'Anam bi ñu jëfandikoo',
    methodRateUsedValue: '2,5 % (Xaalis × 0.025)',
    methodDiv40UsedValue: 'Xaaj ci 40 (Xaalis ÷ 40)',
    formulaTitle: 'Anamu waññi gi :',
    fitrPeopleRowLabel: 'Limu nit ñi',
    fitrMeasureRowLabel: 'Nattub Sunna',
    fitrWeightRowLabel: 'Diisaay bi',
    fitrDeadlineRowLabel: 'Waxtu wi',
    fitrDeadlineValue: 'Laata julliy Korité',
    kgUnit: 'kg',
    saUnit: (qty) => `${qty} Sa‘`,
    muddUnit: (qty) => `${qty} Mudd`,
    rateNoteMal: 'Ñaari anam yii benn lañu : 2,5 % mooy xaaj xaalis bi ci 40.',
    rateNoteFitr: '1 Sa‘ (4 Mudd ≈ 2,5 kg) ci kenn ku nekk walla njëg gi Khalifat bi wax.',
    resetLabel: 'Fomm li ci nekk',
    infoEyebrow: 'XIBAAR YU AM SOLO · MBOOLOO MI LAYÈNE',
    infoTitle: 'Xibaar yi ci Zakat',
    infoIntro:
      'Xam sarti Zakat (Asaka), nattub Nisab ak ni ñuy séddoo ci mbooloo mi Layène.',
    infoCards: [
      {
        number: '01',
        tag: 'Ponku Lislaam',
        title: 'Lan mooy Zakat ?',
        body: 'Zakat moo di ñetteelu ponku Lislaam. Farata la ci jullit bu nekk su fekkee am na xaalis bu mat Nisab te mat benn atum weer.',
      },
      {
        number: '02',
        tag: 'Waññi',
        title: 'Nattub Zakat',
        body: 'Nattub Zakat ci xaalis mooy 2,5 % (walla xaaj ci 40). Dafay jëm ci dencukaay ak xaalis bi mat at.',
      },
      {
        number: '03',
        tag: 'Nattub alal',
        title: 'Nisab bi',
        body: 'Nisab mooy dayoob alal ji Zakat di tàmbali war : 85 garaamu wurus walla 595 garaamu argent.',
      },
      {
        number: '04',
        tag: 'Dimbalante',
        title: 'Ñi mu war',
        body: 'Zakat ñu ngi koy jox néew-ji-doole yi, ñi am jafe-jafe ak ñi Alxuraan tudd (Soora At-Tawba, aaya 60), ci kilifteefug Khalifat Général bi.',
      },
    ],
    quoteText:
      'Ku xeeb julli dafay yàq diiney Yàlla. Waaye julliy ku dul génne asakay alalam du nangu.',
    quoteAuthor: 'Seydina Limamou Lahi al Mahdi (PSL)',
    quoteSub: 'Asaka mooy « wàllug Yàlla » giy setal alal ji ak julli gi.',
  },
}

const TAB_ICONS: Record<ZakatCategory, typeof Coins> = {
  mal: Coins,
  fitr: HandHeart,
}

/**
 * Interactive Zakat calculator supporting the 2.5% (× 0.025) and divide-by-40 (÷ 40) methods and Mouroum Koor.
 */
export function ZakatCalculator() {
  const { locale } = useLocale()
  const t = zakatCopy[locale]
  const isArabic = locale === 'AR'
  const resultCardRef = useRef<HTMLElement | null>(null)

  const [category, setCategory] = useState<ZakatCategory>('mal')
  const [currency, setCurrency] = useState<CurrencyCode>('XOF')
  const [method, setMethod] = useState<ZakatCalculationMethod>('rate')
  const [amountInput, setAmountInput] = useState<string>(String(CURRENCIES.XOF.exampleAmount))
  const [pulseCount, setPulseCount] = useState<number>(0)

  const [fitrPeople, setFitrPeople] = useState<number>(1)
  const [fitrMode, setFitrMode] = useState<FitrPaymentMode>('grain')
  const [fitrUnitCashInput, setFitrUnitCashInput] = useState<string>(
    String(CURRENCIES.XOF.defaultFitrPerPerson),
  )

  const currencyCfg = CURRENCIES[currency]
  const parsedAmount = parseAmount(amountInput)
  const malResult = calculateZakatByMethod(parsedAmount, method)
  const fitrResult = calculateZakatAlFitr(fitrPeople, parseAmount(fitrUnitCashInput))

  const exampleBase = currencyCfg.exampleAmount
  const exampleZakat = exampleBase * 0.025
  const exampleBaseLabel = `${formatQuantity(exampleBase, locale)} ${currencyCfg.shortLabel}`
  const exampleZakatLabel = `${formatQuantity(exampleZakat, locale)} ${currencyCfg.shortLabel}`

  const formattedEntered = formatMoney(malResult.amount, currencyCfg, locale)
  const formattedZakat = formatMoney(malResult.zakatAmount, currencyCfg, locale)
  const formulaExpression =
    method === 'rate'
      ? `${formatQuantity(malResult.amount, locale)} × 0.025 = ${formattedZakat}`
      : `${formatQuantity(malResult.amount, locale)} ÷ 40 = ${formattedZakat}`

  function handleCurrencyChange(next: CurrencyCode) {
    setCurrency(next)
    const cfg = CURRENCIES[next]
    setFitrUnitCashInput(String(cfg.defaultFitrPerPerson))
  }

  function handleCalculateSubmit(event: FormEvent) {
    event.preventDefault()
    setPulseCount((c) => c + 1)
    if (typeof window !== 'undefined' && window.innerWidth <= 900) {
      resultCardRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' })
    }
  }

  function handleReset() {
    if (category === 'mal') {
      setAmountInput('')
      return
    }
    setFitrPeople(1)
    setFitrMode('grain')
    setFitrUnitCashInput(String(currencyCfg.defaultFitrPerPerson))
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
        <section className="structured-hero zakat-hero">
          <div className="mahdi-hero-bg" aria-hidden="true">
            <Image
              src="/images/bg-horaires-mosquee.jpg"
              alt=""
              fill
              priority
              sizes="100vw"
              className="mahdi-hero-bg-img"
              style={{ objectPosition: 'center 42%' }}
            />
          </div>
          <div className="zakat-hero-watermark" aria-hidden="true">
            <Image
              src="/images/pattern-logo-layene.png"
              alt=""
              width={640}
              height={640}
              className="zakat-hero-watermark-img"
            />
          </div>
          <div className="zakat-hero-inner">
            <nav className="breadcrumb" aria-label="Breadcrumb">
              <span className="breadcrumb-item">
                <Link href="/">{t.breadcrumbHome}</Link>
                <span aria-hidden="true">/</span>
              </span>
              <span aria-current="page">{t.breadcrumbCurrent}</span>
            </nav>
            <div className="zakat-hero-grid">
              <div>
                <p className="eyebrow">
                  <span />
                  {t.eyebrow}
                </p>
                <h1>{t.title}</h1>
                <p className="structured-intro">{t.intro}</p>
              </div>
              <div className="zakat-hero-badge-wrap">
                <span className="zakat-method-pill">
                  <ShieldCheck size={14} aria-hidden="true" />
                  <span>{t.methodBadge}</span>
                </span>
              </div>
            </div>
          </div>
        </section>

        <section className="tool-section" aria-label={t.title}>
          <MotionConfig reducedMotion="user">
            <LayoutGroup id="zakat-category-tabs">
              <div className="zakat-tabs" role="tablist" aria-label={t.tabsLabel}>
                {t.tabs.map((tab) => {
                  const Icon = TAB_ICONS[tab.id]
                  const isActive = category === tab.id
                  return (
                    <button
                      key={tab.id}
                      id={`zakat-tab-${tab.id}`}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      aria-controls={`zakat-panel-${tab.id}`}
                      className={`zakat-tab-btn ${isActive ? 'is-active' : ''}`}
                      onClick={() => setCategory(tab.id)}
                    >
                      {isActive ? (
                        <motion.span
                          layoutId="zakat-tab-pill"
                          className="zakat-tab-pill"
                          transition={TAB_SPRING}
                          aria-hidden="true"
                        />
                      ) : null}
                      <span className="zakat-tab-icon" aria-hidden="true">
                        <Icon size={17} strokeWidth={1.85} />
                      </span>
                      <span className="zakat-tab-text">
                        <strong>{tab.label}</strong>
                        <small>{tab.sub}</small>
                      </span>
                    </button>
                  )
                })}
              </div>
            </LayoutGroup>
          </MotionConfig>

          <div
            className="tool-grid"
            id={`zakat-panel-${category}`}
            role="tabpanel"
            aria-labelledby={`zakat-tab-${category}`}
          >
            <div className="tool-form-stack">
              {category === 'mal' ? (
                <form className="tool-card" onSubmit={handleCalculateSubmit}>
                  <div className="zakat-card-head zakat-card-head--split">
                    <div className="zakat-card-head-title">
                      <span className="zakat-card-step">{t.malCardStep}</span>
                      <h2>{t.malCardTitle}</h2>
                    </div>
                    <div
                      className="zakat-currency-pills"
                      role="group"
                      aria-label={t.currencyLabel}
                    >
                      {Object.values(CURRENCIES).map((cfg) => (
                        <button
                          key={cfg.code}
                          type="button"
                          className="zakat-currency-pill"
                          aria-pressed={currency === cfg.code}
                          onClick={() => handleCurrencyChange(cfg.code)}
                        >
                          {cfg.shortLabel}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="tool-fields-stack">
                    <div className="tool-field">
                      <label htmlFor="zakat-savings-amount">{t.savingsAmountLabel}</label>
                      <div className="zakat-input-wrap">
                        <input
                          id="zakat-savings-amount"
                          className="tool-input zakat-amount-input"
                          type="number"
                          min="0"
                          step="any"
                          inputMode="decimal"
                          placeholder="0"
                          value={amountInput}
                          onChange={(e) => setAmountInput(e.target.value)}
                        />
                        <span className="zakat-input-unit">{currencyCfg.shortLabel}</span>
                      </div>
                      <span className="tool-hint">{t.savingsAmountHint}</span>
                    </div>

                    <div className="tool-field">
                      <span className="tool-field-label">{t.methodChoiceLabel}</span>
                      <div
                        className="zakat-method-grid"
                        role="radiogroup"
                        aria-label={t.methodChoiceLabel}
                      >
                        <button
                          type="button"
                          role="radio"
                          aria-checked={method === 'rate'}
                          className={`zakat-method-card ${method === 'rate' ? 'is-selected' : ''}`}
                          onClick={() => setMethod('rate')}
                        >
                          <div className="zakat-method-card-head">
                            <span className="zakat-method-icon" aria-hidden="true">
                              <PercentageCircle size={16} strokeWidth={2.1} />
                            </span>
                            <strong>{t.methodRateTitle}</strong>
                          </div>
                          <code className="zakat-method-code">{t.methodRateFormula}</code>
                          <span className="zakat-method-example">
                            {t.methodRateExample(exampleBaseLabel, exampleZakatLabel)}
                          </span>
                        </button>

                        <button
                          type="button"
                          role="radio"
                          aria-checked={method === 'div40'}
                          className={`zakat-method-card ${method === 'div40' ? 'is-selected' : ''}`}
                          onClick={() => setMethod('div40')}
                        >
                          <div className="zakat-method-card-head">
                            <span className="zakat-method-icon" aria-hidden="true">
                              <MathIcon size={16} strokeWidth={2.1} />
                            </span>
                            <strong>{t.methodDiv40Title}</strong>
                          </div>
                          <code className="zakat-method-code">{t.methodDiv40Formula}</code>
                          <span className="zakat-method-example">
                            {t.methodDiv40Example(exampleBaseLabel, exampleZakatLabel)}
                          </span>
                        </button>
                      </div>
                    </div>

                    <button type="submit" className="button-primary zakat-submit-btn">
                      <Calculator size={17} aria-hidden="true" />
                      <span>{t.calculateButtonLabel}</span>
                    </button>
                  </div>

                  <p className="zakat-inline-note">{t.malikiJewelryNote}</p>
                </form>
              ) : (
                <div className="tool-card">
                  <div className="zakat-card-head">
                    <span className="zakat-card-step">01</span>
                    <h2>{t.fitrTitle}</h2>
                  </div>

                  <div className="tool-fields-stack">
                    <div className="tool-field">
                      <label htmlFor="zakat-fitr-people">{t.fitrPeopleLabel}</label>
                      <div className="zakat-stepper">
                        <button
                          type="button"
                          className="zakat-stepper-btn"
                          onClick={() => setFitrPeople((p) => Math.max(1, p - 1))}
                          aria-label="-"
                        >
                          <Minus size={16} aria-hidden="true" />
                        </button>
                        <input
                          id="zakat-fitr-people"
                          className="tool-input zakat-stepper-input"
                          type="number"
                          min="1"
                          step="1"
                          inputMode="numeric"
                          value={fitrPeople}
                          onChange={(e) => setFitrPeople(Math.max(1, parseCount(e.target.value)))}
                        />
                        <button
                          type="button"
                          className="zakat-stepper-btn"
                          onClick={() => setFitrPeople((p) => p + 1)}
                          aria-label="+"
                        >
                          <Plus size={16} aria-hidden="true" />
                        </button>
                      </div>
                      <span className="tool-hint">{t.fitrPeopleHint}</span>
                    </div>

                    <div className="tool-field">
                      <span className="tool-field-label">{t.fitrModeLabel}</span>
                      <div className="tool-toggle-group" role="group" aria-label={t.fitrModeLabel}>
                        <button
                          type="button"
                          className="tool-toggle-btn"
                          aria-pressed={fitrMode === 'grain'}
                          onClick={() => setFitrMode('grain')}
                        >
                          {t.fitrGrainMode}
                        </button>
                        <button
                          type="button"
                          className="tool-toggle-btn"
                          aria-pressed={fitrMode === 'cash'}
                          onClick={() => setFitrMode('cash')}
                        >
                          {t.fitrCashMode}
                        </button>
                      </div>
                    </div>

                    {fitrMode === 'cash' ? (
                      <div className="tool-field-row">
                        <div className="tool-field">
                          <label htmlFor="zakat-fitr-currency">{t.currencyLabel}</label>
                          <select
                            id="zakat-fitr-currency"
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
                          <label htmlFor="zakat-fitr-cash">{t.fitrUnitCashLabel}</label>
                          <div className="zakat-input-wrap">
                            <input
                              id="zakat-fitr-cash"
                              className="tool-input"
                              type="number"
                              min="0"
                              step="any"
                              inputMode="decimal"
                              value={fitrUnitCashInput}
                              onChange={(e) => setFitrUnitCashInput(e.target.value)}
                            />
                            <span className="zakat-input-unit">{currencyCfg.shortLabel}</span>
                          </div>
                          <span className="tool-hint">{t.fitrUnitCashHint}</span>
                        </div>
                      </div>
                    ) : null}

                    <div className="zakat-maliki-callout">{t.fitrGrainNote}</div>
                  </div>
                </div>
              )}
            </div>

            <aside
              ref={resultCardRef}
              id="zakat-result"
              className="tool-result-card"
              aria-live="polite"
            >
              <h2>{t.summaryTitle}</h2>

              {category === 'mal' ? (
                <>
                  <span className="tool-status-badge tool-status-due">{t.statusRateBadge}</span>

                  <div className="tool-result-highlight">
                    <span className="tool-result-label">{t.zakatDueLabel}</span>
                    <strong className="tool-result-amount">{formattedZakat}</strong>
                  </div>

                  <dl className="tool-breakdown">
                    <div>
                      <dt>{t.enteredAmountLabel}</dt>
                      <dd>{formattedEntered}</dd>
                    </div>
                    <div>
                      <dt>{t.zakatRateRowLabel}</dt>
                      <dd>{t.zakatRateRowValue}</dd>
                    </div>
                    <div>
                      <dt>{t.methodUsedLabel}</dt>
                      <dd>
                        {method === 'rate' ? t.methodRateUsedValue : t.methodDiv40UsedValue}
                      </dd>
                    </div>
                  </dl>

                  <div className="zakat-formula-box" key={`${method}-${pulseCount}`}>
                    <span className="zakat-formula-title">{t.formulaTitle}</span>
                    <code className="zakat-formula-code" dir="ltr">
                      {formulaExpression}
                    </code>
                  </div>

                  <p className="tool-rate-note">{t.rateNoteMal}</p>
                </>
              ) : (
                <>
                  <span className="tool-status-badge tool-status-due">{t.statusFitrReady}</span>
                  <div className="tool-result-highlight">
                    <span className="tool-result-label">{t.fitrDueLabel}</span>
                    <strong className="tool-result-amount">
                      {fitrMode === 'cash'
                        ? formatMoney(fitrResult.totalCash, currencyCfg, locale)
                        : `${formatQuantity(fitrResult.totalKg, locale)} ${t.kgUnit}`}
                    </strong>
                  </div>

                  <dl className="tool-breakdown">
                    <div>
                      <dt>{t.fitrPeopleRowLabel}</dt>
                      <dd>{formatQuantity(fitrResult.people, locale, 0)}</dd>
                    </div>
                    <div>
                      <dt>{t.fitrMeasureRowLabel}</dt>
                      <dd>
                        {t.saUnit(fitrResult.totalSa)} ({t.muddUnit(fitrResult.totalMudd)})
                      </dd>
                    </div>
                    <div>
                      <dt>{t.fitrWeightRowLabel}</dt>
                      <dd>
                        ≈ {formatQuantity(fitrResult.totalKg, locale)} {t.kgUnit} ({FITR_SA_KG}{' '}
                        {t.kgUnit} / {FITR_MUDD_PER_SA} Mudd)
                      </dd>
                    </div>
                    <div>
                      <dt>{t.fitrDeadlineRowLabel}</dt>
                      <dd>{t.fitrDeadlineValue}</dd>
                    </div>
                  </dl>
                  <p className="tool-rate-note">{t.rateNoteFitr}</p>
                </>
              )}

              <button type="button" className="tool-reset-btn" onClick={handleReset}>
                <RotateLeft size={15} aria-hidden="true" />
                {t.resetLabel}
              </button>
            </aside>
          </div>

          <section className="zakat-layene-section" aria-labelledby="zakat-info-title">
            <div className="highlights-heading">
              <div className="highlights-heading-main">
                <p className="eyebrow">
                  <span />
                  {t.infoEyebrow}
                </p>
                <h2 id="zakat-info-title">{t.infoTitle}</h2>
              </div>
              <p className="highlights-intro">{t.infoIntro}</p>
            </div>

            <MotionStagger className="zakat-info-grid" stagger={0.07}>
              {t.infoCards.map((item) => (
                <MotionStaggerItem className="zakat-guide-slot" key={item.number}>
                  <article className="zakat-guide-card">
                    <span className="zakat-guide-number" aria-hidden="true">{item.number}</span>
                    <div className="zakat-guide-body">
                      <span className="zakat-guide-tag">{item.tag}</span>
                      <h3>{item.title}</h3>
                      <p>{item.body}</p>
                    </div>
                  </article>
                </MotionStaggerItem>
              ))}
            </MotionStagger>

            <blockquote className="zakat-quote-card">
              <p className="zakat-quote-text">« {t.quoteText} »</p>
              <footer>
                <strong>{t.quoteAuthor}</strong>
                <span>{t.quoteSub}</span>
              </footer>
            </blockquote>
          </section>
        </section>
      </main>

      <SiteFooter />
    </div>
  )
}
