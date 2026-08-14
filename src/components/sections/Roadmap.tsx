import { useT } from '../../i18n/LocaleProvider'
import { Reveal } from '../motion/Reveal'
import { Section } from '../layout/Section'
import { Mono } from '../ui/Mono'
import { SectionHeading } from '../ui/SectionHeading'
import styles from './Roadmap.module.css'

/**
 * Секция 10. Колонка MVP — финальная (список подтверждён),
 * «SINOVDA» и «REJADA» остаются с плейсхолдерами до подтверждения заказчиком.
 */
export function Roadmap() {
  const t = useT()

  return (
    <Section background="ivory">
      <div className={styles.body}>
        <SectionHeading
          eyebrow={t.roadmap.eyebrow}
          eyebrowColor="var(--ultramarine)"
          title={t.roadmap.title}
          onDark={false}
          maxWidth={760}
        />

        <div className={styles.columns}>
          <Reveal className={`${styles.card} ${styles.mvp}`}>
            <div className={styles.cardHead}>
              <span className={styles.dot} style={{ background: 'var(--lime)' }} aria-hidden="true" />
              <Mono className={styles.cardLabel} color="var(--lime-text)">
                {t.roadmap.mvpLabel}
              </Mono>
            </div>

            <div className={`${styles.items} block-only-desktop`}>
              {t.roadmap.mvpItems.map((item) => (
                <div key={item}>{item}</div>
              ))}
            </div>

            <div className={`${styles.mobileSummary} block-only-mobile`}>{t.roadmap.mvpItemsMobile}</div>
          </Reveal>

          {/* Десктоп: две отдельные колонки roadmap */}
          <Reveal delay={0.06} className={`${styles.card} ${styles.outline} block-only-desktop`}>
            <div className={styles.cardHead}>
              <span className={styles.dot} style={{ background: 'var(--cyan)' }} aria-hidden="true" />
              <Mono className={styles.cardLabel} color="#25A9B5">
                {t.roadmap.testingLabel}
              </Mono>
            </div>
            <PlaceholderList items={t.roadmap.placeholderItems} placeholder={t.roadmap.placeholder} />
          </Reveal>

          <Reveal delay={0.12} className={`${styles.card} ${styles.outline} block-only-desktop`}>
            <div className={styles.cardHead}>
              <span className={styles.dot} style={{ background: 'var(--ultramarine)' }} aria-hidden="true" />
              <Mono className={styles.cardLabel} color="var(--ultramarine-text)">
                {t.roadmap.plannedLabel}
              </Mono>
            </div>
            <PlaceholderList items={t.roadmap.placeholderItems} placeholder={t.roadmap.placeholder} />
          </Reveal>

          {/* Мобайл: обе колонки сведены в одну карточку */}
          <Reveal delay={0.06} className={`${styles.card} ${styles.outline} block-only-mobile`}>
            <div className={styles.cardHead}>
              <span className={styles.dot} style={{ background: 'var(--cyan)' }} aria-hidden="true" />
              <Mono className={styles.cardLabel} color="#25A9B5">
                {t.roadmap.mobileRoadmapLabel}
              </Mono>
            </div>
            <div className={styles.mobileRoadmap}>
              {t.roadmap.mobileRoadmapText}
              <span className={styles.placeholder}>{t.roadmap.placeholder}</span>
            </div>
          </Reveal>
        </div>

        <Mono className={`${styles.disclaimer} block-only-desktop`}>{t.roadmap.disclaimer}</Mono>
      </div>
    </Section>
  )
}

function PlaceholderList({ items, placeholder }: { items: string[]; placeholder: string }) {
  return (
    <div className={styles.placeholderItems}>
      {items.map((item) => (
        <div key={item}>
          {item} — <span className={styles.placeholder}>{placeholder}</span>
        </div>
      ))}
    </div>
  )
}
