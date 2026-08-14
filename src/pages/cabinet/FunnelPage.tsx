import type { DealStage } from '@aigram/shared'
import { useDeals } from '../../api/hooks.ts'
import { useT } from '../../i18n/LocaleProvider.tsx'
import styles from './Cabinet.module.css'
import funnel from './Funnel.module.css'

const STAGES: DealStage[] = ['NEW', 'CONTACTED', 'ORDER', 'WON', 'LOST']

const STAGE_COLOR: Record<DealStage, string> = {
  NEW: 'var(--cyan)',
  CONTACTED: 'var(--ultramarine)',
  ORDER: 'var(--coral)',
  WON: 'var(--lime)',
  LOST: 'var(--border-strong)',
}

export function FunnelPage() {
  const t = useT().cabinet
  const deals = useDeals()

  return (
    <>
      <header className={styles.header}>
        <div>
          <div className={styles.title}>{t.funnel.title}</div>
          <div className={styles.subtitle}>{t.funnel.subtitle}</div>
        </div>
      </header>

      <div className={styles.content}>
        <div className={funnel.board}>
          {STAGES.map((stage) => {
            const items = (deals.data ?? []).filter((deal) => deal.stage === stage)
            return (
              <section key={stage} className={funnel.column}>
                <div className={funnel.columnHeader}>
                  <span className={funnel.dot} style={{ background: STAGE_COLOR[stage] }} />
                  <span className={funnel.columnTitle}>{t.funnel[`stage${stage}` as const]}</span>
                  <span className={funnel.count}>{items.length}</span>
                </div>

                {items.length === 0 ? (
                  <div className={funnel.empty}>{t.funnel.empty}</div>
                ) : (
                  items.map((deal) => (
                    <article key={deal.id} className={funnel.card}>
                      <div className={funnel.cardTitle}>
                        {Object.values(deal.interest)[0] ?? t.inbox.noDeal}
                      </div>
                      <div className={funnel.cardMeta}>
                        {Object.entries(deal.interest)
                          .slice(0, 3)
                          .map(([key, value]) => `${key}: ${value}`)
                          .join(' · ') || '—'}
                      </div>
                      {deal.aiSummary ? (
                        <div className={funnel.cardSummary}>{deal.aiSummary}</div>
                      ) : null}
                      <div className={funnel.cardFooter}>
                        <span>{deal.ownerName ?? '—'}</span>
                        {deal.nextStep ? <span>{deal.nextStep}</span> : null}
                      </div>
                    </article>
                  ))
                )}
              </section>
            )
          })}
        </div>
      </div>
    </>
  )
}
