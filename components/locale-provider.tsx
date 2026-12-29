'use client'

import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'
import type { SiteLocale } from '@/components/site-architecture'

const STORAGE_KEY = 'espace-layene-locale'
const VALID_LOCALES: readonly SiteLocale[] = ['FR', 'AR', 'WO']

type LocaleContextValue = {
  locale: SiteLocale
  setLocale: (locale: SiteLocale) => void
}

const LocaleContext = createContext<LocaleContextValue | undefined>(undefined)

function isValidLocale(value: string | null): value is SiteLocale {
  return value !== null && (VALID_LOCALES as readonly string[]).includes(value)
}

/**
 * Provides the active UI locale (FR, AR, WO) across routes and persists it in localStorage.
 */
export function LocaleProvider({ children }: { children: ReactNode }) {
  const [locale, setLocale] = useState<SiteLocale>('FR')

  useEffect(() => {
    const raf = window.requestAnimationFrame(() => {
      try {
        const saved = window.localStorage.getItem(STORAGE_KEY)
        if (isValidLocale(saved)) {
          setLocale(saved)
        }
      } catch {
        // Ignore storage access failures in restricted browsing modes.
      }
    })
    return () => window.cancelAnimationFrame(raf)
  }, [])

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, locale)
    } catch {
      // Ignore storage write failures.
    }
    document.documentElement.lang = locale.toLowerCase()
    document.documentElement.dir = locale === 'AR' ? 'rtl' : 'ltr'
  }, [locale])

  return (
    <LocaleContext.Provider value={{ locale, setLocale }}>
      {children}
    </LocaleContext.Provider>
  )
}

/**
 * Returns the current site locale and setter from LocaleProvider.
 */
export function useLocale(): LocaleContextValue {
  const ctx = useContext(LocaleContext)
  if (!ctx) {
    throw new Error('useLocale must be used within a LocaleProvider')
  }
  return ctx
}
