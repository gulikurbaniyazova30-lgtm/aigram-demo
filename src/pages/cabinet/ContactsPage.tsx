import { useEffect, useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { can, type ContactDetail, type DealStage } from '@aigram/shared'
import { api } from '../../api/client.ts'
import { qk, useContact, useContacts, useInvalidate, useMe } from '../../api/hooks.ts'
import { useLocale, useT } from '../../i18n/LocaleProvider.tsx'
import styles from './Cabinet.module.css'

const CHANNEL_LABEL: Record<string, string> = {
  INSTAGRAM: 'Instagram',
  TELEGRAM: 'Telegram',
  MOCK: 'Sandbox',
}

function formatDate(value: string | null, locale: string): string {
  if (!value) return '—'
  return new Date(value).toLocaleString(locale === 'ru' ? 'ru-RU' : 'uz-UZ', {
    day: '2-digit',
    month: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
  })
}

export function ContactsPage() {
  const t = useT().cabinet
  const { locale } = useLocale()
  const me = useMe()
  const canEdit = can(me.data?.role, 'deal:write')

  const [search, setSearch] = useState('')
  const [query, setQuery] = useState('')
  const [openId, setOpenId] = useState<string | null>(null)

  // Поиск отправляем не на каждую букву — список клиентов может быть длинным.
  useEffect(() => {
    const timer = setTimeout(() => setQuery(search.trim()), 300)
    return () => clearTimeout(timer)
  }, [search])

  const contacts = useContacts({ search: query || undefined })
  const items = contacts.data?.pages.flatMap((page) => page.items) ?? []

  return (
    <>
      <header className={styles.header}>
        <div>
          <div className={styles.title}>{t.contacts.title}</div>
          <div className={styles.subtitle}>{t.contacts.subtitle}</div>
        </div>
        <input
          className={styles.input}
          style={{ maxWidth: 280 }}
          value={search}
          placeholder={t.contacts.searchPlaceholder}
          onChange={(event) => setSearch(event.target.value)}
        />
      </header>

      <div className={styles.content}>
        <div className={styles.card}>
          {contacts.isLoading ? (
            <div className={styles.empty}>{t.loading}</div>
          ) : items.length === 0 ? (
            <div className={styles.empty}>{t.contacts.empty}</div>
          ) : (
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>{t.contacts.name}</th>
                  <th>{t.contacts.channel}</th>
                  <th>{t.contacts.stage}</th>
                  <th>{t.contacts.owner}</th>
                  <th>{t.contacts.lastActivity}</th>
                  <th />
                </tr>
              </thead>
              <tbody>
                {items.map((contact) => (
                  <tr key={contact.id}>
                    <td>
                      <button
                        type="button"
                        className={styles.linkButton}
                        onClick={() => setOpenId(contact.id)}
                      >
                        {contact.name ?? contact.username ?? contact.externalId}
                      </button>
                      <div style={{ fontSize: 12, color: 'var(--muted)' }}>
                        {contact.username ? `@${contact.username}` : contact.externalId}
                      </div>
                      {contact.tags.length ? (
                        <div style={{ fontSize: 11, color: 'var(--muted-soft)' }}>
                          {contact.tags.join(' · ')}
                        </div>
                      ) : null}
                    </td>
                    <td style={{ fontSize: 12.5 }}>
                      {CHANNEL_LABEL[contact.channelType] ?? contact.channelType}
                    </td>
                    <td style={{ fontSize: 12.5 }}>
                      {contact.stage ? t.funnel[`stage${contact.stage}` as const] : '—'}
                    </td>
                    <td style={{ fontSize: 12.5 }}>{contact.ownerName ?? '—'}</td>
                    <td style={{ fontSize: 12.5, color: 'var(--muted)' }}>
                      {formatDate(contact.lastMessageAt, locale)}
                    </td>
                    <td style={{ textAlign: 'right' }}>
                      {contact.conversationId ? (
                        <Link
                          className={[styles.button, styles.buttonGhost].join(' ')}
                          to={`/${locale}/kabinet?conversation=${contact.conversationId}`}
                        >
                          {t.contacts.openConversation}
                        </Link>
                      ) : null}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
          {contacts.hasNextPage ? (
            <button
              type="button"
              className={[styles.button, styles.buttonGhost].join(' ')}
              style={{ margin: '12px auto', display: 'block' }}
              onClick={() => void contacts.fetchNextPage()}
              disabled={contacts.isFetchingNextPage}
            >
              {t.inbox.loadMore}
            </button>
          ) : null}
        </div>
      </div>

      {openId ? (
        <ContactCard contactId={openId} canEdit={canEdit} onClose={() => setOpenId(null)} />
      ) : null}
    </>
  )
}

function ContactCard({
  contactId,
  canEdit,
  onClose,
}: {
  contactId: string
  canEdit: boolean
  onClose: () => void
}) {
  const t = useT().cabinet
  const { locale } = useLocale()
  const contact = useContact(contactId)
  const invalidate = useInvalidate()

  const [name, setName] = useState('')
  const [tags, setTags] = useState('')
  const [saved, setSaved] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!contact.data) return
    setName(contact.data.name ?? '')
    setTags(contact.data.tags.join(', '))
  }, [contact.data])

  const save = async (event: FormEvent) => {
    event.preventDefault()
    setError(null)
    try {
      await api(`/api/contacts/${contactId}`, {
        method: 'PATCH',
        body: {
          name: name.trim() || null,
          tags: tags
            .split(',')
            .map((tag) => tag.trim())
            .filter(Boolean),
        },
      })
      setSaved(true)
      setTimeout(() => setSaved(false), 2000)
      void invalidate(qk.contact(contactId))
      void invalidate(['contacts'])
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : String(caught))
    }
  }

  const detail: ContactDetail | undefined = contact.data

  return (
    <div className={styles.overlay} role="dialog" onClick={onClose}>
      <div className={styles.modal} onClick={(event) => event.stopPropagation()}>
        <div className={styles.header}>
          <div>
            <div className={styles.title}>{t.contacts.card}</div>
            <div className={styles.subtitle}>
              {detail ? `${t.contacts.createdAt} ${formatDate(detail.createdAt, locale)}` : ''}
            </div>
          </div>
          <button
            type="button"
            className={[styles.button, styles.buttonGhost].join(' ')}
            onClick={onClose}
          >
            {t.cancel}
          </button>
        </div>

        <div className={styles.content}>
          {!detail ? (
            <div className={styles.empty}>{t.loading}</div>
          ) : (
            <>
              <form className={styles.card} onSubmit={save}>
                {error ? <div className={styles.error}>{error}</div> : null}
                <div className={styles.field}>
                  <span className={styles.label}>{t.contacts.name}</span>
                  <input
                    className={styles.input}
                    value={name}
                    disabled={!canEdit}
                    onChange={(event) => setName(event.target.value)}
                  />
                </div>
                <div className={styles.field}>
                  <span className={styles.label}>{t.contacts.tags}</span>
                  <input
                    className={styles.input}
                    value={tags}
                    disabled={!canEdit}
                    placeholder={t.contacts.tagsHint}
                    onChange={(event) => setTags(event.target.value)}
                  />
                </div>
                {canEdit ? (
                  <button className={styles.button} type="submit">
                    {saved ? t.saved : t.save}
                  </button>
                ) : null}
              </form>

              <div className={styles.grid2} style={{ marginTop: 16 }}>
                <div className={styles.card}>
                  <div className={styles.cardTitle}>{t.contacts.deals}</div>
                  {detail.deals.length === 0 ? (
                    <div className={styles.empty}>{t.empty}</div>
                  ) : (
                    <table className={styles.table} style={{ marginTop: 10 }}>
                      <tbody>
                        {detail.deals.map((deal) => (
                          <tr key={deal.id}>
                            <td>
                              <strong>{t.funnel[`stage${deal.stage as DealStage}` as const]}</strong>
                              <div style={{ fontSize: 12, color: 'var(--muted)' }}>
                                {deal.nextStep ?? deal.aiSummary ?? '—'}
                              </div>
                            </td>
                            <td style={{ fontSize: 12, textAlign: 'right' }}>
                              {deal.ownerName ?? '—'}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  )}
                </div>

                <div className={styles.card}>
                  <div className={styles.cardTitle}>{t.contacts.tasks}</div>
                  {detail.tasks.length === 0 ? (
                    <div className={styles.empty}>{t.empty}</div>
                  ) : (
                    <table className={styles.table} style={{ marginTop: 10 }}>
                      <tbody>
                        {detail.tasks.map((task) => (
                          <tr key={task.id}>
                            <td>
                              <strong>{task.title}</strong>
                              <div style={{ fontSize: 12, color: 'var(--muted)' }}>
                                {task.assigneeName ?? '—'}
                              </div>
                            </td>
                            <td style={{ fontSize: 12, textAlign: 'right' }}>
                              {formatDate(task.dueAt, locale)}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  )}
                </div>
              </div>

              <div className={styles.card} style={{ marginTop: 16 }}>
                <div className={styles.cardTitle}>{t.contacts.conversations}</div>
                <table className={styles.table} style={{ marginTop: 10 }}>
                  <tbody>
                    {detail.conversations.map((conversation) => (
                      <tr key={conversation.id}>
                        <td>
                          <Link to={`/${locale}/kabinet?conversation=${conversation.id}`}>
                            {formatDate(conversation.lastMessageAt, locale)}
                          </Link>
                        </td>
                        <td style={{ fontSize: 12 }}>
                          {conversation.mode === 'AI'
                            ? t.inbox.modeAi
                            : conversation.mode === 'MANAGER'
                              ? t.inbox.modeManager
                              : t.inbox.modeClosed}
                        </td>
                        <td style={{ fontSize: 12, textAlign: 'right' }}>
                          {conversation.messagesCount}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  )
}
