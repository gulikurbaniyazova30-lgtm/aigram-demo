import { uz } from './uz'

/**
 * Словарь описывается узбекской версией — она источник истины
 * (копирайтинг из handoff). Любая другая локаль обязана повторить структуру,
 * иначе сборка упадёт на типах.
 */
export type Dictionary = typeof uz

export const LOCALES = ['uz', 'ru'] as const
export type Locale = (typeof LOCALES)[number]

export const DEFAULT_LOCALE: Locale = 'uz'

export function isLocale(value: string | undefined): value is Locale {
  return value === 'uz' || value === 'ru'
}
