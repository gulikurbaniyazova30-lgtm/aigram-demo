import { useEffect, useState, type FormEvent } from 'react'
import { can, type AgentSettingsView, type Role } from '@aigram/shared'
import { api, apiUrl } from '../../api/client.ts'
import {
  qk,
  useAgentSettings,
  useChannels,
  useInvalidate,
  useInvites,
  useMe,
  useTeam,
} from '../../api/hooks.ts'
import { useT } from '../../i18n/LocaleProvider.tsx'
import styles from './Cabinet.module.css'

export function SettingsPage() {
  const t = useT().cabinet
  const me = useMe()
  const role = me.data?.role

  return (
    <>
      <header className={styles.header}>
        <div>
          <div className={styles.title}>{t.settings.title}</div>
          <div className={styles.subtitle}>{t.settings.subtitle}</div>
        </div>
      </header>

      <div className={styles.content}>
        <div className={styles.grid2}>
          <ChannelsCard canManage={can(role, 'channel:manage')} />
          <AgentCard canEdit={can(role, 'agent:settings')} />
        </div>
        <div style={{ marginTop: 16 }}>
          <TeamCard canManage={can(role, 'team:manage')} currentRole={role} />
        </div>
      </div>
    </>
  )
}

const CHANNEL_LABEL: Record<string, string> = { INSTAGRAM: 'Instagram', TELEGRAM: 'Telegram' }

