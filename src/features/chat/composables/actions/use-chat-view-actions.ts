import type { Ref } from 'vue'

import type { ChatMessageData, ChatMode } from '@/types/chat'

interface ChatViewActionsInputs {
  draft: Ref<string>
  mode: Readonly<Ref<ChatMode>>
  appendMessage?: (conversationId: string, message: ChatMessageData) => boolean
  activeConversationId: Readonly<Ref<string>>
  sendMessage?: (conversationId: string, text: string, mode: ChatMode) => Promise<void>
}

export function useChatViewActions({
  draft,
  mode,
  appendMessage,
  activeConversationId,
  sendMessage,
}: ChatViewActionsInputs) {
  function submitMessage() {
    const content = draft.value.trim()

    if (!content) {
      return
    }

    if (sendMessage) {
      const operation = sendMessage(activeConversationId.value, content, mode.value)
      draft.value = ''
      return operation
    }

    const message: ChatMessageData = {
      id: crypto.randomUUID(),
      role: 'user',
      content,
      mode: mode.value,
      status: 'complete',
      sources: [],
    }

    const messageWasAppended = appendMessage?.(activeConversationId.value, message)

    if (messageWasAppended) {
      draft.value = ''
    }
  }

  function selectSuggestion(question: string) {
    draft.value = question
  }

  return { submitMessage, selectSuggestion }
}
