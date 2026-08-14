import { useInfiniteQuery, useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import type {
  AgentRunView,
  AgentSettingsView,
  AnalyticsView,
  ChannelView,
  ContactDetail,
  ContactListItem,
  ConversationDetail,
  ConversationListItem,
  DealView,
  InviteView,
  KnowledgeView,
  MemberView,
  MeResponse,
  ProductView,
  TaskView,
} from '@aigram/shared'
import { api } from './client.ts'

/** Ключи запросов в одном месте — чтобы инвалидация не разъезжалась с выборками. */
export const qk = {
  me: ['me'] as const,
  channels: ['channels'] as const,
  conversations: (params: Record<string, unknown>) => ['conversations', params] as const,
  conversation: (id: string) => ['conversation', id] as const,
  contacts: (params: Record<string, unknown>) => ['contacts', params] as const,
  contact: (id: string) => ['contact', id] as const,
  agentRuns: (conversationId: string) => ['agent-runs', conversationId] as const,
  products: (search?: string) => ['products', search ?? ''] as const,
  knowledge: ['knowledge'] as const,
  deals: ['deals'] as const,
  tasks: (params: Record<string, unknown>) => ['tasks', params] as const,
  analytics: ['analytics'] as const,
  team: ['team'] as const,
  invites: ['invites'] as const,
  agentSettings: ['agent-settings'] as const,
}

export const useMe = () =>
  useQuery({ queryKey: qk.me, queryFn: () => api<MeResponse>('/api/auth/me'), retry: false })

export const useChannels = () =>
  useQuery({ queryKey: qk.channels, queryFn: () => api<ChannelView[]>('/api/channels') })

/**
 * Списки с курсором. Бэкенд отдаёт не больше limit за раз, поэтому без
 * подгрузки страниц инбокс обрезался бы на первых 30 диалогах.
 */
export const useConversations = (params: {
  mode?: string
  assignedToMe?: boolean
  search?: string
}) =>
  useInfiniteQuery({
    queryKey: qk.conversations(params),
    queryFn: ({ pageParam }) =>
      api<{ items: ConversationListItem[]; nextCursor: string | null }>(
        '/api/inbox/conversations',
        {
          query: {
            mode: params.mode,
            assignedToMe: params.assignedToMe,
            search: params.search,
            cursor: pageParam || undefined,
          },
        },
      ),
    initialPageParam: '',
    getNextPageParam: (last) => last.nextCursor ?? undefined,
  })

export const useConversation = (id: string | null) =>
  useQuery({
    queryKey: qk.conversation(id ?? ''),
    queryFn: () => api<ConversationDetail>(`/api/inbox/conversations/${id}`),
    enabled: Boolean(id),
  })

export const useContacts = (params: { search?: string } = {}) =>
  useInfiniteQuery({
    queryKey: qk.contacts(params),
    queryFn: ({ pageParam }) =>
      api<{ items: ContactListItem[]; nextCursor: string | null }>('/api/contacts', {
        query: { search: params.search, cursor: pageParam || undefined },
      }),
    initialPageParam: '',
    getNextPageParam: (last) => last.nextCursor ?? undefined,
  })

export const useContact = (id: string | null) =>
  useQuery({
    queryKey: qk.contact(id ?? ''),
    queryFn: () => api<ContactDetail>(`/api/contacts/${id}`),
    enabled: Boolean(id),
  })

export const useAgentRuns = (conversationId: string | null) =>
  useQuery({
    queryKey: qk.agentRuns(conversationId ?? ''),
    queryFn: () =>
      api<AgentRunView[]>('/api/crm/agent-runs', { query: { conversationId: conversationId! } }),
    enabled: Boolean(conversationId),
  })

export const useProducts = (search?: string) =>
  useQuery({
    queryKey: qk.products(search),
    queryFn: () => api<ProductView[]>('/api/catalog', { query: { search } }),
  })

export const useKnowledge = () =>
  useQuery({ queryKey: qk.knowledge, queryFn: () => api<KnowledgeView[]>('/api/knowledge') })

export const useDeals = () =>
  useQuery({ queryKey: qk.deals, queryFn: () => api<DealView[]>('/api/crm/deals') })

export const useTasks = (params: { mine?: boolean; open?: boolean } = {}) =>
  useQuery({
    queryKey: qk.tasks(params),
    queryFn: () =>
      api<TaskView[]>('/api/crm/tasks', {
        query: { mine: params.mine ? 'true' : undefined, open: params.open ? 'true' : undefined },
      }),
  })

export const useAnalytics = () =>
  useQuery({ queryKey: qk.analytics, queryFn: () => api<AnalyticsView>('/api/crm/analytics') })

export const useTeam = () =>
  useQuery({ queryKey: qk.team, queryFn: () => api<MemberView[]>('/api/team/members') })

export const useInvites = (enabled: boolean) =>
  useQuery({
    queryKey: qk.invites,
    queryFn: () => api<InviteView[]>('/api/team/invites'),
    enabled,
  })

export const useAgentSettings = () =>
  useQuery({
    queryKey: qk.agentSettings,
    queryFn: () => api<AgentSettingsView>('/api/settings/agent'),
  })

/* -------------------------------- мутации -------------------------------- */

export function useSendMessage(conversationId: string) {
  const client = useQueryClient()
  return useMutation({
    mutationFn: (text: string) =>
      api(`/api/inbox/conversations/${conversationId}/messages`, {
        method: 'POST',
        body: { text },
      }),
    onSuccess: () => {
      void client.invalidateQueries({ queryKey: qk.conversation(conversationId) })
      void client.invalidateQueries({ queryKey: ['conversations'] })
    },
  })
}

export function useSetMode(conversationId: string) {
  const client = useQueryClient()
  return useMutation({
    mutationFn: (mode: 'AI' | 'MANAGER' | 'CLOSED') =>
      api(`/api/inbox/conversations/${conversationId}/mode`, {
        method: 'POST',
        body: { mode, assignToMe: true },
      }),
    onSuccess: () => {
      void client.invalidateQueries({ queryKey: qk.conversation(conversationId) })
      void client.invalidateQueries({ queryKey: ['conversations'] })
    },
  })
}

export function useMockInbound() {
  return useMutation({
    mutationFn: (input: { channelId: string; text: string; externalId: string; name: string }) =>
      api('/api/channels/mock/inbound', { method: 'POST', body: input }),
  })
}

export function useInvalidate() {
  const client = useQueryClient()
  return (key: readonly unknown[]) => client.invalidateQueries({ queryKey: key })
}
