import { useT } from '../../i18n/LocaleProvider'
import { Reveal } from '../motion/Reveal'
import { Section } from '../layout/Section'
import { SignalRail } from '../layout/SignalRail'
import { Chip, LIGHT_CHIP_TONE } from '../ui/Chip'
import { RichText } from '../ui/RichText'
import { SectionHeading } from '../ui/SectionHeading'
import styles from './Languages.module.css'

export function Languages() {
  const t = useT()

  return (
    <Section
      background="ivory"
      rail={<SignalRail base="rgba(8,11,18,.12)" signal="var(--ultramarine)" />}
    >
      <div className={styles.body}>
        <SectionHeading
          eyebrow={t.languages.eyebrow}
          eyebrowColor="var(--ultramarine)"
          title={t.languages.title}
          lead={<span className="only-desktop">{t.languages.lead}</span>}
          onDark={false}
          maxWidth={760}
        />

        <div className={styles.rows}>
          {t.languages.rows.map((row, index) => (
            <Reveal
              key={row.message}
              delay={index * 0.06}
              className={[
                styles.row,
                // Мобильный артборд показывает 3 строки из 4
                index >= t.languages.mobileRowCount ? 'block-only-desktop' : '',
              ]
                .filter(Boolean)
                .join(' ')}
            >
              <div className={styles.message}>
                <RichText text={row.message} />
              </div>
              <div className={styles.arrow} aria-hidden="true">
                →
              </div>
              <div className={styles.chips}>
                {row.chips.map((chip, chipIndex) => (
                  <Chip
                    key={chip.text}
                    tone={LIGHT_CHIP_TONE[chip.tone]}
                    size="sm"
                    className={chipIndex >= row.chipsMobile.length ? 'block-only-desktop' : undefined}
                  >
                    <span className="only-desktop">{chip.text}</span>
                    <span className="only-mobile">{row.chipsMobile[chipIndex]?.text ?? chip.text}</span>
                  </Chip>
                ))}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  )
}
