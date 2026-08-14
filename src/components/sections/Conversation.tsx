import { useT } from '../../i18n/LocaleProvider'
import { DESKTOP_QUERY, useMediaQuery } from '../motion/useMediaQuery'
import { Reveal } from '../motion/Reveal'
import { Section } from '../layout/Section'
import { SignalRail } from '../layout/SignalRail'
import { Mono, SampleBadge } from '../ui/Mono'
import { RichText } from '../ui/RichText'
import { SectionHeading } from '../ui/SectionHeading'
import styles from './Conversation.module.css'

const TAG_COLOR: Record<string, string> = {
  ultramarine: 'var(--ultramarine)',
  lime: 'var(--lime-text)',
  coral: 'var(--coral-text)',
}

export function Conversation() {
  const t = useT()
  const isDesktop = useMediaQuery(DESKTOP_QUERY)
  // Мобильный артборд показывает сокращённый диалог — 4 сообщения из 6.
  const messages = isDesktop ? t.conversation.messages : t.conversation.messagesMobile

  return (
    <Section
      background="ivory"
      rail={<SignalRail base="var(--rail-light)" signal="var(--ultramarine)" />}
    >
      <div className={styles.body}>
        <SectionHeading
          eyebrow={t.conversation.eyebrow}
          eyebrowColor="var(--ultramarine)"
          title={t.conversation.title}
          lead={<span className="only-desktop">{t.conversation.lead}</span>}
          onDark={false}
          maxWidth={760}
        />

        <Reveal className={styles.window}>
          <div className={styles.toolbar}>
            <div className={styles.toolbarLeft}>
              <div className={styles.product}>
                <img className={styles.productLogo} src="/aigram-logo.svg" alt="AI Gram" width={167} height={48} />
                <span className={styles.productLabel}>{t.conversation.desk}</span>
              </div>
              <div className={styles.tabs}>
                {t.conversation.tabs.map((tab, index) => (
                  <span key={tab} className={index === 0 ? styles.tabActive : undefined}>
                    {tab}
                  </span>
                ))}
              </div>
            </div>
            <SampleBadge>
              <span className="only-desktop">{t.conversation.sample}</span>
              <span className="only-mobile">{t.conversation.sampleShort}</span>
            </SampleBadge>
          </div>

          <div className={styles.layout}>
            <div className={styles.thread}>
              {messages.map((message, index) => (
                <div
                  key={`${message.role}-${index}`}
                  className={message.role === 'client' ? styles.client : styles.ai}
                >
                  <RichText text={message.text} />
                  {message.tags.length > 0 ? (
                    <div className={styles.tags}>
                      {message.tags.map((tag) => (
                        <span key={tag.text} className={styles.tag} style={{ color: TAG_COLOR[tag.tone] }}>
                          {tag.text}
                        </span>
                      ))}
                    </div>
                  ) : null}
                </div>
              ))}
            </div>

            <div className={styles.card}>
              <Mono className={styles.cardLabel}>{t.conversation.card.label}</Mono>

              {/* Десктоп: имя + таблица полей. Мобайл: имя и этап в одну строку. */}
              <div className="block-only-desktop">
                <div className={styles.cardName}>{t.conversation.card.name}</div>
              </div>
              <div className={`${styles.cardHeadMobile} block-only-mobile`}>
                <span className={styles.cardName}>{t.conversation.card.name}</span>
                <span className={styles.fieldStage}>{t.conversation.card.stageValueMobile}</span>
              </div>

              <div className={`${styles.fields} block-only-desktop`}>
                {t.conversation.card.fields.map((field) => (
                  <span key={field.label} style={{ display: 'contents' }}>
                    <span className={styles.fieldLabel}>{field.label}</span>
                    <span className={field.accent ? styles.fieldAccent : undefined}>{field.value}</span>
                  </span>
                ))}
                <span className={styles.fieldLabel}>{t.conversation.card.stageLabel}</span>
                <span className={styles.fieldStage}>{t.conversation.card.stageValue}</span>
              </div>

              <div className={`${styles.mobileLines} block-only-mobile`}>
                {t.conversation.card.mobileLine}
                <br />
                {t.conversation.card.mobileLine2}
              </div>

              <div className={styles.summary}>
                <span className={styles.summaryLabel}>{t.conversation.card.summaryLabel}</span>
                <span className="only-desktop">{t.conversation.card.summary}</span>
                <span className="only-mobile">{t.conversation.card.summaryMobile}</span>
              </div>

              <div className={`${styles.next} block-only-desktop`}>
                <span>{t.conversation.card.nextLabel}</span>
                <span className={styles.nextValue}>{t.conversation.card.nextValue}</span>
              </div>

              {/* Часть макета интерфейса, не действие страницы */}
              <div className={`${styles.handoff} block-only-desktop`}>{t.conversation.card.cta}</div>
            </div>
          </div>
        </Reveal>
      </div>
    </Section>
  )
}
