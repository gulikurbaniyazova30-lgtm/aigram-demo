import { useT } from '../../i18n/LocaleProvider'
import { Reveal } from '../motion/Reveal'
import { Section } from '../layout/Section'
import { Chip } from '../ui/Chip'
import { Mono } from '../ui/Mono'
import { SectionHeading } from '../ui/SectionHeading'
import styles from './Scenarios.module.css'

export function Scenarios() {
  const t = useT()
  const s = t.scenarios

  return (
    <Section id="imkoniyatlar" background="ink" padBlock={100}>
      <div className={styles.body}>
        <SectionHeading
          eyebrow={s.eyebrow}
          eyebrowColor="var(--cyan)"
          title={s.title}
          size="lg"
          maxWidth={720}
        />

        <div className={styles.mosaic}>
          {/* Розница — широкая плитка с мини-диалогом */}
          <Reveal className={`${styles.card} ${styles.retail}`}>
            <div className={styles.retailCopy}>
              <Mono className={styles.label} color="var(--cyan)">
                {s.retail.label}
              </Mono>
              <div className={styles.retailTitle}>{s.retail.title}</div>
              <div className={`${styles.retailText} block-only-desktop`}>{s.retail.description}</div>
            </div>
            <div className={styles.retailChat}>
              <div className={styles.retailClient}>{s.retail.clientMessage}</div>
              <div className={styles.retailAi}>
                <span className="only-desktop">{s.retail.aiMessage}</span>
                <span className="only-mobile">{s.retail.aiMessageMobile}</span>
                <span className={styles.aiTag}>{s.retail.aiTag}</span>
              </div>
            </div>
          </Reveal>

          {/* Услуги */}
          <Reveal delay={0.05} className={`${styles.card} ${styles.service}`}>
            <Mono className={styles.label} color="var(--ultramarine-light)">
              {s.service.label}
            </Mono>
            <div className={`${styles.title} block-only-desktop`}>{s.service.title}</div>
            <div className={styles.quote}>{s.service.quote}</div>
            <Mono className={styles.result} color="var(--lime)">
              <span className="only-desktop">{s.service.result}</span>
              <span className="only-mobile">{s.service.resultMobile}</span>
            </Mono>
          </Reveal>

          {/* Образование */}
          <Reveal delay={0.1} className={`${styles.card} ${styles.education}`}>
            <Mono className={styles.label} color="var(--cyan)">
              {s.education.label}
            </Mono>
            <div className={`${styles.title} block-only-desktop`}>{s.education.title}</div>
            <div className={styles.quote}>
              <span className="only-desktop">{s.education.quote}</span>
              <span className="only-mobile">{s.education.quoteMobile}</span>
            </div>
            <Mono className={styles.result} color="var(--lime)">
              <span className="only-desktop">{s.education.result}</span>
              <span className="only-mobile">{s.education.resultMobile}</span>
            </Mono>
          </Reveal>

          {/* Туризм */}
          <Reveal delay={0.15} className={`${styles.card} ${styles.tourism}`}>
            <Mono className={styles.label} color="var(--ultramarine)">
              {s.tourism.label}
            </Mono>
            <div className={`${styles.title} block-only-desktop`}>{s.tourism.title}</div>
            <div className={styles.quote}>
              <span className="only-desktop">{s.tourism.quote}</span>
              <span className="only-mobile">{s.tourism.quoteMobile}</span>
            </div>
            <div className={`${styles.tourismChips} block-only-desktop`}>
              {s.tourism.chips.map((chip) => (
                <Chip key={chip} tone="ultramarineLight" size="xs">
                  {chip}
                </Chip>
              ))}
            </div>
            <Mono className={`${styles.result} block-only-mobile`} color="var(--ultramarine-text)">
              {s.tourism.resultMobile}
            </Mono>
          </Reveal>

          {/* B2B */}
          <Reveal delay={0.2} className={`${styles.card} ${styles.b2b}`}>
            <Mono className={styles.label} color="var(--coral)">
              {s.b2b.label}
            </Mono>
            <div className={`${styles.title} block-only-desktop`}>{s.b2b.title}</div>
            <div className={styles.quote}>{s.b2b.quote}</div>
            <Mono className={styles.result} color="var(--coral)">
              <span className="only-desktop">{s.b2b.result}</span>
              <span className="only-mobile">{s.b2b.resultMobile}</span>
            </Mono>
          </Reveal>
        </div>
      </div>
    </Section>
  )
}
