import type { SiteLocale } from '@/components/site-architecture'

export type CurrencyCode = 'XOF' | 'EUR' | 'USD'
export type ZakatCategory = 'mal' | 'fitr'
export type ZakatCalculationMethod = 'rate' | 'div40'
export type FitrPaymentMode = 'grain' | 'cash'

export type CurrencyConfig = {
  code: CurrencyCode
  shortLabel: string
  label: string
  intlCurrency: string
  exampleAmount: number
  defaultFitrPerPerson: number
}

export const CURRENCIES: Record<CurrencyCode, CurrencyConfig> = {
  XOF: {
    code: 'XOF',
    shortLabel: 'FCFA',
    label: 'FCFA (XOF)',
    intlCurrency: 'XOF',
    exampleAmount: 100000,
    defaultFitrPerPerson: 1000,
  },
  EUR: {
    code: 'EUR',
    shortLabel: 'EUR',
    label: 'EUR (€)',
    intlCurrency: 'EUR',
    exampleAmount: 1000,
    defaultFitrPerPerson: 7,
  },
  USD: {
    code: 'USD',
    shortLabel: 'USD',
    label: 'USD ($)',
    intlCurrency: 'USD',
    exampleAmount: 1000,
    defaultFitrPerPerson: 8,
  },
}

export const GOLD_GRAMS = 85
export const SILVER_GRAMS = 595
export const ZAKAT_AL_MAL_RATE = 0.025
export const ZAKAT_DIVISOR = 40
export const FITR_SA_KG = 2.5
export const FITR_MUDD_PER_SA = 4

/**
 * Parses a decimal string input safely into a non-negative number.
 */
export function parseAmount(raw: string): number {
  const normalized = raw.replace(/\s+/g, '').replace(',', '.')
  const num = Number.parseFloat(normalized)
  return Number.isFinite(num) && num > 0 ? num : 0
}

/**
 * Parses an integer count string safely into a non-negative integer.
 */
export function parseCount(raw: string): number {
  const num = Number.parseInt(raw.replace(/\s+/g, ''), 10)
  return Number.isFinite(num) && num > 0 ? num : 0
}

/**
 * Formats a monetary value in the selected currency and active locale.
 */
export function formatMoney(amount: number, currency: CurrencyConfig, locale: SiteLocale): string {
  const intlLocale = locale === 'AR' ? 'ar-SA' : 'fr-FR'
  const maximumFractionDigits = currency.code === 'XOF' ? 0 : 2
  return new Intl.NumberFormat(intlLocale, {
    style: 'currency',
    currency: currency.intlCurrency,
    maximumFractionDigits,
  }).format(amount)
}

/**
 * Formats a numeric quantity cleanly for the active locale.
 */
export function formatQuantity(value: number, locale: SiteLocale, maxDecimals = 2): string {
  const intlLocale = locale === 'AR' ? 'ar-SA' : 'fr-FR'
  return new Intl.NumberFormat(intlLocale, {
    maximumFractionDigits: maxDecimals,
  }).format(value)
}

export type ZakatMalMethodResult = {
  amount: number
  method: ZakatCalculationMethod
  zakatAmount: number
}

/**
 * Computes Zakat al-Mal using either the 2.5% multiplier (× 0.025) or the divide-by-40 method (÷ 40).
 */
export function calculateZakatByMethod(
  amount: number,
  method: ZakatCalculationMethod,
): ZakatMalMethodResult {
  const safeAmount = Math.max(0, amount)
  const zakatAmount =
    method === 'div40' ? safeAmount / ZAKAT_DIVISOR : safeAmount * ZAKAT_AL_MAL_RATE
  return {
    amount: safeAmount,
    method,
    zakatAmount,
  }
}

export type ZakatFitrResult = {
  people: number
  totalSa: number
  totalMudd: number
  totalKg: number
  totalCash: number
}

/**
 * Computes Zakat al-Fitr (Mouroum Koor) in prophetic measures (1 Sa' = 4 Mudd ≈ 2.5 kg) and cash.
 */
export function calculateZakatAlFitr(peopleCount: number, cashPerPerson: number): ZakatFitrResult {
  const people = Math.max(1, Math.floor(peopleCount))
  return {
    people,
    totalSa: people,
    totalMudd: people * FITR_MUDD_PER_SA,
    totalKg: people * FITR_SA_KG,
    totalCash: people * Math.max(0, cashPerPerson),
  }
}
