import type { CSSProperties, ReactNode } from 'react'
import { motion } from 'motion/react'
import { usePrefersReducedMotion } from './useMotionPreference'

/**
 * Появление блока при входе во вьюпорт: opacity + лёгкий подъём.
 * При prefers-reduced-motion блок сразу в конечном состоянии.
 */
export function Reveal({
  delay = 0,
  y = 16,
  className,
  style,
  as = 'div',
  children,
}: {
  delay?: number
  y?: number
  className?: string
  style?: CSSProperties
  as?: 'div' | 'li' | 'span'
  children: ReactNode
}) {
  const reduceMotion = usePrefersReducedMotion()
  const Component = motion[as]

  if (reduceMotion) {
    const Static = as
    return (
      <Static className={className} style={style}>
        {children}
      </Static>
    )
  }

  return (
    <Component
      className={className}
      style={style}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -12% 0px' }}
      transition={{ duration: 0.5, delay, ease: [0.22, 0.61, 0.36, 1] }}
    >
      {children}
    </Component>
  )
}
