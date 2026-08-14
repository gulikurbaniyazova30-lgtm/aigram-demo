import type { CSSProperties, ReactNode } from 'react'

import styles from './Section.module.css'

type Background = 'ink' | 'ivory' | 'graphite'

/**
 * Секция страницы: фон, сетка 1440 и слой для сигнальной рельсы.
 * `padBlock` / `padBlockMobile` — вертикальные отступы из макета (96 / 100 / 110px).
 */
export function Section({
  id,
  background,
  padBlock = 96,
  padBlockMobile = 56,
  rail,
  railOnMobile = false,
  className,
  style,
  children,
}: {
  id?: string
  background: Background
  padBlock?: number
  padBlockMobile?: number
  rail?: ReactNode
  /** В макете 390 рельса остаётся только у секции «Qanday ishlaydi». */
  railOnMobile?: boolean
  className?: string
  style?: CSSProperties
  children: ReactNode
}) {
  return (
    <section
      id={id}
      className={[
        styles.section,
        styles[background],
        rail ? styles.withRail : '',
        rail && railOnMobile ? styles.railOnMobile : '',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
      style={
        {
          '--pad-block': `${padBlock}px`,
          '--pad-block-mobile': `${padBlockMobile}px`,
          ...style,
        } as CSSProperties
      }
    >
      {rail ? <div className={styles.railLayer}>{rail}</div> : null}
      <div className={styles.inner}>{children}</div>
    </section>
  )
}
