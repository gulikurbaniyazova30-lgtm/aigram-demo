import { useReducedMotion } from 'motion/react'

/**
 * `?nomotion` в адресе выключает анимации так же, как системное
 * prefers-reduced-motion: нужно для сверки со статичным макетом и скриншотов
 * (в неактивной вкладке requestAnimationFrame тормозится и кадры застывают).
 */
const forcedStatic =
  typeof window !== 'undefined' && new URLSearchParams(window.location.search).has('nomotion')

export function usePrefersReducedMotion(): boolean {
  const systemPreference = useReducedMotion()
  return forcedStatic || Boolean(systemPreference)
}
