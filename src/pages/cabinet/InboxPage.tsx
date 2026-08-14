import { Fragment, useEffect, useRef, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { can, type ConversationListItem, type MessageView } from '@aigram/shared'
import { api } from '../../api/client.ts'
import {
  qk,
  useAgentRuns,
  useChannels,
  useConversation,
  useConversations,
  useInvalidate,
  useMe,
  useMockInbound,
  useSendMessage,
  useSetMode,
  useTeam,
} from '../../api/hooks.ts'
import { useT } from '../../i18n/LocaleProvider.tsx'
import styles from './Inbox.module.css'

type Filter = 'ALL' | 'AI' | 'MANAGER' | 'CLOSED'

const timeShort = (iso: string | null) =>
  iso ? new Date(iso).toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' }) : ''

/**
 * Вложения приходят от внешних каналов: url оттуда нельзя вставлять в href
 * как есть — `javascript:…` исполнится по клику. Пропускаем только http(s).
 */
const safeUrl = (url: string | undefined): string | undefined =>
  url && /^https?:\/\//i.test(url) ? url : undefined

/** Follow-up может быть и завтра — без даты подпись читалась бы неверно. */
const dateTimeShort = (iso: string | null) =>
  iso
    ? new Date(iso).toLocaleString('ru-RU', {
        day: '2-digit',
        month: '2-digit',
        hour: '2-digit',
        minute: '2-digit',
      })
    : ''

export function InboxPage() {
  const t = useT().cabinet
  const me = useMe()
  const invalidate = useInvalidate()

  // «Открыть переписку» из списка клиентов ведёт сюда с ?conversation=<id>.
  const [params] = useSearchParams()
  const [filter, setFilter] = useState<Filter>('ALL')
  const [search, setSearch] = useState('')
  const [selectedId, setSelectedId] = useState<string | null>(() => params.get('conversation'))

  // Запрос уходит по паузе в наборе, а не на каждую букву.
  const [debouncedSearch, setDebouncedSearch] = useState('')
  useEffect(() => {
    const timer = setTimeout(() => setDebouncedSearch(search.trim()), 300)
    return () => clearTimeout(timer)
  }, [search])

  const conversations = useConversations({
    mode: filter === 'ALL' ? undefined : filter,
    search: debouncedSearch || undefined,
  })
  const conversation = useConversation(selectedId)
  const runs = useAgentRuns(selectedId)
  const team = useTeam()

  const items = conversations.data?.pages.flatMap((page) => page.items) ?? []

  // Сменился фильтр или поиск — прежний выбор больше не из этого списка.
  const listKey = `${filter}:${debouncedSearch}`
  const prevListKey = useRef(listKey)
  useEffect(() => {
    if (prevListKey.current !== listKey) {
      prevListKey.current = listKey
      setSelectedId(null)
    }
  }, [listKey])

  // Первый диалог открываем сами: пустой экран при живом инбоксе выглядит поломкой.
  useEffect(() => {
    if (!selectedId && items.length) setSelectedId(items[0].id)
  }, [items, selectedId])

  const canWrite = can(me.data?.role, 'inbox:write')
  const canTakeover = can(me.data?.role, 'inbox:takeover')

  return (
    <div className={styles.layout}>
      <section className={styles.list}>
        <div className={styles.listHeader}>
          <input
            className={styles.search}
            placeholder={t.inbox.searchPlaceholder}
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
          <div className={styles.filters}>
            {(
              [
                ['ALL', t.inbox.filterAll],
                ['AI', t.inbox.filterAi],
                ['MANAGER', t.inbox.filterManager],
                ['CLOSED', t.inbox.filterClosed],
              ] as [Filter, string][]
            ).map(([value, label]) => (
              <button
                key={value}
                type="button"
                className={[styles.filter, filter === value ? styles.filterActive : '']
                  .filter(Boolean)
                  .join(' ')}
                onClick={() => setFilter(value)}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <div className={styles.items}>
          {conversations.isLoading ? (
            <div className={styles.empty}>…</div>
          ) : conversations.isError ? (
            <div className={styles.empty}>{t.inbox.loadError}</div>
          ) : items.length === 0 ? (
            <div className={styles.empty}>{t.inbox.emptyList}</div>
          ) : (
            <>
              {items.map((item) => (
                <ConversationRow
                  key={item.id}
                  item={item}
                  active={item.id === selectedId}
                  onSelect={() => setSelectedId(item.id)}
                />
              ))}
              {conversations.hasNextPage ? (
                <button
                  type="button"
                  className={styles.loadMore}
                  onClick={() => void conversations.fetchNextPage()}
                  disabled={conversations.isFetchingNextPage}
                >
                  {t.inbox.loadMore}
                </button>
              ) : null}
            </>
          )}
        </div>
      </section>

      <section className={styles.thread}>
        {!conversation.data ? (
          <div className={styles.empty}>{t.inbox.emptyThread}</div>
        ) : (
          <Thread
            // key обязателен: без него React переиспользует инстанс при смене
            // диалога, и набранный (но не отправленный) текст уезжает к другому клиенту.
            key={conversation.data.id}
            detail={conversation.data}
            canWrite={canWrite}
            canTakeover={canTakeover}
            onChanged={() => {
              void invalidate(qk.conversation(conversation.data.id))
              void invalidate(['conversations'])
            }}
          />
        )}
      </section>

      <aside className={styles.panel}>
        {conversation.data ? (
          <>
            <LeadCard
              key={conversation.data.id}
              detail={conversation.data}
              members={team.data ?? []}
              canEdit={can(me.data?.role, 'deal:write')}
              onSaved={() => invalidate(qk.conversation(conversation.data.id))}
            />
            <div>
              <div className={styles.panelTitle}>{t.inbox.agentLog}</div>
              <div className={styles.runs} style={{ marginTop: 8 }}>
                {(runs.data ?? []).length === 0 ? (
                  <div className={styles.runMeta}>{t.inbox.noRuns}</div>
                ) : (
                  runs.data!.slice(0, 6).map((run) => (
                    <div key={run.id} className={styles.run}>
                      <div className={styles.runTop}>
                        <span>{t.inbox[`agentDecision${run.decision}` as const]}</span>
                        <span>{run.confidence !== null ? run.confidence.toFixed(2) : '—'}</span>
                      </div>
                      <div className={styles.runMeta}>
                        {run.toolCalls.map((call) => call.name).join(' → ') || '—'}
                        <br />
                        {run.model} · {run.tokensIn}/{run.tokensOut} tok · {run.latencyMs}ms
                        {run.handoffReason ? ` · ${run.handoffReason}` : ''}
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          </>
        ) : null}
        <Simulator />
      </aside>
    </div>
  )
}

function ConversationRow({
  item,
  active,
  onSelect,
}: {
  item: ConversationListItem
  active: boolean
  onSelect: () => void
}) {
  const t = useT().cabinet
  const badgeClass =
    item.mode === 'AI'
      ? styles.badgeAi
      : item.mode === 'MANAGER'
        ? styles.badgeManager
        : styles.badgeClosed
  const badgeLabel =
    item.mode === 'AI' ? t.inbox.modeAi : item.mode === 'MANAGER' ? t.inbox.modeManager : t.inbox.modeClosed

  return (
    <button
      type="button"
      className={[styles.item, active ? styles.itemActive : ''].filter(Boolean).join(' ')}
      onClick={onSelect}
    >
      <div className={styles.itemTop}>
        <span className={styles.itemName}>{item.contact.name ?? item.contact.externalId}</span>
        <span className={styles.itemTime}>{timeShort(item.lastMessageAt)}</span>
      </div>
      <div className={styles.itemPreview}>{item.lastMessagePreview ?? '—'}</div>
      <div className={styles.itemMeta}>
        <span className={[styles.badge, badgeClass].join(' ')}>{badgeLabel}</span>
        {item.stage ? (
          <span className={[styles.badge, styles.badgeStage].join(' ')}>
            {t.funnel[`stage${item.stage}` as const]}
          </span>
        ) : null}
        {item.unreadCount > 0 ? <span className={styles.unread}>{item.unreadCount}</span> : null}
      </div>
    </button>
  )
}

function Thread({
  detail,
  canWrite,
  canTakeover,
  onChanged,
}: {
  detail: NonNullable<ReturnType<typeof useConversation>['data']>
  canWrite: boolean
  canTakeover: boolean
  onChanged: () => void
}) {
  const t = useT().cabinet
  const [text, setText] = useState('')
  const [error, setError] = useState<string | null>(null)
  const send = useSendMessage(detail.id)
  const setMode = useSetMode(detail.id)
  const bottomRef = useRef<HTMLDivElement>(null)

  // detail.id в зависимостях: другой диалог с тем же числом сообщений
  // тоже должен открываться прокрученным вниз.
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ block: 'end' })
  }, [detail.id, detail.messages.length])

  /** Ошибка перехвата/возврата/закрытия должна быть видна, а не тонуть в консоли. */
  const changeMode = (mode: 'AI' | 'MANAGER' | 'CLOSED') => {
    setError(null)
    setMode
      .mutateAsync(mode)
      .then(onChanged)
      .catch((caught: unknown) =>
        setError(caught instanceof Error ? caught.message : String(caught)),
      )
  }

  const windowClosed =
    detail.channelType === 'INSTAGRAM' &&
    detail.windowExpiresAt !== null &&
    new Date(detail.windowExpiresAt) < new Date()

  /**
   * После 24 часов остаётся тег HUMAN_AGENT: он даёт менеджеру ещё 7 дней,
   * но включается только когда Meta одобрила соответствующую фичу.
   */
  const humanWindowOpen =
    windowClosed &&
    detail.humanAgentAvailable &&
    detail.humanWindowExpiresAt !== null &&
    new Date(detail.humanWindowExpiresAt) > new Date()

  const composerBlocked = windowClosed && !humanWindowOpen

  const submit = async () => {
    if (!text.trim()) return
    setError(null)
    try {
      await send.mutateAsync(text.trim())
      setText('')
      onChanged()
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : String(caught))
    }
  }

  return (
    <>
      <header className={styles.threadHeader}>
        <div>
          <div className={styles.threadName}>
            {detail.contact.name ?? detail.contact.externalId}
          </div>
          <div className={styles.threadMeta}>
            {detail.channelType} · {detail.contact.username ?? detail.contact.externalId}
            {detail.handoffReason ? ` · ${detail.handoffReason}` : ''}
          </div>
        </div>
        <div className={styles.threadActions}>
          {canTakeover && detail.mode === 'AI' ? (
            <button
              type="button"
              className={[styles.action, styles.actionDanger].join(' ')}
              onClick={() => changeMode('MANAGER')}
            >
              {t.inbox.takeover}
            </button>
          ) : null}
          {canTakeover && detail.mode === 'MANAGER' ? (
            <button
              type="button"
              className={[styles.action, styles.actionPrimary].join(' ')}
              onClick={() => changeMode('AI')}
            >
              {t.inbox.returnToAi}
            </button>
          ) : null}
          {canTakeover && detail.mode !== 'CLOSED' ? (
            <button
              type="button"
              className={styles.action}
              onClick={() => changeMode('CLOSED')}
            >
              {t.inbox.close}
            </button>
          ) : null}
        </div>
      </header>

      <div className={styles.messages}>
        {detail.messages.map((message) => (
          <Bubble key={message.id} message={message} />
        ))}
        <div ref={bottomRef} />
      </div>

      {composerBlocked ? <div className={styles.warning}>{t.inbox.windowClosed}</div> : null}
      {humanWindowOpen ? <div className={styles.warning}>{t.inbox.humanWindowOpen}</div> : null}
      {detail.followUpAt ? (
        <div className={styles.notice}>
          {t.inbox.followUpScheduled}: {dateTimeShort(detail.followUpAt)}
        </div>
      ) : null}
      {error ? <div className={styles.warning}>{error}</div> : null}

      {canWrite ? (
        <div className={styles.composer}>
          <textarea
            className={styles.composerInput}
            placeholder={t.inbox.placeholder}
            value={text}
            onChange={(event) => setText(event.target.value)}
            onKeyDown={(event) => {
              // Enter отправляет, Shift+Enter — перенос строки: как в мессенджерах.
              if (event.key === 'Enter' && !event.shiftKey) {
                event.preventDefault()
                void submit()
              }
            }}
            disabled={composerBlocked}
          />
          <button
            type="button"
            className={[styles.action, styles.actionPrimary].join(' ')}
            onClick={() => void submit()}
            disabled={composerBlocked || send.isPending || !text.trim()}
          >
            {t.inbox.send}
          </button>
        </div>
      ) : null}
    </>
  )
}

function Bubble({ message }: { message: MessageView }) {
  const t = useT().cabinet
  const isDraft = message.status === 'DRAFT'
  const className =
    message.author === 'CONTACT'
      ? styles.bubbleIn
      : message.author === 'SYSTEM'
        ? styles.bubbleSystem
        : isDraft
          ? styles.bubbleDraft
          : message.author === 'AI'
            ? styles.bubbleAi
            : styles.bubbleManager

  // Картинку показываем прямо в переписке, остальное — чипом со ссылкой.
  const preview = message.attachments?.find((item) => item.type === 'image' && safeUrl(item.url))

  return (
    <div className={[styles.bubble, className].join(' ')}>
      {message.text}

      {preview ? (
        <img className={styles.attachmentThumb} src={safeUrl(preview.url)} alt={t.inbox.kinds.IMAGE} />
      ) : null}

      {message.attachments?.length ? (
        <div className={styles.attachments}>
          {message.attachments.map((attachment, index) => {
            const href = safeUrl(attachment.url)
            return href ? (
              <a
                key={`${attachment.type}-${index}`}
                className={styles.attachment}
                href={href}
                target="_blank"
                rel="noreferrer"
              >
                {attachment.name ?? attachment.type} · {t.inbox.openAttachment}
              </a>
            ) : (
              <span key={`${attachment.type}-${index}`} className={styles.attachment}>
                {attachment.name ?? attachment.type}
              </span>
            )
          })}
        </div>
      ) : null}

      <div className={styles.bubbleMeta}>
        {message.kind !== 'TEXT' ? <span>{t.inbox.kinds[message.kind]}</span> : null}
        <span>{timeShort(message.createdAt)}</span>
        {message.author === 'AI' ? <span>AI</span> : null}
        {isDraft && message.author !== 'SYSTEM' ? <span>{t.inbox.draft}</span> : null}
        {message.sources?.length ? (
          <span>
            {t.inbox.sources}: {message.sources.map((source) => source.title).join(', ')}
          </span>
        ) : null}
        {message.status === 'FAILED' ? (
          <span className={styles.bubbleError}>{message.error}</span>
        ) : null}
      </div>
    </div>
  )
}

function LeadCard({
  detail,
  members,
  canEdit,
  onSaved,
}: {
  detail: NonNullable<ReturnType<typeof useConversation>['data']>
  members: { userId: string; name: string }[]
  canEdit: boolean
  onSaved: () => void
}) {
  const t = useT().cabinet
  const [error, setError] = useState<string | null>(null)
  const deal = detail.deal

  if (!deal) return <div className={styles.runMeta}>{t.inbox.noDeal}</div>

  const patch = async (body: Record<string, unknown>) => {
    setError(null)
    try {
      await api(`/api/crm/deals/${deal.id}`, { method: 'PATCH', body })
    } catch (caught) {
      // Селект управляемый: без ре-рендера он остался бы в непринятом сервером
      // положении. Показываем ошибку и рефетчим, чтобы вернуть реальное состояние.
      setError(caught instanceof Error ? caught.message : String(caught))
    } finally {
      onSaved()
    }
  }

  return (
    <div>
      <div className={styles.panelTitle}>{t.inbox.card}</div>
      {error ? <div className={styles.warning}>{error}</div> : null}
      <div className={styles.fields} style={{ marginTop: 10 }}>
        <span className={styles.fieldKey}>{t.inbox.stage}</span>
        <select
          className={styles.stageSelect}
          value={deal.stage}
          disabled={!canEdit}
          onChange={(event) => void patch({ stage: event.target.value })}
        >
          {(['NEW', 'CONTACTED', 'ORDER', 'WON', 'LOST'] as const).map((stage) => (
            <option key={stage} value={stage}>
              {t.funnel[`stage${stage}` as const]}
            </option>
          ))}
        </select>

        <span className={styles.fieldKey}>{t.inbox.owner}</span>
        <select
          className={styles.ownerSelect}
          value={deal.ownerId ?? ''}
          disabled={!canEdit}
          onChange={(event) => void patch({ ownerId: event.target.value || null })}
        >
          <option value="">—</option>
          {members.map((member) => (
            <option key={member.userId} value={member.userId}>
              {member.name}
            </option>
          ))}
        </select>

        {Object.entries(deal.interest).map(([key, value]) => (
          <Fragment key={key}>
            <span className={styles.fieldKey}>{key}</span>
            <span className={styles.fieldValue}>{value}</span>
          </Fragment>
        ))}

        {deal.nextStep ? (
          <>
            <span className={styles.fieldKey}>{t.inbox.nextStep}</span>
            <span className={styles.fieldValue}>{deal.nextStep}</span>
          </>
        ) : null}
      </div>

      {deal.aiSummary ? (
        <div className={styles.summary} style={{ marginTop: 12 }}>
          {deal.aiSummary}
        </div>
      ) : null}
    </div>
  )
}

/** Симулятор клиента: продукт можно проверить до одобрения приложения в Meta. */
function Simulator() {
  const t = useT().cabinet
  const channels = useChannels()
  const mockInbound = useMockInbound()
  const invalidate = useInvalidate()

  const [text, setText] = useState('Assalomu alaykum! 42-razmer oq krasofka bormi?')
  const [name, setName] = useState('Sinov mijoz')

  // Таймер обновления не должен переживать уход со страницы.
  const refreshTimer = useRef<ReturnType<typeof setTimeout> | null>(null)
  useEffect(
    () => () => {
      if (refreshTimer.current) clearTimeout(refreshTimer.current)
    },
    [],
  )

  const mock = channels.data?.find((channel) => channel.type === 'MOCK')
  if (!mock) return null

  const send = async () => {
    await mockInbound.mutateAsync({
      channelId: mock.id,
      text,
      name,
      externalId: `sim-${name.toLowerCase().replace(/\s+/g, '-')}`,
    })
    // Агент отвечает асинхронно — обновим список чуть позже.
    if (refreshTimer.current) clearTimeout(refreshTimer.current)
    refreshTimer.current = setTimeout(() => void invalidate(['conversations']), 2500)
  }

  return (
    <div className={styles.simulator}>
      <div className={styles.panelTitle}>{t.inbox.simulator}</div>
      <p className={styles.runMeta}>{t.inbox.simulatorHint}</p>
      <input
        className={styles.simulatorInput}
        value={name}
        onChange={(event) => setName(event.target.value)}
        placeholder={t.inbox.simulatorName}
      />
      <textarea
        className={styles.simulatorInput}
        rows={3}
        value={text}
        onChange={(event) => setText(event.target.value)}
      />
      <button
        type="button"
        className={[styles.action, styles.actionPrimary].join(' ')}
        onClick={() => void send()}
        disabled={mockInbound.isPending || !text.trim()}
      >
        {t.inbox.simulatorSend}
      </button>
    </div>
  )
}
