import type { CSSProperties, ReactNode } from 'react'

import { Reveal } from '../motion/Reveal'
import { Mono } from './Mono'
import styles from './SectionHeading.module.css'

/**
 * Шапка секции: mono-eyebrow → заголовок → лид.
 * `size` соответствует ступеням макета: 52px / 56px / 58px.
 */
export function SectionHeading({
  eyebrow,
  eyebrowColor,
  title,
  lead,
  size = 'md',
  onDark = true,
  maxWidth,
  className,
  children,
}: {
  eyebrow: string
  eyebrowColor: string
  title: ReactNode
  lead?: ReactNode
  size?: 'md' | 'lg' | 'xl'
  onDark?: boolean
  maxWidth?: number
  className?: string
  children?: ReactNode
}) {
  const sizeClass = size === 'lg' ? styles.lg : size === 'xl' ? styles.xl : ''

  return (
    <Reveal
      className={[styles.heading, sizeClass, onDark ? styles.onDark : styles.onLight, className]
        .filter(Boolean)
        .join(' ')}
      style={{ maxWidth: maxWidth ? `${maxWidth}px` : undefined } as CSSProperties}
    >
      <Mono variant="eyebrow" color={eyebrowColor}>
        {eyebrow}
      </Mono>
      <h2 className={styles.title}>{title}</h2>
      {lead ? <p className={styles.lead}>{lead}</p> : null}
      {children}
    </Reveal>
  )
}
