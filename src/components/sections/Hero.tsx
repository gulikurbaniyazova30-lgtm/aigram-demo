import { Fragment, useState } from 'react'
import { motion } from 'motion/react'

import { useT } from '../../i18n/LocaleProvider'
import { Reveal } from '../motion/Reveal'
import { TypeOnce } from '../motion/TypeOnce'
import { Button } from '../ui/Button'
import { Chip } from '../ui/Chip'
import { Mono } from '../ui/Mono'
import styles from './Hero.module.css'
import { usePrefersReducedMotion } from '../motion/useMotionPreference'

export function Hero() {
  const t = useT()
  const reduceMotion = usePrefersReducedMotion()
  const [typed, setTyped] = useState(false)
  const chipsVisible = reduceMotion || typed

  return (
    <div className={styles.hero} id="top">
      <div className={styles.inner}>
        <div className={styles.copy}>
          <Reveal>
            <Mono variant="eyebrow" color="var(--cyan)">
              {t.hero.eyebrow}
            </Mono>
          </Reveal>

          <Reveal delay={0.05}>
            {/* Переносы строк — из макета; на мобайле заголовок переносится сам */}
            <h1 className={styles.title}>
              {t.hero.titleLines.map((line, index) => (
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
            </h1>
          </Reveal>

          <Reveal delay={0.1}>
            <p className={styles.support}>{t.hero.support}</p>
          </Reveal>

          <Reveal delay={0.15} className={styles.ctas}>
            <Button href="#demo">{t.hero.ctaPrimary}</Button>
            <Button href="#imkoniyatlar" variant="outline">
              {t.hero.ctaSecondary}
            </Button>
          </Reveal>
        </div>

        <div className={styles.signal}>
          <div className={styles.bubble}>
            <TypeOnce text={t.hero.message} onDone={() => setTyped(true)} />
            <Mono className={styles.bubbleMeta}>
              <span className="only-desktop">{t.hero.messageMeta}</span>
              <span className="only-mobile">{t.hero.messageMetaMobile}</span>
            </Mono>
          </div>
          <div className={styles.drop} />
          <div className={styles.chips}>
            {t.hero.chips.map((chip, index) => (
              <motion.div
                key={chip}
                initial={reduceMotion ? false : { opacity: 0, y: 6 }}
                animate={chipsVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 6 }}
                transition={{ duration: 0.35, delay: index * 0.12, ease: [0.22, 0.61, 0.36, 1] }}
              >
                <Chip tone="ultramarine" size="md">
                  <span className="only-desktop">{chip}</span>
                  <span className="only-mobile">{t.hero.chipsMobile[index]}</span>
                </Chip>
              </motion.div>
            ))}
          </div>
          <div className={styles.dropMobile} />
        </div>
      </div>

      <div className={styles.entry} aria-hidden="true">
        <div className={styles.entryDown} />
        <div className={styles.entryAcross} />
        <div className={styles.entryRail} />
        <div className={styles.entryDot} />
        <div className={styles.entryLabel}>{t.hero.entryStrip}</div>
      </div>
    </div>
  )
}
