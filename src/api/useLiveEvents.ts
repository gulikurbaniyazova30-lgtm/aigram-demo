import { useEffect } from 'react'
import { useQueryClient } from '@tanstack/react-query'
import type { SseEvent } from '@aigram/shared'
import { qk } from './hooks.ts'

// Пустой VITE_API_URL — прод за одним доменом, адрес получается относительным.
const BASE = import.meta.env.VITE_API_URL ?? 'http://localhost:3000'

/**
 * Живая лента кабинета. Одно SSE-подключение на вкладку: события приходят
 * из воркера через pg_notify, а мы точечно инвалидируем затронутые запросы —
 * так список диалогов и открытая переписка обновляются без перезагрузки.
 */
export function useLiveEvents(enabled: boolean) {
  const client = useQueryClient()

  useEffect(() => {
    if (!enabled) return

    const source = new EventSource(`${BASE}/api/inbox/events`, { withCredentials: true })

    source.onmessage = (raw) => {
      let event: SseEvent
      try {
        event = JSON.parse(raw.data) as SseEvent
      } catch {
        return
      }

      switch (event.type) {
        case 'message.created':
          void client.invalidateQueries({ queryKey: qk.conversation(event.conversationId) })
          void client.invalidateQueries({ queryKey: ['conversations'] })
          break
        case 'conversation.updated':
          void client.invalidateQueries({ queryKey: ['conversations'] })
          // Событие несёт id — открытая переписка (шапка, карточка лида) должна
          // обновиться так же, как строка в списке слева.
          void client.invalidateQueries({ queryKey: qk.conversation(event.conversation.id) })
          break
        case 'conversation.handoff':
          void client.invalidateQueries({ queryKey: qk.conversation(event.conversationId) })
          void client.invalidateQueries({ queryKey: ['conversations'] })
          void client.invalidateQueries({ queryKey: qk.agentRuns(event.conversationId) })
          break
        default:
          break
      }
    }

    // EventSource переподключается сам; логируем, чтобы разрыв был видно в консоли.
    source.onerror = () => {
      if (source.readyState === EventSource.CLOSED) {
        console.warn('[sse] соединение закрыто, браузер переподключится')
      }
    }

    return () => source.close()
  }, [client, enabled])
}
