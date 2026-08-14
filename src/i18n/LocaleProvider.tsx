import { createContext, useCallback, useContext, useEffect, useMemo } from 'react'
import type { ReactNode } from 'react'
import { useLocation, useNavigate, useParams } from 'react-router-dom'

import { DEFAULT_LOCALE, isLocale, type Dictionary, type Locale } from './dictionary'
import { uz } from './uz'
import { ru } from './ru'

const DICTIONARIES: Record<Locale, Dictionary> = { uz, ru }

const STORAGE_KEY = 'aigram.locale'

type LocaleContextValue = {
  locale: Locale
  t: Dictionary
  setLocale: (next: Locale) => void
  /** Путь к текущей странице в другой локали — для ссылок переключателя. */
  pathFor: (next: Locale) => string
}

const LocaleContext = createContext<LocaleContextValue | null>(null)

export function readStoredLocale(): Locale {
  if (typeof localStorage === 'undefined') return DEFAULT_LOCALE
  const stored = localStorage.getItem(STORAGE_KEY)
  return isLocale(stored ?? undefined) ? (stored as Locale) : DEFAULT_LOCALE
}

export function LocaleProvider({ children }: { children: ReactNode }) {
  const params = useParams<{ locale?: string }>()
  const navigate = useNavigate()
  const location = useLocation()
  const locale: Locale = isLocale(params.locale) ? params.locale : DEFAULT_LOCALE
  const t = DICTIONARIES[locale]

  useEffect(() => {
    document.documentElement.lang = t.meta.htmlLang
    document.title = t.meta.title
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute('content', t.meta.description)
    localStorage.setItem(STORAGE_KEY, locale)
  }, [locale, t])

  // Та же страница, только в другой локали: переключатель языка не должен
  // выбрасывать из кабинета на лендинг и терять query-параметры.
  const pathFor = useCallback(
    (next: Locale) => {
      const rest = location.pathname.replace(/^\/[^/]+/, '')
      return `/${next}${rest}${location.search}${location.hash}`
    },
    [location.pathname, location.search, location.hash],
  )

  const setLocale = useCallback(
    (next: Locale) => {
      localStorage.setItem(STORAGE_KEY, next)
      navigate(pathFor(next), { preventScrollReset: true })
    },
    [navigate, pathFor],
  )

  const value = useMemo<LocaleContextValue>(
    () => ({ locale, t, setLocale, pathFor }),
    [locale, t, setLocale, pathFor],
  )

  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>
}

export function useLocale() {
  const value = useContext(LocaleContext)
  if (!value) throw new Error('useLocale must be used inside LocaleProvider')
  return value
}

/** Короткий доступ к словарю: `const t = useT()`. */
export function useT() {
  return useLocale().t
}
