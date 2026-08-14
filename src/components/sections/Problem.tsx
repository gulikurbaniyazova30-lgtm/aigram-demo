import type { CSSProperties } from 'react'

import { useT } from '../../i18n/LocaleProvider'
import { Reveal } from '../motion/Reveal'
import { Section } from '../layout/Section'
import { SignalRail } from '../layout/SignalRail'
import { Chip, STATUS_TONE } from '../ui/Chip'
import { Mono } from '../ui/Mono'
import { SectionHeading } from '../ui/SectionHeading'
import styles from './Problem.module.css'

/** Позиции разбросанных сообщений — из макета (левая колонка композиции). */
const SCATTER: CSSProperties[] = [
  { left: 0, top: 12, transform: 'rotate(-3deg)', width: 290 },
  { left: 60, top: 110, transform: 'rotate(2deg)', width: 300 },
  { left: 10, top: 208, transform: 'rotate(-2deg)', width: 250 },
  { left: 80, top: 300, transform: 'rotate(3deg)', width: 260 },
]

/** На мобайле остаются 2 сообщения: слева сверху и справа ниже. */
const SCATTER_MOBILE: CSSProperties[] = [
  { left: 0, top: 0, transform: 'rotate(-2deg)', width: 230 },
  { right: 0, top: 72, transform: 'rotate(2deg)', width: 240 },
]

export function Problem() {
  const t = useT()

  return (
    <Section
      id="mahsulot"
      background="ivory"
      rail={<SignalRail base="var(--rail-light)" signal="var(--ultramarine)" />}
    >
      <div className={styles.body}>
        <SectionHeading
          eyebrow={t.problem.eyebrow}
          eyebrowColor="var(--ultramarine)"
          title={t.problem.title}
          lead={t.problem.lead}
          onDark={false}
          maxWidth={820}
        />

        <div className={styles.composition}>
          <div className={`${styles.scatter} block-only-desktop`}>
            {t.problem.lost.map((item, index) => (
              <Reveal
                key={item.text}
                delay={index * 0.08}
                className={styles.note}
                style={SCATTER[index]}
              >
                <div className={styles.noteText}>{item.text}</div>
                <Mono className={styles.noteMeta}>{item.meta}</Mono>
              </Reveal>
            ))}
          </div>

          <div className={`${styles.scatter} block-only-mobile`}>
            {t.problem.lost.slice(0, 2).map((item, index) => (
              <Reveal
                key={item.text}
                delay={index * 0.08}
                className={styles.note}
                style={SCATTER_MOBILE[index]}
              >
                <div className={styles.noteText}>{item.text}</div>
                <Mono className={styles.noteMeta}>{t.problem.lostMobileMeta[index]}</Mono>
              </Reveal>
            ))}
          </div>

          <div className={styles.bridge} aria-hidden="true">
            <div className={styles.bridgeLine} />
            <div className={styles.bridgeLabel}>{t.problem.bridge}</div>
            <div className={styles.bridgeLine} />
          </div>

          <Reveal className={styles.inbox}>
            <div className={styles.inboxHead}>
              <div className={styles.inboxTitle}>{t.problem.inbox.title}</div>
              <Mono className={styles.inboxMeta}>{t.problem.inbox.meta}</Mono>
            </div>
            {/* На мобайле макет оставляет 3 строки из 4 */}
            {t.problem.inbox.rows.map((row, index) => (
              <div
                key={row.name}
                className={[styles.row, index === 3 ? 'block-only-desktop' : ''].filter(Boolean).join(' ')}
              >
                <div className={styles.rowText}>
                  <strong>{row.name}</strong>
                  <span className="only-desktop">
                    {' · '}
                    <span className={styles.rowPreview}>{row.preview}</span>
                  </span>
                </div>
                <Chip tone={STATUS_TONE[row.tone]} size="xs">
                  {row.status}
                </Chip>
              </div>
            ))}
          </Reveal>
        </div>
      </div>
    </Section>
  )
}