function ChannelsCard({ canManage }: { canManage: boolean }) {
  const t = useT().cabinet
  const channels = useChannels()
  const invalidate = useInvalidate()

  const [botToken, setBotToken] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [pending, setPending] = useState(false)

  const disconnect = async (id: string) => {
    await api(`/api/channels/${id}`, { method: 'DELETE' })
    void invalidate(qk.channels)
  }

  const toggleHumanAgent = async (id: string, humanAgentEnabled: boolean) => {
    await api(`/api/channels/${id}`, { method: 'PATCH', body: { humanAgentEnabled } })
    void invalidate(qk.channels)
  }

  const connectTelegram = async (event: FormEvent) => {
    event.preventDefault()
    setError(null)
    setPending(true)
    try {
      await api('/api/channels/telegram', { method: 'POST', body: { botToken: botToken.trim() } })
      setBotToken('')
      void invalidate(qk.channels)
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : String(caught))
    } finally {
      setPending(false)
    }
  }

  return (
    <div className={styles.card}>
      <div className={styles.cardTitle}>{t.settings.channels}</div>
      <p className={styles.cardHint}>{t.settings.instagramHint}</p>

      <table className={styles.table} style={{ marginTop: 14 }}>
        <tbody>
          {(channels.data ?? []).map((channel) => (
            <tr key={channel.id}>
              <td>
                <strong>
                  {channel.type === 'MOCK'
                    ? t.settings.mockChannel
                    : (CHANNEL_LABEL[channel.type] ?? channel.type)}
                </strong>
                <div style={{ fontSize: 12, color: 'var(--muted)' }}>
                  {channel.username ?? channel.externalId ?? '—'}
                </div>
                {channel.type === 'INSTAGRAM' && channel.status !== 'DISCONNECTED' ? (
                  <label className={styles.row} style={{ marginTop: 8, gap: 6 }}>
                    <input
                      type="checkbox"
                      checked={channel.humanAgentEnabled}
                      disabled={!canManage}
                      onChange={(e) => void toggleHumanAgent(channel.id, e.target.checked)}
                    />
                    <span style={{ fontSize: 12 }}>{t.settings.humanAgent}</span>
                  </label>
                ) : null}
              </td>
              <td style={{ fontSize: 12 }}>
                {t.settings[`status${channel.status}` as const]}
                {channel.tokenExpiresAt ? (
                  <div style={{ color: 'var(--muted-soft)', fontFamily: 'var(--font-mono)', fontSize: 10 }}>
                    {t.settings.tokenExpires}:{' '}
                    {new Date(channel.tokenExpiresAt).toLocaleDateString('ru-RU')}
                  </div>
                ) : null}
              </td>
              <td style={{ textAlign: 'right' }}>
                {canManage && channel.type !== 'MOCK' && channel.status !== 'DISCONNECTED' ? (
                  <button
                    type="button"
                    className={[styles.button, styles.buttonDanger].join(' ')}
                    onClick={() => void disconnect(channel.id)}
                  >
                    {t.settings.disconnect}
                  </button>
                ) : null}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {canManage ? (
        <>
          <p className={styles.cardHint} style={{ marginTop: 14 }}>
            {t.settings.humanAgentHint}
          </p>

          <a
            className={styles.button}
            style={{ marginTop: 14 }}
            href={apiUrl('/api/channels/instagram/connect')}
          >
            {t.settings.connectInstagram}
          </a>

          <form onSubmit={connectTelegram} style={{ marginTop: 18 }}>
            {error ? <div className={styles.error}>{error}</div> : null}
            <div className={styles.field}>
              <span className={styles.label}>{t.settings.telegramToken}</span>
              <input
                className={styles.input}
                value={botToken}
                placeholder="123456789:AA…"
                onChange={(e) => setBotToken(e.target.value)}
              />
            </div>
            <p className={styles.cardHint}>{t.settings.telegramHint}</p>
            <button className={styles.button} type="submit" disabled={pending || !botToken.trim()}>
              {t.settings.connectTelegram}
            </button>
          </form>
        </>
      ) : null}
    </div>
  )
}

function AgentCard({ canEdit }: { canEdit: boolean }) {
  const t = useT().cabinet
  const settings = useAgentSettings()
  const invalidate = useInvalidate()

  const [form, setForm] = useState<AgentSettingsView | null>(null)
  const [saved, setSaved] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (settings.data && !form) setForm(settings.data)
  }, [settings.data, form])

  if (!form) return <div className={styles.card}>{t.loading}</div>

  const save = async (event: FormEvent) => {
    event.preventDefault()
    setError(null)
    try {
      await api('/api/settings/agent', { method: 'PUT', body: form })
      setSaved(true)
      setTimeout(() => setSaved(false), 2000)
      void invalidate(qk.agentSettings)
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : String(caught))
    }
  }

  return (
    <form className={styles.card} onSubmit={save}>
      <div className={styles.cardTitle}>{t.settings.agent}</div>
      {error ? <div className={styles.error}>{error}</div> : null}

      <div className={styles.field}>
        <span className={styles.label}>{t.settings.autonomy}</span>
        <select
          className={styles.select}
          value={form.autonomy}
          disabled={!canEdit}
          onChange={(e) => setForm({ ...form, autonomy: e.target.value as AgentSettingsView['autonomy'] })}
        >
          <option value="L0">{t.settings.autonomyL0}</option>
          <option value="L1">{t.settings.autonomyL1}</option>
          <option value="L2">{t.settings.autonomyL2}</option>
        </select>
      </div>

      <div className={styles.field}>
        <span className={styles.label}>{t.settings.persona}</span>
        <textarea
          className={styles.textarea}
          value={form.persona}
          disabled={!canEdit}
          placeholder={t.settings.personaHint}
          onChange={(e) => setForm({ ...form, persona: e.target.value })}
        />
      </div>

      <label className={styles.row} style={{ marginBottom: 14 }}>
        <input
          type="checkbox"
          checked={form.canQuotePrices}
          disabled={!canEdit}
          onChange={(e) => setForm({ ...form, canQuotePrices: e.target.checked })}
        />
        <span>{t.settings.canQuotePrices}</span>
      </label>

      <div className={styles.row}>
        <div className={styles.field} style={{ flex: 1 }}>
          <span className={styles.label}>{t.settings.confidenceThreshold}</span>
          <input
            className={styles.input}
            type="number"
            min="0"
            max="1"
            step="0.05"
            value={form.confidenceThreshold}
            disabled={!canEdit}
            onChange={(e) => setForm({ ...form, confidenceThreshold: Number(e.target.value) })}
          />
        </div>
        <div className={styles.field} style={{ flex: 1 }}>
          <span className={styles.label}>{t.settings.maxOutputTokens}</span>
          <input
            className={styles.input}
            type="number"
            min="64"
            max="4000"
            value={form.maxOutputTokens}
            disabled={!canEdit}
            onChange={(e) => setForm({ ...form, maxOutputTokens: Number(e.target.value) })}
          />
        </div>
      </div>
      <p className={styles.cardHint}>{t.settings.confidenceHint}</p>

      <div className={styles.field} style={{ marginTop: 14 }}>
        <span className={styles.label}>{t.settings.model}</span>
        <input
          className={styles.input}
          value={form.model}
          disabled={!canEdit}
          onChange={(e) => setForm({ ...form, model: e.target.value })}
        />
      </div>

      <div className={styles.cardTitle} style={{ marginTop: 20, fontSize: 14 }}>
        {t.settings.followUp}
      </div>
      <label className={styles.row} style={{ marginBottom: 12 }}>
        <input
          type="checkbox"
          checked={form.followUpEnabled}
          disabled={!canEdit}
          onChange={(e) => setForm({ ...form, followUpEnabled: e.target.checked })}
        />
        <span>{t.settings.followUpEnabled}</span>
      </label>

      <div className={styles.row}>
        <div className={styles.field} style={{ flex: 1 }}>
          <span className={styles.label}>{t.settings.followUpAfterHours}</span>
          <input
            className={styles.input}
            type="number"
            min="1"
            max="72"
            value={form.followUpAfterHours}
            disabled={!canEdit || !form.followUpEnabled}
            onChange={(e) => setForm({ ...form, followUpAfterHours: Number(e.target.value) })}
          />
        </div>
        <div className={styles.field} style={{ flex: 1 }}>
          <span className={styles.label}>{t.settings.followUpMax}</span>
          <input
            className={styles.input}
            type="number"
            min="1"
            max="3"
            value={form.followUpMaxPerConversation}
            disabled={!canEdit || !form.followUpEnabled}
            onChange={(e) =>
              setForm({ ...form, followUpMaxPerConversation: Number(e.target.value) })
            }
          />
        </div>
      </div>
      <p className={styles.cardHint}>{t.settings.followUpHint}</p>

      {canEdit ? (
        <button className={styles.button} type="submit">
          {saved ? t.saved : t.save}
        </button>
      ) : null}
    </form>
  )
}

