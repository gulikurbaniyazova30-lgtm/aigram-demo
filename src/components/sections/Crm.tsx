import { useRef } from 'react'
import { motion, useInView } from 'motion/react'

import { useT } from '../../i18n/LocaleProvider'
import { Reveal } from '../motion/Reveal'
import { Section } from '../layout/Section'
import { SignalRail } from '../layout/SignalRail'
import { Mono, SampleBadge } from '../ui/Mono'
import { SectionHeading } from '../ui/SectionHeading'
import styles from './Crm.module.css'
import { usePrefersReducedMotion } from '../motion/useMotionPreference'

const STATUS_COLOR: Record<string, string> = {
  lime: 'var(--lime-text)',
  ultramarine: 'var(--ultramarine-text)',
  coral: 'var(--coral-text)',
}

const BAR_COLOR: Record<string, string> = {
  cyan: 'var(--cyan)',
  ultramarine: 'var(--ultramarine)',
  coral: 'var(--coral)',
  lime: 'var(--lime)',
}

/** Аналитика 7 дней — условные значения, помечены как SAMPLE в макете. */
const CHART = [
  { height: 40, color: 'var(--border)' },
  { height: 55, color: 'var(--border)' },
  { height: 48, color: 'var(--border)' },
  { height: 70, color: 'var(--cyan)' },
  { height: 62, color: 'var(--cyan)' },
  { height: 85, color: 'var(--ultramarine)' },
  { height: 100, color: 'var(--ultramarine)' },
]

