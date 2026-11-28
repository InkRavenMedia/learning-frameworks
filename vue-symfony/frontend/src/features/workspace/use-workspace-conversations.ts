import { computed } from 'vue'
import type { Ref } from 'vue'

import type { WorkspaceStore } from '@/stores/workspace'
import type { ChatMessageData } from '@/types/chat'

import { DEFAULT_CONVERSATION_TITLE } from './workspace-config'

export function useWorkspaceConversations(
  workspace: WorkspaceStore,
  defaultTitle: Readonly<Ref<string>>,
) {
  const sidebarConversations = computed(() =>
    workspace.state.conversations.map((conversation) => ({
      id: conversation.id,
      title:
        !conversation.titleEdited &&
        conversation.title === DEFAULT_CONVERSATION_TITLE &&
        !conversation.messages.length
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
        text: source.text,
        revision: source.revision,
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
