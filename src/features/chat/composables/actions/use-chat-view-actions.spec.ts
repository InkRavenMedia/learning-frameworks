import { ref } from 'vue'
import { describe, expect, it, vi } from 'vitest'

import type { ChatMessageData, ChatMode } from '@/types/chat'

import { useChatViewActions } from './use-chat-view-actions'

describe('useChatViewActions', () => {
  it('updates the supplied draft when a suggestion is selected without submitting it', () => {
    const draft = ref('Previous draft')
    const mode = ref<ChatMode>('plain')
    const activeConversationId = ref('conversation-1')
    const appendMessage = vi
      .fn<(conversationId: string, message: ChatMessageData) => boolean>()
      .mockReturnValue(true)
    const { selectSuggestion } = useChatViewActions({
      draft,
      mode,
      appendMessage,
      activeConversationId,
    })

    selectSuggestion('Explain Vue refs')

    expect(draft.value).toBe('Explain Vue refs')
    expect(appendMessage).not.toHaveBeenCalled()
    expect(activeConversationId.value).toBe('conversation-1')
    expect(mode.value).toBe('plain')
  })

  it.each(['', ' \n\t '])('does not submit or clear a blank draft: %j', (content) => {
    const draft = ref(content)
    const mode = ref<ChatMode>('plain')
    const appendMessage = vi
      .fn<(conversationId: string, message: ChatMessageData) => boolean>()
      .mockReturnValue(true)
    const { submitMessage } = useChatViewActions({
      draft,
      mode,
      appendMessage,
      activeConversationId: ref('conversation-1'),
    })

    submitMessage()

    expect(appendMessage).not.toHaveBeenCalled()
    expect(draft.value).toBe(content)
  })

  it('submits using the current refs and clears the original draft', () => {
    const draft = ref('Initial draft')
    const mode = ref<ChatMode>('plain')
    const activeConversationId = ref('conversation-1')
    const appendMessage = vi
      .fn<(conversationId: string, message: ChatMessageData) => boolean>()
      .mockReturnValue(true)
    const { submitMessage } = useChatViewActions({
      draft,
      mode,
      appendMessage,
      activeConversationId,
    })

    draft.value = '  Search my documents  '
    mode.value = 'documents'
    submitMessage()

    expect(appendMessage).toHaveBeenNthCalledWith(1, 'conversation-1', {
      id: expect.any(String),
      role: 'user',
      content: 'Search my documents',
      mode: 'documents',
      status: 'complete',
      sources: [],
    })
    expect(draft.value).toBe('')

    draft.value = 'Inspect the tools'
    mode.value = 'tools'
    activeConversationId.value = 'conversation-2'
    submitMessage()

    expect(appendMessage).toHaveBeenCalledTimes(2)
    expect(appendMessage).toHaveBeenNthCalledWith(
      2,
      'conversation-2',
      expect.objectContaining({ content: 'Inspect the tools', mode: 'tools' }),
    )
    expect(appendMessage.mock.calls[1]?.[1].id).not.toBe(appendMessage.mock.calls[0]?.[1].id)
    expect(draft.value).toBe('')
  })

  it('preserves the original draft when appending fails', () => {
    const draft = ref('  Unfinished draft  ')
    const mode = ref<ChatMode>('plain')
    const appendMessage = vi
      .fn<(conversationId: string, message: ChatMessageData) => boolean>()
      .mockReturnValue(false)
    const { submitMessage } = useChatViewActions({
      draft,
      mode,
      appendMessage,
      activeConversationId: ref('missing-conversation'),
    })

    submitMessage()

    expect(appendMessage).toHaveBeenCalledTimes(1)
    expect(appendMessage).toHaveBeenCalledWith(
      'missing-conversation',
      expect.objectContaining({ content: 'Unfinished draft' }),
    )
    expect(draft.value).toBe('  Unfinished draft  ')
  })
})