export function Crm() {
  const t = useT()
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-20% 0px' })
  const reduceMotion = usePrefersReducedMotion()

  return (
    <Section
      id="crm"
      background="graphite"
      padBlock={100}
      rail={<SignalRail signal="var(--coral)" />}
    >
      <div className={styles.body} ref={ref}>
        <div className={styles.head}>
          <SectionHeading
            eyebrow={t.crm.eyebrow}
            eyebrowColor="var(--coral)"
            title={t.crm.title}
            lead={<span className="only-desktop">{t.crm.lead}</span>}
            size="lg"
            maxWidth={700}
          />
          <div className="block-only-desktop">
            <SampleBadge onDark>{t.crm.sample}</SampleBadge>
          </div>
        </div>

        {/* ---------- Десктопное окно продукта ---------- */}
        <Reveal className={`${styles.windowScroll} block-only-desktop`}>
          <div className={styles.window}>
            <div className={styles.toolbar}>
              <div className={styles.brand}>
                <div className={styles.brandMark}>
                  <img className={styles.brandLogo} src="/aigram-logo.svg" alt="AI Gram" width={167} height={48} />
                  <span className={styles.brandName}>CRM</span>
                </div>
                <div className={styles.search}>{t.crm.search}</div>
              </div>
              <div className={styles.filters}>
                {t.crm.filters.map((filter, index) => (
                  <span
                    key={filter}
                    className={[styles.filter, index === 1 ? styles.filterActive : ''].filter(Boolean).join(' ')}
                  >
                    {filter}
                  </span>
                ))}
                <span className={styles.avatar}>{t.crm.avatar}</span>
              </div>
            </div>

            <div className={styles.grid}>
              <nav className={styles.nav} aria-label={t.crm.eyebrow}>
                {t.crm.nav.map((item, index) => (
                  <span
                    key={item}
                    className={[styles.navItem, index === 0 ? styles.navItemActive : ''].filter(Boolean).join(' ')}
                  >
                    {item}
                  </span>
                ))}
              </nav>

              <div className={styles.leads}>
                {t.crm.leads.map((lead, index) => (
                  <div
                    key={lead.name}
                    className={[styles.lead, index === 0 ? styles.leadActive : ''].filter(Boolean).join(' ')}
                  >
                    <div className={styles.leadHead}>
                      <strong>{lead.name}</strong>
                      <span className={styles.leadTime}>{lead.time}</span>
                    </div>
                    <div className={styles.leadPreview}>{lead.preview}</div>
                    {/* Смена статуса — короткий цветовой импульс при входе секции */}
                    <motion.div
                      className={styles.leadStatus}
                      style={{ color: STATUS_COLOR[lead.tone] }}
                      initial={reduceMotion ? false : { opacity: 0.35 }}
                      animate={inView ? { opacity: [0.35, 1, 0.75, 1] } : undefined}
                      transition={{ duration: 0.9, delay: 0.25 + index * 0.12 }}
                    >
                      {lead.status}
                    </motion.div>
                  </div>
                ))}
              </div>

              <div className={styles.detail}>
                <div className={styles.detailHead}>
                  <div>
                    <div className={styles.detailName}>{t.crm.detail.name}</div>
                    <div className={styles.detailTags}>
                      {t.crm.detail.tags.map((tag) => (
                        <span key={tag} className={styles.detailTag}>
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                  <span className={styles.channel}>{t.crm.detail.channel}</span>
                </div>

                <div className={styles.thread}>
                  {t.crm.detail.thread.map((line, index) => (
                    <div key={index} className={line.role === 'client' ? styles.threadClient : undefined}>
                      {line.text}
                      {line.role === 'ai' ? <span className={styles.threadAi}>AI</span> : null}
                    </div>
                  ))}
                  <div className={styles.threadMeta}>{t.crm.detail.threadMeta}</div>
                </div>

                <div className={styles.summary}>
                  <span className={styles.summaryLabel}>{t.crm.detail.summaryLabel}</span>
                  {t.crm.detail.summary}
                </div>

                {/* Сцена продукта — иллюстрация, поэтому это подписи, а не рабочие кнопки */}
                <div className={styles.actions}>
                  <div className={styles.actionStop}>{t.crm.detail.stopAi}</div>
                  <div className={styles.actionTake}>{t.crm.detail.takeOver}</div>
                </div>
              </div>

              <div className={styles.panel}>
                <Mono className={styles.panelLabel}>{t.crm.panel.label}</Mono>
                <div className={styles.panelFields}>
                  {t.crm.panel.fields.map((field) => (
                    <span key={field.label} style={{ display: 'contents' }}>
                      <span className={styles.panelFieldLabel}>{field.label}</span>
                      <span
                        className={
                          field.tone === 'ink'
                            ? styles.toneInk
                            : field.tone === 'coral'
                              ? styles.toneCoral
                              : undefined
                        }
                      >
                        {field.value}
                      </span>
                    </span>
                  ))}
                </div>

                <Mono className={`${styles.panelLabel} ${styles.panelDivider}`}>
                  {t.crm.panel.funnelLabel}
                </Mono>
                <div className={styles.funnel}>
                  {t.crm.panel.funnel.map((stage, index) => (
                    <div key={stage.label} className={styles.funnelRow}>
                      <span>{stage.label}</span>
                      <motion.div
                        className={styles.funnelBar}
                        style={{ width: stage.width, background: BAR_COLOR[stage.tone] }}
                        initial={reduceMotion ? false : { scaleX: 0 }}
                        animate={inView ? { scaleX: 1 } : undefined}
                        transition={{ duration: 0.5, delay: 0.2 + index * 0.08, ease: [0.22, 0.61, 0.36, 1] }}
                      />
                    </div>
                  ))}
                </div>

                <Mono className={`${styles.panelLabel} ${styles.panelDivider}`}>
                  {t.crm.panel.analyticsLabel}
                </Mono>
                <div className={styles.chart} aria-hidden="true">
                  {CHART.map((bar, index) => (
                    <motion.div
                      key={index}
                      className={styles.chartBar}
                      style={{ height: `${bar.height}%`, background: bar.color }}
                      initial={reduceMotion ? false : { scaleY: 0 }}
                      animate={inView ? { scaleY: 1 } : undefined}
                      transition={{ duration: 0.4, delay: 0.3 + index * 0.05 }}
                    />
                  ))}
                </div>
                <Mono className={styles.chartNote}>{t.crm.panel.analyticsNote}</Mono>
              </div>
            </div>
          </div>
        </Reveal>

        {/* ---------- Мобильное окно: Inbox → карточка → воронка ---------- */}
        <Reveal className={`${styles.mobileWindow} block-only-mobile`}>
          <div className={styles.mobileToolbar}>
            <div className={styles.brandMark}>
              <img className={styles.brandLogo} src="/aigram-logo.svg" alt="AI Gram" width={167} height={48} />
              <span className={styles.brandName}>CRM</span>
            </div>
            <div className={styles.mobileTabs}>
              {t.crm.navMobile.map((item, index) => (
                <span
                  key={item}
                  className={[styles.mobileTab, index === 0 ? styles.mobileTabActive : ''].filter(Boolean).join(' ')}
                >
                  {item}
                </span>
              ))}
            </div>
          </div>

          {t.crm.leads.slice(0, 2).map((lead, index) => (
            <div
              key={lead.name}
              className={[styles.mobileLead, index === 0 ? styles.leadActive : ''].filter(Boolean).join(' ')}
            >
              <div className={styles.leadHead}>
                <strong>{lead.name}</strong>
                <span className={styles.leadTime}>{lead.timeMobile}</span>
              </div>
              <div className={styles.leadStatus} style={{ color: STATUS_COLOR[lead.tone] }}>
                {lead.status}
              </div>
            </div>
          ))}

          <div className={styles.mobileCard}>
            <Mono className={styles.panelLabel}>{t.crm.detail.cardLabelMobile}</Mono>
            <div className={styles.mobileFields}>
              <span className={styles.mobileFieldLabel}>{t.crm.panel.fields[0].label}</span>
              <span className={styles.toneInk}>{t.crm.panel.fields[0].value}</span>
              <span className={styles.mobileFieldLabel}>{t.crm.panel.fields[1].label}</span>
              <span className={styles.toneCoral}>{t.crm.panel.fields[1].value}</span>
              <span className={styles.mobileFieldLabel}>{t.crm.panel.fields[2].label}</span>
              <span>{t.crm.panel.ownerMobile}</span>
            </div>
            <div className={styles.mobileSummary}>
              <span className={styles.summaryLabel}>{t.crm.detail.summaryLabel}</span>
              {t.crm.detail.summaryMobile}
            </div>
            <div className={styles.mobileActions}>
              <div className={styles.actionStop}>{t.crm.detail.stopAi}</div>
              <div className={styles.actionTake}>{t.crm.detail.takeOverMobile}</div>
            </div>
          </div>

          <div className={styles.mobileFunnel}>
            <div className={styles.mobileFunnelRows}>
              {/* Мобильный артборд оставляет 2 стадии: «Yangi» и «Buyurtma» */}
              {[t.crm.panel.funnel[0], t.crm.panel.funnel[2]].map((stage) => (
                <div key={stage.label} className={styles.funnelRow}>
                  <span>{stage.labelMobile}</span>
                  <div
                    className={styles.funnelBar}
                    style={{ width: stage.widthMobile, height: 5, background: BAR_COLOR[stage.tone] }}
                  />
                </div>
              ))}
            </div>
            <Mono className={styles.chartNote}>{t.crm.sampleShort}</Mono>
          </div>
        </Reveal>
      </div>
    </Section>
  )
}
