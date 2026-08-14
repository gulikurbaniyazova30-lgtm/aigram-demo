import type { CSSProperties, ReactNode } from 'react'

import styles from './Mono.module.css'

type MonoVariant = 'eyebrow' | 'label' | 'note' | 'caption'

/** Микро-метка системы (mono). Цвет задаётся через `color`, как в макете. */
export function Mono({
  variant = 'label',
  color,
  className,
  style,
  children,
}: {
  variant?: MonoVariant
  color?: string
  className?: string
  style?: CSSProperties
  children: ReactNode
}) {
  return (
    <span
      className={[styles.mono, styles[variant], className].filter(Boolean).join(' ')}
      style={{ color, ...style }}
    >
      {children}
    </span>
  )
}

/** Бейдж условных данных — по требованию handoff остаётся до замены реальными. */
export function SampleBadge({ onDark = false, children }: { onDark?: boolean; children: ReactNode }) {
  return (
    <span className={[styles.sample, onDark ? styles.sampleOnDark : ''].filter(Boolean).join(' ')}>
      {children}
    </span>
  )
}
