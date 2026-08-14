import { useT } from '../../i18n/LocaleProvider'
import { Reveal } from '../motion/Reveal'
import { Section } from '../layout/Section'
import { SignalRail } from '../layout/SignalRail'
import { Mono } from '../ui/Mono'
import { SectionHeading } from '../ui/SectionHeading'
import styles from './Safety.module.css'

const CHAIN_COLOR: Record<string, string> = {
  cyan: 'var(--cyan)',
  ultramarine: 'var(--ultramarine-light)',
  lime: 'var(--lime)',
  coral: 'var(--coral)',
  ivory: 'var(--ivory)',
}

const LOG_COLOR: Record<string, string> = {
  ultramarine: 'var(--ultramarine-light)',
  lime: 'var(--lime)',
  coral: 'var(--coral)',
  ghost: 'var(--on-dark-ghost)',
}

export function Safety() {
  const t = useT()

  return (
    <Section
      id="xavfsizlik"
      background="ink"
      padBlock={100}
      rail={<SignalRail base="var(--hairline-dark)" signal="var(--lime)" />}
    >
      <div className={styles.body}>
        <SectionHeading
          eyebrow={t.safety.eyebrow}
          eyebrowColor="var(--lime)"
          title={t.safety.title}
          lead={<span className="only-desktop">{t.safety.lead}</span>}
          size="lg"
          maxWidth={720}
        />

        <div className={styles.panels}>
          {/* --- Уровни автономности --- */}
          <Reveal className={styles.panel}>
            <Mono className={styles.panelLabel} color="var(--ultramarine-light)">
              <span className="only-desktop">{t.safety.levelsLabel}</span>
              <span className="only-mobile">{t.safety.levelsLabelMobile}</span>
            </Mono>

            {t.safety.levels.map((level) => (
              <div key={level.title}>
                <div
                  className={[styles.level, level.active ? styles.levelActive : '', 'block-only-desktop']
                    .filter(Boolean)
                    .join(' ')}
                >
                  <span className={styles.levelDot} aria-hidden="true" />
                  <div>
                    <div className={styles.levelTitle}>{level.title}</div>
                    <div className={styles.levelText}>{level.description}</div>
                  </div>
                </div>

                <div
                  className={[
                    styles.mobileLevel,
                    level.active ? styles.mobileLevelActive : '',
                    'block-only-mobile',
                  ]
                    .filter(Boolean)
                    .join(' ')}
                >
                  <span className={styles.mobileLevelDot} aria-hidden="true" />
                  {level.mobile}
                </div>
              </div>
            ))}

            <div className={styles.stopRow}>
              <span>
                <span className="only-desktop">{t.safety.takeOver}</span>
                <span className="only-mobile">{t.safety.takeOverMobile}</span>
              </span>
              <div className={styles.stopButton}>{t.safety.stopAi}</div>
            </div>
          </Reveal>

          {/* --- Цепочка проверки ответа --- */}
          <Reveal delay={0.08} className={`${styles.panel} ${styles.chainPanel}`}>
            <Mono className={`${styles.panelLabel} ${styles.chainLabel}`} color="var(--lime)">
              <span className="only-desktop">{t.safety.chainLabel}</span>
              <span className="only-mobile">{t.safety.chainLabelMobile}</span>
            </Mono>

            {/* Десктоп: 5 шагов с точками */}
            <div className="block-only-desktop">
              {t.safety.chain.map((step, index) => (
                <div key={step.text} className={styles.chainRow}>
                  <span
                    className={styles.chainDot}
                    style={{ background: CHAIN_COLOR[step.tone] }}
                    aria-hidden="true"
                  />
                  <div className={styles.chainText}>
                    {step.text}
                    {index === 1 ? (
                      <>
                        {' '}
                        <span className={styles.allowed}>{t.safety.sources.allowedA}</span>
                        {' · '}
                        <span className={styles.allowed}>{t.safety.sources.allowedB}</span>
                        {' · '}
                        <span className={styles.denied}>{t.safety.sources.denied}</span>
                      </>
                    ) : null}
                  </div>
                </div>
              ))}
            </div>

            {/* Мобайл: то же короче */}
            <div className={`${styles.mobileChain} block-only-mobile`}>
              <div>
                {t.safety.sourcesLabelMobile}{' '}
                <span className={styles.allowed}>{t.safety.sources.allowedA}</span>
                {' · '}
                <span className={styles.allowed}>{t.safety.sources.allowedB}</span>
                {' · '}
                <span className={styles.denied}>{t.safety.sources.denied}</span>
              </div>
              <div>{t.safety.guardrailsMobile}</div>
              <div>
                {t.safety.confidenceMobilePrefix}
                <span style={{ color: 'var(--coral)' }}>{t.safety.confidenceMobile}</span>
              </div>
            </div>

            <div className={`${styles.log} block-only-desktop`}>
              {t.safety.log.map((entry, index) => (
                <div key={index}>
                  <span style={{ color: LOG_COLOR[entry.tone] }}>{entry.time}</span> {entry.text}
                </div>
              ))}
            </div>

            <div className={`${styles.mobileLog} block-only-mobile`}>
              {t.safety.logMobile.map((line) => (
                <div key={line}>{line}</div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </Section>
  )
}
