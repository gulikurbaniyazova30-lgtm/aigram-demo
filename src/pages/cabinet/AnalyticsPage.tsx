import type { DealStage } from '@aigram/shared'
import { useAnalytics } from '../../api/hooks.ts'
import { useT } from '../../i18n/LocaleProvider.tsx'
import styles from './Cabinet.module.css'
import chart from './Analytics.module.css'

const STAGE_COLOR: Record<DealStage, string> = {
  NEW: 'var(--cyan)',
  CONTACTED: 'var(--ultramarine)',
  ORDER: 'var(--coral)',
  WON: 'var(--lime)',
  LOST: 'var(--border-strong)',
}

export function AnalyticsPage() {
  const t = useT().cabinet
  const analytics = useAnalytics()
  const data = analytics.data

  const maxDay = Math.max(1, ...(data?.days ?? []).map((day) => day.inbound))
  const maxStage = Math.max(1, ...(data?.funnel ?? []).map((row) => row.count))

  return (
    <>
      <header className={styles.header}>
        <div>
          <div className={styles.title}>{t.analytics.title}</div>
          <div className={styles.subtitle}>{t.analytics.subtitle}</div>
        </div>
      </header>

      <div className={styles.content}>
        <div className={chart.tiles}>
          <Tile label={t.analytics.conversations} value={data?.totals.conversations ?? 0} />
          <Tile label={t.analytics.aiAnswered} value={data?.totals.aiAnswered ?? 0} accent="var(--lime-text)" />
          <Tile label={t.analytics.handoffs} value={data?.totals.handoffs ?? 0} accent="var(--coral-text)" />
          <Tile
            label={t.analytics.autonomyRate}
            value={`${Math.round((data?.totals.autonomyRate ?? 0) * 100)}%`}
            accent="var(--ultramarine-text)"
          />
        </div>

        <div className={styles.grid2} style={{ marginTop: 16 }}>
          <div className={styles.card}>
            <div className={styles.cardTitle}>{t.analytics.byDay}</div>
            <div className={chart.bars}>
              {(data?.days ?? []).map((day) => (
                <div key={day.date} className={chart.barGroup}>
                  <div className={chart.barStack}>
                    <div
                      className={chart.bar}
                      style={{
                        height: `${(day.inbound / maxDay) * 100}%`,
                        background: 'var(--ultramarine)',
                      }}
                      title={`${t.analytics.conversations}: ${day.inbound}`}
                    />
                    <div
                      className={chart.bar}
                      style={{
                        height: `${(day.aiAnswered / maxDay) * 100}%`,
                        background: 'var(--lime)',
                      }}
                      title={`${t.analytics.aiAnswered}: ${day.aiAnswered}`}
                    />
                    <div
                      className={chart.bar}
                      style={{
                        height: `${(day.handoffs / maxDay) * 100}%`,
                        background: 'var(--coral)',
                      }}
                      title={`${t.analytics.handoffs}: ${day.handoffs}`}
                    />
                  </div>
                  <div className={chart.barLabel}>{day.date.slice(5)}</div>
                </div>
              ))}
            </div>
          </div>

          <div className={styles.card}>
            <div className={styles.cardTitle}>{t.analytics.funnel}</div>
            <div className={chart.funnel}>
              {(data?.funnel ?? []).map((row) => (
                <div key={row.stage} className={chart.funnelRow}>
                  <span className={chart.funnelLabel}>{t.funnel[`stage${row.stage}` as const]}</span>
                  <div className={chart.funnelTrack}>
                    <div
                      className={chart.funnelFill}
                      style={{
                        width: `${(row.count / maxStage) * 100}%`,
                        background: STAGE_COLOR[row.stage],
                      }}
                    />
                  </div>
                  <span className={chart.funnelCount}>{row.count}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

function Tile({ label, value, accent }: { label: string; value: number | string; accent?: string }) {
  return (
    <div className={chart.tile}>
      <div className={chart.tileValue} style={{ color: accent }}>
        {value}
      </div>
      <div className={chart.tileLabel}>{label}</div>
    </div>
  )
}
