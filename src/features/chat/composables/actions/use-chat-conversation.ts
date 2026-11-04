import { computed, ref, type Ref } from 'vue'
import { createDemoConversations } from '@/features/chat/demo-data/conversations'
import type { ChatConversation, ChatConversationState, ChatMessageData } from '@/types/chat'

export const useChatConversations = function (defaultConversationTitle: Readonly<Ref<string>>) {
  const initialConversation: ChatConversationState = {
    id: crypto.randomUUID(),
    title: null,
    messages: [],
  }

  const conversations = ref<ChatConversationState[]>([
    initialConversation,
    ...createDemoConversations(),
  ])
  const activeConversationId = ref(initialConversation.id)

  const getConversation = function (conversationId: string): ChatConversationState | undefined {
    return conversations.value.find((conversation) => conversation.id === conversationId)
  }

  const messages = computed<ChatMessageData[]>(() => {
    const activeConversation = getConversation(activeConversationId.value)

    return activeConversation?.messages ?? []
  })

  const sidebarConversations = computed<ChatConversation[]>(() => {
    const conversationSummaries = conversations.value.map((conversation) => ({
      id: conversation.id,
      title: conversation.title ?? defaultConversationTitle.value,
    }))

    return conversationSummaries
  })

  const selectConversation = function (conversationId: string): boolean {
    const conversation = getConversation(conversationId)

    if (!conversation) return false

    activeConversationId.value = conversation.id
    return true
  }

  const appendMessage = function (conversationId: string, message: ChatMessageData): boolean {
    const conversation = getConversation(conversationId)

    if (!conversation) return false

    conversation.messages.push(message)
    return true
  }

  return {
    sidebarConversations,
    activeConversationId,
    messages,
    selectConversation,
    appendMessage,
  }
}
