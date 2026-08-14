import { motion } from 'motion/react'

import { useT } from '../../../i18n/LocaleProvider'
import { Chip } from '../../ui/Chip'
import { Mono } from '../../ui/Mono'
import styles from './JourneyArtifact.module.css'
import { usePrefersReducedMotion } from '../../motion/useMotionPreference'

type Variant = 'desktop' | 'mobile'

/**
 * Артефакт этапа: то, во что превращается сообщение на каждом шаге.
 * Мобильный вариант — сокращённый, как во втором артборде макета.
 */
export function JourneyArtifact({ index, variant }: { index: number; variant: Variant }) {
  const t = useT()
  const mobile = variant === 'mobile'
  const reduceMotion = usePrefersReducedMotion()
  const wrap = mobile ? styles.mobile : undefined

  switch (index) {
    case 0:
      return (
        <div className={wrap}>
          <div className={styles.bubble}>
            {mobile ? t.journey.step01.messageMobile : t.journey.step01.message}
            {!mobile ? <Mono className={styles.bubbleMeta}>{t.journey.step01.meta}</Mono> : null}
          </div>
        </div>
      )

    case 1:
      return (
        <div className={wrap}>
          <div className={styles.chips}>
            {(mobile ? t.journey.step02.chipsMobile : t.journey.step02.chips).map((chip, i) => (
              <Chip key={chip} tone={i === 0 ? 'cyan' : 'neutral'} size="lg">
                {chip}
              </Chip>
            ))}
          </div>
        </div>
      )

    case 2:
      return (
        <div className={wrap}>
          <div className={styles.chips}>
            {(mobile ? t.journey.step03.chipsMobile : t.journey.step03.chips).map((chip) => (
              <Chip key={chip} tone="ultramarine" size="lg">
                {chip}
              </Chip>
            ))}
          </div>
        </div>
      )

    case 3:
      return (
        <div className={wrap}>
          <div className={styles.table}>
            {(mobile ? t.journey.step04.fieldsMobile : t.journey.step04.fields).map((field) => (
              <Row key={field.label} label={field.label} value={field.value} />
            ))}
          </div>
        </div>
      )

    case 4:
      return (
        <div className={`${styles.stack} ${wrap ?? ''}`}>
          <div className={styles.catalog}>
            {t.journey.step05.rows.map((row) => (
              <div key={row.name} className={styles.catalogRow}>
                <span>{row.name}</span>
                <span className={styles.catalogStatus}>{row.status}</span>
              </div>
            ))}
          </div>
          {!mobile ? <Mono className={styles.source}>{t.journey.step05.source}</Mono> : null}
        </div>
      )

    case 5:
      return (
        <div className={`${styles.stack} ${wrap ?? ''}`}>
          {!mobile ? (
            <div className={styles.checks}>
              {t.journey.step06.checks.map((check, i) => (
                <motion.div
                  key={check}
                  className={styles.check}
                  initial={reduceMotion ? false : { opacity: 0, x: -8 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.35, delay: i * 0.12 }}
                >
                  <span aria-hidden="true">✓</span>
                  {check}
                </motion.div>
              ))}
            </div>
          ) : null}
          {/* Бейдж появляется только после чек-листа */}
          <motion.div
            className={styles.badge}
            initial={reduceMotion ? false : { opacity: 0, scale: 0.94 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.35, delay: mobile ? 0.1 : 0.5 }}
          >
            {t.journey.step06.badge}
          </motion.div>
        </div>
      )

    case 6:
      return (
        <div className={wrap}>
          <div className={styles.card}>
            <div className={styles.cardHead}>
              <div className={styles.cardName}>{t.journey.step07.name}</div>
              <div className={styles.cardChannel}>{t.journey.step07.channel}</div>
            </div>
            <div className={styles.cardBody}>
              {mobile ? (
                t.journey.step07.mobileLine
              ) : (
                <>
                  {t.journey.step07.stageLabel} — <strong>{t.journey.step07.stageValue}</strong> ·{' '}
                  {t.journey.step07.ownerLabel} — <strong>{t.journey.step07.ownerValue}</strong>
                  <br />
                  {t.journey.step07.interest}
                </>
              )}
            </div>
            {!mobile ? (
              <div className={styles.cardSummary}>
                <span className={styles.summaryLabel}>{t.journey.step07.summaryLabel}</span>
                {t.journey.step07.summary}
              </div>
            ) : null}
          </div>
        </div>
      )

    case 7:
      return (
        <div className={wrap}>
          <div className={styles.action}>
            <div className={styles.actionPill}>{t.journey.step08.action}</div>
            {!mobile ? (
              <Chip tone="neutral" size="lg">
                {t.journey.step08.owner}
              </Chip>
            ) : null}
          </div>
        </div>
      )

    default:
      return null
  }
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <>
      <span className={styles.tableLabel}>{label}</span>
      <span>{value}</span>
    </>
  )
}
