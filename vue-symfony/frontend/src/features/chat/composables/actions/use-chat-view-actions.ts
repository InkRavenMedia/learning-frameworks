import { computed, shallowRef, type Ref } from 'vue'

import type { WorkspaceStore } from '@/stores/workspace'
import type { ChatMode } from '@/types/chat'
import type { ChatSendRejection } from '@/features/workspace/workspace-types'

interface ChatViewActionsInputs {
  draft: Ref<string>
  mode: Readonly<Ref<ChatMode>>
  activeConversationId: Readonly<Ref<string>>
  sendMessage: WorkspaceStore['sendMessage']
}

export function useChatViewActions({
  draft,
  mode,
  activeConversationId,
  sendMessage,
}: ChatViewActionsInputs) {
  const rejection = shallowRef<{ id: string; reason: ChatSendRejection }>()
  const sendRejection = computed(() =>
    rejection.value?.id === activeConversationId.value ? rejection.value.reason : undefined,
  )

  async function submitMessage() {
    const content = draft.value.trim()
    if (!content) return

    const id = activeConversationId.value
    rejection.value = undefined
    const reason = await sendMessage(id, content, mode.value)
    if (reason) rejection.value = { id, reason }
  }

  function selectSuggestion(question: string) {
    draft.value = question
  }

  return { submitMessage, selectSuggestion, sendRejection }
}
