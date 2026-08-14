import { useEffect, useState } from 'react'

/**
 * Ширина нужна в JS только там, где отличается сама структура сцены
 * (sticky-сцена «путь сообщения» существует лишь на десктопе).
 * Всё остальное различие макетов делают media-запросы в CSS.
 */
export function useMediaQuery(query: string) {
  const [matches, setMatches] = useState(() =>
    typeof window === 'undefined' ? false : window.matchMedia(query).matches,
  )

  useEffect(() => {
    const list = window.matchMedia(query)
    const onChange = (event: MediaQueryListEvent) => setMatches(event.matches)
    setMatches(list.matches)
    list.addEventListener('change', onChange)
    return () => list.removeEventListener('change', onChange)
  }, [query])

  return matches
}

export const DESKTOP_QUERY = '(min-width: 768px)'
