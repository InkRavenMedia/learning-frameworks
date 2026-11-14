import { ref } from 'vue'
import { describe, expect, it, vi } from 'vitest'

import type { WorkspaceStore } from '@/stores/workspace'
import type { ChatMode } from '@/types/chat'

import { useChatViewActions } from './use-chat-view-actions'

describe('useChatViewActions', () => {
  it('fills a suggestion without sending it and skips blank submissions', async () => {
    const draft = ref('  ')
    const sendMessage = vi.fn<WorkspaceStore['sendMessage']>()
    const { selectSuggestion, submitMessage } = useChatViewActions({
      draft,
      mode: ref<ChatMode>('plain'),
      activeConversationId: ref('conversation-1'),
      sendMessage,
    })

    await submitMessage()
    selectSuggestion('Explain Vue refs')

    expect(draft.value).toBe('Explain Vue refs')
    expect(sendMessage).not.toHaveBeenCalled()
  })

  it('keeps a submission error with the conversation that rejected it', async () => {
    const activeConversationId = ref('conversation-1')
    const draft = ref('  Keep this draft  ')
    const sendMessage = vi
      .fn<WorkspaceStore['sendMessage']>()
      .mockResolvedValue('CONVERSATION_FULL')
    const { submitMessage, sendRejection } = useChatViewActions({
      draft,
      mode: ref<ChatMode>('documents'),
      activeConversationId,
      sendMessage,
    })

    await submitMessage()
    expect(sendMessage).toHaveBeenCalledWith('conversation-1', 'Keep this draft', 'documents')
    expect(draft.value).toBe('  Keep this draft  ')
    expect(sendRejection.value).toBe('CONVERSATION_FULL')

    activeConversationId.value = 'conversation-2'
    expect(sendRejection.value).toBeUndefined()
  })
})
