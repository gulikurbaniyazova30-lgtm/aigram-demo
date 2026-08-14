import { Fragment } from 'react'

import { useT } from '../../i18n/LocaleProvider'
import { Reveal } from '../motion/Reveal'
import { Section } from '../layout/Section'
import { Mono } from '../ui/Mono'
import styles from './Uzbekistan.module.css'

const THESIS_COLOR: Record<string, string> = {
  cyan: 'var(--cyan)',
  ultramarine: 'var(--ultramarine-light)',
  lime: 'var(--lime)',
  coral: 'var(--coral)',
}

export function Uzbekistan() {
  const t = useT()

  return (
    <Section background="ink" padBlock={110}>
      <div className={styles.layout}>
        <Reveal className={styles.copy}>
          <Mono variant="eyebrow" color="var(--cyan)">
            {t.uzbekistan.eyebrow}
          </Mono>

          <h2 className={styles.title}>
            {t.uzbekistan.titleLines.map((line, index) => (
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

          <div className="block-only-desktop">
            {t.uzbekistan.paragraphs.map((paragraph) => (
              <p key={paragraph} className={styles.paragraph} style={{ marginBottom: 22 }}>
                {paragraph}
              </p>
            ))}
          </div>
          <p className={`${styles.paragraph} block-only-mobile`}>{t.uzbekistan.paragraphMobile}</p>

          <div className={`${styles.theses} block-only-desktop`}>
            {t.uzbekistan.theses.map((thesis) => (
              <div key={thesis.text} className={styles.thesis}>
                <span className={styles.thesisDash} style={{ color: THESIS_COLOR[thesis.tone] }}>
                  —
                </span>
                {thesis.text}
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal delay={0.08} className={styles.girih}>
          <Mono className={styles.girihCaption}>{t.uzbekistan.girih}</Mono>
        </Reveal>
      </div>
    </Section>
  )
}
