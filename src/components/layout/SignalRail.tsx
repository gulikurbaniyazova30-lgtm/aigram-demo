import { useRef } from 'react'
import type { CSSProperties } from 'react'

import { useScrollProgress } from '../motion/useScrollProgress'
import { usePrefersReducedMotion } from '../motion/useMotionPreference'
import styles from './SignalRail.module.css'

/**
 * Сегмент сигнальной нити внутри секции.
 * base — приглушённая линия, signal — цвет/градиент этапа,
 * который заполняется сверху вниз пропорционально прогрессу скролла секции.
 */
export function SignalRail({
  base,
  signal,
  top = '0',
  bottom = '0',
  topMobile,
  bottomMobile,
}: {
  base?: string
  signal: string
  top?: string
  bottom?: string
  topMobile?: string
  bottomMobile?: string
}) {
  const ref = useRef<HTMLDivElement>(null)
  const reduceMotion = usePrefersReducedMotion()
  const progress = useScrollProgress(ref)
  const scaleY = reduceMotion ? 1 : progress

  return (
    <div
      ref={ref}
      className={styles.rail}
      style={
        {
          '--rail-top': top,
          '--rail-bottom': bottom,
          '--rail-top-mobile': topMobile ?? top,
          '--rail-bottom-mobile': bottomMobile ?? bottom,
          '--rail-base': base,
          '--rail-signal': signal,
        } as CSSProperties
      }
    >
      <div className={styles.base} />
      <div className={styles.signal} style={{ transform: `scaleY(${scaleY})` }} />
    </div>
  )
}
