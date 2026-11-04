import { computed } from 'vue'
import type { Ref } from 'vue'

import type { WorkspaceStore } from '@/stores/workspace'
import type { ChatMessageData } from '@/types/chat'

export function useWorkspaceConversations(
  workspace: WorkspaceStore,
  defaultTitle: Readonly<Ref<string>>,
) {
  const sidebarConversations = computed(() =>
    workspace.state.conversations.map((conversation) => ({
      id: conversation.id,
      title:
        conversation.title === 'New exploration' && !conversation.messages.length
          ? defaultTitle.value
          : conversation.title,
    })),
  )
  const activeConversationId = computed(() => workspace.state.settings.activeConversationId)
  const messages = computed<ChatMessageData[]>(() =>
    (workspace.activeConversation?.messages ?? []).map((message) => ({
      ...message,
      sources: message.sources.map((source) => ({
        id: source.chunkId,
        name: source.name,
        order: source.order,
      })),
    })),
  )

  return {
    sidebarConversations,
    activeConversationId,
    messages,
    selectConversation: workspace.selectConversation,
  }
}
