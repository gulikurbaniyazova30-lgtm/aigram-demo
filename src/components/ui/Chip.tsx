import type { ReactNode } from 'react'

import styles from './Chip.module.css'

export type ChipTone =
  | 'cyan'
  | 'cyanLight'
  | 'ultramarine'
  | 'ultramarineLight'
  | 'limeLight'
  | 'neutral'
  | 'neutralLight'
  | 'fillLime'
  | 'fillUltramarine'
  | 'fillCoral'
  | 'fillNeutral'

const TONE_CLASS: Record<ChipTone, string> = {
  cyan: styles.outlineCyan,
  cyanLight: styles.outlineCyanOnLight,
  ultramarine: styles.outlineUltramarine,
  ultramarineLight: styles.outlineUltramarineOnLight,
  limeLight: styles.outlineLimeOnLight,
  neutral: styles.outlineNeutral,
  neutralLight: styles.outlineNeutralOnLight,
  fillLime: styles.fillLime,
  fillUltramarine: styles.fillUltramarine,
  fillCoral: styles.fillCoral,
  fillNeutral: styles.fillNeutral,
}

/** Тона из словаря (`tone: 'lime' | 'ultramarine' | 'coral'`) → заливки статусов. */
export const STATUS_TONE: Record<string, ChipTone> = {
  lime: 'fillLime',
  ultramarine: 'fillUltramarine',
  coral: 'fillCoral',
  neutral: 'fillNeutral',
}

/** Тона чипов распознавания в светлых секциях. */
export const LIGHT_CHIP_TONE: Record<string, ChipTone> = {
  cyan: 'cyanLight',
  lime: 'limeLight',
  ultramarine: 'ultramarineLight',
  neutral: 'neutralLight',
}

export function Chip({
  tone = 'neutral',
  size = 'md',
  className,
  children,
}: {
  tone?: ChipTone
  size?: 'xs' | 'sm' | 'md' | 'lg'
  className?: string
  children: ReactNode
}) {
  return (
    <span className={[styles.chip, TONE_CLASS[tone], styles[size], className].filter(Boolean).join(' ')}>
      {children}
    </span>
  )
}
