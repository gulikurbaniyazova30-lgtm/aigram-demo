import { useEffect, useState } from 'react'
import type { RefObject } from 'react'

type Options = {
  /** Доля высоты вьюпорта, на которой прогресс начинается (1 = нижняя кромка). */
  start?: number
  /** Доля высоты вьюпорта, на которой прогресс достигает 1. */
  end?: number
  /** Режим «пин»: прогресс = пройденный путь по высокому контейнеру sticky-сцены. */
  pinned?: boolean
}

/**
 * Прогресс прокрутки элемента, 0…1. Считается по scroll-событию и
 * getBoundingClientRect — без rAF-опроса, поэтому предсказуем и проверяем.
 */
export function useScrollProgress(
  ref: RefObject<HTMLElement | null>,
  { start = 0.92, end = 0.45, pinned = false }: Options = {},
) {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const element = ref.current
    if (!element) return

    const update = () => {
      const rect = element.getBoundingClientRect()
      const viewport = window.innerHeight

      if (pinned) {
        const travel = rect.height - viewport
        const scrolled = Math.min(Math.max(-rect.top, 0), Math.max(travel, 1))
        setProgress(travel > 0 ? scrolled / travel : 0)
        return
      }

      const from = viewport * start
      const to = viewport * end
      const span = rect.height + (from - to)
      const passed = from - rect.top
      setProgress(Math.min(1, Math.max(0, span > 0 ? passed / span : 0)))
    }

    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [ref, start, end, pinned])

  return progress
}