function TeamCard({ canManage, currentRole }: { canManage: boolean; currentRole?: Role }) {
  const t = useT().cabinet
  const team = useTeam()
  const invites = useInvites(canManage)
  const invalidate = useInvalidate()

  const [email, setEmail] = useState('')
  const [role, setRole] = useState<Role>('MANAGER')
  const [inviteUrl, setInviteUrl] = useState<string | null>(null)
  const [mailed, setMailed] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const invite = async (event: FormEvent) => {
    event.preventDefault()
    setError(null)
    try {
      const created = await api<{ inviteUrl: string; mailed: boolean }>('/api/team/invites', {
        method: 'POST',
        body: { email, role },
      })
      setInviteUrl(created.inviteUrl)
      setMailed(created.mailed)
      setEmail('')
      void invalidate(qk.invites)
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : String(caught))
    }
  }

  const changeRole = async (id: string, next: Role) => {
    await api(`/api/team/members/${id}`, { method: 'PATCH', body: { role: next } })
    void invalidate(qk.team)
  }

  const remove = async (id: string) => {
    await api(`/api/team/members/${id}`, { method: 'DELETE' })
    void invalidate(qk.team)
  }

  const roles: Role[] = currentRole === 'OWNER' ? ['OWNER', 'ADMIN', 'MANAGER', 'VIEWER'] : ['ADMIN', 'MANAGER', 'VIEWER']

  return (
    <div className={styles.card}>
      <div className={styles.cardTitle}>{t.settings.team}</div>

      <table className={styles.table} style={{ marginTop: 12 }}>
        <thead>
          <tr>
            <th>{t.settings.members}</th>
            <th>{t.settings.inviteRole}</th>
            <th />
          </tr>
        </thead>
        <tbody>
          {(team.data ?? []).map((member) => (
            <tr key={member.id}>
              <td>
                <strong>{member.name}</strong>
                {member.isSelf ? (
                  <span style={{ color: 'var(--muted-soft)' }}> · {t.settings.you}</span>
                ) : null}
                <div style={{ fontSize: 12, color: 'var(--muted)' }}>{member.email}</div>
              </td>
              <td>
                {canManage && !member.isSelf ? (
                  <select
                    className={styles.select}
                    value={member.role}
                    onChange={(e) => void changeRole(member.id, e.target.value as Role)}
                  >
                    {roles.map((option) => (
                      <option key={option} value={option}>
                        {t.roles[option]}
                      </option>
                    ))}
                  </select>
                ) : (
                  t.roles[member.role]
                )}
              </td>
              <td style={{ textAlign: 'right' }}>
                {canManage && !member.isSelf ? (
                  <button
                    type="button"
                    className={[styles.button, styles.buttonDanger].join(' ')}
                    onClick={() => void remove(member.id)}
                  >
                    {t.settings.removeMember}
                  </button>
                ) : null}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {canManage ? (
        <form onSubmit={invite} style={{ marginTop: 18 }}>
          {error ? <div className={styles.error}>{error}</div> : null}
          <div className={styles.row}>
            <input
              className={styles.input}
              style={{ flex: 2 }}
              type="email"
              required
              placeholder={t.settings.inviteEmail}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <select
              className={styles.select}
              style={{ flex: 1 }}
              value={role}
              onChange={(e) => setRole(e.target.value as Role)}
            >
              {(['ADMIN', 'MANAGER', 'VIEWER'] as Role[]).map((option) => (
                <option key={option} value={option}>
                  {t.roles[option]}
                </option>
              ))}
            </select>
            <button className={styles.button} type="submit">
              {t.settings.invite}
            </button>
          </div>
          {inviteUrl ? (
            <div className={styles.notice} style={{ marginTop: 12 }}>
              {mailed ? t.settings.inviteMailed : t.settings.inviteNotMailed}
              <br />
              {t.settings.inviteCreated}
              <br />
              <code style={{ fontSize: 11, wordBreak: 'break-all' }}>{inviteUrl}</code>
            </div>
          ) : null}
          {(invites.data ?? []).length ? (
            <div className={styles.cardHint} style={{ marginTop: 10 }}>
              {invites.data!.map((item) => `${item.email} · ${t.roles[item.role]}`).join(' · ')}
            </div>
          ) : null}
        </form>
      ) : null}
    </div>
  )
}
