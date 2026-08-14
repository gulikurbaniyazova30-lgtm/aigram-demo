import { Fragment } from 'react'

import { useT } from '../../i18n/LocaleProvider'
import { Reveal } from '../motion/Reveal'
import { Button } from '../ui/Button'
import { Mono } from '../ui/Mono'
import styles from './FinalCta.module.css'

export function FinalCta() {
  const t = useT()

  return (
    <div className={styles.final} id="demo">
      <div className={styles.inner}>
        <Reveal className={styles.transform}>
          <div className={styles.message}>
            {t.final.message}
            <Mono className={styles.messageMeta}>{t.final.messageMeta}</Mono>
          </div>
          <div className={styles.bridge}>
            <div className={styles.bridgeLine} />
            <div className={styles.bridgeLabel}>{t.final.brand}</div>
          </div>
          <div className={styles.card}>
            <div className={styles.cardHead}>
              <div className={styles.cardName}>{t.final.card.name}</div>
              <div className={styles.cardBadge}>{t.final.card.badge}</div>
            </div>
            <div className={styles.cardBody}>
              {t.final.card.line1}
              <br />
              {t.final.card.stageLabel}
              <strong className={styles.cardStage}>{t.final.card.stageValue}</strong>
              {t.final.card.ownerLabel}
              {t.final.card.ownerValue}
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.05}>
          <h2 className={styles.title}>
            {t.final.titleLines.map((line, index) => (
              <Fragment key={line}>
                {index > 0 ? (
                  <>
                    <br className="block-only-desktop" />
                    <span className="only-mobile"> </span>
                  </>
                ) : null}
                {line}
              </Fragment>
            ))}
          </h2>
        </Reveal>

        <Reveal delay={0.1} style={{ width: '100%', display: 'flex', justifyContent: 'center' }}>
          <Button size="xl">{t.final.cta}</Button>
        </Reveal>
      </div>
    </div>
  )
}
