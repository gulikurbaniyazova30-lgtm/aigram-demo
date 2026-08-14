import { useRef } from 'react'
import { AnimatePresence, motion } from 'motion/react'

import { useT } from '../../../i18n/LocaleProvider'
import { DESKTOP_QUERY, useMediaQuery } from '../../motion/useMediaQuery'
import { Reveal } from '../../motion/Reveal'
import { Section } from '../../layout/Section'
import { SignalRail } from '../../layout/SignalRail'
import { Mono } from '../../ui/Mono'
import { SectionHeading } from '../../ui/SectionHeading'
import { JourneyArtifact } from './JourneyArtifact'
import styles from './Journey.module.css'
import { usePrefersReducedMotion } from '../../motion/useMotionPreference'
import { useScrollProgress } from '../../motion/useScrollProgress'

const STEP_COUNT = 8

/** Цвета узлов и номеров по этапам — из макета. */
const TONES = [
  { dot: 'var(--cyan)', num: 'var(--cyan)' },
  { dot: 'var(--cyan)', num: 'var(--cyan)' },
  { dot: 'var(--ultramarine)', num: 'var(--ultramarine-light)' },
  { dot: 'var(--ultramarine)', num: 'var(--ultramarine-light)' },
  { dot: 'var(--ultramarine)', num: 'var(--ultramarine-light)' },
  { dot: 'var(--lime)', num: 'var(--lime)' },
  { dot: 'var(--ivory)', num: 'var(--ivory)' },
  { dot: 'var(--coral)', num: 'var(--coral)' },
]

type StepMeta = { num: string; title: string; titleMobile: string }

function useSteps(): StepMeta[] {
  const t = useT()
  const j = t.journey
  return [
    { num: '01', title: j.step01.title, titleMobile: j.step01.title },
    { num: '02', title: j.step02.title, titleMobile: j.step02.titleMobile },
    { num: '03', title: j.step03.title, titleMobile: j.step03.title },
    { num: '04', title: j.step04.title, titleMobile: j.step04.title },
    { num: '05', title: j.step05.title, titleMobile: j.step05.titleMobile },
    { num: '06', title: j.step06.title, titleMobile: j.step06.titleMobile },
    { num: '07', title: j.step07.title, titleMobile: j.step07.titleMobile },
    { num: '08', title: j.step08.title, titleMobile: j.step08.title },
  ]
}

export function Journey() {
  const isDesktop = useMediaQuery(DESKTOP_QUERY)
  const reduceMotion = usePrefersReducedMotion()

  // Sticky-сцену показываем только на десктопе и только если движение разрешено.
  if (isDesktop && !reduceMotion) return <JourneySticky />
  return <JourneyList variant={isDesktop ? 'desktop' : 'mobile'} />
}

/** Десктоп: один pinned-контейнер, 8 состояний, переключаемых скроллом. */
function JourneySticky() {
  const t = useT()
  const steps = useSteps()
  const ref = useRef<HTMLDivElement>(null)

  // Прогресс пина 0…1 → активный этап 0…7.
  const progress = useScrollProgress(ref, { pinned: true })
  const stage = Math.min(STEP_COUNT - 1, Math.max(0, Math.floor(progress * STEP_COUNT)))
  const railScale = 0.06 + progress * 0.94

  return (
    <section className={styles.section} id="qanday-ishlaydi">
      <div className={styles.scrollArea} ref={ref}>
        <div className={styles.sticky}>
          <div className={styles.stage}>
            <SectionHeading
              eyebrow={t.journey.eyebrow}
              eyebrowColor="var(--cyan)"
              title={t.journey.title}
              lead={t.journey.lead}
              size="lg"
              maxWidth={620}
            />

            <div className={styles.scene}>
              <ol className={styles.steps}>
                <div className={styles.stepsRail}>
                  <div
                    className={styles.stepsRailFill}
                    style={{ transform: `scaleY(${railScale})` }}
                  />
                </div>

                {steps.map((step, index) => {
                  const reached = index <= stage
                  return (
                    <li
                      key={step.num}
                      className={[styles.step, index === stage ? styles.stepActive : '']
                        .filter(Boolean)
                        .join(' ')}
                      aria-current={index === stage ? 'step' : undefined}
                    >
                      <span
                        className={[styles.stepDot, index === stage ? styles.stepDotOn : '']
                          .filter(Boolean)
                          .join(' ')}
                        style={{ background: reached ? TONES[index].dot : undefined }}
                        aria-hidden="true"
                      />
                      <span className={styles.stepNumber} style={{ color: TONES[index].num }}>
                        {step.num}
                      </span>
                      {step.title}
                    </li>
                  )
                })}
              </ol>

              <div className={styles.panel}>
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={stage}
                    className={styles.panelLayer}
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.28, ease: [0.22, 0.61, 0.36, 1] }}
                  >
                    <div className={styles.panelTitle}>
                      <span style={{ color: TONES[stage].num, fontFamily: 'var(--font-mono)', fontSize: 13, marginRight: 14 }}>
                        {steps[stage].num}
                      </span>
                      {steps[stage].title}
                    </div>
                    <JourneyArtifact index={stage} variant="desktop" />
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>

            <Mono className={styles.progress}>{t.journey.note}</Mono>
          </div>
        </div>
      </div>
    </section>
  )
}

/** Мобайл и reduced-motion: те же 8 этапов обычным вертикальным списком. */
function JourneyList({ variant }: { variant: 'desktop' | 'mobile' }) {
  const t = useT()
  const steps = useSteps()

  return (
    <Section
      id="qanday-ishlaydi"
      background="ink"
      padBlock={110}
      railOnMobile
      rail={
        <SignalRail
          signal="linear-gradient(180deg,var(--cyan) 0%,var(--ultramarine) 34%,var(--ultramarine) 56%,var(--lime) 68%,var(--ivory) 82%,var(--coral) 100%)"
          top="230px"
          bottom="90px"
          topMobile="190px"
          bottomMobile="70px"
        />
      }
    >
      <SectionHeading
        eyebrow={t.journey.eyebrow}
        eyebrowColor="var(--cyan)"
        title={t.journey.title}
        lead={
          <>
            <span className="only-desktop">{t.journey.lead}</span>
            <span className="only-mobile">{t.journey.leadMobile}</span>
          </>
        }
        size="lg"
        maxWidth={620}
      />

      <ol className={styles.list} style={{ marginTop: 42 }}>
        {steps.map((step, index) => (
          <Reveal as="li" key={step.num} className={styles.listItem}>
            <span
              className={styles.listDot}
              style={{ background: TONES[index].dot }}
              aria-hidden="true"
            />
            <div className={styles.listTitle}>
              <span className={styles.listNumber} style={{ color: TONES[index].num }}>
                {step.num}
              </span>
              <span className="only-desktop">{step.title}</span>
              <span className="only-mobile">{step.titleMobile}</span>
            </div>
            <div className={styles.listArtifact}>
              <JourneyArtifact index={index} variant={variant} />
            </div>
          </Reveal>
        ))}
      </ol>
    </Section>
  )
}
